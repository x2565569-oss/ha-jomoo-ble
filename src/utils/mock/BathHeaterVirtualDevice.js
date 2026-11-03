'use strict';

var e = require('../../@babel/runtime/helpers/defineProperty'),
  n = require('../../@babel/runtime/helpers/slicedToArray'),
  i = require('../../@babel/runtime/helpers/classCallCheck'),
  t = require('../../@babel/runtime/helpers/createClass'),
  r = require('./bathheaterForge.js'),
  a = require('./config.js'),
  s = {
    warmTemp: 42,
    isTempHumidityBalanceOn: !1,
    isDryDeHumidifyOn: !0,
    action: 3,
    actionTime: 30,
  },
  o = {
    warmTemp: 42,
    isTempHumidityBalanceOn: !1,
    isDryDeHumidifyOn: !0,
    action: 3,
    actionTime: 40,
  },
  u = {
    isRapidVentilation: !0,
    warmTemp: 42,
    warmTime: 45,
    isColdDrying: !0,
  },
  l = [
    {
      type: 0,
      startHour: 18,
      startMinute: 0,
      endHour: 6,
      endMinute: 0,
    },
    {
      type: 1,
      startHour: 6,
      startMinute: 0,
      endHour: 22,
      endMinute: 0,
    },
    {
      type: 3,
      startHour: 18,
      startMinute: 0,
      endHour: 6,
      endMinute: 0,
    },
  ],
  m = {
    0: ['autoDeodorEnable'],
    1: ['autoDehumidifyEnable'],
    4: ['personSenseEnable', 'personLightEnable'],
    6: ['nightLightTimeEnable'],
    7: ['personDeodorEnable'],
    8: ['personVentilationEnable'],
    9: ['personShutdownEnable'],
    10: ['personVoiceWakeFreeEnable'],
    11: ['holidayMode'],
  },
  d = {
    0: 'warmMaxTime',
    1: 'ventilationMaxTime',
    2: 'windMaxTime',
    7: 'delayLightOffTime',
  },
  c = [
    'personSenseEnable',
    'nightLightTimeEnable',
    'beeperOn',
    'autoDeodorEnable',
    'autoDehumidifyEnable',
    'offlineVoiceSwitch',
    'personShutdownEnable',
    'aiCleanEnable',
    'holidayMode',
    'personLightEnable',
    'personDeodorEnable',
    'personVentilationEnable',
    'personVoiceWakeFreeEnable',
    'aimTemp',
    'lightBrightness',
    'autoDehumidifyThreshold',
    'ventilationMaxTime',
    'windMaxTime',
    'warmMaxTime',
    'delayLightOffTime',
    'autoDeodorThreshold',
    'senseDistance',
  ],
  h = [
    {
      remain: 'ventilationRemain',
      running: function (e) {
        return e.ventilation;
      },
      off: {
        ventilation: 0,
      },
    },
    {
      remain: 'windRemain',
      running: function (e) {
        return e.wind;
      },
      off: {
        wind: 0,
      },
    },
    {
      remain: 'warmRemain',
      running: function (e) {
        return e.strongWarm || e.weakWarm;
      },
      off: {
        strongWarm: 0,
        weakWarm: 0,
      },
    },
    {
      remain: 'dryRemain',
      running: function (e) {
        return e.dry;
      },
      off: {
        dry: 0,
      },
    },
    {
      remain: 'modeRemain',
      running: function (e) {
        return e.dry || e.customModeId;
      },
      off: {
        dry: 0,
        customModeId: 0,
      },
    },
    {
      remain: 'airCleanRemain',
      running: function (e) {
        return e.airClean;
      },
      off: {
        airClean: 0,
      },
    },
    {
      remain: 'aiCleanRemain',
      running: function (e) {
        return e.aiClean;
      },
      off: {
        aiClean: 0,
      },
    },
  ],
  f = function (e) {
    return e ? 1 : 0;
  };

function b() {
  return Object.assign({}, a.BATHHEATER_IDLE, {
    windSpeedLevel: 1,
    reverseWindSpeedLevel: 1,
    disableWindSpeedLevel: 0,
    odorLevel: 0,
    personSenseEnable: 1,
    nightLightTimeEnable: 1,
    beeperOn: 1,
    autoDeodorEnable: 0,
    autoDehumidifyEnable: 0,
    offlineVoiceSwitch: 0,
    personShutdownEnable: 0,
    aiCleanEnable: 0,
    holidayMode: 0,
    personLightEnable: 0,
    personDeodorEnable: 0,
    personVentilationEnable: 0,
    personVoiceWakeFreeEnable: 0,
    aimTemp: 42,
    autoDehumidifyThreshold: 60,
    ventilationMaxTime: 120,
    windMaxTime: 120,
    warmMaxTime: 120,
    delayLightOffTime: 30,
    autoDeodorThreshold: 200,
    senseDistance: 100,
  });
}

