'use strict';

var t = require('../../../utils/nfc/NFC'),
  e = require('miniprogram-computed').behavior;

Page({
  behaviors: [e],
  nfcTool: null,
  data: {
    nfcWriteValid: !0,
    nfcStep: 0,
  },
  computed: {
    btnAction: function (t) {
      switch (t.nfcStep) {
        case 0:
          return 'writeNFC';

        case 1:
          return 'readNFC';

        case 2:
          return 'finish';

        default:
          return '';
      }
    },
    showNextStep: function (t) {
      return (console.log('showNextStep: 当前动作 =', t.btnAction), '' != t.btnAction);
    },
    btnTitle: function (t) {
      switch (t.btnAction) {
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
  },
  onLoad: function (e) {
    (console.log(e),
      'android' != wx.getSystemInfoSync().platform.toLowerCase() &&
        this.setData({
          nfcWriteValid: !1,
        }),
      (this.nfcTool = new t()),
      this.nfcTool.startDiscovery().catch(function (t) {
        if (t)
          switch (t.errCode) {
            case 13e3:
              console.error('手机不支持NFC', t);
              break;

            case 13001:
              console.error('系统NFC开关未打开', t);
              break;

            default:
              console.error('开启NFC失败', t);
          }
      }));
  },
  startNextAction: function () {
    switch (this.data.btnAction) {
      case 'readNFC':
        this.startReadNFC();
        break;

      case 'writeNFC':
        this.startWriteNFC();
        break;

      case 'finish':
        this.setData({
          nfcStep: 0,
        });
    }
  },
  readSchemeInfo: function (t) {
    (console.log('解析scheme信息 -- 1'),
      wx.showLoading({
        mask: !0,
        title: 'NFC信息解析中',
      }));
    var e = this;
    this.readNFCScheme(t)
      .then(function (t) {
        if (200 == t.data.code) {
          var o = t.data.data;
          0 == o.errcode
            ? (console.log(o),
              o.scheme_info
                ? (e.setData({
                    nfcStep: 2,
                  }),
                  wx.showToast({
                    mask: !0,
                    title: 'NFC读取成功',
                    icon: 'success',
                  }))
                : wx.showToast({
                    mask: !0,
                    title: '获取NFCScheme失败,无信息',
                    icon: 'error',
                  }))
            : wx.showToast({
                mask: !0,
                title: '获取NFCScheme失败,错误码:' + o.errcode,
                icon: 'error',
              });
        } else {
          var n = t.data.code;
          wx.showToast({
            mask: !0,
            title: '获取NFCScheme失败,错误码:' + n,
            icon: 'error',
          });
        }
      })
      .catch(function (t) {
        (console.error(t),
          wx.showToast({
            mask: !0,
            title: '获取NFCScheme失败',
            icon: 'error',
          }));
      });
  },
  onHide: function () {
    (wx.hideLoading(), this.stopReadNFC(), this.stopWriteNFC());
  },
  readNFCScheme: function (t) {
    return (
      console.log('读取Scheme信息 --- 1'),
      new Promise(function (e, o) {
        wx.request({
          url: 'https://myiot.jomoo.com.cn/appbackimport/nfcMge/getSchemaCfg',
          data: {
            appId: 'wxb91f4d489c21f3a9',
            scheme: t,
          },
          method: 'POST',
          success: function (t) {
            (console.log('读取Scheme信息 --- 2'), console.log(t), e(t));
          },
          fail: function (t) {
            (console.log('读取Scheme信息 --- 3'), console.log(t), o(t));
          },
        });
      })
    );
  },
  getNFCScheme: function () {
    return new Promise(function (t, e) {
      t('weixin://dl/business/?t=NF9dtPiP0hr');
    });
  },
  startReadNFC: function () {
    (this.stopWriteNFC(),
      console.log('开始读取NFC'),
      wx.showLoading({
        mask: !0,
        title: '将NFC卡片靠近手机',
      }));
    var t = this;
    this.nfcTool.startRead(function (e) {
      if ((console.log('res =', e), !e))
        return (
          wx.showToast({
            duration: 3e3,
            mask: !0,
            title: 'NFC标签读取失败,请重新写入',
            icon: 'error',
          }),
          void t.setData({
            nfcStep: 0,
          })
        );
      var o = e.payload;
      o && t.readSchemeInfo(o);
    });
  },
  startWriteNFC: function () {
    (this.stopReadNFC(),
      wx.showLoading({
        mask: !0,
        title: 'NFC标签码生成中',
      }));
    var t = this;
    this.getNFCScheme()
      .then(function (e) {
        (console.log(e),
          wx.showLoading({
            mask: !0,
            title: '将NFC卡片靠近手机',
          }),
          t.nfcTool.startWrite(e, function (e) {
            (console.log('写入回调 ', e),
              e
                ? (wx.showToast({
                    mask: !0,
                    title: 'NFC标签写入完成',
                    icon: 'success',
                  }),
                  t.setData({
                    nfcStep: 1,
                  }))
                : wx.showToast({
                    mask: !0,
                    title: 'NFC标签写入失败',
                    icon: 'error',
                  }));
          }));
      })
      .catch(function (t) {
        (console.error(t),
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
});
