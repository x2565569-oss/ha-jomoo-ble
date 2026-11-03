'use strict';

(Object.defineProperty(exports, '__esModule', {
  value: !0,
}),
  (exports.default =
    exports.MOCK_SHOWER_DEVICE =
    exports.MOCK_MODE =
    exports.MOCK_BATH_HEATER_DEVICE =
      void 0));

var e,
  t = require('../../@babel/runtime/helpers/toConsumableArray'),
  r = require('../../@babel/runtime/helpers/objectSpread2'),
  n = require('../../@babel/runtime/helpers/regeneratorRuntime'),
  a = require('../../@babel/runtime/helpers/asyncToGenerator'),
  i = require('../../@babel/runtime/helpers/classCallCheck'),
  c = require('../../@babel/runtime/helpers/createClass'),
  o = require('../../@babel/runtime/helpers/get'),
  u = require('../../@babel/runtime/helpers/getPrototypeOf'),
  s = require('../../@babel/runtime/helpers/inherits'),
  l = require('../../@babel/runtime/helpers/createSuper'),
  m =
    (e = require('../bluetooth/BLEController.js')) && e.__esModule
      ? e
      : {
          default: e,
        },
  d = require('../bluetooth/xiaomu/apis.js');

var h = require('../eventBus.js'),
  f = require('./frameCodec.js'),
  C = require('../mock/switch.js').isMockOn();

exports.MOCK_MODE = C;

var p = {
  mac: 'AABBCCDD7776',
  typeCode: '777776',
  deviceId: 'mock-shower-deviceId',
  productName: '九牧智能淋浴器(777776)·模拟',
  model: 'x400',
  categoryId: 3,
  RSSI: -45,
};

exports.MOCK_SHOWER_DEVICE = p;

exports.MOCK_BATH_HEATER_DEVICE = {
  mac: 'AABBCCDD7778',
  typeCode: '777778',
  deviceId: 'mock-bathheater-deviceId',
  productName: '九牧智能浴霸(777778)·模拟',
  model: 'g8061a',
  categoryId: 2,
  RSSI: -50,
};

var k = !1;

