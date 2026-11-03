'use strict';

var e = {
    light: 0,
    nightLight: 0,
    strongWarm: 0,
    weakWarm: 0,
    wind: 0,
    ventilation: 0,
    dry: 0,
    airClean: 0,
    swing: 0,
    warmHouse: 0,
    aiClean: 0,
    customModeId: 0,
    ventilationRemain: 0,
    windRemain: 0,
    warmRemain: 0,
    dryRemain: 0,
    airCleanRemain: 0,
    modeRemain: 0,
    aiCleanRemain: 0,
  },
  t = Object.assign({}, e, {
    temp: 24,
    humidity: 60,
    odorConcentration: 35,
    lightBrightness: 100,
  }),
  a = [
    {
      at: 500,
      note: '已连接 · 待机',
      set: t,
    },
    {
      at: 2e3,
      note: '照明 · 亮度 80',
      set: {
        light: 1,
        nightLight: 0,
        lightBrightness: 80,
      },
    },
    {
      at: 4e3,
      note: '恒暖 · 升温到 34℃',
      set: {
        strongWarm: 1,
        weakWarm: 0,
        wind: 0,
        dry: 0,
        airClean: 0,
        warmRemain: 30,
      },
      ramp: {
        field: 'temp',
        to: 34,
        duration: 3e3,
      },
    },
    {
      at: 8e3,
      note: '换气与恒暖并存 · 换气档位 3',
      set: {
        ventilation: 1,
        wind: 0,
        dry: 0,
        reverseWindSpeedLevel: 3,
        ventilationRemain: 20,
      },
    },
    {
      at: 11e3,
      note: '除菌风（与换气互斥）· 档位 4 · 螺旋柔风',
      set: {
        wind: 1,
        ventilation: 0,
        strongWarm: 0,
        weakWarm: 0,
        warmHouse: 0,
        dry: 0,
        windSpeedLevel: 4,
        swing: 1,
        windRemain: 25,
        ventilationRemain: 0,
        warmRemain: 0,
      },
    },
    {
      at: 14e3,
      note: '智能干燥 · 湿度下降',
      set: {
        dry: 1,
        wind: 0,
        ventilation: 0,
        strongWarm: 0,
        weakWarm: 0,
        warmHouse: 0,
        swing: 0,
        windRemain: 0,
        dryRemain: 50,
        modeRemain: 50,
      },
      ramp: {
        field: 'humidity',
        to: 45,
        duration: 2500,
      },
    },
    {
      at: 17e3,
      note: '母婴沐浴 · 空气质量变差',
      set: {
        dry: 0,
        dryRemain: 0,
        customModeId: 2,
        modeRemain: 55,
        odorConcentration: 150,
      },
    },
    {
      at: 2e4,
      note: '复位 · 回到待机',
      set: t,
    },
  ],
  n = [
    {
      name: '待机',
      state: t,
    },
    {
      name: '照明',
      state: Object.assign({}, e, {
        light: 1,
        lightBrightness: 80,
      }),
    },
    {
      name: '恒暖',
      state: Object.assign({}, e, {
        strongWarm: 1,
        warmRemain: 30,
        temp: 32,
      }),
    },
    {
      name: '换气',
      state: Object.assign({}, e, {
        ventilation: 1,
        ventilationRemain: 20,
        reverseWindSpeedLevel: 3,
      }),
    },
    {
      name: '除菌风',
      state: Object.assign({}, e, {
        wind: 1,
        windRemain: 25,
        windSpeedLevel: 4,
        swing: 1,
      }),
    },
    {
      name: '智能干燥',
      state: Object.assign({}, e, {
        dry: 1,
        dryRemain: 50,
        modeRemain: 50,
      }),
    },
    {
      name: '男士沐浴',
      state: Object.assign({}, e, {
        customModeId: 1,
        modeRemain: 45,
      }),
    },
    {
      name: '母婴沐浴',
      state: Object.assign({}, e, {
        customModeId: 2,
        modeRemain: 55,
      }),
    },
    {
      name: '暖房中',
      state: Object.assign({}, e, {
        strongWarm: 1,
        warmHouse: 1,
        warmRemain: 30,
      }),
    },
    {
      name: 'AI 智净',
      state: Object.assign({}, e, {
        aiClean: 1,
        aiCleanRemain: 40,
      }),
    },
    {
      name: '空气差',
      state: {
        odorConcentration: 150,
      },
    },
  ];

module.exports = {
  FORCE_MOCK: null,
  STORAGE_KEY_MOCK_ON: 'JM_MOCK_ON',
  DEFAULT_SHOWER: {
    mac: 'AABBCCDD7776',
    jmZtmxm: '777776',
    deviceId: 'mock-shower-fc-deviceId',
    name: '九牧智能淋浴器(模拟)',
  },
  REPORT_INTERVAL_MS: 1e3,
  CONNECT_DELAY_MS: 300,
  SCENARIO: [
    {
      at: 500,
      note: '已连接 · 待机',
      set: {
        preDischarge: 0,
        shower: !1,
        temp: 25,
      },
    },
    {
      at: 2e3,
      note: '冷水预排 · 下出水',
      set: {
        preDischarge: 1,
        shower: !1,
        topSprayState: !1,
        downWaterState: !0,
        handShowerState: !1,
      },
      ramp: {
        field: 'temp',
        to: 38,
        duration: 4e3,
      },
    },
    {
      at: 6e3,
      note: '淋浴中 · 下出水（预排按钮此时置灰）',
      set: {
        preDischarge: 0,
        shower: !0,
        topSprayState: !1,
        downWaterState: !0,
      },
    },
    {
      at: 9e3,
      note: '告警条 · 水温过高',
      set: {
        temp: 46,
        waterTempHighEror: !0,
      },
    },
    {
      at: 12e3,
      note: '告警条 · 电池欠压',
      set: {
        waterTempHighEror: !1,
        batteryState: 2,
      },
    },
    {
      at: 15e3,
      note: '故障条 · 低压故障（故障压制告警）',
      set: {
        batteryState: 1,
      },
    },
    {
      at: 18e3,
      note: '复位 · 回到待机',
      set: {
        preDischarge: 0,
        shower: !1,
        temp: 25,
        batteryState: 0,
        topSprayState: !1,
        downWaterState: !1,
        handShowerState: !1,
        waterTempHighEror: !1,
        lackHotWaterError: !1,
        preDischargeError: !1,
      },
    },
  ],
  SCENARIO_DURATION_MS: 2e4,
  MOCK_SCENES: [
    {
      id: 4,
      enable: !0,
    },
  ],
  DEFAULT_BATHHEATER: {
    mac: 'AABBCCDD7778',
    jmZtmxm: '287408',
    deviceId: 'mock-bathheater-fc-deviceId',
  },
  BATHHEATER_REPLY_DELAY_MS: 100,
  BATHHEATER_REMAIN_TICK_MS: 6e4,
  BATHHEATER_ALL_OFF: e,
  BATHHEATER_IDLE: t,
  BATHHEATER_SCENARIO: a,
  BATHHEATER_SCENARIO_DURATION_MS: 22e3,
  BATHHEATER_PRESETS: n,
};
