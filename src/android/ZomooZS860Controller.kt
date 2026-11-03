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
 * 九牧智能马桶 ZS860 蓝牙控制器（单文件）
 *
 * 对应小程序里 bleProtocol = 0 的主协议（型码 jmZtmxm = 237373）。
 * GATT 服务为透传模块：
 *   Service: 0000FFE0-0000-1000-8000-00805F9B34FB
 *   Write/Notify 特征: 0000FFE1-0000-1000-8000-00805F9B34FB
 *
 * 串口帧格式（发送）：
 *   [0]=0xF3 [1]=0xF4 [2]=长度(总长-4) [3]=0x92(手机) [4]=0x21(马桶)
 *   [5]=命令 ... [n-2]=校验和(byte2..n-3 累加&0xFF) [n-1]=0xFC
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
 *   val c = JomooZS860Controller(this)
 *   c.requestPermissions(this, 1)
 *   c.scan { device, rssi -> /* 选中设备后 */ c.connect(device) { ready ->
 *       if (ready) c.hipWash()
 *   } }
 */
@SuppressLint("MissingPermission")
class JomooZS860Controller(private val context: Context) {

    // ---------------- 回调接口 ----------------
    interface Callback {
        fun onConnected() {}
        fun onDisconnected() {}
        fun onData(data: ByteArray) {}
        fun onWrite(success: Boolean) {}
    }

    // ---------------- 常量 ----------------
    companion object {
        val SERVICE_UUID: UUID = UUID.fromString("0000FFE0-0000-1000-8000-00805F9B34FB")
        val CHAR_UUID: UUID = UUID.fromString("0000FFE1-0000-1000-8000-00805F9B34FB")
        val CCCD_UUID: UUID = UUID.fromString("00002902-0000-1000-8000-00805F9B34FB")

        // 帧地址
        const val ADDR_PHONE = 0x92   // 146 手机/蓝牙地址
        const val ADDR_TOILET = 0x21  // 33  马桶地址

        // 清洗功能命令字（byte[5]）
        const val CMD_STOP = 0
        const val CMD_DRY = 4          // 暖风烘干
        const val CMD_DRY_MOVE = 5     // 暖风移动
        const val CMD_MASSAGE = 6      // 强弱按摩
        const val CMD_AUTO_WOMAN = 7   // 自动妇洗
        const val CMD_HIP_WASH = 8     // 臀洗
        const val CMD_NOZZLE_CLEAN = 9 // 喷嘴清洁
        const val CMD_DEFECATE = 10    // 助便洗
        const val CMD_WOMAN_WASH = 11  // 妇洗
        const val CMD_AUTO_HIP = 12    // 自动臀洗
        const val CMD_FLUSH_LARGE = 14 // 大冲
        const val CMD_FLUSH_SMALL = 15 // 小冲
        const val CMD_COVER_CLOSE = 16 // 关盖
        const val CMD_RING_OPEN = 17   // 开圈(座圈)
        const val CMD_DEODORIZE = 18   // 除臭
        const val CMD_COVER_OPEN = 19  // 开盖
        const val CMD_REPLACE_NOZZLE = 22 // 更换喷嘴

        // 1F 参数命令（byte[5]=0x1F，byte[6]=子功能码）
        const val SUB_SELF_CLEAN = 40      // 自清洁
        const val SUB_UV_DISINFECT = 33    // 紫外消毒
        const val SUB_NIGHT_LIGHT = 34     // 夜灯亮度
        const val SUB_FOOT_CONTROL = 36    // 脚感
        const val SUB_ATMOSPHERE = 51      // 氛围灯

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
    var waterTempLevel = 0        // 水温 0~5（常温/最低/偏低/标准/偏高/最高）
    var seatTempLevel = 0         // 座温 0~5
    var airTempLevel = 0          // 风温 0~3（常温/低/标准/高）
    var windSpeedLevel = 1        // 风速 1~5
    var hipwashWaterPressure = 1  // 臀洗水压 0~4
    var womanWaterPressure = 1    // 妇洗水压 0~4
    var hipwashNozzlePosition = 1 // 臀洗喷嘴位置 0~4
    var womanNozzlePosition = 1   // 妇洗喷嘴位置 0~4
    var wideWashLevel = 1         // 宽幅 1~5

    // 开关（默认关）
    var autoCoverSwitch = 0
    var gestureSwitch = 0
    var autoFlushSwitch = 0
    var nightLightSwitch = 0
    var smartPowerSave = 0
    var lightSensorSwitch = 0
    var autoDeodorization = 0

    var userId = 0
    var cleanModeId = 0
    var cleanTimeSec = 0   // 清洗时长(秒)，0=不限
    var dryTimeSec = 0     // 烘干时长(秒)，0=不限

    // ---------------- BLE 内部状态 ----------------
    private val bluetoothManager =
        context.getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
    private val bluetoothAdapter: BluetoothAdapter? = bluetoothManager.adapter

    private var gatt: BluetoothGatt? = null
    private var writeChar: BluetoothGattCharacteristic? = null
    private var notifyChar: BluetoothGattCharacteristic? = null
    private var callback: Callback? = null
    private var scanOnFound: ((BluetoothDevice, String, String, Int) -> Unit)? = null

    // ---------------- 权限 ----------------
    fun requiredPermissions(): Array<String> = if (Build.VERSION.SDK_INT >= 31) {
        arrayOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT)
    } else {
        arrayOf(Manifest.permission.ACCESS_FINE_LOCATION)
    }

