'use strict';

var e = require('../@babel/runtime/helpers/createForOfIteratorHelper'),
  n = function (e) {
    (console.log('---- showToast ----'),
      wx.showToast({
        title: e,
        icon: 'none',
        duration: 3e3,
      }));
  },
  o = function (e) {
    return (e = e.toString())[1] ? e : '0'.concat(e);
  };

module.exports = {
  formatTime: function (e) {
    var n = e.getFullYear(),
      t = e.getMonth() + 1,
      r = e.getDate(),
      i = e.getHours(),
      c = e.getMinutes(),
      a = e.getSeconds();
    return ''.concat([n, t, r].map(o).join('/'), ' ').concat([i, c, a].map(o).join(':'));
  },
  showToast: n,
  ensureNetwork: function (e) {
    var o = e || '网络异常，请检查网络后重试';
    return new Promise(function (e) {
      wx.getNetworkType({
        success: function (t) {
          var r = 'none' !== (t && t.networkType ? t.networkType : 'none');
          (r || n(o), e(r));
        },
        fail: function () {
          (n(o), e(!1));
        },
      });
    });
  },
  isDevTools: function () {
    try {
      var e = wx.getDeviceInfo();
      return (console.log('当前运行环境：', e.platform), 'devtools' === e.platform);
    } catch (e) {
      return !1;
    }
  },
  getEnv: function () {
    var e = (wx.getAccountInfoSync() || {}).miniProgram,
      n = void 0 === e ? {} : e;
    return (console.log('当前环境：', n.envVersion), n.envVersion);
  },
  getAllUrlParams: function (n) {
    var o = n.indexOf('?');
    if (-1 === o) return {};
    var t,
      r = {},
      i = n.substring(o + 1).split('&'),
      c = e(i);
    try {
      for (c.s(); !(t = c.n()).done; ) {
        var a = t.value.split('='),
          s = decodeURIComponent(a[0]),
          u = a.length > 1 ? decodeURIComponent(a[1]) : '';
        r[s] = u;
      }
    } catch (e) {
      c.e(e);
    } finally {
      c.f();
    }
    return r;
  },
};
