'use strict';

var e = require('../eventBus.js'),
  n = require('./config.js'),
  t = require('./BathHeaterVirtualDevice.js'),
  o = require('../link/frameCodec.js').toHex,
  c = new Map(),
  i = null;

function r() {
  return (i || (i = new t()), i);
}

function s(n, t) {
  e.emit('bleValueChangeEvent', {
    value: {
      deviceId: n.deviceId,
      serviceId: n.serviceUUID,
      characteristicId: n.notifyUUID,
      value: t,
    },
  });
}

module.exports = {
  install: function (e) {
    if (e && !c.has(e)) {
      var t = {
        startConnect: e.startConnect,
        stopConnnect: e.stopConnnect,
        writeCommand: e.writeCommand,
        getBLEVersionInfo: e.getBLEVersionInfo,
        connectTimer: null,
      };
      c.set(e, t);
      var i = r();
      (i.setDeviceInfo(e.deviceInfo),
        (e.startConnect = function (e, o) {
          var c = this;
          (console.log('[MOCK] 浴霸模拟连接 mac =', this.mac),
            (this.connectCallBack = e),
            (this.msgValueChangeCallBack = o),
            (this.deviceId = n.DEFAULT_BATHHEATER.deviceId),
            clearTimeout(t.connectTimer),
            (t.connectTimer = setTimeout(function () {
              ((t.connectTimer = null),
                (c.isConnected = !0),
                (c.onConnect = !1),
                c.onConnectResult(!0, ''),
                c.onDeviceReady(c.deviceId),
                i.start(function (e) {
                  return s(c, e);
                }));
            }, n.CONNECT_DELAY_MS)));
        }),
        (e.stopConnnect = function () {
          (console.log('[MOCK] 浴霸模拟断开 mac =', this.mac),
            clearTimeout(t.connectTimer),
            (t.connectTimer = null),
            i.stop(),
            (this.isConnected = !1));
        }),
        (e.writeCommand = function (e) {
          (console.log('[MOCK] 浴霸下发指令（未实际写入蓝牙）=', o(new Uint8Array(e))),
            i.handleCommand(e));
        }),
        (e.getBLEVersionInfo = function () {
          console.log('[MOCK] 跳过浴霸版本号读取（模拟器无法读特征值）');
        }));
    }
  },
  uninstall: function (e) {
    ((e ? [e] : Array.from(c.keys())).forEach(function (e) {
      var n = c.get(e);
      n &&
        (clearTimeout(n.connectTimer),
        (e.startConnect = n.startConnect),
        (e.stopConnnect = n.stopConnnect),
        (e.writeCommand = n.writeCommand),
        (e.getBLEVersionInfo = n.getBLEVersionInfo),
        c.delete(e));
    }),
      i && i.stop());
  },
  isInstalled: function (e) {
    return c.has(e);
  },
  getVirtualDevice: r,
  simulateDisconnect: function () {
    var n = Array.from(c.keys()).find(function (e) {
      return e.isConnected;
    });
    return (
      !!n &&
      (r().stop(),
      n.onConnectResult(!1, ''),
      (n.isConnected = !1),
      e.emit('event', {
        mac: n.mac,
        connect: !1,
      }),
      !0)
    );
  },
  feedFrame: s,
};
