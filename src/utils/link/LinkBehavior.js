'use strict';

var e = require('../../@babel/runtime/helpers/regeneratorRuntime'),
  t = require('../../@babel/runtime/helpers/slicedToArray'),
  n = require('../../@babel/runtime/helpers/asyncToGenerator'),
  i = require('../../@babel/runtime/helpers/defineProperty'),
  a = (function (e, t) {
    if (!t && e && e.__esModule) return e;
    if (null === e || ('object' != typeof e && 'function' != typeof e))
      return {
        default: e,
      };
    var n = u(t);
    if (n && n.has(e)) return n.get(e);
    var i = {},
      a = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var r in e)
      if ('default' !== r && Object.prototype.hasOwnProperty.call(e, r)) {
        var c = a ? Object.getOwnPropertyDescriptor(e, r) : null;
        c && (c.get || c.set) ? Object.defineProperty(i, r, c) : (i[r] = e[r]);
      }
    ((i.default = e), n && n.set(e, i));
    return i;
  })(require('./LinkController.js')),
  r = d(require('./LinkScanner.js')),
  c = require('../../config/scene_enum.js'),
  o = require('../../config/device_enum.js'),
  s = d(require('../debuglog.js')),
  l = require('../http/DeviceSceneRoute.js'),
  f = require('../http/DeviceScene.js');

function d(e) {
  return e && e.__esModule
    ? e
    : {
        default: e,
      };
}

function u(e) {
  if ('function' != typeof WeakMap) return null;
  var t = new WeakMap(),
    n = new WeakMap();
  return (u = function (e) {
    return e ? n : t;
  })(e);
}

var h = require('../eventBus.js'),
  p = require('./frameCodec.js'),
  m = require('../mock/switch.js'),
  _ = {
    self: {
      timer: '_selfScanTimer',
      remain: 'selfScanRemain',
      stop: 'onStopScanSelf',
    },
    peer: {
      timer: '_peerScanTimer',
      remain: 'peerScanRemain',
      stop: 'onStopScanPeer',
    },
  },
  S = Promise.resolve();