    fun hasPermissions(): Boolean = requiredPermissions().all {
        context.checkSelfPermission(it) == PackageManager.PERMISSION_GRANTED
    }

    fun requestPermissions(activity: android.app.Activity, requestCode: Int) {
        if (!hasPermissions()) {
            activity.requestPermissions(requiredPermissions(), requestCode)
        }
    }

    // ---------------- 扫描（过滤 JOMOO 设备并解析 MAC / jmZtmxm） ----------------
    fun scan(onFound: (device: BluetoothDevice, mac: String, typeCode: String, rssi: Int) -> Unit) {
        this.scanOnFound = onFound
        bluetoothAdapter?.bluetoothLeScanner?.startScan(scanCallback)
    }

    fun stopScan() {
        bluetoothAdapter?.bluetoothLeScanner?.stopScan(scanCallback)
    }

    private val scanCallback = object : ScanCallback() {
        override fun onScanResult(callbackType: Int, result: ScanResult) {
            val record = result.scanRecord
            if (!isJomooDevice(result.device, record)) return
            val mac = getMac(result.device, record)
            val typeCode = getDeviceTypeCode(record)
            scanOnFound?.invoke(result.device, mac, typeCode, result.rssi)
        }
    }

    // ---------------- 连接 ----------------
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
            // 订阅通知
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

    // ---------------- 底层写入 ----------------
    private fun write(data: ByteArray) {
        writeChar?.let {
            it.writeType = BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE
            it.value = data
            gatt?.writeCharacteristic(it)
        }
    }

    // ---------------- 帧构建 ----------------
    private fun checksum(data: ByteArray): Int {
        var sum = 0
        for (i in 2 until data.size - 2) sum += data[i].toInt() and 0xFF
        return sum and 0xFF
    }

    /**
     * 构建 19 字节清洗功能帧（对应小程序 _startToiletFunction）
     */
    private fun buildCleanFrame(cmd: Int): ByteArray {
        val b = ByteArray(19)
        b[0] = 0xF3.toByte()
        b[1] = 0xF4.toByte()
        b[2] = 15 // 19 - 4
        b[3] = ADDR_PHONE.toByte()
        b[4] = ADDR_TOILET.toByte()
        b[5] = cmd.toByte()

        val isWoman = cmd == CMD_WOMAN_WASH || cmd == CMD_AUTO_WOMAN
        val isDry = cmd == CMD_DRY || cmd == CMD_DRY_MOVE

        // byte6：水温(3bit) 翻盖开关 手势 自动冲水 夜灯
        var b6 = (waterTempLevel and 0x07) shl 4
        b6 = b6 or ((autoCoverSwitch and 1) shl 3)
        b6 = b6 or ((gestureSwitch and 1) shl 2)
        b6 = b6 or ((autoFlushSwitch and 1) shl 1)
        b6 = b6 or (nightLightSwitch and 1)
        b[6] = b6.toByte()

        // byte7：节能 喷嘴位置(3bit) 座温(3bit)
        var b7 = (smartPowerSave and 1) shl 7
        val nozzle = if (isWoman) womanNozzlePosition else hipwashNozzlePosition
        b7 = b7 or ((nozzle and 0x07) shl 4)
        b7 = b7 or (seatTempLevel and 0x07)
        b[7] = b7.toByte()

        // byte8：光感 水压/风速(4bit) 风温
        var b8 = (lightSensorSwitch and 1) shl 7
        val press = when {
            isDry -> windSpeedLevel
            isWoman -> womanWaterPressure
            else -> hipwashWaterPressure
        }
        b8 = b8 or ((press and 0x0F) shl 4)
        b8 = b8 or (airTempLevel and 0x0F)
        b[8] = b8.toByte()

        // byte9：宽幅(4bit)
        b[9] = ((wideWashLevel and 0x0F) shl 4).toByte()

        b[10] = 0

        // byte11：风速(4bit)
        b[11] = ((windSpeedLevel and 0x0F) shl 4).toByte()

        // byte12~15：清洗/烘干时长
        b[12] = (cleanTimeSec % 256).toByte()
        b[13] = (cleanTimeSec / 256).toByte()
        b[14] = (dryTimeSec % 256).toByte()
        b[15] = (dryTimeSec / 256).toByte()

        // byte16：模式ID + 用户ID
        b[16] = ((cleanModeId and 0x0F) or ((userId and 0x0F) shl 4)).toByte()

        b[17] = checksum(b).toByte()
        b[18] = 0xFC.toByte()
        return b
    }

