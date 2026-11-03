'use strict';

var e = require('./config.js');

function n() {
  var e = '',
    n = 'mock-openid-777776';
  try {
    ((e = wx.getStorageSync('token') || ''),
      (n = wx.getStorageSync('openId') || 'mock-openid-777776'));
  } catch (e) {}
  return {
    token: e,
    openId: n,
  };
}

var t = null,
  o = null,
  r = null;

function c() {
  return (
    r ||
      (r = e.MOCK_SCENES.map(function (e) {
        return Object.assign({}, e);
      })),
    r
  );
}

module.exports = {
  install: function () {
    o ||
      ((t = require('../http/JomooCloudRequest.js')),
      (o = t.request),
      (t.request = function (e, t, u) {
        return '/customized/pub/authlogin' === e
          ? (console.log('[MOCK] 云端自动登录（未实际请求，不伪造 token）'),
            Promise.resolve({
              code: 200,
              data: n(),
            }))
          : '/sceneForWechat/getSceneInfo' === e
            ? (console.log('[MOCK] 查询场景联动态（未实际请求）', t),
              Promise.resolve({
                code: 200,
                data: {
                  rtn: 1,
                  scenes: c().map(function (e) {
                    return Object.assign({}, e);
                  }),
                },
              }))
            : '/sceneForWechat/saveSceneInfo' === e
              ? (console.log('[MOCK] 保存场景联动态（未实际请求）', t),
                (r = ((t && t.scenes) || [])
                  .filter(function (e) {
                    return e && null != e.id;
                  })
                  .map(function (e) {
                    return JSON.parse(JSON.stringify(e));
                  })),
                Promise.resolve({
                  code: 200,
                  data: {},
                }))
              : o.call(this, e, t, u);
      }));
  },
  uninstall: function () {
    o && ((t.request = o), (o = null));
  },
  setSceneEnable: function (e, n) {
    var t = c(),
      o = t.find(function (n) {
        return n.id === e;
      });
    o
      ? (o.enable = !!n)
      : t.push({
          id: e,
          enable: !!n,
        });
  },
  currentScenes: c,
};
