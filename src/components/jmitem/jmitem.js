'use strict';

var e = require('miniprogram-computed').behavior;

Component({
  behaviors: [e],
  properties: {
    secondPlan: {
      type: Boolean,
      value: !1,
    },
    model: {
      type: String,
      value: '',
      observer: 'modelChanged',
    },
    title: {
      type: String,
      value: '-',
    },
    content: {
      type: String,
      value: '-',
    },
    rssi: {
      type: Number,
      value: 0,
    },
  },
  computed: {
    rssiImageIcon: function (e) {
      return e.secondPlan
        ? e.rssi > -90
          ? '/image/ic_level_3.png'
          : e.rssi > -100
            ? '/image/ic_level_2.png'
            : '/image/ic_level_1.png'
        : e.rssi > -65
          ? '/image/ic_level_3.png'
          : e.rssi > -75
            ? '/image/ic_level_2.png'
            : '/image/ic_level_1.png';
    },
  },
  data: {
    avatar: 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/default.png',
  },
  methods: {
    modelChanged: function (e) {
      var o = 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/nfctoilet/'.concat(
        e,
        '/product.png'
      );
      (console.log('url =', o),
        this.setData({
          avatar: o,
        }));
    },
    imageLoadError: function () {
      this.setData({
        avatar: 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/default.png',
      });
    },
  },
});