    /**
     * 构建 10 字节 1F 参数帧（对应小程序 _set1FAction）
     */
    private fun buildSet1F(subCode: Int, value: Int): ByteArray {
        val b = ByteArray(10)
        b[0] = 0xF3.toByte()
        b[1] = 0xF4.toByte()
        b[2] = 6 // 10 - 4
        b[3] = ADDR_PHONE.toByte()
        b[4] = ADDR_TOILET.toByte()
        b[5] = 0x1F.toByte()
        b[6] = subCode.toByte()
        b[7] = value.toByte()
        b[8] = checksum(b).toByte()
        b[9] = 0xFC.toByte()
        return b
    }

    // ---------------- 控制功能 ----------------
    /** 停止当前清洗/烘干 */
    fun stop() = write(buildCleanFrame(CMD_STOP))

    /** 臀洗 */
    fun hipWash() = write(buildCleanFrame(CMD_HIP_WASH))

    /** 妇洗 */
    fun womanWash() = write(buildCleanFrame(CMD_WOMAN_WASH))

    /** 自动臀洗（落座自动） */
    fun autoHipWash() = write(buildCleanFrame(CMD_AUTO_HIP))

    /** 自动妇洗 */
    fun autoWomanWash() = write(buildCleanFrame(CMD_AUTO_WOMAN))

    /** 暖风烘干 */
    fun dry() = write(buildCleanFrame(CMD_DRY))

    /** 暖风移动 */
    fun dryMove() = write(buildCleanFrame(CMD_DRY_MOVE))

    /** 助便洗 */
    fun defecateWash() = write(buildCleanFrame(CMD_DEFECATE))

    /** 强弱按摩 */
    fun massage() = write(buildCleanFrame(CMD_MASSAGE))

    /** 喷嘴清洁 */
    fun nozzleClean() = write(buildCleanFrame(CMD_NOZZLE_CLEAN))

    /** 更换喷嘴 */
    fun replaceNozzle() = write(buildCleanFrame(CMD_REPLACE_NOZZLE))

    /** 大冲水 */
    fun flushLarge() = write(buildCleanFrame(CMD_FLUSH_LARGE))

    /** 小冲水 */
    fun flushSmall() = write(buildCleanFrame(CMD_FLUSH_SMALL))

    /** 除臭 */
    fun deodorize() = write(buildCleanFrame(CMD_DEODORIZE))

    /** 开盖 */
    fun openCover() = write(buildCleanFrame(CMD_COVER_OPEN))

    /** 关盖 */
    fun closeCover() = write(buildCleanFrame(CMD_COVER_CLOSE))

    /** 开圈(座圈) */
    fun openRing() = write(buildCleanFrame(CMD_RING_OPEN))

    /** 发泡（对应 startBubble，命令字 0x1F 0x20 + 0x01） */
    fun bubble() {
        val b = ByteArray(10)
        b[0] = 0xF3.toByte()
        b[1] = 0xF4.toByte()
        b[2] = 6
        b[3] = ADDR_PHONE.toByte()
        b[4] = ADDR_TOILET.toByte()
        b[5] = 0x1F.toByte()
        b[6] = 0x20.toByte()
        b[7] = 0x01
        b[8] = checksum(b).toByte()
        b[9] = 0xFC.toByte()
        write(b)
    }

