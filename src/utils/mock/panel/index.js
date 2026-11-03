'use strict';

var e = require('../../../@babel/runtime/helpers/defineProperty'),
  t = require('../index.js'),
  a = require('../frameForge.js'),
  r = require('../../http/DeviceScene.js').markSceneSynced,
  i = [
    {
      key: 'shower',
      label: '淋浴中',
    },
    {
      key: 'topSprayState',
      label: '顶喷',
    },
    {
      key: 'handShowerState',
      label: '手持花洒',
    },
    {
      key: 'downWaterState',
      label: '下出水',
    },
    {
      key: 'waterTempHighEror',
      label: '水温过高',
    },
    {
      key: 'lackHotWaterError',
      label: '缺热水',
    },
    {
      key: 'preDischargeError',
      label: '预排异常',
    },
  ];

var n = [
  {
    key: 'light',
    label: '照明',
  },
  {
    key: 'nightLight',
    label: '夜灯',
  },
  {
    key: 'strongWarm',
    label: '恒暖',
  },
  {
    key: 'wind',
    label: '除菌风',
  },
  {
    key: 'ventilation',
    label: '换气',
  },
  {
    key: 'dry',
    label: '智能干燥',
  },
  {
    key: 'swing',
    label: '螺旋柔风',
  },
  {
    key: 'warmHouse',
    label: '暖房中',
  },
  {
    key: 'aiClean',
    label: 'AI 智净',
  },
  {
    key: 'disableWindSpeedLevel',
    label: '档位禁用',
  },
  {
    key: 'holidayMode',
    label: '假日模式',
  },
];

var s = [
  {
    name: '待机',
    state: {
      preDischarge: 0,
      shower: !1,
      temp: 25,
      batteryState: 0,
      topSprayState: !1,
      handShowerState: !1,
      downWaterState: !1,
      waterTempHighEror: !1,
      lackHotWaterError: !1,
      preDischargeError: !1,
    },
  },
  {
    name: '预排·下出水',
    state: {
      preDischarge: 1,
      shower: !1,
      topSprayState: !1,
      handShowerState: !1,
      downWaterState: !0,
      temp: 32,
    },
  },
  {
    name: '淋浴·下出水',
    state: {
      preDischarge: 0,
      shower: !0,
      topSprayState: !1,
      handShowerState: !1,
      downWaterState: !0,
      temp: 40,
    },
  },
  {
    name: '淋浴·手持',
    state: {
      preDischarge: 0,
      shower: !0,
      topSprayState: !1,
      handShowerState: !0,
      downWaterState: !1,
      temp: 40,
    },
  },
  {
    name: '告警·水温过高',
    state: {
      temp: 48,
      waterTempHighEror: !0,
      batteryState: 0,
    },
  },
  {
    name: '告警·缺热水',
    state: {
      lackHotWaterError: !0,
      waterTempHighEror: !1,
      batteryState: 0,
    },
  },
  {
    name: '告警·预排异常',
    state: {
      preDischargeError: !0,
      lackHotWaterError: !1,
      waterTempHighEror: !1,
      batteryState: 0,
    },
  },
  {
    name: '告警·电池欠压',
    state: {
      batteryState: 2,
      waterTempHighEror: !1,
      lackHotWaterError: !1,
      preDischargeError: !1,
    },
  },
  {
    name: '故障·低压',
    state: {
      batteryState: 1,
    },
  },
];

