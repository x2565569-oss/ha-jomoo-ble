'use strict';

var e = require('../../../@babel/runtime/helpers/slicedToArray'),
  t = require('../../../@babel/runtime/helpers/createForOfIteratorHelper'),
  o = require('../../../@babel/runtime/helpers/regeneratorRuntime'),
  n = require('../../../@babel/runtime/helpers/asyncToGenerator'),
  a = require('../../../config/device_enum.js'),
  i = r(require('../../../utils/bluetooth/toilet/TechramicToiletController')),
  c = r(require('../../../utils/debuglog.js')),
  s = require('../../../utils/http/Route');

function r(e) {
  return e && e.__esModule
    ? e
    : {
        default: e,
      };
}

var l = require('../../../utils/bluetooth/bleutil'),
  d = require('../../../utils/nfc/NFC'),
  m = require('miniprogram-computed').behavior,
  h = require('../../../utils/log.js'),
  u = require('../../../utils/tool/async-helper.js').waitUntil,
  f = getApp();

Page({
  behaviors: [m],
  waitUntilTask: null,
  nfcTool: null,
  Device: null,
  bleConnectPopUp: null,
  modelPopUp: null,
  data: {
    barCode: '',
    hasUUID: !1,
    hasScanUUID: !1,
    toiletUUID: '',
    bindErrorMsg: '',
    bleProtocol: 0,
    nfcWriteValid: !0,
    btnAction: '',
    model: '-',
    env_version: 'trial',
    scheme: '',
    infoState: 1,
    isDeviceConnected: !1,
    connectState: 0,
    nfcMac: '',
    nfcJmZtmxm: '',
    category: {
      title: '',
      id: 0,
    },
    product: {
      model: '',
      jmZtmxm: 0,
      title: '',
      id: 0,
      showName: '',
    },
    ble: {
      name: '',
      jmZtmxm: '',
      mac: '',
    },
  },
  computed: {
    barCodeValid: function (e) {
      return e.barCode && e.barCode.length > 0;
    },
    showNextStep: function (e) {
      if ((console.log('showNextStep'), 0 == e.product.jmZtmxm)) return !1;
      if ('' == e.ble.jmZtmxm) return !1;
      if (!(e.product.jmZtmxm + '' == e.ble.jmZtmxm)) return ((e.btnAction = 'updateJmZtmxm'), !0);
      if (e.hasUUID && !e.hasScanUUID) return ((e.btnAction = 'getUUID'), !0);
      var t = e.nfcMac == e.ble.mac,
        o = e.nfcJmZtmxm == e.ble.jmZtmxm;
      return t && o
        ? e.nfcMac == e.ble.mac && e.nfcJmZtmxm == e.ble.jmZtmxm
          ? ((e.btnAction = 'finish'), !0)
          : (console.log('不用显示按钮'), !1)
        : (console.log('writeNFC'), (e.btnAction = 'writeNFC'), !0);
    },
    btnTitle: function (e) {
      switch (e.btnAction) {
        case 'updateJmZtmxm':
          return '下一步(更新设备型码)';

        case 'getUUID':
          return '下一步(查询主板UUID)';

        case 'readNFC':
          return '下一步(读取NFC标签)';

        case 'writeNFC':
          return '下一步(写入NFC标签)';

        case 'finish':
          return '完成';

        default:
          return '下一步';
      }
    },
    showBleView: function (e) {
      return e.product.jmZtmxm > 0;
    },
    showNFCView: function (e) {
      return (
        0 != e.product.jmZtmxm && '' != e.ble.jmZtmxm && e.product.jmZtmxm + '' == e.ble.jmZtmxm
      );
    },
  },
  onLoad: function (e) {
    var t = this;
    return n(
      o().mark(function n() {
        var c, s, r, l;
        return o().wrap(function (o) {
          for (;;)
            switch ((o.prev = o.next)) {
              case 0:
                if (
                  ((t.modelPopUp = t.selectComponent('#model-dialog')),
                  console.log(e),
                  'android' != wx.getSystemInfoSync().platform.toLowerCase() &&
                    t.setData({
                      nfcWriteValid: !1,
                    }),
                  !(c = decodeURIComponent(e.q)) || 'undefined' == c)
                ) {
                  o.next = 13;
                  break;
                }
                if (((s = t.getUrlPar(c, 'jmztmxm')), null != (r = (0, a.getDeviceInfo)(s)))) {
                  o.next = 11;
                  break;
                }
                return ((o.next = 10), (0, a.getDeviceInfoByBarcodeFromCloud)(s));

              case 10:
                r = o.sent;

              case 11:
                (null != r &&
                  t.setData({
                    hasUUID: r.hasUUID,
                    bleProtocol: r.bleProtocol,
                    category: {
                      title: r.title,
                      id: r.model,
                    },
                    product: {
                      model: r.model,
                      jmZtmxm: r.jmZtmxm,
                      title: r.title,
                      showName: r.showName,
                      page: r.page,
                    },
                  }),
                  t.modelPopUp.show());

              case 13:
                ((l = wx.getAccountInfoSync().miniProgram.envVersion),
                  (t.data.env_version = l),
                  (t.bleConnectPopUp = t.selectComponent('#dialog')),
                  console.log('==== this.data.bleProtocol ====', t.data.bleProtocol),
                  (o.t0 = t.data.bleProtocol),
                  (o.next = 0 === o.t0 ? 20 : 1 === o.t0 ? 22 : 24));
                break;

              case 20:
                return ((t.Device = f.getToiletController()), o.abrupt('break', 26));

              case 22:
                return ((t.Device = i.default.getInstance()), o.abrupt('break', 26));

              case 24:
                return ((t.Device = f.getToiletController()), o.abrupt('break', 26));

              case 26:
                ((t.nfcTool = new d()),
                  t.nfcTool.startDiscovery().catch(function (e) {
                    if (e)
                      switch (e.errCode) {
                        case 13e3:
                          console.error('手机不支持NFC', e);
                          break;

                        case 13001:
                          console.error('系统NFC开关未打开', e);
                          break;

                        default:
                          console.error('开启NFC失败', e);
                      }
                  }));

              case 28:
              case 'end':
                return o.stop();
            }
        }, n);
      })
    )();
  },
  getUrlPar: function (e, t) {
    var o = new RegExp('[^?&]?' + encodeURI(t) + '=[^&]+'),
      n = e.match(o);
    return null != n ? decodeURI(n[0].substring(n[0].search('=') + 1)) : '';
  },
  validateMotherCode: function (e) {
    if (!e || 'string' != typeof e)
      return (
        c.default.follow('母码为空或格式不正确'),
        {
          valid: !1,
          message: '母码为空或格式不正确',
        }
      );
    var t = e.trim();
    if (20 == e.length)
      return -1 == e.indexOf('J' + this.data.product.jmZtmxm)
        ? (c.default.follow('产品码格式不匹配'),
          {
            valid: !1,
            message: '产品码格式不匹配',
          })
        : (c.default.follow('产品码格式正确'),
          {
            valid: !0,
            message: '产品码格式正确',
          });
    var o = /^25(\d{2})(\d{2})(\d{2})(\d{6})$/.exec(t);
    if (!o)
      return (
        c.default.follow(
          '母码格式不匹配：需为14位数字，25开头，后接年份(2位)+月份(2位)+日期(2位)+流水号(5或6位)'
        ),
        {
          valid: !1,
          message:
            '母码格式不匹配：需为14位数字，25开头，后接年份(2位)+月份(2位)+日期(2位)+流水号(5或6位)',
        }
      );
    var n = parseInt(o[1], 10),
      a = parseInt(o[2], 10),
      i = parseInt(o[3], 10),
      s = o[4];
    if (a < 1 || a > 12)
      return {
        valid: !1,
        message: '月份无效（01-12）',
      };
    var r = 2e3 + n,
      l = new Date(r, a, 0).getDate();
    if (i < 1 || i > l)
      return {
        valid: !1,
        message: '日期无效（该月为1-'.concat(l, '日）'),
      };
    var d = new Date(r, a - 1, i),
      m = new Date(),
      h = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(),
      u = new Date(m.getFullYear(), m.getMonth(), m.getDate()).getTime(),
      f = Math.floor(u - h) / 864e5;
    return f >= 150 || f <= -2
      ? {
          valid: !1,
          message: '日期差异'.concat(f, '天差值'),
        }
      : {
          valid: !0,
          message: 'OK',
          parsed: {
            year: r,
            year2: n,
            month: a,
            day: i,
            serial: s,
          },
        };
  },
  startNextAction: function () {
    switch (this.data.btnAction) {
      case 'updateJmZtmxm':
        this.writeDeviceModel();
        break;

      case 'getUUID':
        this.queryUUID();
        break;

      case 'readNFC':
        this.startReadNFC();
        break;

      case 'writeNFC':
        this.startWriteNFC();
        break;

      case 'finish':
        this.stopConnectDevice();
    }
  },
  onClickScanCode: function () {
    this.stopConnectDevice();
    var e = this;
    (this.setData({
      barCode: '',
    }),
      wx.scanCode({
        onlyFromCamera: !0,
        scanType: ['barCode'],
        success: function (t) {
          console.log(t);
          var o = t.result;
          e.validateMotherCode(o).valid
            ? e.setData({
                barCode: o,
              })
            : wx.showToast({
                duration: 3e3,
                mask: !0,
                icon: 'error',
                title: '母码不正确,请重新扫描',
              });
        },
        fail: function (e) {
          console.log('扫码失败:', e);
        },
      }));
  },
  onClickOpenNightLight: function () {
    this.Device.setLightSensor(!0);
  },
  onClickCloseNightLight: function () {
    this.Device.setLightSensor(!1);
  },
  readDeviceModel: function () {
    (this.showLoadingToast('设备型号读取中'), this.Device.readDeviceInfo());
  },
  getQueryValue: function (o, n) {
    var a,
      i = o.split('&'),
      c = t(i);
    try {
      for (c.s(); !(a = c.n()).done; ) {
        var s = a.value.split('='),
          r = e(s, 2),
          l = r[0],
          d = r[1];
        if (l === n) return d;
      }
    } catch (e) {
      c.e(e);
    } finally {
      c.f();
    }
    return '-';
  },
  readSchemeInfo: function (e) {
    (console.log('解析scheme信息 -- 1'),
      wx.showLoading({
        mask: !0,
        title: 'NFC信息解析中',
      }));
    var t = this;
    this.readNFCScheme(e)
      .then(function (e) {
        if (200 == e.data.code) {
          var o = e.data.data;
          if (0 == o.errcode)
            if ((console.log(o), o.scheme_info)) {
              var n = t.data.ble.mac,
                a = t.data.ble.jmZtmxm;
              (t.setData({
                nfcMac: n,
                nfcJmZtmxm: a,
              }),
                wx.showToast({
                  mask: !0,
                  title: 'NFC读取成功',
                  icon: 'success',
                }));
            } else
              wx.showToast({
                mask: !0,
                title: '获取NFCScheme失败,无信息',
                icon: 'error',
              });
          else
            wx.showToast({
              mask: !0,
              title: '获取NFCScheme失败,错误码:' + o.errcode,
              icon: 'error',
            });
        } else {
          var i = e.data.code;
          wx.showToast({
            mask: !0,
            title: '获取NFCScheme失败,错误码:' + i,
            icon: 'error',
          });
        }
      })
      .catch(function (e) {
        (console.error(e),
          wx.showToast({
            mask: !0,
            title: '获取NFCScheme失败',
            icon: 'success',
          }));
      });
  },
  readSchemeInfo2: function (e) {
    (console.log('解析scheme信息 -- 1'),
      wx.showLoading({
        mask: !0,
        title: 'NFC信息解析中',
      }));
    var t = this;
    this.readNFCScheme(e)
      .then(function (e) {
        if (200 == e.data.code) {
          var o = e.data.data;
          if (0 == o.errcode)
            if (o.scheme_info && o.scheme_info.query) {
              var n = o.scheme_info.query,
                a = t.getQueryValue(n, 'mac'),
                i = t.getQueryValue(n, 'jmZtmxm');
              (t.setData({
                nfcMac: a,
                nfcJmZtmxm: i,
              }),
                wx.showToast({
                  mask: !0,
                  title: 'NFC读取成功',
                  icon: 'success',
                }));
            } else
              wx.showToast({
                mask: !0,
                title: '获取NFCScheme失败,无信息',
                icon: 'error',
              });
          else
            wx.showToast({
              mask: !0,
              title: '获取NFCScheme失败,错误码:' + o.errcode,
              icon: 'error',
            });
        } else {
          var c = e.data.code;
          wx.showToast({
            mask: !0,
            title: '获取NFCScheme失败,错误码:' + c,
            icon: 'error',
          });
        }
      })
      .catch(function (e) {
        (console.error(e),
          wx.showToast({
            mask: !0,
            title: '获取NFCScheme失败',
            icon: 'success',
          }));
      });
  },
  onHide: function () {
    (this.Device.stopConnnect(),
      (this.Device.msgValueChangeCallBack = null),
      wx.hideLoading(),
      this.stopReadNFC(),
      this.stopWriteNFC());
  },
  readNFCScheme: function (e) {
    return (
      console.log('读取Scheme信息 --- 1'),
      new Promise(function (t, o) {
        wx.request({
          url: 'https://myiot.jomoo.com.cn/appbackimport/nfcMge/getSchemaCfg',
          data: {
            appId: 'wxb91f4d489c21f3a9',
            scheme: e,
          },
          method: 'POST',
          success: function (e) {
            (console.log('读取Scheme信息 --- 2'), console.log(e), t(e));
          },
          fail: function (e) {
            (console.log('读取Scheme信息 --- 3'), console.log(e), o(e));
          },
        });
      })
    );
  },
  getNFCScheme: function () {
    return new Promise(function (e, t) {
      e('weixin://dl/business/?t=NF9dtPiP0hr');
    });
  },
  getNFCScheme2: function () {
    var e = this,
      t = this.data.ble.mac,
      o = this.data.ble.jmZtmxm;
    return null == t || '' == t
      ? (h.error('mac地址为空'), void this.showErrorToast('MAC地址异常,请重新选择MAC地址'))
      : null == o || '' == o
        ? (h.error('条码型码为空'), void this.showErrorToast('条码型码异常,请重新选择MAC地址'))
        : new Promise(function (n, a) {
            wx.request({
              url: 'https://myiot.jomoo.com.cn/appbackimport/nfcMge/createSchema',
              data: {
                appId: 'wxb91f4d489c21f3a9',
                model_id: 'Ha5GPK3wFZQ_Mg0sV7SlWQ',
                sn: ''.concat(e.data.env_version).concat(t).concat(o),
                jump_wxa: {
                  path: e.data.product.page,
                  query: 'mac='.concat(t, '&jmZtmxm=').concat(o, '&from=nfc'),
                  env_version: e.data.env_version,
                },
              },
              method: 'POST',
              success: function (e) {
                if ((console.log(e), 200 == e.data.code))
                  if (0 != e.data.data.errcode)
                    if (9800010 == e.data.data.errcode && e.data.data.errmsg) {
                      var t = e.data.data.errmsg.match(/schema:\s*(.*)\s+rid:/);
                      if (t) {
                        var o = t[1];
                        n(o);
                      } else a(e);
                    } else a(e);
                  else {
                    var i = e.data.data.openlink;
                    n(i);
                  }
                else a(e);
              },
              fail: function (e) {
                (console.log('-- getNFCScheme --4'), console.log(e), a(e));
              },
            });
          });
  },
  showErrorToast: function (e) {
    wx.showToast({
      title: e,
      icon: 'error',
      duration: 2e3,
    });
  },
  showNormalToast: function (e) {
    wx.showToast({
      mask: !0,
      title: e,
      icon: 'none',
      duration: 2e3,
    });
  },
  showLoadingToast: function (e) {
    wx.showToast({
      mask: !0,
      title: e,
      icon: 'loading',
      duration: 2e3,
    });
  },
  onClickChooseDevice: function () {
    wx.navigateTo({
      url: '/pages/factory/blescan/index',
    });
  },
  onChooseNewDevice: function (e) {
    console.log(e);
    var t = e.mac.replace(/:/g, ''),
      o = e.localName;
    ((this.data.ble.name = o),
      (this.data.ble.mac = t),
      this.setData({
        ble: this.data.ble,
      }),
      (this.Device.mac = t),
      this.connectBleDevice());
  },
  connectBleDevice: function () {
    var e = this;
    (this.bleConnectPopUp.show(),
      this.setData({
        toiletUUID: '',
        connectState: 0,
        hasScanUUID: !1,
      }),
      (this.Device.toiletUUID = ''),
      this.Device.startConnect(
        function (t, o) {
          '' != e.data.ble.mac &&
            (t
              ? (console.log('------ 首页链接成功 -----'), e.onBleConnected())
              : (e.bleConnectPopUp.isShow() || e.bleConnectPopUp.show(), e.onBleDisConnected(o)));
        },
        function (t) {
          e.onMsgValueChange(t);
        }
      ));
  },
  stopConnectDevice: function () {
    ((this.Device.toiletUUID = ''),
      this.setData({
        barCode: '',
        toiletUUID: '',
        hasScanUUID: !1,
        ble: {
          mac: '',
          jmZtmxm: '',
        },
        nfcJmZtmxm: '',
        nfcMac: '',
        connectState: 0,
      }),
      (this.Device.msgValueChangeCallBack = null),
      this.Device.stopConnnect());
  },
  onClickConfirmModel: function () {
    this.modelPopUp.hide();
  },
  onClickCancelModel: function () {
    (this.modelPopUp.hide(), wx.exitMiniProgram());
  },
  onClickReconnect: function () {
    (console.log('--点击重新连接--'), this.connectBleDevice());
  },
  onClickCancelConnect: function () {
    (this.bleConnectPopUp.hide(), wx.navigateBack());
  },
  onBleConnected: function () {
    var e = this;
    ((this.isDeviceConnected = !0),
      this.setData({
        connectState: 1,
      }));
    var t = setTimeout(function () {
      (e.bleConnectPopUp.hide(),
        e.showLoadingToast('设备型号读取中'),
        e.queryDeviceModel(),
        clearInterval(t));
    }, 1e3);
  },
  onBleDisConnected: function (e) {
    (this.bleConnectPopUp.isShow() || this.bleConnectPopUp.show(),
      console.log('---- 连接失败了 ----'),
      this.setData({
        connectState: 2,
      }));
  },
  queryDeviceModel: function () {
    this.Device.readDeviceInfo();
  },
  writeDeviceModel: function () {
    console.log('烧录蓝牙设备型号');
    var e = this.data.product.jmZtmxm;
    (console.log('烧录蓝牙设备型号 jmZtmxm', e), this.Device.writeDeviceInfo(e + ''));
  },
  queryUUID: function () {
    (wx.showLoading({
      title: 'UUID查询中',
    }),
      (this.Device.toiletUUID = ''),
      (this.data.toiletUUID = ''),
      this.setData({
        toiletUUID: '',
      }),
      this.Device.queryUUID());
    var e = this;
    this.waitUntilTask = u(function (t) {
      return '' != e.data.toiletUUID;
    }, 5e3)
      .then(function (t) {
        e.autoBindUUIDWithQrCode();
      })
      .catch(function (t) {
        (wx.hideLoading(),
          e.setData({
            bindErrorMsg: 'UUID获取失败,请检查设备是否连接错误！',
          }),
          e.selectComponent('#dialog-bind-error').show());
      });
  },
  autoBindUUIDWithQrCode: function () {
    console.log('自动绑定中...');
    var e = wx.getAccountInfoSync().miniProgram.envVersion,
      t = 'prod';
    ('trial' != e && 'develop' != e) || (t = 'uat');
    var o = this;
    return (
      wx.showLoading({
        title: '绑定中',
      }),
      (0, s.saveRelMes)({
        servEnv: t,
        parentBarcode: o.data.barCode,
        boardId: o.data.toiletUUID,
        mac: o.Device.mac,
      })
        .then(function (e) {
          if ((c.default.follow(e.code), 200 != e.code))
            return (
              o.setData({
                bindErrorMsg: e.message,
              }),
              void o.selectComponent('#dialog-bind-error').show()
            );
          200 == e.code && 1 == e.data.rtn
            ? (o.setData({
                hasScanUUID: !0,
              }),
              wx.showToast({
                icon: 'success',
                title: '绑定成功',
              }))
            : (o.setData({
                bindErrorMsg: e.data.message,
              }),
              o.selectComponent('#dialog-bind-error').show());
        })
        .catch(function (e) {
          (c.default.error(e),
            o.setData({
              bindErrorMsg: res.data.message,
            }),
            o.selectComponent('#dialog-bind-error').show());
        })
    );
  },
  onMsgValueChange: function (e) {
    (console.log('蓝牙消息更新', this.Device.model), console.log('接收蓝牙消息', e));
    var t = l.ab2hex(e);
    (console.log('msg =', t),
      console.log('msg == fa05010101', 'fa05010101' == t),
      'fa05010101' == t && (this.showLoadingToast('设备型号读取中'), this.queryDeviceModel()),
      t.startsWith('fa0a0205') && wx.hideToast(),
      this.setData({
        ble: {
          mac: this.data.ble.mac,
          jmZtmxm: this.Device.model,
        },
      }),
      (this.data.toiletUUID = this.Device.toiletUUID),
      this.setData({
        toiletUUID: this.Device.toiletUUID,
      }));
  },
  startReadNFC: function () {
    (this.stopWriteNFC(),
      console.log('开始读取NFC'),
      wx.showLoading({
        mask: !0,
        title: '将NFC卡片靠近手机',
      }));
    var e = this;
    this.nfcTool.startRead(function (t) {
      if ((console.log('res =', t), !t))
        return (
          wx.showToast({
            duration: 3e3,
            mask: !0,
            title: 'NFC标签读取失败,请重新写入',
            icon: 'error',
          }),
          void e.setData({
            btnAction: 'writeNFC',
          })
        );
      var o = t.payload;
      o && e.readSchemeInfo(o);
    });
  },
  startWriteNFC: function () {
    (this.stopReadNFC(),
      wx.showLoading({
        mask: !0,
        title: 'NFC标签码生成中',
      }));
    var e = this;
    this.getNFCScheme()
      .then(function (t) {
        (console.log(t),
          wx.showLoading({
            mask: !0,
            title: '将NFC卡片靠近手机',
          }),
          e.nfcTool.startWrite(t, function (t) {
            (console.log('写入回调', t),
              t
                ? (wx.showToast({
                    mask: !0,
                    title: 'NFC标签写入完成',
                    icon: 'success',
                  }),
                  e.setData({
                    btnAction: 'readNFC',
                  }))
                : wx.showToast({
                    mask: !0,
                    title: 'NFC标签写入失败',
                    icon: 'error',
                  }));
          }));
      })
      .catch(function (e) {
        (console.error(e),
          wx.showToast({
            mask: !0,
            title: 'NFC标签码生成失败',
            icon: 'error',
          }));
      });
  },
  stopReadNFC: function () {
    this.nfcTool.stopRead();
  },
  stopWriteNFC: function () {
    this.nfcTool.stopWrite();
  },
  onClickChooseCategory: function () {
    wx.navigateTo({
      url: '/pages/factory/category/index',
    });
  },
  onChooseCategory: function (e) {
    (console.log('选择种类', e),
      this.setData({
        category: {
          title: e.title,
          id: e.id,
        },
      }));
  },
  onClickChooseProduct: function () {
    wx.navigateTo({
      url: '/pages/factory/productlist/index',
    });
  },
  onChooseProduct: function (e) {
    this.setData({
      product: {
        jmZtmxm: e.jmZtmxm,
        title: e.title,
      },
    });
  },
  onClickBindError: function (e) {
    (this.selectComponent('#dialog-bind-error').hide(), this.stopConnectDevice());
  },
});
