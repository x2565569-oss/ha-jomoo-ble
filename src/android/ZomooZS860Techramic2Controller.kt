package com.example.zs860

import android.Manifest
import android.annotation.SuppressLint
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothDevice
import android.bluetooth.BluetoothGatt
import android.bluetooth.BluetoothGattCallback
import android.bluetooth.BluetoothGattCharacteristic
import android.bluetooth.BluetoothGattDescriptor
import android.bluetooth.BluetoothManager
import android.bluetooth.BluetoothProfile
import android.bluetooth.le.ScanCallback
import android.bluetooth.le.ScanRecord
import android.bluetooth.le.ScanResult
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import java.util.UUID

/**
 * 九牧智能马桶 ZS860 —— Techramic 2 协议控制器（单文件）
 *
 * 对应小程序里 bleProtocol = 2 的版本（型码 jmZtmxm = 237374），
 * 控制器为 utils/bluetooth/toilet/TechramicToiletController2。
 *
 * GATT（控制命令走主特征）：
 *   Service: 0000FFE0-0000-1000-8000-00805F9B34FB
 *   Write/Notify 特征: 0000FFE1-0000-1000-8000-00805F9B34FB
 *
 * 帧格式（发送，0xFC 帧，对应 writeCommand）：
 *   [0]=0xFC [1]=校验和 [2]=0x40 [3]=0x01(手机) [4]=0x00(马桶) [5]=userId
 *   [6]=命令字 [7..]=参数 ... [n-1]=0xFC
 *   校验和 = Σ(byte[2..n-2]) & 0xFF（[1] 不参与）
 *
 * 转义（关键，帧头尾用 0xFC，中间数据里若出现 0xFC/0xFD 需转义）：
 *   发送 encodeStr：0xFC -> FD01，0xFD -> FD02（首、尾字节不转义）
 *   接收 decodeStr：FD01 -> FC，FD02 -> FD
 *
 * 所需权限（AndroidManifest.xml）：
 *   <uses-permission android:name="android.permission.BLUETOOTH"/>
 *   <uses-permission android:name="android.permission.BLUETOOTH_ADMIN"/>
 *   <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
 *   <!-- Android 12+ -->
 *   <uses-permission android:name="android.permission.BLUETOOTH_SCAN"/>
 *   <uses-permission android:name="android.permission.BLUETOOTH_CONNECT"/>
 *
 * 使用示例：
 *   val c = JomooZS860Techramic2Controller(this)
 *   c.requestPermissions(this, 1)
 *   c.scan { device, rssi -> c.connect(device) { ready -> if (ready) c.hipWash() } }
 */
@SuppressLint("MissingPermission")
class JomooZS860Techramic2Controller(private val context: Context) {

    interface Callback {
        fun onConnected() {}
        fun onDisconnected() {}
        fun onData(data: ByteArray) {}
        fun onWrite(success: Boolean) {}
    }