    /** 自清洁开/关（1F 帧，子功能码 40，开启时 value bit7=1） */
    fun selfClean(enable: Boolean) {
        if (enable) {
            write(buildSet1F(SUB_SELF_CLEAN, 0x80))
        } else {
            stop()
        }
    }

    /** 紫外水消毒开/关（1F 帧，子功能码 33，开=64 关=32） */
    fun uvDisinfect(enable: Boolean) {
        write(buildSet1F(SUB_UV_DISINFECT, if (enable) 0x40 else 0x20))
    }

    /** 夜灯亮度 0~2（1F 帧，子功能码 34） */
    fun nightLightBrightness(level: Int) {
        write(buildSet1F(SUB_NIGHT_LIGHT, level))
    }

    /** 脚感开/关（1F 帧，子功能码 36，开=1 关=2） */
    fun footControl(enable: Boolean) {
        write(buildSet1F(SUB_FOOT_CONTROL, if (enable) 0x01 else 0x02))
    }

    /** 氛围灯开/关（1F 帧，子功能码 51，开=0x20 关=0x10） */
    fun atmosphereLight(enable: Boolean) {
        write(buildSet1F(SUB_ATMOSPHERE, if (enable) 0x20 else 0x10))
    }

    /** 修改参数后统一重新下发（走参数设置帧 25） */
    fun applySettings() = write(buildCleanFrame(25))

    // ---------------- 状态解析 ----------------
    /** 状态变化回调（解析完成后触发） */
    var onStatusChanged: ((Status) -> Unit)? = null

