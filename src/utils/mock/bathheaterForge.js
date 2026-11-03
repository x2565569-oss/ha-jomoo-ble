'use strict';

var e = require('../../@babel/runtime/helpers/slicedToArray'),
  n = 252,
  r = 1,
  i = 2;

function a(e, n) {
  return (e ? 1 : 0) << n;
}

function t(e) {
  var r = Math.max(0, Math.min(255, Math.round(Number(e) || 0)));
  return r === n ? n - 1 : r;
}

function o(e) {
  var r = Math.max(0, Math.min(65535, Math.round(Number(e) || 0)));
  return (
    (255 & r) === n && (r -= 1),
    ((r >> 8) & 255) === n && (r -= 256),
    [255 & r, (r >> 8) & 255]
  );
}

function u(e) {
  return Math.max(0, Math.min(5, Number(e) || 0));
}

function l(e) {
  for (var n = 0, r = 2; r < e.length - 1; r++) n += e[r];
  return 255 & n;
}

function m(e, a) {
  var t = [n, 0, 64, i, r, 0, e].concat(a, [n]),
    o = l(t);
  return (
    o === n && (t.splice(t.length - 1, 0, 1), (o = l(t))),
    (t[1] = o),
    new Uint8Array(t).buffer
  );
}

module.exports = {
  ADDR_BATH: i,
  safeByte: t,
  safeWord: o,
  checksum: l,
  buildFrame: m,
  build30: function (n) {
    var r = new Array(26).fill(0);
    ((r[2] = a(n.warmHouse, 0)),
      (r[3] =
        a(n.light, 7) |
        a(n.nightLight, 6) |
        a(n.ventilation, 5) |
        a(n.wind, 4) |
        a(n.dry, 3) |
        a(n.weakWarm, 1) |
        a(n.strongWarm, 0)),
      (r[4] = a(n.airClean, 7) | (u(n.windSpeedLevel) << 2) | (3 & (Number(n.swing) || 0))),
      (r[6] = a(n.disableWindSpeedLevel, 7) | a(n.aiClean, 5) | (u(n.reverseWindSpeedLevel) << 2)),
      (r[7] = t(n.customModeId)),
      (r[8] = t(n.temp)),
      (r[9] = t(n.humidity)),
      (r[10] = t(n.lightBrightness)),
      (r[11] = (15 & Math.max(0, Math.min(15, Number(n.odorLevel) || 0))) << 4),
      (r[12] = t(n.ventilationRemain)),
      (r[13] = t(n.windRemain)),
      (r[14] = t(n.warmRemain)),
      (r[15] = t(n.dryRemain)),
      (r[21] = t(n.airCleanRemain)),
      (r[22] = t(n.modeRemain)),
      (r[23] = t(n.aiCleanRemain)));
    var i = o(n.odorConcentration),
      l = e(i, 2),
      d = l[0],
      s = l[1];
    return ((r[24] = d), (r[25] = s), m(48, r));
  },
  build31: function (n) {
    var r = new Array(21).fill(0);
    ((r[0] =
      a(n.personSenseEnable, 7) |
      a(n.autoDeodorEnable, 4) |
      a(n.autoDehumidifyEnable, 3) |
      a(n.nightLightTimeEnable, 1) |
      a(n.beeperOn, 0)),
      (r[1] = a(n.offlineVoiceSwitch, 5) | a(n.personShutdownEnable, 4)),
      (r[2] =
        a(n.aiCleanEnable, 7) |
        a(n.holidayMode, 6) |
        a(n.personLightEnable, 5) |
        a(n.personDeodorEnable, 4) |
        a(n.personVentilationEnable && !n.personDeodorEnable, 3) |
        a(n.personVoiceWakeFreeEnable, 2)),
      (r[4] = t(n.aimTemp)),
      (r[5] = t(n.lightBrightness)),
      (r[6] = t(n.autoDehumidifyThreshold)),
      (r[8] = t(n.ventilationMaxTime)),
      (r[9] = t(n.windMaxTime)),
      (r[10] = t(n.warmMaxTime)),
      (r[16] = t(n.delayLightOffTime)));
    var i = o(n.autoDeodorThreshold),
      u = e(i, 2),
      l = u[0],
      d = u[1];
    ((r[17] = l), (r[18] = d));
    var s = o(n.senseDistance),
      h = e(s, 2),
      c = h[0],
      f = h[1];
    return ((r[19] = c), (r[20] = f), m(49, r));
  },
  build51: function (e, n) {
    return m(81, [
      e,
      t(n.warmTemp),
      a(n.isTempHumidityBalanceOn, 1) | a(n.isDryDeHumidifyOn, 0),
      0,
      t(n.action),
      t(n.actionTime),
    ]);
  },
  build52: function (e) {
    var n = [];
    return (
      e.forEach(function (e) {
        n.push(e.type, t(e.startHour), t(e.startMinute), t(e.endHour), t(e.endMinute));
      }),
      m(82, n)
    );
  },
  build53: function (e) {
    return m(83, [a(e.isRapidVentilation, 0), t(e.warmTemp), t(e.warmTime), a(e.isColdDrying, 0)]);
  },
  build89: function (e) {
    return m(137, o(e));
  },
  parseCommand: function (e) {
    var r = e instanceof ArrayBuffer ? new Uint8Array(e) : e;
    return !r || r.length < 8 || r[0] !== n || r[r.length - 1] !== n
      ? null
      : {
          dst: r[4],
          cmd: r[6],
          params: Array.prototype.slice.call(r, 7, r.length - 1),
        };
  },
};