    companion object {
        val SERVICE_UUID: UUID = UUID.fromString("0000FFE0-0000-1000-8000-00805F9B34FB")
        val CHAR_UUID: UUID = UUID.fromString("0000FFE1-0000-1000-8000-00805F9B34FB")
        val CCCD_UUID: UUID = UUID.fromString("00002902-0000-1000-8000-00805F9B34FB")

        const val FRAME_HEAD = 0xFC
        const val FRAME_FIXED = 0x40
        const val ADDR_PHONE = 0x01
        const val ADDR_TOILET = 0x00
        const val ESC = 0xFD

        // 命令字（byte[6]）
        const val CMD_QUERY = 0x11       // 查询（0=状态/倒计时/滤芯，1=设置）
        const val CMD_CLEAN = 0x31       // 清洗功能（12 字节帧）
        const val CMD_STOP = 0x32        // 停止
        const val CMD_COVER = 0x33       // 翻盖
        const val CMD_RING = 0x34        // 翻圈
        const val CMD_FLUSH = 0x35       // 冲水（0=大冲 1=小冲）
        const val CMD_MOVE = 0x36        // 移动按摩
        const val CMD_NOZZLE_CLEAN = 0x37
        const val CMD_PRESSURE = 0x39    // 水压
        const val CMD_NOZZLE_POS = 0x3A  // 喷嘴位置 / 宽幅
        const val CMD_WATER_TEMP = 0x3B
        const val CMD_SEAT_TEMP = 0x3C
        const val CMD_WIND_TEMP = 0x3D
        const val CMD_WIND_SPEED = 0x3E
        const val CMD_PARAM = 0x40       // 参数设置
        const val CMD_FILTER_RESET = 0x45
        const val CMD_BUBBLE = 0x46      // 发泡(智力泡)
        const val CMD_ATMOSPHERE = 0x49  // 氛围灯
        const val CMD_SELF_CLEAN = 0x61  // 自清洁
        const val CMD_HIBERNATE = 0x17   // 休眠

        // 清洗模式（0x31 帧 byte[7]）
        const val MODE_HIP = 0           // 臀洗
        const val MODE_AUTO_HIP = 1      // 自动臀洗
        const val MODE_WOMAN = 2         // 妇洗
        const val MODE_AUTO_WOMAN = 3    // 自动妇洗
        const val MODE_SITZ_BATH = 5     // 坐浴
        const val MODE_DEFECATE = 6      // 助便洗
        const val MODE_DRY = 7           // 暖风
        const val MODE_MASSAGE = 10      // 强弱按摩

        // ---- JOMOO 设备过滤与 jmZtmxm 解析（对应小程序 bleutil.js）----

        /** 从广播数据取 offset/len 字节转大写 hex（对应 getHexString） */
        fun bytesToHex(bytes: ByteArray, offset: Int, len: Int): String {
            if (offset < 0 || offset >= bytes.size || len <= 0 || offset + len > bytes.size) return ""
            val sb = StringBuilder()
            for (i in offset until offset + len) {
                sb.append(String.format("%02X", bytes[i].toInt() and 0xFF))
            }
            return sb.toString()
        }

        /** 是否 JOMOO 设备（name/localName 以 JMMO/KeMu/JOMOO 开头，对应 isJomooDevice） */
        fun isJomooDevice(device: BluetoothDevice, record: ScanRecord?): Boolean {
            val names = listOf(device.name, record?.deviceName)
            return names.any { n ->
                !n.isNullOrEmpty() && (n.startsWith("JMMO") || n.startsWith("KeMu") || n.startsWith("JOMOO"))
            }
        }

        /** 解析 MAC（对应 getMac） */
        fun getMac(device: BluetoothDevice, record: ScanRecord?): String {
            val name = device.name ?: record?.deviceName
            if (!isJomooDevice(device, record)) return device.address
            if (name != null && (name.startsWith("JMMO") || name.startsWith("KeMu"))) {
                return device.address.replace(":", "")
            }
            val bytes = record?.bytes
            return if (bytes != null && bytes.size >= 6) bytesToHex(bytes, 0, 6) else device.address
        }

        /** 解析型码 jmZtmxm（对应 getDeviceTypeCode：广播数据 offset 9 取 3 字节） */
        fun getDeviceTypeCode(record: ScanRecord?): String {
            val bytes = record?.bytes
            return if (bytes == null || bytes.size < 9) "-" else bytesToHex(bytes, 9, 3)
        }
    }

    // ---------------- 状态参数（与小程序构造函数默认值一致） ----------------
    var waterTempLevel = 0        // 水温 0~5
    var seatTempLevel = 0         // 座温 0~5
    var airTempLevel = 0          // 风温 0~3
    var windSpeedLevel = 1        // 风速 1~5（发送时 -1）
    var hipwashWaterPressure = 1  // 臀洗水压 1~5（发送时 -1）
    var womanWaterPressure = 1    // 妇洗水压 1~5
    var hipwashNozzlePosition = 1 // 臀洗喷嘴位置 1~5
    var womanNozzlePosition = 1   // 妇洗喷嘴位置 1~5
    var wideWashLevel = 1         // 宽幅 1~5

    var gestureSwitch = 0
    var autoCoverSwitch = 0
    var nightLightSwitch = 0
    var lightSensorSwitch = 0
    var smartPowerSave = 0
    var autoFlushSwitch = 0

    var userId = 0

    // ---------------- BLE ----------------
    private val bluetoothManager =
        context.getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
    private val bluetoothAdapter: BluetoothAdapter? = bluetoothManager.adapter

    private var gatt: BluetoothGatt? = null
    private var writeChar: BluetoothGattCharacteristic? = null
    private var notifyChar: BluetoothGattCharacteristic? = null
    private var callback: Callback? = null
    private var scanOnFound: ((BluetoothDevice, String, String, Int) -> Unit)? = null