    /** 解析出的设备状态 */
    data class Status(
        var toiletMode: Int = 0,          // CleanMode 值（101臀洗/102妇洗/103暖风/104助便/105自动臀洗/106自动妇洗/107喷嘴清洁/108更换喷嘴）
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

    /** 收到上行帧（0xF3 0xF4 开头、0xFC 结尾）后调用 */
    fun parseNotify(data: ByteArray) {
        if (data.size < 7) return
        if ((data[0].toInt() and 0xFF) != 0xF3 || (data[1].toInt() and 0xFF) != 0xF4) return
        var sum = 0
        for (i in 2 until data.size - 2) sum += data[i].toInt() and 0xFF
        if ((sum and 0xFF) != (data[data.size - 2].toInt() and 0xFF)) return
        when (data[5].toInt() and 0xFF) {
            0xE2 -> dealWithE2(data)
            0xE9 -> dealWithE9(data)
            0xFA -> dealWithFA(data)
            0xEA -> dealWithEA(data)
            0xC2 -> dealWithC2(data)
            0xE7 -> dealWithE7(data)
            0xED -> dealWithED(data)
        }
    }

    /** 0xE2 设置回读：水温/座温/水压/喷嘴位置/风温等 */
    private fun dealWithE2(data: ByteArray) {
        val b6 = data[6].toInt() and 0xFF
        waterTempLevel = bits(b6, 4, 3)
        autoCoverSwitch = bit(b6, 3)
        gestureSwitch = bit(b6, 2)
        autoFlushSwitch = bit(b6, 1)
        nightLightSwitch = bit(b6, 0)
        val b7 = data[7].toInt() and 0xFF
        hipwashNozzlePosition = bits(b7, 4, 3)
        seatTempLevel = b7 and 0x0F
        val b8 = data[8].toInt() and 0xFF
        lightSensorSwitch = bit(b8, 7)
        hipwashWaterPressure = bits(b8, 4, 3)
        airTempLevel = b8 and 0x07
        val b9 = data[9].toInt() and 0xFF
        womanWaterPressure = bits(b9, 4, 3)
        womanNozzlePosition = b9 and 0x07
        notifyStatus()
    }

    /** 0xE9 工作状态/故障上报 */
    private fun dealWithE9(data: ByteArray) {
        val b6 = data[6].toInt() and 0xFF
        status.deodorize = bit(b6, 5) == 1
        status.isOnSeat = bit(b6, 7) == 1
        status.coverOn = bit(b6, 3) == 1
        val b7 = data[7].toInt() and 0xFF
        val errs = mutableListOf<String>()
        if (bit(b7, 6) == 1 || bit(b7, 3) == 1) errs.add("流量异常")
        if (bit(b7, 5) == 1) errs.add("出水超温")
        if (bit(b7, 4) == 1) errs.add("进水超温")
        if (bit(b7, 2) == 1) errs.add("出水传感器故障")
        if (bit(b7, 0) == 1) errs.add("进水传感器故障")
        if (bit(b7, 7) == 1) errs.add("缺水")
        val b8 = data[8].toInt() and 0xFF
        if (bit(b8, 5) == 1) errs.add("座温过高")
        if (bit(b8, 1) == 1) errs.add("座温传感器故障")
        if (bit(b8, 0) == 1) errs.add("环温传感器故障")
        status.errors = errs

        val c = data[9].toInt() and 0xFF
        val b10 = if (data.size > 10) data[10].toInt() and 0xFF else 0
        val isAuto = bit(b10, 3) == 1
        var mode = 0
        var desc = "停止待机"
        when {
            c == 3 -> { mode = 107; desc = "喷嘴清洁" }
            c == 131 -> { mode = 108; desc = "更换喷嘴" }
            c == 16 || c == 144 -> { mode = 103; desc = "暖风" }
            bit(b10, 5) == 1 -> { mode = 104; desc = "助便洗" }
            bit(c, 5) == 1 -> { mode = if (isAuto) 105 else 101; desc = if (isAuto) "自动臀洗" else "臀洗" }
            bit(c, 6) == 1 -> { mode = if (isAuto) 106 else 102; desc = if (isAuto) "自动妇洗" else "妇洗" }
        }
        status.toiletMode = mode
        status.workStateDesc = desc
        notifyStatus()
    }

    /** 0xFA 状态上报（完整） */
    private fun dealWithFA(data: ByteArray) {
        val b6 = data[6].toInt() and 0xFF
        status.unblock = bit(b6, 7) == 1
        waterTempLevel = bits(b6, 4, 3)
        autoCoverSwitch = bit(b6, 3)
        autoFlushSwitch = bit(b6, 1)
        val b7 = data[7].toInt() and 0xFF
        smartPowerSave = bit(b7, 7)
        hipwashNozzlePosition = bits(b7, 4, 3)
        seatTempLevel = b7 and 0x07
        val b8 = data[8].toInt() and 0xFF
        lightSensorSwitch = bit(b8, 7)
        hipwashWaterPressure = bits(b8, 4, 3)
        airTempLevel = b8 and 0x07
        val b9 = data[9].toInt() and 0xFF
        womanWaterPressure = bits(b9, 4, 4)
        womanNozzlePosition = b9 and 0x0F
        if (data.size > 10) {
            val b10 = data[10].toInt() and 0xFF
            windSpeedLevel = bits(b10, 4, 3)
            status.flushLarge = bit(b10, 3) == 1
            status.flushSmall = bit(b10, 2) == 1
            autoDeodorization = bit(b10, 0)
        }
        if (data.size > 12) {
            status.bubble = bit(data[12].toInt() and 0xFF, 2) == 1
        }
        if (data.size > 13) {
            wideWashLevel = bits(data[13].toInt() and 0xFF, 0, 3).coerceAtLeast(1)
        }
        notifyStatus()
    }

    /** 0xEA 翻盖/座圈状态 */
    private fun dealWithEA(data: ByteArray) {
        val b6 = data[6].toInt() and 0xFF
        status.ringOn = bit(b6, 1) == 1
        status.coverOn = bit(b6, 3) == 1
        status.coverRun = bit(b6, 6) == 1
        status.ringRun = bit(b6, 5) == 1
        notifyStatus()
    }

    /** 0xC2 清洗/烘干倒计时 */
    private fun dealWithC2(data: ByteArray) {
        if (data.size > 10) {
            val lo = data[8].toInt() and 0xFF
            val hi = data[9].toInt() and 0xFF
            val remain = lo + 256 * hi
            status.remainTimeSec = if (remain <= 600) remain else 0
            val b10 = data[10].toInt() and 0xFF
            cleanModeId = b10 and 0x0F
            userId = (b10 shr 4) and 1
        }
        notifyStatus()
    }

    /** 0xE7 滤芯使用时长 */
    private fun dealWithE7(data: ByteArray) {
        if (data.size > 9) {
            val lo = data[8].toInt() and 0xFF
            val hi = data[9].toInt() and 0xFF
            val hours = (((0xC0 and hi) shr 6) shl 8) or lo
            val mins = hi and 0x3F
            val total = 60 * hours + mins
            status.filterLevel = ((100.0 * (13980 - total)) / 13980).coerceIn(0.0, 100.0)
        }
        notifyStatus()
    }

    /** 0xED 激活状态 */
    private fun dealWithED(data: ByteArray) {
        // data[7] = 1 已激活 / 0 未激活
        notifyStatus()
    }
}
