'use strict';

var e,
  n = require('../tool/storageUtils'),
  t =
    (e = require('../../utils/debuglog.js')) && e.__esModule
      ? e
      : {
          default: e,
        };

function r(e) {
  var r = n.storage.get(e + 'sceneList', []);
  return (t.default.follow('获取本地默认的场景列表', e, r), r);
}

function i(e, t) {
  n.storage.set(e + 'sceneList', t);
}

var c = {};

function o(e) {
  var n = c[e];
  return {
    rev: n ? n.rev : 0,
    pendingIds: n ? Object.keys(n.pending) : [],
  };
}

module.exports = {
  getLocalDeviceScenes: r,
  updateLocalDeviceScenes: i,
  updateLocalDeviceScenesWithScene: function (e) {
    var n = [];
    ((e.links || []).forEach(function (e) {
      var t = e.trigger || {},
        r = e.exec || {},
        i = t.mac || '',
        c = r.mac || '';
      (i && -1 === n.indexOf(i) && n.push(i), c && -1 === n.indexOf(c) && n.push(c));
    }),
      n.forEach(function (n) {
        !(function (e, n) {
          var t = r(e),
            c = t.findIndex(function (e) {
              return e.id === n.id;
            });
          -1 !== c ? ((t[c] = n), i(e, t)) : (t.push(n), i(e, t));
        })(n, e);
      }));
  },
  getLocalScene: function (e, n) {
    var t = r(e);
    return 2 == n || 3 == n
      ? t.find(function (e) {
          return 2 === e.id || 3 === e.id;
        })
      : t.find(function (e) {
          return e.id === n;
        });
  },
  deleteScene: function (e) {
    var n = [];
    (t.default.follow('删除场景', e),
      (e.links || []).forEach(function (e) {
        var t = e.trigger || {},
          r = e.exec || {},
          i = t.mac || '',
          c = r.mac || '';
        (i && -1 === n.indexOf(i) && n.push(i), c && -1 === n.indexOf(c) && n.push(c));
      }),
      n.forEach(function (n) {
        t.default.follow('删除场景', e, '涉及设备', n);
        var c = r(n),
          o = c.findIndex(function (n) {
            return n.id === e.id;
          });
        -1 !== o
          ? (c.splice(o, 1),
            i(n, c),
            t.default.follow('删除场景', e, '涉及设备', n, '场景删除成功'),
            t.default.follow('删除场景', e, '涉及设备', n, '场景删除后', c))
          : t.default.follow('删除场景', e, '涉及设备', n, '场景不存在');
      }));
  },
  markSceneUnsynced: function (e, n) {
    var t =
      c[e] ||
      (c[e] = {
        rev: 0,
        pending: {},
      });
    return ((t.rev += 1), (t.pending[n] = t.rev), t.rev);
  },
  markSceneSynced: function (e, n, t) {
    var r = c[e];
    r && n in r.pending && ((void 0 !== t && r.pending[n] !== t) || delete r.pending[n]);
  },
  snapshotSceneSync: o,
  applyCloudScenes: function (e, n, c) {
    var u = o(e);
    if (u.rev !== c.rev)
      return (t.default.follow('读取期间本地场景有改动，丢弃这次云端结果', e), null);
    var f = c.pendingIds.concat(u.pendingIds),
      d = function (e) {
        return (
          !!e &&
          f.some(function (n) {
            return n == e.id;
          })
        );
      },
      a = n
        .filter(function (e) {
          return !d(e);
        })
        .concat(r(e).filter(d));
    return (f.length && t.default.follow('未同步到云端的场景以本地为准', e, f), i(e, a), a);
  },
};