module.exports = Behavior({
  data: {
    mockMode: a.MOCK_MODE,
    sceneId: null,
    sceneName: '',
    sceneDetail: '',
    sceneImageUrl: '',
    sceneLocalImageUrl: '',
    selfName: '',
    peerName: '',
    selfScanning: !1,
    selfScanRemain: 0,
    selfDevices: [],
    selfState: 0,
    selfMac: '',
    selfShowName: '',
    peerScanning: !1,
    peerScanRemain: 0,
    peerProbed: !1,
    peerDevices: [],
    peerState: 0,
    linkedMac: '',
    linkedShowName: '',
    linkedModel: '',
    binding: !1,
    sceneEnabled: !1,
  },
  methods: {
    initLinkPage: function (e) {
      var t = this,
        n = e.sceneId,
        i = e.selfCategory,
        a = e.selfMac,
        r = e.selfJmZtmxm;
      ((this._destroyed = !1),
        (this._configEpoch = 0),
        (this._peerAcksReplies = !1),
        (this.selfDevice = null),
        (this.peerDevice = null),
        (this.selfScanner = null),
        (this.peerScanner = null));
      var o = (0, c.getDefaultLinkSceneList)().find(function (e) {
        return e.id === n;
      });
      if (!o || !Array.isArray(o.roles) || o.roles.length < 2)
        this._toast('场景配置缺失或缺 roles（scene_enum 场景'.concat(n, '）'));
      else {
        var s = o.roles.find(function (e) {
            return e.categoryCode === i;
          }),
          l = o.roles.find(function (e) {
            return e.categoryCode !== i;
          });
        s && l
          ? ((this._profile = {
              sceneId: n,
              self: s,
              peer: l,
            }),
            this.setData({
              sceneId: n,
              sceneName: o.name,
              sceneDetail: o.detail,
              sceneImageUrl: o.imageUrl || '',
              sceneLocalImageUrl: o.localImageUrl || '',
              selfName: s.name,
              peerName: l.name,
            }),
            (this._onBleEvent = function (e) {
              null != e &&
                !1 === e.connect &&
                e.mac &&
                (e.mac === t.data.selfMac && 2 === t.data.selfState
                  ? (t.setData({
                      selfState: 0,
                    }),
                    t._toast('本机'.concat(t._profile.self.name, '连接已断开')))
                  : 2 === t.data.peerState &&
                    e.mac === (t.data.linkedMac || (t.peerDevice && t.peerDevice.mac)) &&
                    (t.setData({
                      peerState: 0,
                    }),
                    t.peerDevice && t.peerDevice.mac === e.mac && t.peerDevice._flushAckWaiters()));
            }),
            h.on('event', this._onBleEvent),
            a && this._restoreBindState(a, r),
            a ? this._autoConnectSelf(a, r) : this.onScanSelf())
          : this._toast('场景'.concat(n, ' 的 roles 与本机品类(').concat(i, ')不匹配'));
      }
    },
    unloadLinkPage: function () {
      ((this._destroyed = !0),
        wx.hideLoading(),
        this._abortPendingConfig(),
        this._selfConnectTimer && clearTimeout(this._selfConnectTimer),
        this._peerConnectTimer && clearTimeout(this._peerConnectTimer),
        this._peerReconnectTimer && clearTimeout(this._peerReconnectTimer),
        this._onBleEvent && h.off('event', this._onBleEvent),
        this._clearScanCountdown('self'),
        this._clearScanCountdown('peer'),
        this.selfScanner && this.selfScanner.destroy(),
        this.peerScanner && this.peerScanner.destroy(),
        this.peerDevice && this.peerDevice.stopConnnect());
    },
    _abortPendingConfig: function () {
      return ((this._configEpoch = (this._configEpoch || 0) + 1), this._configEpoch);
    },
    _startScanCountdown: function (e) {
      var t = this,
        n = _[e],
        a = n.timer,
        r = n.remain,
        c = n.stop;
      (clearInterval(this[a]),
        (this[a] = setInterval(function () {
          var e = (t.data[r] || 0) - 1;
          e > 0 ? t.setData(i({}, r, e)) : t[c]();
        }, 1e3)));
    },
    _clearScanCountdown: function (e) {
      var t = _[e].timer;
      (clearInterval(this[t]), (this[t] = null));
    },
    onScanSelf: function () {
      var e = this;
      this._profile &&
        !this.data.selfScanning &&
        (this.setData({
          selfScanning: !0,
          selfDevices: [],
          selfScanRemain: 20,
        }),
        (this.selfScanner =
          this.selfScanner ||
          new r.default({
            targetCategoryId: this._profile.self.categoryCode,
            sceneId: this._profile.sceneId,
            onUpdate: function (t) {
              return e.setData({
                selfDevices: t,
              });
            },
            onError: function (t) {
              (e.onStopScanSelf(), e._toast('扫描失败：'.concat(t)));
            },
          })),
        this.selfScanner.start(),
        this._startScanCountdown('self'));
    },
    onStopScanSelf: function () {
      (this.selfScanner && this.selfScanner.stop(),
        this._clearScanCountdown('self'),
        this.setData({
          selfScanning: !1,
          selfScanRemain: 0,
        }));
    },
    onConnectSelf: function (e) {
      var t = this;
      if (this._profile) {
        var n = e.currentTarget.dataset.item;
        (this.onStopScanSelf(),
          this.setData({
            selfState: 1,
          }));
        var i = a.default.getInstance(n.mac);
        ((i.role = this._profile.self.name), (i.jmZtmxm = n.typeCode + ''), (this.selfDevice = i));
        var r = !1,
          c = function (e) {
            r || ((r = !0), clearTimeout(t._selfConnectTimer), e());
          };
        ((this._selfConnectTimer = setTimeout(function () {
          return c(function () {
            (t.setData({
              selfState: 0,
            }),
              t._toast('本机'.concat(t._profile.self.name, '连接超时，请重试')));
          });
        }, 1e4)),
          i.startConnect(function (e, i) {
            return c(function () {
              e
                ? (t.setData({
                    selfState: 2,
                    selfMac: n.mac,
                    selfShowName: n.productName,
                  }),
                  t._restoreBindState(n.mac, n.typeCode),
                  t._scanPeerIfUnbound())
                : (t.setData({
                    selfState: 0,
                  }),
                  t._toast(
                    '本机'.concat(t._profile.self.name, '连接失败：').concat(i || '未知原因')
                  ));
            });
          }));
      }
    },
    _autoConnectSelf: function (e, t) {
      var n = this;
      if (this._profile && e) {
        var i = (0, o.getDeviceInfo)(t) || {};
        this.setData({
          selfState: 1,
        });
        var r = a.default.getInstance(e);
        ((r.role = this._profile.self.name), (r.jmZtmxm = (t || '') + ''), (this.selfDevice = r));
        var c = !1,
          s = function (e) {
            c || ((c = !0), clearTimeout(n._selfConnectTimer), e());
          };
        ((this._selfConnectTimer = setTimeout(function () {
          return s(function () {
            (n.setData({
              selfState: 0,
            }),
              n.onScanSelf());
          });
        }, 1e4)),
          r.startConnect(function (t) {
            return s(function () {
              t
                ? (n.setData({
                    selfState: 2,
                    selfMac: e,
                    selfShowName: i.showName || n._profile.self.name,
                  }),
                  n._scanPeerIfUnbound())
                : (n.setData({
                    selfState: 0,
                  }),
                  n.onScanSelf());
            });
          }));
      } else this.onScanSelf();
    },
    _restoreBindState: function (e, t) {
      var n = this;
      if (this._profile && e) {
        var i = this._applyRestoredScene((0, f.getLocalDeviceScenes)(e));
        if (
          (s.default.follow('本地恢复绑定态', e, i ? '命中' : '未命中'),
          !this._shouldSkipCloud('绑定状态恢复'))
        ) {
          var a = (0, f.snapshotSceneSync)(e);
          (0, l.getDeviceScenes)({
            barcode: this._normBarcode(t),
            mac: e,
          })
            .then(function (t) {
              if (
                !n._destroyed &&
                t &&
                200 == t.code &&
                t.data &&
                1 == t.data.rtn &&
                Array.isArray(t.data.scenes)
              ) {
                var i = t.data.scenes.map(function (e) {
                    return e && 'string' == typeof e.id
                      ? Object.assign({}, e, {
                          id: Number(e.id),
                        })
                      : e;
                  }),
                  r = (0, f.applyCloudScenes)(e, i, a);
                if (r) {
                  var c = n._applyRestoredScene(r);
                  (s.default.follow('云端恢复绑定态', e, c ? '命中' : '未命中'),
                    c ||
                      !n.data.linkedMac ||
                      n.data.binding ||
                      (s.default.follow('云端已无该绑定，撤销本地回显', n.data.linkedMac),
                      n._clearBindState(),
                      n._scanPeerIfUnbound()));
                }
              }
            })
            .catch(function (e) {
              return s.default.follow('云端恢复绑定态失败，保留本地结论', e);
            });
        }
      }
    },
    _normBarcode: function (e) {
      var t = null == e ? '' : e + '';
      return 'undefined' === t || 'null' === t ? '' : t;
    },
    _clearBindState: function () {
      (this.peerDevice && this.peerDevice.stopConnnect(),
        (this.peerDevice = null),
        this._peerReconnectTimer && clearTimeout(this._peerReconnectTimer),
        this.setData({
          linkedMac: '',
          linkedShowName: '',
          linkedModel: '',
          peerState: 0,
          sceneEnabled: !1,
        }));
    },
    _applyRestoredScene: function (e) {
      var t = this;
      if (this._destroyed || this.data.binding) return !1;
      if (!Array.isArray(e)) return !1;
      var n = e.find(function (e) {
        return e.id == t._profile.sceneId;
      });
      if (!n) return !1;
      var i = this._sideOfCategory(n, this._profile.peer.categoryCode);
      if (!i || !i.mac) return !1;
      if (this._normMac(i.mac) === this._normMac(this.data.selfMac)) return !1;
      if (this._normMac(this.data.linkedMac) === this._normMac(i.mac))
        return (
          this.data.sceneEnabled !== !!n.enable &&
            this.setData({
              sceneEnabled: !!n.enable,
            }),
          !0
        );
      var a = (0, o.getDeviceInfo)(i.barcode) || {};
      return (
        this.setData({
          linkedMac: i.mac,
          linkedShowName: a.showName || this._profile.peer.name,
          linkedModel: a.model || '',
          sceneEnabled: !!n.enable,
        }),
        this.data.peerScanning && this.onStopScanPeer(),
        this._reconnectPeer(i.mac, i.barcode),
        !0
      );
    },
    _reconnectPeer: function (e, t) {
      var n = this;
      if (this._profile && e && !this._destroyed && !this.data.binding) {
        var i = a.default.getInstance(e);
        (this._peerReconnectTimer && clearTimeout(this._peerReconnectTimer),
          this.peerDevice && this.peerDevice !== i && this.peerDevice.stopConnnect(),
          (i.role = this._profile.peer.name),
          (i.jmZtmxm = (t || '') + ''),
          (this.peerDevice = i),
          this.setData({
            peerState: 1,
          }));
        var r = !1,
          c = function (e) {
            r || ((r = !0), clearTimeout(n._peerReconnectTimer), e());
          };
        ((this._peerReconnectTimer = setTimeout(function () {
          return c(function () {
            n.peerDevice === i &&
              (i.stopConnnect(),
              n.setData({
                peerState: 0,
              }),
              s.default.follow('已绑定对端重连超时，按离线展示', e));
          });
        }, 15e3)),
          i.startConnect(function (t) {
            return c(function () {
              n._destroyed ||
                n.peerDevice !== i ||
                (n.setData({
                  peerState: t ? 2 : 0,
                }),
                s.default.follow('已绑定对端重连' + (t ? '成功' : '失败'), e));
            });
          }));
      }
    },
    _scanPeerIfUnbound: function () {
      this.data.linkedMac
        ? s.default.follow('已有绑定关系，跳过对端搜索', this.data.linkedMac)
        : this.onScanPeer();
    },
    onScanPeer: function () {
      var e = this;
      this._profile &&
        !this.data.peerScanning &&
        (this.setData({
          peerScanning: !0,
          peerProbed: !0,
          peerDevices: [],
          peerScanRemain: 20,
        }),
        (this.peerScanner =
          this.peerScanner ||
          new r.default({
            targetCategoryId: this._profile.peer.categoryCode,
            sceneId: this._profile.sceneId,
            onUpdate: function (t) {
              return e.setData({
                peerDevices: t,
              });
            },
            onError: function (t) {
              (e.onStopScanPeer(), e._toast('扫描失败：'.concat(t)));
            },
          })),
        this.peerScanner.start(),
        this._startScanCountdown('peer'));
    },
    onStopScanPeer: function () {
      (this.peerScanner && this.peerScanner.stop(),
        this._clearScanCountdown('peer'),
        this.setData({
          peerScanning: !1,
          peerScanRemain: 0,
        }));
    },
    onRescanPeer: function () {
      this.onScanPeer();
    },
    onPeerDeviceClick: function (e) {
      var t = this;
      if (this._profile) {
        var n = e.detail.checked,
          i = e.currentTarget.dataset.item;
        n &&
          !this.data.binding &&
          (2 === this.data.selfState
            ? (this.onStopScanPeer(),
              this.setData({
                binding: !0,
                peerState: 1,
              }),
              wx.showLoading({
                mask: !0,
                title: '绑定中...',
              }),
              (this._bindSettled = !1),
              this._bindPeerFlow(i).catch(function (e) {
                (s.default.follow('[联动] 绑定流程异常', (e && e.message) || e),
                  t._destroyed ||
                    (t._bindSettled
                      ? t._toast('联动已配置，但同步未完成')
                      : t._abortBind('绑定失败，请重新绑定')));
              }))
            : this._toast('请先连接本机'.concat(this._profile.self.name)));
      }
    },
    _bindPeerFlow: function (i) {
      var a = this;
      return n(
        e().mark(function n() {
          var r, c, o, l, f, d, u;
          return e().wrap(function (e) {
            for (;;)
              switch ((e.prev = e.next)) {
                case 0:
                  return (
                    (r = Date.now()),
                    (e.next = 3),
                    Promise.all([a._connectPeer(i), a._checkPeerOccupied(i)])
                  );

                case 3:
                  if (((c = e.sent), (o = t(c, 2)), (l = o[0]), (f = o[1]), !a._destroyed)) {
                    e.next = 9;
                    break;
                  }
                  return e.abrupt('return');

                case 9:
                  if (
                    (s.default.follow('[联动耗时] 占用校验∥连接对端 '.concat(Date.now() - r, 'ms')),
                    !f)
                  ) {
                    e.next = 15;
                    break;
                  }
                  return (
                    l.ok && a.peerDevice.stopConnnect(),
                    (a.peerDevice = null),
                    a._abortBind('该'.concat(a._profile.peer.name, '已与其他产品联动，请先解绑')),
                    e.abrupt('return')
                  );

                case 15:
                  if (l.ok) {
                    e.next = 18;
                    break;
                  }
                  return (
                    a._abortBind(
                      l.timeout
                        ? '绑定超时，请重新绑定'
                        : '绑定失败，请重新绑定'.concat(l.msg ? '（' + l.msg + '）' : '')
                    ),
                    e.abrupt('return')
                  );

                case 18:
                  return (
                    a.setData({
                      peerState: 2,
                    }),
                    (d = Date.now()),
                    (e.next = 22),
                    a.peerDevice.probeReady(2e3)
                  );

                case 22:
                  if (((u = e.sent), !a._destroyed)) {
                    e.next = 25;
                    break;
                  }
                  return e.abrupt('return');

                case 25:
                  return (
                    (a._peerAcksReplies = u.acked),
                    s.default.follow(
                      '[联动耗时] 对端就绪探针 '.concat(Date.now() - d, 'ms') +
                        (u.acked ? '' : '（未应答，已按兜底时长继续）')
                    ),
                    (e.next = 29),
                    a._configScene(
                      !0,
                      i,
                      function (e, t) {
                        a._bindSettled = !0;
                        var n = !t.failed;
                        (wx.hideLoading(),
                          a.setData({
                            binding: !1,
                            linkedMac: i.mac,
                            linkedShowName: i.productName,
                            linkedModel: i.model,
                            sceneEnabled: n,
                          }),
                          a._toast(n ? '联动配置成功' : '联动配置未生效，请解绑后重新绑定'),
                          (e.enable = n),
                          a._syncSceneToCloud(e, i),
                          s.default.follow('[联动耗时] 绑定总计 '.concat(Date.now() - r, 'ms')));
                      },
                      function (e, t) {
                        e.failed &&
                          a.data.sceneEnabled &&
                          (a.setData({
                            sceneEnabled: !1,
                          }),
                          (t.enable = !1),
                          a._syncSceneToCloud(t, i),
                          a._toast('联动配置未生效，请解绑后重新绑定'));
                      }
                    )
                  );

                case 29:
                case 'end':
                  return e.stop();
              }
          }, n);
        })
      )();
    },
    _connectPeer: function (e) {
      var t = this;
      this._peerReconnectTimer && clearTimeout(this._peerReconnectTimer);
      var n = a.default.getInstance(e.mac);
      return (
        (n.role = this._profile.peer.name),
        (n.jmZtmxm = e.typeCode + ''),
        (this.peerDevice = n),
        new Promise(function (e) {
          var i = !1,
            a = function (n) {
              i || ((i = !0), clearTimeout(t._peerConnectTimer), e(n));
            };
          ((t._peerConnectTimer = setTimeout(function () {
            (n.stopConnnect(),
              a({
                ok: !1,
                timeout: !0,
              }));
          }, 15e3)),
            n.startConnect(function (e, t) {
              return a({
                ok: !!e,
                msg: t,
              });
            }));
        })
      );
    },
    _abortBind: function (e) {
      (wx.hideLoading(),
        this.setData({
          binding: !1,
          peerState: 0,
        }),
        this._toast(e),
        this.onScanPeer());
    },
    _shouldSkipCloud: function (e) {
      return (
        !!this.data.mockMode &&
        !m.isCloudPassthroughOn() &&
        (s.default.follow(
          '已跳过云端'.concat(e, '(mock)，如需透传请开启 cloud 开关(?cloud=1 或 mock 面板)')
        ),
        !0)
      );
    },
    _normMac: function (e) {
      return (e || '').toUpperCase().replace(/:/g, '');
    },
    _sideOfCategory: function (e, t) {
      if (!e || !Array.isArray(e.links)) return null;
      var n = null;
      return (
        e.links.forEach(function (e) {
          [e.trigger, e.exec].forEach(function (e) {
            !n &&
              e &&
              e.categoryCode == t &&
              e.mac &&
              (n = {
                mac: e.mac,
                barcode: (e.barcode || '') + '',
              });
          });
        }),
        n
      );
    },
    _checkPeerOccupied: function (e) {
      var t = this;
      return this._shouldSkipCloud('对端占用校验')
        ? Promise.resolve(!1)
        : (0, l.getDeviceScenes)({
            barcode: e.typeCode + '',
            mac: e.mac,
          })
            .then(function (e) {
              if (
                !(e && 200 == e.code && e.data && 1 == e.data.rtn && Array.isArray(e.data.scenes))
              )
                return !1;
              var n = e.data.scenes.find(function (e) {
                return e.id == t._profile.sceneId;
              });
              if (!n) return !1;
              var i = t._sideOfCategory(n, t._profile.self.categoryCode);
              return i
                ? t._normMac(i.mac) !== t._normMac(t.data.selfMac) ||
                    (s.default.follow('对端已绑定本机，放行重新绑定', i.mac), !1)
                : !!n.enable;
            })
            .catch(function () {
              return !1;
            });
    },
    _configScene: function (t, i, a, r) {
      var c = this;
      return n(
        e().mark(function n() {
          var o, l, f, d, u, h, m, _, S, v, g;
          return e().wrap(function (e) {
            for (;;)
              switch ((e.prev = e.next)) {
                case 0:
                  ((o = c._currentScene(i)),
                    (l = c._abortPendingConfig()),
                    (f = {
                      failed: !1,
                      enableAcked: !1,
                      timedOut: 0,
                      sent: 0,
                      acksExpected: !!c._peerAcksReplies,
                    }),
                    (d = Date.now()),
                    (u = []),
                    o.links.forEach(function (e) {
                      (u.push({
                        device: c._deviceForCategory(e.exec.categoryCode),
                        frame: p.build0C(t, o, e),
                        cmd: p.CMD.EXEC_CONFIG,
                        linkId: e.linkId,
                      }),
                        u.push({
                          device: c._deviceForCategory(e.trigger.categoryCode),
                          frame: p.build0A(t, o, e),
                          cmd: p.CMD.TRIGGER_CONFIG,
                          linkId: e.linkId,
                        }));
                    }),
                    (h = 0),
                    (m = u));

                case 7:
                  if (!(h < m.length)) {
                    e.next = 25;
                    break;
                  }
                  if (((_ = m[h]), c._isDeviceOnline(_.device))) {
                    e.next = 11;
                    break;
                  }
                  return e.abrupt('continue', 22);

                case 11:
                  return (
                    (e.next = 13),
                    _.device.writeAndWaitAck(
                      _.frame.buffer,
                      {
                        cmd: _.cmd,
                        sceneId: o.id,
                        linkId: _.linkId,
                      },
                      600,
                      l
                    )
                  );

                case 13:
                  if (((S = e.sent), c._configEpoch === l)) {
                    e.next = 16;
                    break;
                  }
                  return e.abrupt('return');

                case 16:
                  if (
                    (c._tallyAck(
                      S,
                      f,
                      'link'.concat(_.linkId, ' cmd=0x').concat(_.cmd.toString(16).toUpperCase())
                    ),
                    !S.acked)
                  ) {
                    e.next = 22;
                    break;
                  }
                  return ((e.next = 20), c._waitFrameGap());

                case 20:
                  if (c._configEpoch === l) {
                    e.next = 22;
                    break;
                  }
                  return e.abrupt('return');

                case 22:
                  (h++, (e.next = 7));
                  break;

                case 25:
                  return (
                    (v = Promise.all(
                      [c.selfDevice, c.peerDevice].map(function (e) {
                        return c._isDeviceOnline(e)
                          ? e.sendEnableSceneAwait(o.id, t, 600, l)
                          : Promise.resolve(null);
                      })
                    )),
                    s.default.follow(
                      '[联动耗时] 配置下发 '.concat(Date.now() - d, 'ms') +
                        '（配置帧'
                          .concat(u.length, '+使能帧2，失败=')
                          .concat(f.failed, ' 超时=')
                          .concat(f.timedOut, '）')
                    ),
                    a && a(o, f),
                    (e.next = 30),
                    v
                  );

                case 30:
                  if (((g = e.sent), c._configEpoch === l)) {
                    e.next = 33;
                    break;
                  }
                  return e.abrupt('return');

                case 33:
                  (g.forEach(function (e, t) {
                    return c._tallyAck(e, f, '0x0F '.concat(0 === t ? 'self' : 'peer'));
                  }),
                    (f.enableAcked = g.some(function (e) {
                      return e && e.acked && e.ok;
                    })),
                    f.acksExpected &&
                      f.sent > 0 &&
                      f.timedOut === f.sent &&
                      ((f.failed = !0),
                      s.default.follow(
                        '[联动] 探针已回执但配置帧全部无回执('
                          .concat(f.timedOut, '/')
                          .concat(f.sent, ')，判定链路异常')
                      )),
                    r && r(f, o));

                case 37:
                case 'end':
                  return e.stop();
              }
          }, n);
        })
      )();
    },
    _waitFrameGap: function () {
      return new Promise(function (e) {
        return setTimeout(e, 250);
      });
    },
    _tallyAck: function (e, t, n) {
      if (e) {
        if (((t.sent += 1), !e.acked))
          return (
            (t.timedOut += 1),
            void s.default.follow(
              '[联动] '.concat(n, ' 未收到应答，按原间隔继续（可能仅应答丢包）')
            )
          );
        e.ok || ((t.failed = !0), s.default.follow('[联动] '.concat(n, ' 设备回执失败(result=0)')));
      }
    },
    _currentScene: function (e) {
      var n,
        a = this._currentEnds(e),
        r = t(a, 2),
        c = r[0],
        o = r[1],
        s =
          (i((n = {}), this._profile.self.categoryCode, c),
          i(n, this._profile.peer.categoryCode, o),
          n);
      return this._buildScene(s);
    },
    _currentEnds: function (e) {
      var t = e ? e.mac : this.data.linkedMac;
      return [
        {
          mac: this.data.selfMac,
          barcode: this.selfDevice ? this.selfDevice.jmZtmxm + '' : '000000',
        },
        {
          mac: t,
          barcode: this.peerDevice ? this.peerDevice.jmZtmxm + '' : '000000',
        },
      ];
    },
    _buildScene: function (e) {
      var t = this,
        n = (0, c.getDefaultLinkSceneList)().find(function (e) {
          return e.id === t._profile.sceneId;
        });
      return (
        n.links.forEach(function (t) {
          [t.trigger, t.exec].forEach(function (t) {
            var n = e[t.categoryCode];
            n && ((t.mac = n.mac), (t.barcode = n.barcode));
          });
        }),
        n
      );
    },
    _isDeviceOnline: function (e) {
      return (
        !!e &&
        (e === this.selfDevice
          ? 2 === this.data.selfState
          : e === this.peerDevice && 2 === this.data.peerState)
      );
    },
    _deviceForCategory: function (e) {
      return e === this._profile.self.categoryCode ? this.selfDevice : this.peerDevice;
    },
    onToggleScene: function (e) {
      if (this._profile) {
        var t = e.detail.value,
          n = this._isDeviceOnline(this.selfDevice),
          i = this._isDeviceOnline(this.peerDevice);
        if (!n || !i)
          return (
            this.setData({
              sceneEnabled: !t,
            }),
            void this._toast(
              n
                ? ''.concat(this._profile.peer.name, '未连接，请先连接')
                : '本机'.concat(this._profile.self.name, '未连接，请先连接')
            )
          );
        (this.setData({
          sceneEnabled: t,
        }),
          this.selfDevice.sendEnableScene(this._profile.sceneId, t),
          this.peerDevice.sendEnableScene(this._profile.sceneId, t),
          this._toast(t ? '场景已开启' : '场景已关闭'));
        var a = this._currentScene();
        ((a.enable = t), this._syncSceneToCloud(a));
      }
    },
    onToggleSceneDisable: function () {
      this._profile &&
        (this.data.linkedMac
          ? 1 === this.data.peerState
            ? this._toast('正在连接'.concat(this._profile.peer.name, '，请稍候'))
            : 2 !== this.data.peerState
              ? this._toast('联动的产品已离线无法使用')
              : 2 !== this.data.selfState &&
                this._toast('本机'.concat(this._profile.self.name, '未连接，请先连接'))
          : this._toast('请先绑定1台联动的'.concat(this._profile.peer.name)));
    },
    onOpenUnbindDialog: function () {
      this._profile && 2 === this.data.selfState
        ? this.selectComponent('#confirm-unbind-dialog').show()
        : this._toast(
            '请等待本机'.concat(this._profile ? this._profile.self.name : '设备', '连接完成')
          );
    },
    onCancelUnbind: function () {
      this.selectComponent('#confirm-unbind-dialog').hide();
    },
    onConfirmUnbind: function () {
      var e = this;
      (this.selectComponent('#confirm-unbind-dialog').hide(),
        wx.showLoading({
          mask: !0,
          title: '设备解绑中...',
        }));
      var t = this.peerDevice;
      ((this._peerAcksReplies = !1),
        this._configScene(
          !1,
          null,
          function (t) {
            (wx.hideLoading(),
              e._removeSceneFromCloud(t),
              e._peerReconnectTimer && clearTimeout(e._peerReconnectTimer),
              e.setData({
                linkedMac: '',
                linkedShowName: '',
                linkedModel: '',
                peerState: 0,
                sceneEnabled: !1,
              }),
              e._toast('解绑成功'),
              e.onScanPeer());
          },
          function () {
            e.peerDevice === t && (t.stopConnnect(), (e.peerDevice = null));
          }
        ).catch(function (t) {
          (s.default.follow('[联动] 解绑流程异常', (t && t.message) || t),
            e._destroyed || (wx.hideLoading(), e._toast('解绑失败，请重试')));
        }));
    },
    _syncSceneToCloud: function (e, t) {
      ((0, f.updateLocalDeviceScenesWithScene)(e),
        this._postEndsSerially(this._markEndsUnsynced(this._currentEnds(t))));
    },
    _removeSceneFromCloud: function (e, t) {
      ((0, f.deleteScene)(e), this._postEndsSerially(this._markEndsUnsynced(this._currentEnds(t))));
    },
    _markEndsUnsynced: function (e) {
      var t = this._profile.sceneId;
      return e.map(function (e) {
        return e.mac
          ? Object.assign({}, e, {
              rev: (0, f.markSceneUnsynced)(e.mac, t),
            })
          : e;
      });
    },
    _mergeWithCloudScenes: function (e) {
      var t = this._profile.sceneId,
        n = (0, f.getLocalDeviceScenes)(e.mac) || [],
        i = n.find(function (e) {
          return e.id == t;
        });
      return (0, l.getDeviceScenes)({
        barcode: e.barcode,
        mac: e.mac,
      })
        .then(function (t) {
          return t && 200 == t.code && t.data && 1 == t.data.rtn && Array.isArray(t.data.scenes)
            ? t.data.scenes
            : (s.default.follow('云端无该端场景记录，按本地列表上报', e.mac), null);
        })
        .catch(function () {
          return (
            s.default.follow('云端场景拉取失败，退回本地列表上报(可能覆盖对端其他场景)', e.mac),
            null
          );
        })
        .then(function (a) {
          if (!a) return n;
          if (!i)
            return a.filter(function (e) {
              return e.id != t;
            });
          var r = a.some(function (e) {
              return e.id == t;
            }),
            c = a.map(function (e) {
              return e.id == t ? i : e;
            });
          return (
            r || c.push(i),
            s.default.follow('云端场景合并完成', e.mac, '共' + c.length + '个场景'),
            c
          );
        });
    },
    _postEndsSerially: function (e) {
      var t = this;
      if (!this._shouldSkipCloud('场景上报') && e && e.length) {
        S = S.then(function () {
          return e
            .reduce(function (e, n) {
              return e.then(function () {
                return n.mac
                  ? t
                      ._mergeWithCloudScenes(n)
                      .then(function (e) {
                        return (0, l.updateDeviceScene)({
                          mac: n.mac,
                          barcode: n.barcode,
                          scenes: e,
                        });
                      })
                      .then(function (e) {
                        e &&
                          200 == e.code &&
                          ((0, f.markSceneSynced)(n.mac, t._profile.sceneId, n.rev),
                          s.default.follow('场景云端同步成功', n.mac));
                      })
                  : Promise.resolve();
              });
            }, Promise.resolve())
            .catch(function (e) {
              return s.default.follow('场景云端同步失败(不阻塞BLE，底层已提示一次)', e);
            });
        });
      }
    },
    preventTouchMove: function () {},
    onBuy: function () {
      wx.navigateToMiniProgram({
        appId: 'wxe904259626fd02bc',
        fail: function () {
          console.log('-- 跳转商城失败 --');
        },
      });
    },
    _toast: function (e) {
      wx.showToast({
        title: e,
        icon: 'none',
        duration: 2500,
      });
    },
  },
});