    fun requiredPermissions(): Array<String> = if (Build.VERSION.SDK_INT >= 31) {
        arrayOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT)
    } else {
        arrayOf(Manifest.permission.ACCESS_FINE_LOCATION)
    }

    fun hasPermissions(): Boolean = requiredPermissions().all {
        context.checkSelfPermission(it) == PackageManager.PERMISSION_GRANTED
    }

    fun requestPermissions(activity: android.app.Activity, requestCode: Int) {
        if (!hasPermissions()) activity.requestPermissions(requiredPermissions(), requestCode)
    }

    // ---------------- 扫描（过滤 JOMOO 设备并解析 MAC / jmZtmxm） ----------------
    fun scan(onFound: (device: BluetoothDevice, mac: String, typeCode: String, rssi: Int) -> Unit) {
        this.scanOnFound = onFound
        bluetoothAdapter?.bluetoothLeScanner?.startScan(scanCallback)
    }

    fun stopScan() = bluetoothAdapter?.bluetoothLeScanner?.stopScan(scanCallback)

    private val scanCallback = object : ScanCallback() {
        override fun onScanResult(callbackType: Int, result: ScanResult) {
            val record = result.scanRecord
            if (!isJomooDevice(result.device, record)) return
            val mac = getMac(result.device, record)
            val typeCode = getDeviceTypeCode(record)
            scanOnFound?.invoke(result.device, mac, typeCode, result.rssi)
        }
    }

    fun connect(mac: String, cb: Callback) {
        val device = bluetoothAdapter?.getRemoteDevice(mac) ?: return
        connect(device, cb)
    }

    fun connect(device: BluetoothDevice, cb: Callback) {
        this.callback = cb
        gatt?.close()
        gatt = device.connectGatt(context, false, gattCallback)
    }

    fun disconnect() {
        gatt?.disconnect()
        gatt?.close()
        gatt = null
    }

    private val gattCallback = object : BluetoothGattCallback() {
        override fun onConnectionStateChange(gatt: BluetoothGatt, status: Int, newState: Int) {
            if (newState == BluetoothProfile.STATE_CONNECTED) {
                gatt.discoverServices()
            } else if (newState == BluetoothProfile.STATE_DISCONNECTED) {
                callback?.onDisconnected()
            }
        }

        override fun onServicesDiscovered(gatt: BluetoothGatt, status: Int) {
            val service = gatt.getService(SERVICE_UUID)
            writeChar = service?.getCharacteristic(CHAR_UUID)
            notifyChar = service?.getCharacteristic(CHAR_UUID)
            notifyChar?.let { ch ->
                gatt.setCharacteristicNotification(ch, true)
                ch.getDescriptor(CCCD_UUID)?.let { desc ->
                    desc.value = BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE
                    gatt.writeDescriptor(desc)
                }
            }
            callback?.onConnected()
        }

        override fun onCharacteristicChanged(
            gatt: BluetoothGatt,
            characteristic: BluetoothGattCharacteristic,
        ) {
            characteristic.value?.let { callback?.onData(it) }
        }

        override fun onCharacteristicWrite(
            gatt: BluetoothGatt,
            characteristic: BluetoothGattCharacteristic,
            status: Int,
        ) {
            callback?.onWrite(status == BluetoothGatt.GATT_SUCCESS)
        }
    }

    private fun write(data: ByteArray) {
        writeChar?.let {
            it.writeType = BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE
            it.value = data
            gatt?.writeCharacteristic(it)
        }
    }

    // ---------------- 转义 / 反转义 ----------------
    /** 发送前转义：0xFC -> FD01，0xFD -> FD02（首、尾字节不转义） */
    private fun escape(data: ByteArray): ByteArray {
        val out = ArrayList<Byte>()
        for (i in data.indices) {
            if (i == 0 || i == data.size - 1) {
                out.add(data[i])
            } else {
                when (data[i].toInt() and 0xFF) {
                    0xFC -> { out.add(ESC.toByte()); out.add(0x01) }
                    0xFD -> { out.add(ESC.toByte()); out.add(0x02) }
                    else -> out.add(data[i])
                }
            }
        }
        return out.toByteArray()
    }

    /** 接收后反转义：FD01 -> FC，FD02 -> FD */
    private fun unescape(data: ByteArray): ByteArray {
        val out = ArrayList<Byte>()
        var i = 0
        while (i < data.size) {
            val b = data[i].toInt() and 0xFF
            if (b == ESC && i + 1 < data.size) {
                when (data[i + 1].toInt() and 0xFF) {
                    0x01 -> out.add(0xFC.toByte())
                    0x02 -> out.add(0xFD.toByte())
                    else -> { out.add(data[i]); out.add(data[i + 1]) }
                }
                i += 2
            } else {
                out.add(data[i]); i++
            }
        }
        return out.toByteArray()
    }

    // ---------------- 帧构建 ----------------
    /** 校验和 = Σ(byte[2..n-2]) & 0xFF，写入 [1] */
    private fun fillChecksum(raw: ByteArray) {
        var sum = 0
        for (i in 2 until raw.size - 1) sum += raw[i].toInt() and 0xFF
        raw[1] = (sum and 0xFF).toByte()
    }

    /** 通用命令帧（对应 _setValue）：8 + params 字节 */
    private fun sendSet(cmd: Int, vararg params: Int) {
        val n = 8 + params.size
        val raw = ByteArray(n)
        raw[0] = FRAME_HEAD.toByte()
        raw[1] = 0
        raw[2] = FRAME_FIXED.toByte()
        raw[3] = ADDR_PHONE.toByte()
        raw[4] = ADDR_TOILET.toByte()
        raw[5] = userId.toByte()
        raw[6] = cmd.toByte()
        params.forEachIndexed { idx, p -> raw[7 + idx] = p.toByte() }
        raw[n - 1] = FRAME_HEAD.toByte()
        fillChecksum(raw)
        write(escape(raw))
    }

    /** 清洗功能帧（对应 _set31H，12 字节） */
    private fun sendClean(mode: Int) {
        val raw = ByteArray(12)
        raw[0] = FRAME_HEAD.toByte()
        raw[1] = 0
        raw[2] = FRAME_FIXED.toByte()
        raw[3] = ADDR_PHONE.toByte()
        raw[4] = ADDR_TOILET.toByte()
        raw[5] = userId.toByte()
        raw[6] = CMD_CLEAN.toByte()
        raw[7] = mode.toByte()

        val isWoman = mode == MODE_WOMAN || mode == MODE_AUTO_WOMAN

        // byte8：风温 | 水温<<3 | 手势<<6 | 自动翻盖<<7
        var b8 = airTempLevel and 0x07
        b8 = b8 or ((waterTempLevel and 0x07) shl 3)
        b8 = b8 or ((gestureSwitch and 1) shl 6)
        b8 = b8 or ((autoCoverSwitch and 1) shl 7)
        raw[8] = b8.toByte()

        // byte9：水压 | 喷嘴位置<<3 | 夜灯<<6 | 光感<<7
        val pressure = if (isWoman) womanWaterPressure - 1 else hipwashWaterPressure - 1
        val nozzle = if (isWoman) womanNozzlePosition - 1 else hipwashNozzlePosition - 1
        var b9 = (pressure and 0x07)
        b9 = b9 or ((nozzle and 0x07) shl 3)
        b9 = b9 or ((nightLightSwitch and 1) shl 6)
        b9 = b9 or ((lightSensorSwitch and 1) shl 7)
        raw[9] = b9.toByte()

        // byte10：宽幅 | 座温<<3 | 节能<<6 | 自动冲水<<7
        var b10 = (wideWashLevel - 1) and 0x07
        b10 = b10 or ((seatTempLevel and 0x07) shl 3)
        b10 = b10 or ((smartPowerSave and 1) shl 6)
        b10 = b10 or ((autoFlushSwitch and 1) shl 7)
        raw[10] = b10.toByte()

        raw[11] = FRAME_HEAD.toByte()
        fillChecksum(raw)
        write(escape(raw))
    }

    // ---------------- 控制功能 ----------------
    /** 停止 */
    fun stop() = sendSet(CMD_STOP, 0)

    /** 臀洗 */
    fun hipWash() = sendClean(MODE_HIP)

    /** 自动臀洗 */
    fun autoHipWash() = sendClean(MODE_AUTO_HIP)

    /** 妇洗 */
    fun womanWash() = sendClean(MODE_WOMAN)

    /** 自动妇洗 */
    fun autoWomanWash() = sendClean(MODE_AUTO_WOMAN)

    /** 坐浴 */
    fun sitzBath() = sendClean(MODE_SITZ_BATH)

    /** 助便洗 */
    fun defecateWash() = sendClean(MODE_DEFECATE)

    /** 暖风烘干 */
    fun dry() = sendClean(MODE_DRY)

    /** 强弱按摩 */
    fun massage() = sendClean(MODE_MASSAGE)

    /** 喷嘴清洁 */
    fun nozzleClean() = sendSet(CMD_NOZZLE_CLEAN, 1)

    /** 大冲水 */
    fun flushLarge() = sendSet(CMD_FLUSH, 0)

    /** 小冲水 */
    fun flushSmall() = sendSet(CMD_FLUSH, 1)

    /** 开盖 / 关盖 */
    fun openCover() = sendSet(CMD_COVER, 1)
    fun closeCover() = sendSet(CMD_COVER, 0)

    /** 开圈 / 关圈 */
    fun openRing() = sendSet(CMD_RING, 1)
    fun closeRing() = sendSet(CMD_RING, 0)

    /** 发泡（智力泡） */
    fun bubble() = sendSet(CMD_BUBBLE, 1)

    /** 自清洁开/关 */
    fun selfClean(enable: Boolean) = sendSet(CMD_SELF_CLEAN, if (enable) 1 else 0)

    /** 休眠开/关 */
    fun hibernate(enable: Boolean) = sendSet(CMD_HIBERNATE, if (enable) 1 else 0)

    /** 移动按摩（0=妇洗 1=臀洗） */
    fun move(woman: Boolean, enable: Boolean) =
        sendSet(CMD_MOVE, if (woman) 0 else 1, if (enable) 1 else 0)

    /** 氛围灯（开=0，模式值直接下发） */
    fun atmosphereLight(on: Boolean, mode: Int = 0) =
        sendSet(CMD_ATMOSPHERE, if (on) 0 else mode)

    /** 滤芯复位（参数 1, 100 拆成低/高字节） */
    fun resetFilter() = sendSet(CMD_FILTER_RESET, 1, 100, 0)

    // ---------------- 参数设置 ----------------
    fun setWaterTemp(level: Int) {
        waterTempLevel = level
        sendSet(CMD_WATER_TEMP, level)
    }

    fun setSeatTemp(level: Int) {
        seatTempLevel = level
        sendSet(CMD_SEAT_TEMP, level)
    }

    fun setWindTemp(level: Int) {
        airTempLevel = level
        sendSet(CMD_WIND_TEMP, level)
    }

    /** 风速 1~5，发送时 -1 */
    fun setWindSpeed(level: Int) {
        windSpeedLevel = level
        sendSet(CMD_WIND_SPEED, level - 1)
    }

    /** 臀洗水压 1~5，发送时 -1 */
    fun setHipWashPressure(level: Int) {
        hipwashWaterPressure = level
        sendSet(CMD_PRESSURE, 0, level - 1)
    }

    /** 妇洗水压 1~5 */
    fun setWomanWashPressure(level: Int) {
        womanWaterPressure = level
        sendSet(CMD_PRESSURE, 1, level - 1)
    }

    /** 臀洗喷嘴位置 1~5 */
    fun setHipNozzlePosition(pos: Int) {
        hipwashNozzlePosition = pos
        sendSet(CMD_NOZZLE_POS, 0, pos - 1)
    }

    /** 妇洗喷嘴位置 1~5 */
    fun setWomanNozzlePosition(pos: Int) {
        womanNozzlePosition = pos
        sendSet(CMD_NOZZLE_POS, 1, pos - 1)
    }

    /** 宽幅 1~5 */
    fun setWideWashLevel(level: Int) {
        wideWashLevel = level
        sendSet(CMD_NOZZLE_POS, 3, level - 1)
    }

    // ---------------- 查询 ----------------
    /** 查询设备状态 / 倒计时 / 滤芯 */
    fun queryState() = sendSet(CMD_QUERY, 0)

    /** 查询设备设置 */
    fun querySettings() = sendSet(CMD_QUERY, 1)

    // ---------------- 状态解析 ----------------
    /** 状态变化回调（解析完成后触发） */
    var onStatusChanged: ((Status) -> Unit)? = null

    /** 解析出的设备状态 */
    data class Status(
        var toiletMode: Int = 0,          // CleanMode 值
        var workStateDesc: String = "",   // 工作状态描述
        var isOnSeat: Boolean = false,    // 着座
        var coverOn: Boolean = false,     // 盖板开
        var ringOn: Boolean = false,      // 座圈开
        var coverRun: Boolean = false,    // 翻盖中
        var ringRun: Boolean = false,     // 翻圈中
        var flushLarge: Boolean = false,  // 大冲
        var flushSmall: Boolean = false,  // 小冲
        var deodorize: Boolean = false,   // 除臭
        var bubble: Boolean = false,      // 发泡
        var unblock: Boolean = false,     // 疏通
        var waterTempLevel: Int = 0,
        var seatTempLevel: Int = 0,
        var airTempLevel: Int = 0,
        var windSpeedLevel: Int = 0,
        var hipwashWaterPressure: Int = 0,
        var womanWaterPressure: Int = 0,
        var hipwashNozzlePosition: Int = 0,
        var womanNozzlePosition: Int = 0,
        var wideWashLevel: Int = 0,
        var filterLevel: Double = 100.0,  // 滤芯剩余(%)
        var remainTimeSec: Int = 0,       // 清洗/烘干剩余(秒)
        var errors: List<String> = emptyList(),
        // 0x60 设置上报
        var sensingDistance: Int = 0,     // 感应距离
        var senseStart: Int = 0,          // 感应区域起始
        var senseEnd: Int = 0,            // 感应区域结束
        var atmosphereLightSwitch: Boolean = false, // 氛围灯开关
        var isSeatTooLong: Boolean = false,   // 久坐提醒
        var filterLifeAlarm: Boolean = false,  // 滤芯寿命提醒
        var powerOffMemory: Boolean = false,   // 数智记忆
        var bandWide: Boolean = false,         // 微波带宽
        var regularFlush: Boolean = false,     // 定期冲刷
        var aiVoiceSwitch: Boolean = false,    // AI语音
        var isQuickMode: Int = 0,              // 感应距离检测模式
        var foamTimeOnBrushRing: Int = 0,      // 发泡剩余时间
        var autoFlushWithCloseCover: Boolean = false, // 冲厕关盖
        var atmosphereLightGroups: List<AtmosphereLightGroup> = emptyList(),
        var atmosphereLightBrightness: Int = 0,
        var atmosphereLightColorTemp: Int = 0,
        var atmosphereLightMode: Int = 0,
        var atmosphereLightFlash: Int = 0,
        // 0x01 版本
        var componentType: Int = 0,        // 组件类别（1=MCU, 3=翻盖板）
        var hardwareVersion: String = "",  // 硬件版本
        var softwareVersion: String = "",  // 固件版本
        var protocolVersionNO1: Int = 0,   // 协议版本主序号
        var protocolVersionNO2: Int = 0,   // 协议版本子序号
    )

    /** 氛围灯组（0x60 上报） */
    data class AtmosphereLightGroup(
        var colorTemp: Int = 0,
        var brightness: Int = 0,
        var colorR: Int = 0,
        var colorG: Int = 0,
        var colorB: Int = 0,
        var mode: Int = 0,
        var flash: Int = 0,
    )

    private val status = Status()

    private fun bit(byte: Int, pos: Int) = (byte shr pos) and 1
    private fun bits(byte: Int, start: Int, count: Int) = (byte shr start) and ((1 shl count) - 1)

    private fun notifyStatus() {
        status.waterTempLevel = waterTempLevel
        status.seatTempLevel = seatTempLevel
        status.airTempLevel = airTempLevel
        status.windSpeedLevel = windSpeedLevel
        status.hipwashWaterPressure = hipwashWaterPressure
        status.womanWaterPressure = womanWaterPressure
        status.hipwashNozzlePosition = hipwashNozzlePosition
        status.womanNozzlePosition = womanNozzlePosition
        status.wideWashLevel = wideWashLevel
        onStatusChanged?.invoke(status)
    }

    /**
     * 收到上行帧（0xFC 头尾、中间 FD01/FD02 转义）后调用。
     * 先反转义，再定位命令字并解析 0x30/0x60/0x88/0x01。
     */
    fun parseNotify(data: ByteArray) {
        if (data.size < 8) return
        val raw = unescape(data)
        if ((raw[0].toInt() and 0xFF) != 0xFC || (raw[raw.size - 1].toInt() and 0xFF) != 0xFC) return
        var sum = 0
        for (i in 2 until raw.size - 1) sum += raw[i].toInt() and 0xFF
        if ((sum and 0xFF) != (raw[1].toInt() and 0xFF)) return

        // 命令字位置由 byte[2] 的 bit7/bit6/bit5 决定（bit7→9, bit6→6, 否则→5；bit5 有子命令 +2）
        val b2 = raw[2].toInt() and 0xFF
        var off = when {
            bit(b2, 7) == 1 -> 9
            bit(b2, 6) == 1 -> 6
            else -> 5
        }
        if (bit(b2, 5) == 1) off += 2
        if (off >= raw.size) return

        when (raw[off].toInt() and 0xFF) {
            0x30 -> dealWith30(raw, off)
            0x60 -> dealWith60(raw, off)
            0x88 -> dealWith88(raw, off)
            0x01 -> dealWith01(raw, off)
        }
    }

    /** 0x30 状态上报（主状态帧） */
    private fun dealWith30(raw: ByteArray, off: Int) {
        if (raw.size < off + 21) return
        val b1 = raw[off + 1].toInt() and 0xFF
        val isAuto = bit(b1, 7) == 1
        val workState = bits(b1, 0, 5)

        var mode = 0
        var desc = "待机中"
        when (workState) {
            0 -> desc = "上电初始化"
            1 -> desc = "休眠中"
            2 -> desc = "待机中"
            3 -> { mode = 107; desc = "喷嘴清洁中" }
            4 -> { mode = if (isAuto) 0 else 103; desc = if (isAuto) "自动暖风阶段" else "暖风中" }
            5 -> { mode = if (isAuto) 105 else 101; desc = if (isAuto) "自动臀洗" else "臀洗中" }
            6 -> { mode = if (isAuto) 106 else 102; desc = if (isAuto) "自动妇洗" else "妇洗中" }
            7 -> { mode = 104; desc = "助便强洗中" }
            8 -> { mode = 109; desc = "坐浴中" }
            9 -> { mode = if (isAuto) 105 else 101; desc = "强弱按摩" }
            11 -> { mode = if (isAuto) 105 else 101; desc = if (isAuto) "自动臀洗移动" else "臀洗移动中" }
            12 -> { mode = if (isAuto) 106 else 102; desc = if (isAuto) "自动妇洗移动" else "妇洗移动中" }
            13 -> { mode = 104; desc = "助便移动中" }
            14 -> { mode = 109; desc = "坐浴移动中" }
            15 -> { mode = if (isAuto) 105 else 103; desc = if (isAuto) "自动暖风移动" else "暖风移动中" }
            16 -> desc = "自清洁中"
            17 -> desc = "预湿润中"
            else -> desc = "未知($workState)"
        }
        status.toiletMode = mode
        status.workStateDesc = desc

        // 故障 B2/B3/B4
        val b2 = raw[off + 2].toInt() and 0xFF
        val b3 = raw[off + 3].toInt() and 0xFF
        val b4 = raw[off + 4].toInt() and 0xFF
        val errs = mutableListOf<String>()
        if (bit(b2, 6) == 1) errs.add("流量异常")
        if (bit(b2, 5) == 1) errs.add("出水超温")
        if (bit(b2, 4) == 1) errs.add("进水超温")
        if (bit(b2, 3) == 1) errs.add("进水超时")
        if (bit(b2, 2) == 1) errs.add("出水传感器故障")
        if (bit(b2, 1) == 1) errs.add("水箱传感器故障")
        if (bit(b2, 0) == 1) errs.add("进水传感器故障")
        if (bit(b3, 7) == 1) errs.add("电压检测故障")
        if (bit(b3, 6) == 1) errs.add("亮度传感器故障")
        if (bit(b3, 5) == 1) errs.add("座圈超温")
        if (bit(b3, 4) == 1) errs.add("烘干超温")
        if (bit(b3, 2) == 1) errs.add("环温传感器故障")
        if (bit(b3, 1) == 1) errs.add("座圈传感器故障")
        if (bit(b3, 0) == 1) errs.add("暖风传感器故障")
        if (bit(b4, 7) == 1) errs.add("智力泡模块故障")
        if (bit(b4, 6) == 1) errs.add("冲刷模块故障")
        if (bit(b4, 5) == 1) errs.add("齿轮箱异常")
        status.errors = errs

        // B5
        val b5 = raw[off + 5].toInt() and 0xFF
        status.isOnSeat = bit(b5, 7) == 1
        status.ringOn = bit(b5, 5) == 1
        status.coverOn = bit(b5, 4) == 1

        // B6 冲水
        val b6 = raw[off + 6].toInt() and 0xFF
        when (bits(b6, 0, 2)) {
            1 -> { status.flushSmall = true; status.flushLarge = false; status.unblock = false }
            2 -> { status.flushLarge = true; status.flushSmall = false; status.unblock = false }
            3 -> { status.unblock = true; status.flushLarge = false; status.flushSmall = false }
            else -> { status.flushLarge = false; status.flushSmall = false; status.unblock = false }
        }
        status.deodorize = bit(b6, 3) == 1

        // B7
        val b7 = raw[off + 7].toInt() and 0xFF
        status.ringRun = bit(b7, 0) == 1
        status.coverRun = bit(b7, 1) == 1

        // B8 定制模式
        val b8 = raw[off + 8].toInt() and 0xFF
        val cleanModeId = if (bits(b8, 4, 4) == 12) bits(b8, 0, 4) else 0

        // B9
        val b9 = raw[off + 9].toInt() and 0xFF
        airTempLevel = bits(b9, 0, 3)
        waterTempLevel = bits(b9, 3, 3)
        gestureSwitch = bit(b9, 6)
        autoCoverSwitch = bit(b9, 7)

        // B10
        val b10 = raw[off + 10].toInt() and 0xFF
        val pressure = bits(b10, 0, 3) + 1
        val nozzle = bits(b10, 3, 3) + 1
        if (cleanModeId == 2 || cleanModeId == 5) {
            womanWaterPressure = pressure
            womanNozzlePosition = nozzle
        } else {
            hipwashWaterPressure = pressure
            hipwashNozzlePosition = nozzle
        }
        nightLightSwitch = bit(b10, 6)
        lightSensorSwitch = bit(b10, 7)

        // B11
        val b11 = raw[off + 11].toInt() and 0xFF
        wideWashLevel = bits(b11, 0, 3) + 1
        seatTempLevel = bits(b11, 3, 3)
        smartPowerSave = bit(b11, 6)
        autoFlushSwitch = bit(b11, 7)

        // B12/B13 滤芯
        val b12 = raw[off + 12].toInt() and 0xFF
        val b13 = raw[off + 13].toInt() and 0xFF
        status.filterLevel = (((b13 shl 8) or b12) / 10.0).coerceIn(0.0, 100.0)

        // B14 发泡
        val b14 = raw[off + 14].toInt() and 0xFF
        status.bubble = bit(b14, 5) == 1

        // B15 风速
        val b15 = raw[off + 15].toInt() and 0xFF
        windSpeedLevel = bits(b15, 0, 2) + 1

        // B19/B20 剩余时间
        val lo = raw[off + 19].toInt() and 0xFF
        val hi = raw[off + 20].toInt() and 0xFF
        status.remainTimeSec = (hi shl 8) or lo

        notifyStatus()
    }

    /** 0x60 设置上报（感应距离/氛围灯组/除臭等） */
    private fun dealWith60(raw: ByteArray, off: Int) {
        if (raw.size < off + 11) return
        // B1-B2 感应距离调节（2 字节大端）
        status.sensingDistance = ((raw[off + 2].toInt() and 0xFF) shl 8) or (raw[off + 1].toInt() and 0xFF)
        // B3-B4 感应区域起始位置
        status.senseStart = ((raw[off + 4].toInt() and 0xFF) shl 8) or (raw[off + 3].toInt() and 0xFF)
        // B5-B6 感应区域结束位置
        status.senseEnd = ((raw[off + 6].toInt() and 0xFF) shl 8) or (raw[off + 5].toInt() and 0xFF)
        // B7 开关位
        val b7 = raw[off + 7].toInt() and 0xFF
        status.atmosphereLightSwitch = bit(b7, 0) == 1
        status.isSeatTooLong = bit(b7, 1) == 1
        status.filterLifeAlarm = bit(b7, 2) == 1
        status.powerOffMemory = bit(b7, 3) == 1
        status.bandWide = bit(b7, 5) == 1
        status.regularFlush = bit(b7, 6) == 1
        // bit7 = 除臭开关(香氛)
        // B8
        val b8 = raw[off + 8].toInt() and 0xFF
        status.isQuickMode = bits(b8, 6, 2)
        status.aiVoiceSwitch = bit(b8, 4) == 1
        // B9 发泡剩余时间
        status.foamTimeOnBrushRing = raw[off + 9].toInt() and 0xFF

        // B10 = 氛围灯组数量，每组 8 字节（colorTemp 2 + brightness + RGB + mode + flash）
        val groupNum = raw[off + 10].toInt() and 0xFF
        val groups = ArrayList<AtmosphereLightGroup>()
        for (f in 0 until groupNum) {
            val d = off + 10 + 8 * f
            if (d + 8 >= raw.size) break
            groups.add(
                AtmosphereLightGroup(
                    colorTemp = ((raw[d + 2].toInt() and 0xFF) shl 8) or (raw[d + 1].toInt() and 0xFF),
                    brightness = raw[d + 3].toInt() and 0xFF,
                    colorR = raw[d + 4].toInt() and 0xFF,
                    colorG = raw[d + 5].toInt() and 0xFF,
                    colorB = raw[d + 6].toInt() and 0xFF,
                    mode = raw[d + 7].toInt() and 0xFF,
                    flash = raw[d + 8].toInt() and 0xFF,
                )
            )
        }
        status.atmosphereLightGroups = groups
        if (groups.isNotEmpty()) {
            val main = groups[0] // 单组时即为主氛围灯；多组时按 deviceInfo.mainAtmosphereLightIndex 选取，这里取第 0 组
            status.atmosphereLightBrightness = main.brightness
            status.atmosphereLightColorTemp = main.colorTemp
            status.atmosphereLightMode = main.mode
            status.atmosphereLightFlash = main.flash
        }
        // 冲厕关盖开关：位于 y = off+10+8*groupNum，取 e[y+3] 的 bit7
        val y = off + 10 + 8 * groupNum
        if (y + 3 < raw.size) {
            status.autoFlushWithCloseCover = bit(raw[y + 3].toInt() and 0xFF, 7) == 1
        }
        notifyStatus()
    }

    /** 0x88 感应距离快速模式 */
    private fun dealWith88(raw: ByteArray, off: Int) {
        if (raw.size < off + 4) return
        // quickDistance = (B3<<8)|B2
        notifyStatus()
    }

    /** 0x01 版本信息（硬件/固件版本字符串 + 协议版本号） */
    private fun dealWith01(raw: ByteArray, off: Int) {
        if (raw.size < off + 3) return
        val componentType = raw[off + 1].toInt() and 0xFF // 1=MCU, 3=翻盖板
        status.componentType = componentType

        var idx = off + 2
        val hwLen = raw[idx].toInt() and 0xFF
        idx++
        var hwVersion = ""
        if (hwLen in 1..64 && idx + hwLen <= raw.size) {
            hwVersion = String(raw, idx, hwLen, Charsets.UTF_8)
            idx += hwLen
        }
        if (idx >= raw.size) {
            status.hardwareVersion = hwVersion
            notifyStatus()
            return
        }
        val fwLen = raw[idx].toInt() and 0xFF
        idx++
        var fwVersion = ""
        if (fwLen in 1..64 && idx + fwLen <= raw.size) {
            fwVersion = String(raw, idx, fwLen, Charsets.UTF_8)
            idx += fwLen
        }
        status.hardwareVersion = hwVersion
        status.softwareVersion = fwVersion

        // 协议版本号：主序号 [m]，子序号 [m+1]，其中 m = off + hwLen + fwLen + 5
        val m = off + hwLen + fwLen + 5
        if (m + 1 < raw.size - 1) {
            status.protocolVersionNO1 = raw[m].toInt() and 0xFF
            status.protocolVersionNO2 = raw[m + 1].toInt() and 0xFF
        }
        notifyStatus()
    }
}