Component({
  options: {
    addGlobalClass: !0,
  },
  data: {
    visible: !1,
    expanded: !1,
    ballTop: 0,
    ballLeft: 0,
    isLinkPage: !1,
    isBathPage: !1,
    bathActive: !1,
    reason: '',
    state: {},
    boolFields: [],
    presets: [],
    playing: !1,
    stepNote: '未开始',
    stepIndex: -1,
    stepTotal: 0,
    frameHex: '',
    sceneEnabled: !0,
  },
  lifetimes: {
    attached: function () {
      if (t.isMockOn()) {
        var e = wx.getSystemInfoSync() || {},
          a = Number(e.windowWidth) > 0 ? e.windowWidth : 375,
          r = Number(e.windowHeight) > 0 ? e.windowHeight : 667;
        this._win = {
          w: a,
          h: r,
        };
        var i,
          n = getCurrentPages(),
          o = (n.length && n[n.length - 1].route) || '',
          l = o.indexOf('/link/') >= 0,
          h = 'bathheater/pages/index/index' === o;
        (console.log('[MOCK] 调试面板已挂载，右下角悬浮球可展开｜依据：' + t.reason()),
          this.setData({
            visible: !0,
            isLinkPage: l,
            isBathPage: h,
            reason: t.reason(),
            ballTop: r - 160,
            ballLeft: a - 76,
            stepTotal: (h ? t.config.BATHHEATER_SCENARIO : t.config.SCENARIO).length,
            presets: h ? t.config.BATHHEATER_PRESETS : s,
            sceneEnabled:
              ((i = t.httpMock.currentScenes().find(function (e) {
                return 4 === e.id;
              })),
              !(!i || !i.enable)),
          }),
          l || this._startRefresh());
      }
    },
    detached: function () {
      (this._stopRefresh(), this._clearReproTimer());
    },
  },
  methods: {
    _startRefresh: function () {
      var e = this;
      (this._stopRefresh(),
        this._refresh(),
        (this._timer = setInterval(function () {
          return e._refresh();
        }, 500)));
    },
    _stopRefresh: function () {
      null != this._timer && (clearInterval(this._timer), (this._timer = null));
    },
    _refresh: function () {
      if (this.data.expanded)
        if (!this.data.isBathPage || t.isBathHeaterActive()) {
          var e = t.getVirtualDevice(),
            r = t.getScenario(),
            i = e.getState();
          this.setData({
            bathActive: this.data.isBathPage,
            state: i,
            boolFields: this._boolFields(i),
            frameHex: e.lastFrame ? a.toHex(e.lastFrame) : '',
            playing: !!r && r.playing,
            stepNote: r ? r.currentNote() : '未开始',
            stepIndex: r ? r.stepIndex : -1,
          });
        } else
          this.data.bathActive &&
            this.setData({
              bathActive: !1,
            });
    },
    onBallTouchStart: function (e) {
      var t = e.touches[0];
      this._dragFrom = {
        x: t.clientX,
        y: t.clientY,
        top: this.data.ballTop,
        left: this.data.ballLeft,
        moved: !1,
      };
    },
    onBallTouchMove: function (e) {
      if (this._dragFrom) {
        var t = e.touches[0],
          a = t.clientX - this._dragFrom.x,
          r = t.clientY - this._dragFrom.y;
        (Math.abs(a) > 4 || Math.abs(r) > 4) && (this._dragFrom.moved = !0);
        var i = this._win || {
            w: 375,
            h: 667,
          },
          n = function (e, t) {
            return Math.min(Math.max(e, 0), Math.max(0, t));
          };
        this.setData({
          ballTop: n(this._dragFrom.top + r, i.h - 48),
          ballLeft: n(this._dragFrom.left + a, i.w - 48),
        });
      }
    },
    onBallTap: function () {
      this._dragFrom && this._dragFrom.moved
        ? (this._dragFrom = null)
        : ((this._dragFrom = null),
          this.setData({
            expanded: !0,
            bathActive: this.data.isBathPage && t.isBathHeaterActive(),
            boolFields: this._boolFields(t.getVirtualDevice().getState()),
          }),
          this._refresh());
    },
    _boolFields: function (e) {
      return (function (e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i;
        return t.map(function (t) {
          return {
            key: t.key,
            label: t.label,
            value: !!e[t.key],
          };
        });
      })(e, this.data.isBathPage ? n : i);
    },
    onClose: function () {
      this.setData({
        expanded: !1,
      });
    },
    preventTouchMove: function () {},
    stopTap: function () {},
    onTogglePlay: function () {
      var e = t.getScenario();
      e && (e.playing ? e.pause() : e.play(), this._refresh());
    },
    onPrevStep: function () {
      var e = t.getScenario();
      (e && e.prev(), this._refresh());
    },
    onNextStep: function () {
      var e = t.getScenario();
      (e && e.next(), this._refresh());
    },
    onReplay: function () {
      var e = t.getScenario();
      (e && e.replay(), this._refresh());
    },
    _takeOver: function () {
      var e = t.getScenario();
      (e && e.playing && e.pause(), this._clearReproTimer());
    },
    onToggleBool: function (a) {
      var r = a.currentTarget.dataset.key;
      this._takeOver();
      var i = t.getVirtualDevice();
      (i.setState(e({}, r, !i.state[r])), this._refresh());
    },
    onTempChanging: function (e) {
      (this._takeOver(),
        this.setData({
          'state.temp': e.detail.value,
        }));
    },
    onTempChange: function (e) {
      (this._takeOver(),
        t.getVirtualDevice().setState({
          temp: e.detail.value,
        }),
        this._refresh());
    },
    onPreDischargeTap: function (e) {
      (this._takeOver(),
        t.getVirtualDevice().setState({
          preDischarge: Number(e.currentTarget.dataset.value),
        }),
        this._refresh());
    },
    onBatteryTap: function (e) {
      (this._takeOver(),
        t.getVirtualDevice().setState({
          batteryState: Number(e.currentTarget.dataset.value),
        }),
        this._refresh());
    },
    onPresetTap: function (e) {
      this._takeOver();
      var a = (this.data.isBathPage ? t.config.BATHHEATER_PRESETS : s)[
        Number(e.currentTarget.dataset.index)
      ];
      (a && t.getVirtualDevice().setState(a.state), this._refresh());
    },
    onResetDevice: function () {
      (this._takeOver(), t.getVirtualDevice().reset(), this._refresh());
    },
    onBathFieldChanging: function (t) {
      (this._takeOver(),
        this.setData(e({}, 'state.' + t.currentTarget.dataset.field, t.detail.value)));
    },
    onBathFieldChange: function (a) {
      (this._takeOver(),
        t.getVirtualDevice().setState(e({}, a.currentTarget.dataset.field, a.detail.value)),
        this._refresh());
    },
    onBathModeTap: function (e) {
      this._takeOver();
      var a = t.getVirtualDevice(),
        r = Number(e.currentTarget.dataset.value);
      (a.setState({
        customModeId: r,
        modeRemain: r ? a.modeMaxTime(r) : 0,
      }),
        this._refresh());
    },
    onBathDisconnect: function () {
      this._takeOver();
      var e = t.simulateBathHeaterDisconnect();
      (this.setData({
        expanded: !1,
      }),
        wx.showToast({
          icon: 'none',
          title: e ? '已断开，点弹框「重新连接」恢复' : '当前未连接',
        }));
    },
    _clearReproTimer: function () {
      null != this._reproTimer && (clearTimeout(this._reproTimer), (this._reproTimer = null));
    },
    onReproSlowStart: function () {
      var e = this;
      (this._takeOver(),
        t.getVirtualDevice().setState({
          preDischarge: 0,
        }),
        this._refresh(),
        wx.showToast({
          icon: 'none',
          title: '剧本已暂停，请在 6 秒内点击冷水预排',
        }),
        (this._reproTimer = setTimeout(function () {
          ((e._reproTimer = null),
            t.getVirtualDevice().setState({
              preDischarge: 1,
            }),
            e._refresh());
        }, 6e3)));
    },
    onReproEnum2: function () {
      (this._takeOver(),
        t.getVirtualDevice().setState({
          preDischarge: 2,
        }),
        this._refresh(),
        wx.showToast({
          icon: 'none',
          title: '已钉在回报 2，请点击冷水预排',
        }));
    },
    onToggleSceneLink: function () {
      var e = !this.data.sceneEnabled;
      t.httpMock.setSceneEnable(4, e);
      var a = this._currentPage();
      (a && a.data.mac && r(a.data.mac, 4),
        this.setData({
          sceneEnabled: e,
        }),
        wx.showToast({
          icon: 'none',
          title: e ? '已联动，退回重进生效' : '未联动，退回重进生效',
        }));
    },
    _currentPage: function () {
      var e = getCurrentPages();
      return e.length ? e[e.length - 1] : null;
    },
    onLinkOffline: function () {
      var e = this._currentPage();
      if (e) {
        var a = e.data.linkedMac || e.data.selfMac;
        a
          ? (t.linkBridge.emitOffline(a),
            wx.showToast({
              icon: 'none',
              title: '已触发掉线',
            }))
          : wx.showToast({
              icon: 'none',
              title: '尚未连接任何设备',
            });
      }
    },
    onLinkBound: function () {
      var e = this._currentPage();
      if (e) {
        var a = e._profile && e._profile.peer && e._profile.peer.categoryCode,
          r = a ? t.linkBridge.deviceForCategory(a) : null;
        r
          ? ((e.peerDevice = t.linkBridge.attachPeerController(r.mac)),
            e.setData({
              selfState: 2,
              peerState: 2,
              binding: !1,
              linkedMac: r.mac,
              linkedShowName: r.productName,
              linkedModel: r.model,
              sceneEnabled: !0,
              peerScanning: !1,
              peerDevices: [],
            }),
            wx.showToast({
              icon: 'none',
              title: '已跳到已绑定态',
            }))
          : wx.showToast({
              icon: 'none',
              title: '页面场景未就绪',
            });
      }
    },
    onLinkUnbind: function () {
      var e = this._currentPage();
      e &&
        (e.peerDevice && (e.peerDevice.stopConnnect(), (e.peerDevice = null)),
        e.setData({
          linkedMac: '',
          linkedShowName: '',
          linkedModel: '',
          sceneEnabled: !1,
          peerState: 0,
          binding: !1,
        }),
        wx.showToast({
          icon: 'none',
          title: '已清空绑定',
        }));
    },
    onResetSwitch: function () {
      (t.clearPanelOverride(),
        wx.showModal({
          title: '已恢复默认开关',
          content: '重新编译后按环境判定：开发者工具开启、真机关闭。',
          showCancel: !1,
        }));
    },
    onDisableMock: function () {
      (this._clearReproTimer(),
        t.shutdown(),
        t.setPanelOverride(!1),
        wx.showModal({
          title: '已关闭模拟数据',
          content: '重新编译后生效。再次开启请点开发者工具的清缓存或改 FORCE_MOCK。',
          showCancel: !1,
        }),
        this.setData({
          expanded: !1,
          visible: !1,
        }),
        this._stopRefresh());
    },
  },
});
