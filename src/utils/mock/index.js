'use strict';

var e = require('./switch.js'),
  t = require('./config.js'),
  n = require('./permissionBridge.js'),
  r = require('./bleBridge.js'),
  i = require('./bathheaterBridge.js'),
  a = require('./httpMock.js'),
  l = require('./linkBridge.js'),
  u = require('./scenario.js'),
  c = null,
  o = null,
  s = null;

function m() {
  return e.isMockOn();
}

function h(t, r) {
  var i = t || {};
  return (
    e.applyUrlOption(i),
    m()
      ? (i.mac || (i.mac = r.device.mac),
        i.jmZtmxm || (i.jmZtmxm = r.device.jmZtmxm),
        n.install(),
        r.installHttp && a.install(),
        console.log('[MOCK] ' + r.label + '已启用模拟数据，依据：' + e.reason()),
        i)
      : i
  );
}

function p(e) {
  return String(e) === t.DEFAULT_BATHHEATER.jmZtmxm;
}

module.exports = {
  isMockOn: m,
  reason: e.reason,
  setPanelOverride: e.setPanelOverride,
  clearPanelOverride: e.clearPanelOverride,
  prepareShowerIndex: function (e) {
    return h(e, {
      label: '淋浴器主页',
      device: t.DEFAULT_SHOWER,
      installHttp: !0,
    });
  },
  attachShowerDevice: function (e) {
    if (m() && e) {
      (r.install(e), (s = 'shower'));
      var t = r.getVirtualDevice();
      (c || (c = new u(t)), c.play());
    }
  },
  detachShowerDevice: function (e) {
    m() &&
      (c && c.pause(),
      e && 'function' == typeof e.stopConnnect && e.stopConnnect(),
      r.uninstall(e),
      'shower' === s && (s = null));
  },
  prepareBathlink: function (e, t) {
    var n = l.deviceForCategory(null == t ? 3 : t);
    return h(e, {
      label: '沐浴模式联动页',
      device: {
        mac: n.mac,
        jmZtmxm: n.typeCode,
      },
      installHttp: !1,
    });
  },
  prepareBathHeaterIndex: function (e) {
    return e && e.jmZtmxm && !p(e.jmZtmxm)
      ? e
      : h(e, {
          label: 'G8061A 浴霸主页',
          device: t.DEFAULT_BATHHEATER,
          installHttp: !0,
        });
  },
  attachBathHeaterDevice: function (e) {
    if (m() && e && p(e.jmZtmxm)) {
      (i.install(e), (s = 'bathheater'));
      var n = i.getVirtualDevice();
      (o || (o = new u(n, t.BATHHEATER_SCENARIO, t.BATHHEATER_SCENARIO_DURATION_MS)),
        (n.onControl = function () {
          return o && o.pause();
        }),
        o.play());
    }
  },
  detachBathHeaterDevice: function (e) {
    m() &&
      i.isInstalled(e) &&
      (o && o.pause(), e.stopConnnect(), i.uninstall(e), 'bathheater' === s && (s = null));
  },
  simulateBathHeaterDisconnect: function () {
    return !!m() && (o && o.pause(), i.simulateDisconnect());
  },
  isBathHeaterActive: function () {
    return 'bathheater' === s;
  },
  shutdown: function () {
    (c && (c.destroy(), (c = null)),
      o && (o.destroy(), (o = null)),
      r.uninstall(),
      i.uninstall(),
      (s = null),
      a.uninstall(),
      n.uninstall());
  },
  getVirtualDevice: function () {
    return 'bathheater' === s ? i.getVirtualDevice() : r.getVirtualDevice();
  },
  getScenario: function () {
    return 'bathheater' === s ? o : c;
  },
  linkBridge: l,
  httpMock: a,
  permissionBridge: n,
  config: t,
};
