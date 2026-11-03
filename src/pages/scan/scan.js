'use strict';

require('../../@babel/runtime/helpers/Arrayincludes');

var e = require('../../@babel/runtime/helpers/regeneratorRuntime'),
  t = require('../../@babel/runtime/helpers/asyncToGenerator'),
  o = require('../../config/device_enum.js'),
  n = s(require('../../utils/UserInfoManager.js')),
  c = s(require('../../utils/debuglog.js')),
  a = require('../../utils/bleutil'),
  i = require('../../utils/util');

function s(e) {
  return e && e.__esModule
    ? e
    : {
        default: e,
      };
}

var r = require('../../utils/bluetooth/bleutil.js'),
  l = require('miniprogram-computed').behavior,
  u = n.default.getInstance();

Page({
  behaviors: [l],
  autoConnect: !1,
  data: {
    lastUpdateUiTime: 0,
    dialogPopUp: null,
    dialogContent: '-',
    devices: [],
    windowHeight: 0,
    pixelRatio: 0,
    scrollviewTop: 0,
    scrollviewHeight: 0,
    safeAreaHeight: 0,
    navigationBarAndStatusBarHeight:
      wx.getStorageSync('statusBarHeight') + wx.getStorageSync('navigationBarHeight'),
  },
  computed: {
    isDeviceFound: function (e) {
      return e.devices.length > 0;
    },
  },
  onLoad: function (e) {
    var t = this;
    this.dialogPopUp = this.selectComponent('#dialog');
    var o = this;
    wx.getSystemInfo({
      success: function (e) {
        (o.setData({
          windowHeight: e.windowHeight,
          safeAreaHeight: e.safeArea.height,
        }),
          t.updateUi());
      },
    });
  },
  updateUi: function () {
    var e = 750 / wx.getSystemInfoSync().windowWidth,
      t = this.data.windowHeight - this.data.navigationBarAndStatusBarHeight - 240 / e;
    this.setData({
      scrollviewTop: 0,
      scrollviewHeight: t,
    });
  },
  onReady: function () {
    console.log('onReady - 启动蓝牙搜索 - ');
  },
  startListenScanResult: function () {
    var n = this,
      c = [],
      i = (0, a.throttle)(
        (function () {
          var a = t(
            e().mark(function t(a) {
              var i, s, l, u, d, g, f, m;
              return e().wrap(function (e) {
                for (;;)
                  switch ((e.prev = e.next)) {
                    case 0:
                      ((i = []), (s = 0));

                    case 2:
                      if (!(s < a.devices.length)) {
                        e.next = 31;
                        break;
                      }
                      if (
                        ((l = a.devices[s]),
                        (u = r.getMac(l)),
                        (l.mac = u),
                        !(d = r.isJomooDevice(l)))
                      ) {
                        e.next = 25;
                        break;
                      }
                      if (
                        ((l.foundTime = new Date().getTime()),
                        (l.typeCode = r.getDeviceTypeCode(l)),
                        !l.typeCode)
                      ) {
                        e.next = 20;
                        break;
                      }
                      if ((g = (0, o.getDeviceInfo)(l.typeCode)) || c.includes(l.typeCode)) {
                        e.next = 16;
                        break;
                      }
                      return ((e.next = 15), (0, o.getDeviceInfoByBarcodeFromCloud)(l.typeCode));

                    case 15:
                      g = e.sent;

                    case 16:
                      (g
                        ? (302354 != g.jmZtmxm && 302355 != g.jmZtmxm && 302353 != g.jmZtmxm) ||
                          (l.secondPlan = !0)
                        : (c.push(l.typeCode), (d = !1)),
                        (l.model = r.getDeviceModelByJmZtmxm(l.typeCode).toLowerCase()),
                        (e.next = 21));
                      break;

                    case 20:
                      d = !1;

                    case 21:
                      ((f = wx.getStorageSync(u)),
                        (l.productName = f || r.getDeviceProductName(l)),
                        (e.next = 27));
                      break;

                    case 25:
                      ((l.typeCode = '-'), (l.productName = '-'));

                    case 27:
                      d && i.push(l);

                    case 28:
                      (s++, (e.next = 2));
                      break;

                    case 31:
                      (null != i &&
                        i.length > 0 &&
                        i.forEach(function (e) {
                          var t = n.data.devices.findIndex(function (t) {
                            return t.deviceId === e.deviceId;
                          });
                          -1 !== t ? (n.data.devices[t] = e) : n.data.devices.push(e);
                        }),
                        (m = new Date().getTime()),
                        n.data.devices.forEach(function (e) {
                          if (m - e.foundTime > 1e4) {
                            console.log('删除元素');
                            var t = n.data.devices.indexOf(e);
                            n.data.devices.splice(t, 1);
                          }
                        }),
                        n.data.devices.sort(function (e, t) {
                          return t.RSSI - e.RSSI;
                        }),
                        n.setData({
                          devices: n.data.devices,
                        }));

                    case 36:
                    case 'end':
                      return e.stop();
                  }
              }, t);
            })
          );
          return function (e) {
            return a.apply(this, arguments);
          };
        })(),
        5e3
      );
    wx.onBluetoothDeviceFound(i);
  },
  checkToReStartScan: function () {
    var e = this;
    (this.dialogPopUp.hide(),
      setTimeout(function () {
        e.checkToStartScan();
      }, 100));
  },
  checkToStartScan: function () {
    var e = this;
    r.checkBlePermision(!0).then(function (t) {
      (console.log(t),
        t.ok
          ? e.startScan()
          : (e.setData({
              dialogContent: t.errMsg,
            }),
            e.dialogPopUp.show()));
    });
  },
  startScan: function () {
    (console.log('启动蓝牙搜索 --1'),
      this.startListenScanResult(),
      wx.openBluetoothAdapter({
        mode: 'central',
        success: function (e) {
          (console.log('onShow - 启动蓝牙搜索'),
            wx.getBluetoothDevices({
              success: function (e) {
                (console.log('-- 已连接的蓝牙设备 --'),
                  console.log(e),
                  e.devices.forEach(function (e) {
                    if (r.isJomooDevice(e)) {
                      var t = e.deviceId;
                      wx.closeBLEConnection({
                        deviceId: t,
                        success: function (e) {
                          console.log(e);
                        },
                      });
                    }
                  }),
                  c.default.follow('Scan', '开始搜索'),
                  wx.startBluetoothDevicesDiscovery({
                    allowDuplicatesKey: !0,
                    interval: 2e3,
                    fail: function (e) {
                      (console.log('-- 启动蓝牙搜索失败 --获取失败'), console.log(e));
                    },
                  }));
              },
              fail: function (e) {
                (console.log('-- 已连接的蓝牙设备 --获取失败'), console.log(e));
              },
            }));
        },
        fail: function (e) {
          (console.log('-- openBluetoothAdapter --获取失败'), console.log(e));
        },
      }));
  },
  stopScan: function () {
    (c.default.follow('Scan', '停止搜索'), wx.stopBluetoothDevicesDiscovery());
  },
  onDeviceClick: function (e) {
    var t = e.currentTarget.dataset.mac,
      n = e.currentTarget.dataset.rssi,
      c = e.currentTarget.dataset.jmztmxm;
    console.log(e.currentTarget.dataset);
    var a = (0, o.getDeviceInfo)(c),
      i = !1;
    if (
      (a && ((302354 !== a.jmZtmxm && 302353 !== a.jmZtmxm && 302355 !== a.jmZtmxm) || (i = !0)), i)
    ) {
      if (n <= -90)
        return void wx.showToast({
          title: '信号较弱，请靠近设备后,再使用',
          icon: 'error',
          duration: 2e3,
        });
    } else if (n <= -75)
      return void wx.showToast({
        title: '信号较弱，请靠近设备后,再使用',
        icon: 'error',
        duration: 2e3,
      });
    var s = this;
    if ((console.log('jmZtmxm =', c), null != a)) {
      (console.log('找到设备'), this.stopScan());
      var r = ''.concat(a.page, '?mac=').concat(t, '&jmZtmxm=').concat(c, '&fromScan=true');
      (u.setConnectUrl(r),
        console.log('找到设备 page =', r),
        wx.redirectTo({
          url: r,
          success: function (e) {
            console.log('跳转成功，清空搜索');
          },
        }));
    } else
      (console.log('没有找到设备'),
        this.stopScan(),
        wx.redirectTo({
          url: '/pages/device/toilet/index/index?mac='
            .concat(t, '&jmZtmxm=')
            .concat(c, '&fromScan=true'),
          success: function (e) {
            (console.log('跳转成功，清空搜索'),
              s.setData({
                devices: [],
              }));
          },
        }));
  },
  onShow: function () {
    var n = this;
    return t(
      e().mark(function t() {
        var c, a, s;
        return e().wrap(function (e) {
          for (;;)
            switch ((e.prev = e.next)) {
              case 0:
                if (
                  (console.log('--- 扫描页面启动搜索1 ---'),
                  (c = u.getLastConnectUrl()),
                  console.log('--- 扫描页面启动搜索2 ---' + c),
                  null == c || '' === c)
                ) {
                  e.next = 13;
                  break;
                }
                if (
                  ((n.autoConnect = !0),
                  (a = (0, i.getAllUrlParams)(c)),
                  !(s = (0, o.getDeviceInfo)(a.jmZtmxm)) || !s.isFromCloud)
                ) {
                  e.next = 10;
                  break;
                }
                return ((e.next = 10), (0, o.getDeviceInfoByBarcodeFromCloud)(a.jmZtmxm));

              case 10:
                (wx.redirectTo({
                  url: c,
                  success: function (e) {
                    console.log('跳转成功，清空搜索');
                  },
                }),
                  (e.next = 15));
                break;

              case 13:
                (console.log('--- 开始啦 ---'), n.checkToStartScan());

              case 15:
              case 'end':
                return e.stop();
            }
        }, t);
      })
    )();
  },
  onHide: function () {
    (console.log('--- 扫描页面停止搜索 ---'), this.autoConnect || this.stopScan());
  },
  onUnload: function () {},
  onPullDownRefresh: function () {},
  onReachBottom: function () {},
  onShareAppMessage: function () {},
});