var v = (function (e) {
  s(b, e);
  var m,
    v = l(b);
  function b() {
    var e;
    i(this, b);
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
    return (
      ((e = v.call.apply(v, [this].concat(r))).role = ''),
      (e.dataLogCallback = null),
      (e._prepared = !1),
      (e._mockReplyTimers = []),
      (e._ackWaiters = []),
      e
    );
  }
  return (
    c(
      b,
      [
        {
          key: 'setDataLogCallback',
          value: function (e) {
            this.dataLogCallback = e;
          },
        },
        {
          key: '_emitLog',
          value: function (e, t, r) {
            this.dataLogCallback &&
              this.dataLogCallback({
                direction: e,
                frame: t,
                hex: f.toHex(t),
                parsed: r || null,
                role: this.role,
                mac: this.mac,
              });
          },
        },
        {
          key: 'startConnect',
          value: function (e, t) {
            var r = this;
            if (((this._prepared = !1), !C))
              return o(u(b.prototype), 'startConnect', this).call(this, e, t);
            (console.log('[MOCK] LinkController.startConnect mac =', this.mac),
              (this.connectCallBack = e),
              (this.msgValueChangeCallBack = t),
              setTimeout(function () {
                ((r.isConnected = !0),
                  r.connectCallBack && r.connectCallBack(!0, 'mock connected'),
                  r.onDeviceReady('mock-device-id'));
              }, 300));
          },
        },
        {
          key: '_doStartPrepareBle',
          value:
            ((m = a(
              n().mark(function e(t) {
                return n().wrap(
                  function (e) {
                    for (;;)
                      switch ((e.prev = e.next)) {
                        case 0:
                          if (!this._prepared) {
                            e.next = 2;
                            break;
                          }
                          return e.abrupt('return');

                        case 2:
                          return (
                            (this._prepared = !0),
                            k ||
                              ((k = !0),
                              wx.onBLECharacteristicValueChange(function (e) {
                                h.emit('bleValueChangeEvent', {
                                  value: e,
                                });
                              })),
                            (e.next = 6),
                            (0, d.prepareBleService)(t)
                          );

                        case 6:
                          ((this.onConnect = !1),
                            this.onConnectResult(!0, ''),
                            this.onDeviceReady(t));

                        case 9:
                        case 'end':
                          return e.stop();
                      }
                  },
                  e,
                  this
                );
              })
            )),
            function (e) {
              return m.apply(this, arguments);
            }),
        },
        {
          key: 'stopConnnect',
          value: function () {
            if (
              (this._flushAckWaiters(),
              this._mockReplyTimers.forEach(function (e) {
                return clearTimeout(e);
              }),
              (this._mockReplyTimers = []),
              !C)
            )
              return o(u(b.prototype), 'stopConnnect', this).call(this);
            ((this.isConnected = !1),
              console.log('[MOCK] LinkController.stopConnnect mac =', this.mac),
              h.emit('event', {
                mac: this.mac,
                connect: !1,
              }));
          },
        },
        {
          key: 'writeCommunicateCommand',
          value: function (e) {
            var t = this,
              r = e instanceof ArrayBuffer ? new Uint8Array(e) : e;
            if ((this._emitLog('send', r, f.parseFrame(r)), !C))
              return o(u(b.prototype), 'writeCommunicateCommand', this).call(
                this,
                e instanceof ArrayBuffer ? e : r.buffer
              );
            console.log('[MOCK] 0xFA 帧（未实际下发）=', f.toHex(r));
            var n = this._buildMockReply(r);
            n &&
              this._mockReplyTimers.push(
                setTimeout(function () {
                  return t._handleUplinkFrame(n);
                }, 120)
              );
          },
        },
        {
          key: 'writeAndWaitAck',
          value: function (e, t, r, n) {
            var a = this._waitAck(t, r, n);
            return (this.writeCommunicateCommand(e), a);
          },
        },
        {
          key: 'probeReady',
          value: function (e) {
            var t = f.build02();
            return this.writeAndWaitAck(
              t.buffer,
              {
                cmd: f.CMD.DEVICE_INFO_READ,
              },
              e
            );
          },
        },
        {
          key: 'sendEnableSceneAwait',
          value: function (e, t, r) {
            var n = f.build0F(e, t);
            return this.writeAndWaitAck(
              n.buffer,
              {
                cmd: f.CMD.ENABLE_SET,
                sceneId: e,
                enable: t ? 1 : 0,
              },
              r
            );
          },
        },
        {
          key: '_waitAck',
          value: function (e, t, n) {
            var a = this;
            return new Promise(function (i) {
              var c = r(
                r({}, e),
                {},
                {
                  owner: n,
                  done: !1,
                  timer: null,
                  settle: null,
                }
              );
              ((c.settle = function (e) {
                if (!c.done) {
                  ((c.done = !0), clearTimeout(c.timer));
                  var t = a._ackWaiters.indexOf(c);
                  (t >= 0 && a._ackWaiters.splice(t, 1), i(e));
                }
              }),
                (c.timer = setTimeout(function () {
                  return c.settle({
                    acked: !1,
                    ok: !1,
                    fields: null,
                  });
                }, t)),
                a._ackWaiters.push(c));
            });
          },
        },
        {
          key: '_dispatchAck',
          value: function (e) {
            if (e && e.valid && this._ackWaiters.length)
              if (e.checksumOk) {
                var t = e.fields || {},
                  r = this._ackWaiters.find(function (r) {
                    return !(
                      r.cmd !== e.cmd ||
                      (null != r.sceneId && t.sceneId !== r.sceneId) ||
                      (null != r.linkId && t.linkId !== r.linkId) ||
                      (null != r.enable && t.enable !== r.enable)
                    );
                  });
                r &&
                  r.settle({
                    acked: !0,
                    ok: void 0 === t.result || 1 === t.result,
                    fields: t,
                  });
              } else
                console.warn(
                  '[蓝牙接收]['
                    .concat(this.role, '|')
                    .concat(this.mac, '] 校验和不符，已忽略该应答：')
                    .concat(e.hex)
                );
          },
        },
        {
          key: '_flushAckWaiters',
          value: function (e) {
            this._ackWaiters
              .filter(function (t) {
                return void 0 === e || t.owner === e;
              })
              .forEach(function (e) {
                return e.settle({
                  acked: !1,
                  ok: !1,
                  fields: null,
                });
              });
          },
        },
        {
          key: 'onMsgValueChange',
          value: function (e) {
            (e.characteristicId || '').toUpperCase() === this.notifyComUUID.toUpperCase() &&
              this._handleUplinkFrame(new Uint8Array(e.value));
          },
        },
        {
          key: '_handleUplinkFrame',
          value: function (e) {
            var t = f.parseFrame(e);
            (console.log(
              '[蓝牙接收]['
                .concat(this.role, '|')
                .concat(this.mac, '] ')
                .concat(f.toHex(e), '  ')
                .concat((t && t.summary) || '')
            ),
              this._emitLog('recv', e, t),
              this._dispatchAck(t));
          },
        },
        {
          key: 'sendEnableScene',
          value: function (e, t) {
            var r = f.build0F(e, t);
            return (this.writeCommunicateCommand(r.buffer), r);
          },
        },
        {
          key: 'queryTrigger',
          value: function (e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 255,
              r = f.build0B(e, t);
            return (this.writeCommunicateCommand(r.buffer), r);
          },
        },
        {
          key: 'queryExec',
          value: function (e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 255,
              r = f.build0D(e, t);
            return (this.writeCommunicateCommand(r.buffer), r);
          },
        },
        {
          key: 'queryEnable',
          value: function (e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 255,
              r = f.build10(e, t);
            return (this.writeCommunicateCommand(r.buffer), r);
          },
        },
        {
          key: 'queryDeviceInfo',
          value: function () {
            var e = f.build02();
            return (this.writeCommunicateCommand(e.buffer), e);
          },
        },
        {
          key: '_buildMockReply',
          value: function (e) {
            var r = e[2];
            switch (r) {
              case f.CMD.DEVICE_INFO_READ:
                var n = f.barcodeToBytes(this.jmZtmxm || '000000');
                return f.buildFrame(r, [5, 1, 1].concat(t(n)));

              case f.CMD.TRIGGER_CONFIG:
                return f.buildFrame(r, [1, e[4], e[5]]);

              case f.CMD.TRIGGER_QUERY:
                var a = 255 === e[4] ? 1 : e[4];
                return f.buildFrame(r, [e[3], a, 1, 17, 1, 0, 0, 0]);

              case f.CMD.EXEC_CONFIG:
                return f.buildFrame(r, [1, e[4], e[5]]);

              case f.CMD.EXEC_QUERY:
                var i = 255 === e[4] ? 1 : e[4],
                  c = f.macToBytes(p.mac),
                  o = f.barcodeToBytes(p.typeCode);
                return f.buildFrame(r, [e[3], i, 3].concat(t(c), t(o), [1, 8, 6, 0, 0, 0, 0]));

              case f.CMD.ENABLE_SET:
                return f.buildFrame(r, [1, e[3], e[4], e[5]]);

              case f.CMD.ENABLE_QUERY:
                return f.buildFrame(r, [e[3], e[4], 1]);

              default:
                return null;
            }
          },
        },
      ],
      [
        {
          key: 'getInstance',
          value: function (e) {
            if (!this.instances.has(e)) {
              var t = new b();
              ((t.mac = e), this.instances.set(e, t));
            }
            return this.instances.get(e);
          },
        },
      ]
    ),
    b
  );
})(m.default);

v.instances = new Map();

var b = v;

exports.default = b;