var p = (function () {
  function p() {
    (i(this, p),
      (this.state = b()),
      (this.deviceInfo = {}),
      (this._running = !1),
      (this._timer = null),
      (this._remainTimer = null),
      (this._replyTimers = []),
      (this._onFrame = null),
      (this.lastFrame = null),
      (this.onControl = null));
  }
  return (
    t(p, [
      {
        key: 'setDeviceInfo',
        value: function (e) {
          this.deviceInfo = e || {};
        },
      },
      {
        key: 'setState',
        value: function (e) {
          e &&
            (Object.assign(this.state, e),
            this.report(),
            Object.keys(e).some(function (e) {
              return c.indexOf(e) >= 0;
            }) && this._emit(r.build31(this.state)));
        },
      },
      {
        key: 'getState',
        value: function () {
          return Object.assign({}, this.state);
        },
      },
      {
        key: 'reset',
        value: function () {
          ((this.state = b()), this.report(), this._emit(r.build31(this.state)));
        },
      },
      {
        key: 'report',
        value: function () {
          var e = r.build30(this.state);
          return ((this.lastFrame = e), this._emit(e), e);
        },
      },
      {
        key: 'start',
        value: function (e) {
          var n = this;
          (this.stop(),
            (this._onFrame = e),
            (this._running = !0),
            this.report(),
            (this._timer = setInterval(function () {
              return n.report();
            }, a.REPORT_INTERVAL_MS)),
            (this._remainTimer = setInterval(function () {
              return n._tickRemain();
            }, a.BATHHEATER_REMAIN_TICK_MS)));
        },
      },
      {
        key: 'stop',
        value: function () {
          ((this._running = !1),
            clearInterval(this._timer),
            clearInterval(this._remainTimer),
            (this._timer = null),
            (this._remainTimer = null),
            this._replyTimers.forEach(function (e) {
              return clearTimeout(e);
            }),
            (this._replyTimers = []));
        },
      },
      {
        key: 'dryMaxTime',
        value: function () {
          return (
            u.warmTime + (u.isRapidVentilation ? 5 : 0) + (this.deviceInfo.hasColdDrying ? 5 : 0)
          );
        },
      },
      {
        key: 'modeMaxTime',
        value: function (e) {
          var n = 1 === e ? s : o;
          return n.actionTime + (n.isDryDeHumidifyOn ? 15 : 0);
        },
      },
      {
        key: 'handleCommand',
        value: function (i) {
          var t = this,
            a = r.parseCommand(i);
          if (!a || a.dst !== r.ADDR_BATH) return !1;
          var c = n(a.params, 3),
            h = c[0],
            b = c[1],
            p = c[2],
            y = this.state,
            T = this.deviceInfo,
            v = null,
            g = [
              function () {
                return r.build30(t.state);
              },
            ];
          switch (a.cmd) {
            case 17:
              g = [
                0 === h
                  ? function () {
                      return r.build31(t.state);
                    }
                  : function () {
                      return r.build30(t.state);
                    },
              ];
              break;

            case 68:
              v = {
                light: f(h),
                nightLight: 0,
              };
              break;

            case 51:
              v = {
                nightLight: f(h),
                light: 0,
              };
              break;

            case 52:
              v = {
                strongWarm: 2 === h ? 1 : 0,
                weakWarm: 1 === h ? 1 : 0,
                dry: 0,
                wind: 0,
                airClean: 0,
                warmRemain: y.warmMaxTime,
              };
              break;

            case 54:
              var k = f(h);
              ((v = {
                wind: k,
                dry: 0,
                weakWarm: 0,
                strongWarm: 0,
                airClean: 0,
                windRemain: y.windMaxTime,
              }),
                k && T.ventilateOrWind && (v.ventilation = 0));
              break;

            case 53:
              var w = f(h);
              ((v = {
                ventilation: w,
                dry: 0,
                airClean: 0,
                ventilationRemain: y.ventilationMaxTime,
              }),
                w && T.ventilateOrWind && (v.wind = 0));
              break;

            case 56:
              v = {
                dry: f(h),
                weakWarm: 0,
                strongWarm: 0,
                ventilation: 0,
                wind: 0,
                dryRemain: this.dryMaxTime(),
                modeRemain: this.dryMaxTime(),
              };
              break;

            case 75:
              if (0 !== h) {
                ((g = []),
                  console.log('[MOCK] 浴霸指令未应答 cmd=0x4B 01（修改定制参数超出模拟范围）'));
                break;
              }
              var E = 1 === b || 2 === b ? b : 0,
                _ = E || y.customModeId;
              ((v = {
                customModeId: E,
                airClean: 0,
              }),
                (1 !== _ && 2 !== _) || (v.modeRemain = this.modeMaxTime(_)));
              break;

            case 64:
              v = {
                swing: 3 & (h || 0),
              };
              break;

            case 59:
              v =
                0 === h
                  ? {
                      windSpeedLevel: b,
                    }
                  : {
                      reverseWindSpeedLevel: b,
                    };
              break;

            case 50:
              v =
                0 === h
                  ? {
                      strongWarm: 1,
                      weakWarm: 0,
                      wind: 0,
                      dry: 0,
                      ventilation: 0,
                      warmRemain: y.warmMaxTime,
                    }
                  : {
                      strongWarm: 0,
                      weakWarm: 0,
                      wind: 0,
                      dry: 0,
                      ventilation: 0,
                    };
              break;

            case 65:
              ((v = {
                lightBrightness: b,
              }),
                g.push(function () {
                  return r.build31(t.state);
                }));
              break;

            case 61:
              ((v = {
                aimTemp: h,
              }),
                (g = [
                  function () {
                    return r.build31(t.state);
                  },
                ]));
              break;

            case 60:
              (d[h] && (v = e({}, d[h], b)),
                (g = [
                  function () {
                    return r.build31(t.state);
                  },
                ]));
              break;

            case 69:
              var M = m[h];
              (M &&
                ((v = {}),
                M.forEach(function (e) {
                  v[e] = f(b);
                }),
                7 === h && b && (v.personVentilationEnable = 0),
                8 === h && b && (v.personDeodorEnable = 0)),
                (g = [
                  function () {
                    return r.build31(t.state);
                  },
                ]));
              break;

            case 70:
              ((v = {
                autoDehumidifyThreshold: h,
              }),
                (g = [
                  function () {
                    return r.build31(t.state);
                  },
                ]));
              break;

            case 74:
              ((v = {
                autoDeodorThreshold: ((b || 0) << 8) | (h || 0),
              }),
                (g = [
                  function () {
                    return r.build31(t.state);
                  },
                ]));
              break;

            case 114:
              (1 === h &&
                5 === b &&
                (v = {
                  beeperOn: f(p),
                }),
                0 === h &&
                  9 === b &&
                  (v = {
                    offlineVoiceSwitch: f(p),
                  }),
                (g = [
                  function () {
                    return r.build31(t.state);
                  },
                ]));
              break;

            case 137:
              ((v = {
                senseDistance: ((b || 0) << 8) | (h || 0),
              }),
                (g = [
                  function () {
                    return r.build89(t.state.senseDistance);
                  },
                ]));
              break;

            case 81:
              ((g = []),
                (1 !== h && 255 !== h) ||
                  g.push(function () {
                    return r.build51(1, s);
                  }),
                (2 !== h && 255 !== h) ||
                  g.push(function () {
                    return r.build51(2, o);
                  }));
              break;

            case 82:
              g = [
                function () {
                  return r.build52(
                    l.filter(function (e) {
                      return 255 === h || e.type === h;
                    })
                  );
                },
              ];
              break;

            case 83:
              g = [
                function () {
                  return r.build53(u);
                },
              ];
              break;

            case 79:
            default:
              ((g = []),
                console.log('[MOCK] 浴霸指令未应答 cmd=0x' + a.cmd.toString(16).toUpperCase()));
          }
          return (
            v &&
              (Object.assign(this.state, v),
              this._settleWarmHouse(),
              this.onControl && this.onControl(a.cmd)),
            this._replyLater(g),
            !0
          );
        },
      },
      {
        key: '_emit',
        value: function (e) {
          this._running && this._onFrame && this._onFrame(e);
        },
      },
      {
        key: '_replyLater',
        value: function (e) {
          var n = this;
          if (e.length) {
            var i = setTimeout(function () {
              ((n._replyTimers = n._replyTimers.filter(function (e) {
                return e !== i;
              })),
                e.forEach(function (e) {
                  var i = e();
                  (48 === new Uint8Array(i)[6] && (n.lastFrame = i), n._emit(i));
                }));
            }, a.BATHHEATER_REPLY_DELAY_MS);
            this._replyTimers.push(i);
          }
        },
      },
      {
        key: '_settleWarmHouse',
        value: function () {
          this.state.strongWarm || this.state.weakWarm || (this.state.warmHouse = 0);
        },
      },
      {
        key: '_tickRemain',
        value: function () {
          var e = this.state,
            n = {};
          (h.forEach(function (i) {
            var t = e[i.remain];
            i.running(e) && t > 0 && ((n[i.remain] = t - 1), 1 === t && Object.assign(n, i.off));
          }),
            Object.keys(n).length && (Object.assign(e, n), this._settleWarmHouse(), this.report()));
        },
      },
    ]),
    p
  );
})();

((module.exports = p), (module.exports.defaultState = b));
