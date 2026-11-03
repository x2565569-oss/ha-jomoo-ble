var __pageFrameStartTime__ = __pageFrameStartTime__ || Date.now();
var __webviewId__ = __webviewId__;
var __wxAppCode__ = __wxAppCode__ || {};
var __mainPageFrameReady__ = window.__mainPageFrameReady__ || function () {};
var __WXML_GLOBAL__ = __WXML_GLOBAL__ || {
  entrys: {},
  defines: {},
  modules: {},
  ops: [],
  wxs_nf_init: undefined,
  total_ops: 0,
};
var __vd_version_info__ = __vd_version_info__ || {};
/*v0.5vv_20211229_syb_scopedata*/ window.__wcc_version__ = 'v0.5vv_20211229_syb_scopedata';
window.__wcc_version_info__ = {
  customComponents: true,
  fixZeroRpx: true,
  propValueDeepCopy: false,
};
var $gwxc;
var $gaic = {};
$gwx = function (path, global) {
  if (typeof global === 'undefined') global = {};
  if (typeof __WXML_GLOBAL__ === 'undefined') {
    __WXML_GLOBAL__ = {};
  }
  __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
  function _(a, b) {
    if (typeof b != 'undefined') a.children.push(b);
  }
  function _v(k) {
    if (typeof k != 'undefined') return { tag: 'virtual', wxKey: k, children: [] };
    return { tag: 'virtual', children: [] };
  }
  function _n(tag) {
    return { tag: 'wx-' + tag, attr: {}, children: [], n: [], raw: {}, generics: {} };
  }
  function _p(a, b) {
    b && a.properities.push(b);
  }
  function _s(scope, env, key) {
    return typeof scope[key] != 'undefined' ? scope[key] : env[key];
  }
  function _wp(m) {
    console.warn('WXMLRT_$gwx:' + m);
  }
  function _wl(tname, prefix) {
    _wp(prefix + ':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.');
  }
  $gwn = console.warn;
  $gwl = console.log;
  function $gwh() {
    function x() {}
    x.prototype = {
      hn: function (obj, all) {
        if (typeof obj == 'object') {
          var cnt = 0;
          var any1 = false,
            any2 = false;
          for (var x in obj) {
            any1 = any1 | (x === '__value__');
            any2 = any2 | (x === '__wxspec__');
            cnt++;
            if (cnt > 2) break;
          }
          return cnt == 2 &&
            any1 &&
            any2 &&
            (all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h')
            ? 'h'
            : 'n';
        }
        return 'n';
      },
      nh: function (obj, special) {
        return { __value__: obj, __wxspec__: special ? special : true };
      },
      rv: function (obj) {
        return this.hn(obj, true) === 'n' ? obj : this.rv(obj.__value__);
      },
      hm: function (obj) {
        if (typeof obj == 'object') {
          var cnt = 0;
          var any1 = false,
            any2 = false;
          for (var x in obj) {
            any1 = any1 | (x === '__value__');
            any2 = any2 | (x === '__wxspec__');
            cnt++;
            if (cnt > 2) break;
          }
          return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__));
        }
        return false;
      },
    };
    return new x();
  }
  wh = $gwh();
  function $gstack(s) {
    var tmp = s.split('\n ' + ' ' + ' ' + ' ');
    for (var i = 0; i < tmp.length; ++i) {
      if (0 == i) continue;
      if (')' === tmp[i][tmp[i].length - 1]) tmp[i] = tmp[i].replace(/\s\(.*\)$/, '');
      else tmp[i] = 'at anonymous function';
    }
    return tmp.join('\n ' + ' ' + ' ' + ' ');
  }
  function $gwrt(should_pass_type_info) {
    function ArithmeticEv(ops, e, s, g, o) {
      var _f = false;
      var rop = ops[0][1];
      var _a, _b, _c, _d, _aa, _bb;
      switch (rop) {
        case '?:':
          _a = rev(ops[1], e, s, g, o, _f);
          _c = should_pass_type_info && wh.hn(_a) === 'h';
          _d = wh.rv(_a) ? rev(ops[2], e, s, g, o, _f) : rev(ops[3], e, s, g, o, _f);
          _d = _c && wh.hn(_d) === 'n' ? wh.nh(_d, 'c') : _d;
          return _d;
          break;
        case '&&':
          _a = rev(ops[1], e, s, g, o, _f);
          _c = should_pass_type_info && wh.hn(_a) === 'h';
          _d = wh.rv(_a) ? rev(ops[2], e, s, g, o, _f) : wh.rv(_a);
          _d = _c && wh.hn(_d) === 'n' ? wh.nh(_d, 'c') : _d;
          return _d;
          break;
        case '||':
          _a = rev(ops[1], e, s, g, o, _f);
          _c = should_pass_type_info && wh.hn(_a) === 'h';
          _d = wh.rv(_a) ? wh.rv(_a) : rev(ops[2], e, s, g, o, _f);
          _d = _c && wh.hn(_d) === 'n' ? wh.nh(_d, 'c') : _d;
          return _d;
          break;
        case '+':
        case '*':
        case '/':
        case '%':
        case '|':
        case '^':
        case '&':
        case '===':
        case '==':
        case '!=':
        case '!==':
        case '>=':
        case '<=':
        case '>':
        case '<':
        case '<<':
        case '>>':
          _a = rev(ops[1], e, s, g, o, _f);
          _b = rev(ops[2], e, s, g, o, _f);
          _c = should_pass_type_info && (wh.hn(_a) === 'h' || wh.hn(_b) === 'h');
          switch (rop) {
            case '+':
              _d = wh.rv(_a) + wh.rv(_b);
              break;
            case '*':
              _d = wh.rv(_a) * wh.rv(_b);
              break;
            case '/':
              _d = wh.rv(_a) / wh.rv(_b);
              break;
            case '%':
              _d = wh.rv(_a) % wh.rv(_b);
              break;
            case '|':
              _d = wh.rv(_a) | wh.rv(_b);
              break;
            case '^':
              _d = wh.rv(_a) ^ wh.rv(_b);
              break;
            case '&':
              _d = wh.rv(_a) & wh.rv(_b);
              break;
            case '===':
              _d = wh.rv(_a) === wh.rv(_b);
              break;
            case '==':
              _d = wh.rv(_a) == wh.rv(_b);
              break;
            case '!=':
              _d = wh.rv(_a) != wh.rv(_b);
              break;
            case '!==':
              _d = wh.rv(_a) !== wh.rv(_b);
              break;
            case '>=':
              _d = wh.rv(_a) >= wh.rv(_b);
              break;
            case '<=':
              _d = wh.rv(_a) <= wh.rv(_b);
              break;
            case '>':
              _d = wh.rv(_a) > wh.rv(_b);
              break;
            case '<':
              _d = wh.rv(_a) < wh.rv(_b);
              break;
            case '<<':
              _d = wh.rv(_a) << wh.rv(_b);
              break;
            case '>>':
              _d = wh.rv(_a) >> wh.rv(_b);
              break;
            default:
              break;
          }
          return _c ? wh.nh(_d, 'c') : _d;
          break;
        case '-':
          _a = ops.length === 3 ? rev(ops[1], e, s, g, o, _f) : 0;
          _b = ops.length === 3 ? rev(ops[2], e, s, g, o, _f) : rev(ops[1], e, s, g, o, _f);
          _c = should_pass_type_info && (wh.hn(_a) === 'h' || wh.hn(_b) === 'h');
          _d = _c ? wh.rv(_a) - wh.rv(_b) : _a - _b;
          return _c ? wh.nh(_d, 'c') : _d;
          break;
        case '!':
          _a = rev(ops[1], e, s, g, o, _f);
          _c = should_pass_type_info && wh.hn(_a) == 'h';
          _d = !wh.rv(_a);
          return _c ? wh.nh(_d, 'c') : _d;
        case '~':
          _a = rev(ops[1], e, s, g, o, _f);
          _c = should_pass_type_info && wh.hn(_a) == 'h';
          _d = ~wh.rv(_a);
          return _c ? wh.nh(_d, 'c') : _d;
        default:
          $gwn('unrecognized op' + rop);
      }
    }
    function rev(ops, e, s, g, o, newap) {
      var op = ops[0];
      var _f = false;
      if (typeof newap !== 'undefined') o.ap = newap;
      if (typeof op === 'object') {
        var vop = op[0];
        var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
        switch (vop) {
          case 2:
            return ArithmeticEv(ops, e, s, g, o);
            break;
          case 4:
            return rev(ops[1], e, s, g, o, _f);
            break;
          case 5:
            switch (ops.length) {
              case 2:
                _a = rev(ops[1], e, s, g, o, _f);
                return should_pass_type_info ? [_a] : [wh.rv(_a)];
                return [_a];
                break;
              case 1:
                return [];
                break;
              default:
                _a = rev(ops[1], e, s, g, o, _f);
                _b = rev(ops[2], e, s, g, o, _f);
                _a.push(should_pass_type_info ? _b : wh.rv(_b));
                return _a;
                break;
            }
            break;
          case 6:
            _a = rev(ops[1], e, s, g, o);
            var ap = o.ap;
            _ta = wh.hn(_a) === 'h';
            _aa = _ta ? wh.rv(_a) : _a;
            o.is_affected |= _ta;
            if (should_pass_type_info) {
              if (_aa === null || typeof _aa === 'undefined') {
                return _ta ? wh.nh(undefined, 'e') : undefined;
              }
              _b = rev(ops[2], e, s, g, o, _f);
              _tb = wh.hn(_b) === 'h';
              _bb = _tb ? wh.rv(_b) : _b;
              o.ap = ap;
              o.is_affected |= _tb;
              if (
                _bb === null ||
                typeof _bb === 'undefined' ||
                _bb === '__proto__' ||
                _bb === 'prototype' ||
                _bb === 'caller'
              ) {
                return _ta || _tb ? wh.nh(undefined, 'e') : undefined;
              }
              _d = _aa[_bb];
              if (typeof _d === 'function' && !ap) _d = undefined;
              _td = wh.hn(_d) === 'h';
              o.is_affected |= _td;
              return _ta || _tb ? (_td ? _d : wh.nh(_d, 'e')) : _d;
            } else {
              if (_aa === null || typeof _aa === 'undefined') {
                return undefined;
              }
              _b = rev(ops[2], e, s, g, o, _f);
              _tb = wh.hn(_b) === 'h';
              _bb = _tb ? wh.rv(_b) : _b;
              o.ap = ap;
              o.is_affected |= _tb;
              if (
                _bb === null ||
                typeof _bb === 'undefined' ||
                _bb === '__proto__' ||
                _bb === 'prototype' ||
                _bb === 'caller'
              ) {
                return undefined;
              }
              _d = _aa[_bb];
              if (typeof _d === 'function' && !ap) _d = undefined;
              _td = wh.hn(_d) === 'h';
              o.is_affected |= _td;
              return _td ? wh.rv(_d) : _d;
            }
          case 7:
            switch (ops[1][0]) {
              case 11:
                o.is_affected |= wh.hn(g) === 'h';
                return g;
              case 3:
                _s = wh.rv(s);
                _e = wh.rv(e);
                _b = ops[1][1];
                if (g && g.f && g.f.hasOwnProperty(_b)) {
                  _a = g.f;
                  o.ap = true;
                } else {
                  _a =
                    _s && _s.hasOwnProperty(_b) ? s : _e && _e.hasOwnProperty(_b) ? e : undefined;
                }
                if (should_pass_type_info) {
                  if (_a) {
                    _ta = wh.hn(_a) === 'h';
                    _aa = _ta ? wh.rv(_a) : _a;
                    _d = _aa[_b];
                    _td = wh.hn(_d) === 'h';
                    o.is_affected |= _ta || _td;
                    _d = _ta && !_td ? wh.nh(_d, 'e') : _d;
                    return _d;
                  }
                } else {
                  if (_a) {
                    _ta = wh.hn(_a) === 'h';
                    _aa = _ta ? wh.rv(_a) : _a;
                    _d = _aa[_b];
                    _td = wh.hn(_d) === 'h';
                    o.is_affected |= _ta || _td;
                    return wh.rv(_d);
                  }
                }
                return undefined;
            }
            break;
          case 8:
            _a = {};
            _a[ops[1]] = rev(ops[2], e, s, g, o, _f);
            return _a;
            break;
          case 9:
            _a = rev(ops[1], e, s, g, o, _f);
            _b = rev(ops[2], e, s, g, o, _f);
            function merge(_a, _b, _ow) {
              var ka, _bbk;
              _ta = wh.hn(_a) === 'h';
              _tb = wh.hn(_b) === 'h';
              _aa = wh.rv(_a);
              _bb = wh.rv(_b);
              for (var k in _bb) {
                if (_ow || !_aa.hasOwnProperty(k)) {
                  _aa[k] = should_pass_type_info
                    ? _tb
                      ? wh.nh(_bb[k], 'e')
                      : _bb[k]
                    : wh.rv(_bb[k]);
                }
              }
              return _a;
            }
            var _c = _a;
            var _ow = true;
            if (typeof ops[1][0] === 'object' && ops[1][0][0] === 10) {
              _a = _b;
              _b = _c;
              _ow = false;
            }
            if (typeof ops[1][0] === 'object' && ops[1][0][0] === 10) {
              var _r = {};
              return merge(merge(_r, _a, _ow), _b, _ow);
            } else return merge(_a, _b, _ow);
            break;
          case 10:
            _a = rev(ops[1], e, s, g, o, _f);
            _a = should_pass_type_info ? _a : wh.rv(_a);
            return _a;
            break;
          case 12:
            var _r;
            _a = rev(ops[1], e, s, g, o);
            if (!o.ap) {
              return should_pass_type_info && wh.hn(_a) === 'h' ? wh.nh(_r, 'f') : _r;
            }
            var ap = o.ap;
            _b = rev(ops[2], e, s, g, o, _f);
            o.ap = ap;
            _ta = wh.hn(_a) === 'h';
            _tb = _ca(_b);
            _aa = wh.rv(_a);
            _bb = wh.rv(_b);
            snap_bb = $gdc(_bb, 'nv_');
            try {
              _r = typeof _aa === 'function' ? $gdc(_aa.apply(null, snap_bb)) : undefined;
            } catch (e) {
              e.message = e.message.replace(/nv_/g, '');
              e.stack = e.stack.substring(0, e.stack.indexOf('\n', e.stack.lastIndexOf('at nv_')));
              e.stack = e.stack.replace(/\snv_/g, ' ');
              e.stack = $gstack(e.stack);
              if (g.debugInfo) {
                e.stack +=
                  '\n ' +
                  ' ' +
                  ' ' +
                  ' at ' +
                  g.debugInfo[0] +
                  ':' +
                  g.debugInfo[1] +
                  ':' +
                  g.debugInfo[2];
                console.error(e);
              }
              _r = undefined;
            }
            return should_pass_type_info && (_tb || _ta) ? wh.nh(_r, 'f') : _r;
        }
      } else {
        if (op === 3 || op === 1) return ops[1];
        else if (op === 11) {
          var _a = '';
          for (var i = 1; i < ops.length; i++) {
            var xp = wh.rv(rev(ops[i], e, s, g, o, _f));
            _a += typeof xp === 'undefined' ? '' : xp;
          }
          return _a;
        }
      }
    }
    function wrapper(ops, e, s, g, o, newap) {
      if (ops[0] == '11182016') {
        g.debugInfo = ops[2];
        return rev(ops[1], e, s, g, o, newap);
      } else {
        g.debugInfo = null;
        return rev(ops, e, s, g, o, newap);
      }
    }
    return wrapper;
  }
  gra = $gwrt(true);
  grb = $gwrt(false);
  function TestTest(expr, ops, e, s, g, expect_a, expect_b, expect_affected) {
    {
      var o = { is_affected: false };
      var a = gra(ops, e, s, g, o);
      if (JSON.stringify(a) != JSON.stringify(expect_a) || o.is_affected != expect_affected) {
        console.warn(
          'A. ' +
            expr +
            ' get result ' +
            JSON.stringify(a) +
            ', ' +
            o.is_affected +
            ', but ' +
            JSON.stringify(expect_a) +
            ', ' +
            expect_affected +
            ' is expected'
        );
      }
    }
    {
      var o = { is_affected: false };
      var a = grb(ops, e, s, g, o);
      if (JSON.stringify(a) != JSON.stringify(expect_b) || o.is_affected != expect_affected) {
        console.warn(
          'B. ' +
            expr +
            ' get result ' +
            JSON.stringify(a) +
            ', ' +
            o.is_affected +
            ', but ' +
            JSON.stringify(expect_b) +
            ', ' +
            expect_affected +
            ' is expected'
        );
      }
    }
  }

  function wfor(to_iter, func, env, _s, global, father, itemname, indexname, keyname) {
    var _n = wh.hn(to_iter) === 'n';
    var scope = wh.rv(_s);
    var has_old_item = scope.hasOwnProperty(itemname);
    var has_old_index = scope.hasOwnProperty(indexname);
    var old_item = scope[itemname];
    var old_index = scope[indexname];
    var full = Object.prototype.toString.call(wh.rv(to_iter));
    var type = full[8];
    if (type === 'N' && full[10] === 'l') type = 'X';
    var _y;
    if (_n) {
      if (type === 'A') {
        var r_iter_item;
        for (var i = 0; i < to_iter.length; i++) {
          scope[itemname] = to_iter[i];
          scope[indexname] = _n ? i : wh.nh(i, 'h');
          r_iter_item = wh.rv(to_iter[i]);
          var key =
            keyname && r_iter_item
              ? keyname === '*this'
                ? r_iter_item
                : wh.rv(r_iter_item[keyname])
              : undefined;
          _y = _v(key);
          _(father, _y);
          func(env, scope, _y, global);
        }
      } else if (type === 'O') {
        var i = 0;
        var r_iter_item;
        for (var k in to_iter) {
          scope[itemname] = to_iter[k];
          scope[indexname] = _n ? k : wh.nh(k, 'h');
          r_iter_item = wh.rv(to_iter[k]);
          var key =
            keyname && r_iter_item
              ? keyname === '*this'
                ? r_iter_item
                : wh.rv(r_iter_item[keyname])
              : undefined;
          _y = _v(key);
          _(father, _y);
          func(env, scope, _y, global);
          i++;
        }
      } else if (type === 'S') {
        for (var i = 0; i < to_iter.length; i++) {
          scope[itemname] = to_iter[i];
          scope[indexname] = _n ? i : wh.nh(i, 'h');
          _y = _v(to_iter[i] + i);
          _(father, _y);
          func(env, scope, _y, global);
        }
      } else if (type === 'N') {
        for (var i = 0; i < to_iter; i++) {
          scope[itemname] = i;
          scope[indexname] = _n ? i : wh.nh(i, 'h');
          _y = _v(i);
          _(father, _y);
          func(env, scope, _y, global);
        }
      } else {
      }
    } else {
      var r_to_iter = wh.rv(to_iter);
      var r_iter_item, iter_item;
      if (type === 'A') {
        for (var i = 0; i < r_to_iter.length; i++) {
          iter_item = r_to_iter[i];
          iter_item = wh.hn(iter_item) === 'n' ? wh.nh(iter_item, 'h') : iter_item;
          r_iter_item = wh.rv(iter_item);
          scope[itemname] = iter_item;
          scope[indexname] = _n ? i : wh.nh(i, 'h');
          var key =
            keyname && r_iter_item
              ? keyname === '*this'
                ? r_iter_item
                : wh.rv(r_iter_item[keyname])
              : undefined;
          _y = _v(key);
          _(father, _y);
          func(env, scope, _y, global);
        }
      } else if (type === 'O') {
        var i = 0;
        for (var k in r_to_iter) {
          iter_item = r_to_iter[k];
          iter_item = wh.hn(iter_item) === 'n' ? wh.nh(iter_item, 'h') : iter_item;
          r_iter_item = wh.rv(iter_item);
          scope[itemname] = iter_item;
          scope[indexname] = _n ? k : wh.nh(k, 'h');
          var key =
            keyname && r_iter_item
              ? keyname === '*this'
                ? r_iter_item
                : wh.rv(r_iter_item[keyname])
              : undefined;
          _y = _v(key);
          _(father, _y);
          func(env, scope, _y, global);
          i++;
        }
      } else if (type === 'S') {
        for (var i = 0; i < r_to_iter.length; i++) {
          iter_item = wh.nh(r_to_iter[i], 'h');
          scope[itemname] = iter_item;
          scope[indexname] = _n ? i : wh.nh(i, 'h');
          _y = _v(to_iter[i] + i);
          _(father, _y);
          func(env, scope, _y, global);
        }
      } else if (type === 'N') {
        for (var i = 0; i < r_to_iter; i++) {
          iter_item = wh.nh(i, 'h');
          scope[itemname] = iter_item;
          scope[indexname] = _n ? i : wh.nh(i, 'h');
          _y = _v(i);
          _(father, _y);
          func(env, scope, _y, global);
        }
      } else {
      }
    }
    if (has_old_item) {
      scope[itemname] = old_item;
    } else {
      delete scope[itemname];
    }
    if (has_old_index) {
      scope[indexname] = old_index;
    } else {
      delete scope[indexname];
    }
  }

  function _ca(o) {
    if (wh.hn(o) == 'h') return true;
    if (typeof o !== 'object') return false;
    for (var i in o) {
      if (o.hasOwnProperty(i)) {
        if (_ca(o[i])) return true;
      }
    }
    return false;
  }
  function _da(node, attrname, opindex, raw, o) {
    var isaffected = false;
    var value = $gdc(raw, '', 2);
    if (o.ap && value && value.constructor === Function) {
      attrname = '$wxs:' + attrname;
      node.attr['$gdc'] = $gdc;
    }
    if (o.is_affected || _ca(raw)) {
      node.n.push(attrname);
      node.raw[attrname] = raw;
    }
    node.attr[attrname] = value;
  }
  function _r(node, attrname, opindex, env, scope, global) {
    global.opindex = opindex;
    var o = {},
      _env;
    var a = grb(z[opindex], env, scope, global, o);
    _da(node, attrname, opindex, a, o);
  }
  function _rz(z, node, attrname, opindex, env, scope, global) {
    global.opindex = opindex;
    var o = {},
      _env;
    var a = grb(z[opindex], env, scope, global, o);
    _da(node, attrname, opindex, a, o);
  }
  function _o(opindex, env, scope, global) {
    global.opindex = opindex;
    var nothing = {};
    var r = grb(z[opindex], env, scope, global, nothing);
    return r && r.constructor === Function ? undefined : r;
  }
  function _oz(z, opindex, env, scope, global) {
    global.opindex = opindex;
    var nothing = {};
    var r = grb(z[opindex], env, scope, global, nothing);
    return r && r.constructor === Function ? undefined : r;
  }
  function _1(opindex, env, scope, global, o) {
    var o = o || {};
    global.opindex = opindex;
    return gra(z[opindex], env, scope, global, o);
  }
  function _1z(z, opindex, env, scope, global, o) {
    var o = o || {};
    global.opindex = opindex;
    return gra(z[opindex], env, scope, global, o);
  }
  function _2(opindex, func, env, scope, global, father, itemname, indexname, keyname) {
    var o = {};
    var to_iter = _1(opindex, env, scope, global);
    wfor(to_iter, func, env, scope, global, father, itemname, indexname, keyname);
  }
  function _2z(z, opindex, func, env, scope, global, father, itemname, indexname, keyname) {
    var o = {};
    var to_iter = _1z(z, opindex, env, scope, global);
    wfor(to_iter, func, env, scope, global, father, itemname, indexname, keyname);
  }

  function _m(tag, attrs, generics, env, scope, global) {
    var tmp = _n(tag);
    var base = 0;
    for (var i = 0; i < attrs.length; i += 2) {
      if (base + attrs[i + 1] < 0) {
        tmp.attr[attrs[i]] = true;
      } else {
        _r(tmp, attrs[i], base + attrs[i + 1], env, scope, global);
        if (base === 0) base = attrs[i + 1];
      }
    }
    for (var i = 0; i < generics.length; i += 2) {
      if (base + generics[i + 1] < 0) {
        tmp.generics[generics[i]] = '';
      } else {
        var $t = grb(z[base + generics[i + 1]], env, scope, global);
        if ($t != '') $t = 'wx-' + $t;
        tmp.generics[generics[i]] = $t;
        if (base === 0) base = generics[i + 1];
      }
    }
    return tmp;
  }
  function _mz(z, tag, attrs, generics, env, scope, global) {
    var tmp = _n(tag);
    var base = 0;
    for (var i = 0; i < attrs.length; i += 2) {
      if (base + attrs[i + 1] < 0) {
        tmp.attr[attrs[i]] = true;
      } else {
        _rz(z, tmp, attrs[i], base + attrs[i + 1], env, scope, global);
        if (base === 0) base = attrs[i + 1];
      }
    }
    for (var i = 0; i < generics.length; i += 2) {
      if (base + generics[i + 1] < 0) {
        tmp.generics[generics[i]] = '';
      } else {
        var $t = grb(z[base + generics[i + 1]], env, scope, global);
        if ($t != '') $t = 'wx-' + $t;
        tmp.generics[generics[i]] = $t;
        if (base === 0) base = generics[i + 1];
      }
    }
    return tmp;
  }

  var nf_init = function () {
    if (typeof __WXML_GLOBAL__ === 'undefined' || undefined === __WXML_GLOBAL__.wxs_nf_init) {
      nf_init_Object();
      nf_init_Function();
      nf_init_Array();
      nf_init_String();
      nf_init_Boolean();
      nf_init_Number();
      nf_init_Math();
      nf_init_Date();
      nf_init_RegExp();
    }
    if (typeof __WXML_GLOBAL__ !== 'undefined') __WXML_GLOBAL__.wxs_nf_init = true;
  };
  var nf_init_Object = function () {
    Object.defineProperty(Object.prototype, 'nv_constructor', { writable: true, value: 'Object' });
    Object.defineProperty(Object.prototype, 'nv_toString', {
      writable: true,
      value: function () {
        return '[object Object]';
      },
    });
  };
  var nf_init_Function = function () {
    Object.defineProperty(Function.prototype, 'nv_constructor', {
      writable: true,
      value: 'Function',
    });
    Object.defineProperty(Function.prototype, 'nv_length', {
      get: function () {
        return this.length;
      },
      set: function () {},
    });
    Object.defineProperty(Function.prototype, 'nv_toString', {
      writable: true,
      value: function () {
        return '[function Function]';
      },
    });
  };
  var nf_init_Array = function () {
    Object.defineProperty(Array.prototype, 'nv_toString', {
      writable: true,
      value: function () {
        return this.nv_join();
      },
    });
    Object.defineProperty(Array.prototype, 'nv_join', {
      writable: true,
      value: function (s) {
        s = undefined == s ? ',' : s;
        var r = '';
        for (var i = 0; i < this.length; ++i) {
          if (0 != i) r += s;
          if (null == this[i] || undefined == this[i]) r += '';
          else if (typeof this[i] == 'function') r += this[i].nv_toString();
          else if (typeof this[i] == 'object' && this[i].nv_constructor === 'Array')
            r += this[i].nv_join();
          else r += this[i].toString();
        }
        return r;
      },
    });
    Object.defineProperty(Array.prototype, 'nv_constructor', { writable: true, value: 'Array' });
    Object.defineProperty(Array.prototype, 'nv_concat', {
      writable: true,
      value: Array.prototype.concat,
    });
    Object.defineProperty(Array.prototype, 'nv_pop', {
      writable: true,
      value: Array.prototype.pop,
    });
    Object.defineProperty(Array.prototype, 'nv_push', {
      writable: true,
      value: Array.prototype.push,
    });
    Object.defineProperty(Array.prototype, 'nv_reverse', {
      writable: true,
      value: Array.prototype.reverse,
    });
    Object.defineProperty(Array.prototype, 'nv_shift', {
      writable: true,
      value: Array.prototype.shift,
    });
    Object.defineProperty(Array.prototype, 'nv_slice', {
      writable: true,
      value: Array.prototype.slice,
    });
    Object.defineProperty(Array.prototype, 'nv_sort', {
      writable: true,
      value: Array.prototype.sort,
    });
    Object.defineProperty(Array.prototype, 'nv_splice', {
      writable: true,
      value: Array.prototype.splice,
    });
    Object.defineProperty(Array.prototype, 'nv_unshift', {
      writable: true,
      value: Array.prototype.unshift,
    });
    Object.defineProperty(Array.prototype, 'nv_indexOf', {
      writable: true,
      value: Array.prototype.indexOf,
    });
    Object.defineProperty(Array.prototype, 'nv_lastIndexOf', {
      writable: true,
      value: Array.prototype.lastIndexOf,
    });
    Object.defineProperty(Array.prototype, 'nv_every', {
      writable: true,
      value: Array.prototype.every,
    });
    Object.defineProperty(Array.prototype, 'nv_some', {
      writable: true,
      value: Array.prototype.some,
    });
    Object.defineProperty(Array.prototype, 'nv_forEach', {
      writable: true,
      value: Array.prototype.forEach,
    });
    Object.defineProperty(Array.prototype, 'nv_map', {
      writable: true,
      value: Array.prototype.map,
    });
    Object.defineProperty(Array.prototype, 'nv_filter', {
      writable: true,
      value: Array.prototype.filter,
    });
    Object.defineProperty(Array.prototype, 'nv_reduce', {
      writable: true,
      value: Array.prototype.reduce,
    });
    Object.defineProperty(Array.prototype, 'nv_reduceRight', {
      writable: true,
      value: Array.prototype.reduceRight,
    });
    Object.defineProperty(Array.prototype, 'nv_length', {
      get: function () {
        return this.length;
      },
      set: function (value) {
        this.length = value;
      },
    });
  };
  var nf_init_String = function () {
    Object.defineProperty(String.prototype, 'nv_constructor', { writable: true, value: 'String' });
    Object.defineProperty(String.prototype, 'nv_toString', {
      writable: true,
      value: String.prototype.toString,
    });
    Object.defineProperty(String.prototype, 'nv_valueOf', {
      writable: true,
      value: String.prototype.valueOf,
    });
    Object.defineProperty(String.prototype, 'nv_charAt', {
      writable: true,
      value: String.prototype.charAt,
    });
    Object.defineProperty(String.prototype, 'nv_charCodeAt', {
      writable: true,
      value: String.prototype.charCodeAt,
    });
    Object.defineProperty(String.prototype, 'nv_concat', {
      writable: true,
      value: String.prototype.concat,
    });
    Object.defineProperty(String.prototype, 'nv_indexOf', {
      writable: true,
      value: String.prototype.indexOf,
    });
    Object.defineProperty(String.prototype, 'nv_lastIndexOf', {
      writable: true,
      value: String.prototype.lastIndexOf,
    });
    Object.defineProperty(String.prototype, 'nv_localeCompare', {
      writable: true,
      value: String.prototype.localeCompare,
    });
    Object.defineProperty(String.prototype, 'nv_match', {
      writable: true,
      value: String.prototype.match,
    });
    Object.defineProperty(String.prototype, 'nv_replace', {
      writable: true,
      value: String.prototype.replace,
    });
    Object.defineProperty(String.prototype, 'nv_search', {
      writable: true,
      value: String.prototype.search,
    });
    Object.defineProperty(String.prototype, 'nv_slice', {
      writable: true,
      value: String.prototype.slice,
    });
    Object.defineProperty(String.prototype, 'nv_split', {
      writable: true,
      value: String.prototype.split,
    });
    Object.defineProperty(String.prototype, 'nv_substring', {
      writable: true,
      value: String.prototype.substring,
    });
    Object.defineProperty(String.prototype, 'nv_toLowerCase', {
      writable: true,
      value: String.prototype.toLowerCase,
    });
    Object.defineProperty(String.prototype, 'nv_toLocaleLowerCase', {
      writable: true,
      value: String.prototype.toLocaleLowerCase,
    });
    Object.defineProperty(String.prototype, 'nv_toUpperCase', {
      writable: true,
      value: String.prototype.toUpperCase,
    });
    Object.defineProperty(String.prototype, 'nv_toLocaleUpperCase', {
      writable: true,
      value: String.prototype.toLocaleUpperCase,
    });
    Object.defineProperty(String.prototype, 'nv_trim', {
      writable: true,
      value: String.prototype.trim,
    });
    Object.defineProperty(String.prototype, 'nv_length', {
      get: function () {
        return this.length;
      },
      set: function (value) {
        this.length = value;
      },
    });
  };
  var nf_init_Boolean = function () {
    Object.defineProperty(Boolean.prototype, 'nv_constructor', {
      writable: true,
      value: 'Boolean',
    });
    Object.defineProperty(Boolean.prototype, 'nv_toString', {
      writable: true,
      value: Boolean.prototype.toString,
    });
    Object.defineProperty(Boolean.prototype, 'nv_valueOf', {
      writable: true,
      value: Boolean.prototype.valueOf,
    });
  };
  var nf_init_Number = function () {
    Object.defineProperty(Number, 'nv_MAX_VALUE', { writable: false, value: Number.MAX_VALUE });
    Object.defineProperty(Number, 'nv_MIN_VALUE', { writable: false, value: Number.MIN_VALUE });
    Object.defineProperty(Number, 'nv_NEGATIVE_INFINITY', {
      writable: false,
      value: Number.NEGATIVE_INFINITY,
    });
    Object.defineProperty(Number, 'nv_POSITIVE_INFINITY', {
      writable: false,
      value: Number.POSITIVE_INFINITY,
    });
    Object.defineProperty(Number.prototype, 'nv_constructor', { writable: true, value: 'Number' });
    Object.defineProperty(Number.prototype, 'nv_toString', {
      writable: true,
      value: Number.prototype.toString,
    });
    Object.defineProperty(Number.prototype, 'nv_toLocaleString', {
      writable: true,
      value: Number.prototype.toLocaleString,
    });
    Object.defineProperty(Number.prototype, 'nv_valueOf', {
      writable: true,
      value: Number.prototype.valueOf,
    });
    Object.defineProperty(Number.prototype, 'nv_toFixed', {
      writable: true,
      value: Number.prototype.toFixed,
    });
    Object.defineProperty(Number.prototype, 'nv_toExponential', {
      writable: true,
      value: Number.prototype.toExponential,
    });
    Object.defineProperty(Number.prototype, 'nv_toPrecision', {
      writable: true,
      value: Number.prototype.toPrecision,
    });
  };
  var nf_init_Math = function () {
    Object.defineProperty(Math, 'nv_E', { writable: false, value: Math.E });
    Object.defineProperty(Math, 'nv_LN10', { writable: false, value: Math.LN10 });
    Object.defineProperty(Math, 'nv_LN2', { writable: false, value: Math.LN2 });
    Object.defineProperty(Math, 'nv_LOG2E', { writable: false, value: Math.LOG2E });
    Object.defineProperty(Math, 'nv_LOG10E', { writable: false, value: Math.LOG10E });
    Object.defineProperty(Math, 'nv_PI', { writable: false, value: Math.PI });
    Object.defineProperty(Math, 'nv_SQRT1_2', { writable: false, value: Math.SQRT1_2 });
    Object.defineProperty(Math, 'nv_SQRT2', { writable: false, value: Math.SQRT2 });
    Object.defineProperty(Math, 'nv_abs', { writable: false, value: Math.abs });
    Object.defineProperty(Math, 'nv_acos', { writable: false, value: Math.acos });
    Object.defineProperty(Math, 'nv_asin', { writable: false, value: Math.asin });
    Object.defineProperty(Math, 'nv_atan', { writable: false, value: Math.atan });
    Object.defineProperty(Math, 'nv_atan2', { writable: false, value: Math.atan2 });
    Object.defineProperty(Math, 'nv_ceil', { writable: false, value: Math.ceil });
    Object.defineProperty(Math, 'nv_cos', { writable: false, value: Math.cos });
    Object.defineProperty(Math, 'nv_exp', { writable: false, value: Math.exp });
    Object.defineProperty(Math, 'nv_floor', { writable: false, value: Math.floor });
    Object.defineProperty(Math, 'nv_log', { writable: false, value: Math.log });
    Object.defineProperty(Math, 'nv_max', { writable: false, value: Math.max });
    Object.defineProperty(Math, 'nv_min', { writable: false, value: Math.min });
    Object.defineProperty(Math, 'nv_pow', { writable: false, value: Math.pow });
    Object.defineProperty(Math, 'nv_random', { writable: false, value: Math.random });
    Object.defineProperty(Math, 'nv_round', { writable: false, value: Math.round });
    Object.defineProperty(Math, 'nv_sin', { writable: false, value: Math.sin });
    Object.defineProperty(Math, 'nv_sqrt', { writable: false, value: Math.sqrt });
    Object.defineProperty(Math, 'nv_tan', { writable: false, value: Math.tan });
  };
  var nf_init_Date = function () {
    Object.defineProperty(Date.prototype, 'nv_constructor', { writable: true, value: 'Date' });
    Object.defineProperty(Date, 'nv_parse', { writable: true, value: Date.parse });
    Object.defineProperty(Date, 'nv_UTC', { writable: true, value: Date.UTC });
    Object.defineProperty(Date, 'nv_now', { writable: true, value: Date.now });
    Object.defineProperty(Date.prototype, 'nv_toString', {
      writable: true,
      value: Date.prototype.toString,
    });
    Object.defineProperty(Date.prototype, 'nv_toDateString', {
      writable: true,
      value: Date.prototype.toDateString,
    });
    Object.defineProperty(Date.prototype, 'nv_toTimeString', {
      writable: true,
      value: Date.prototype.toTimeString,
    });
    Object.defineProperty(Date.prototype, 'nv_toLocaleString', {
      writable: true,
      value: Date.prototype.toLocaleString,
    });
    Object.defineProperty(Date.prototype, 'nv_toLocaleDateString', {
      writable: true,
      value: Date.prototype.toLocaleDateString,
    });
    Object.defineProperty(Date.prototype, 'nv_toLocaleTimeString', {
      writable: true,
      value: Date.prototype.toLocaleTimeString,
    });
    Object.defineProperty(Date.prototype, 'nv_valueOf', {
      writable: true,
      value: Date.prototype.valueOf,
    });
    Object.defineProperty(Date.prototype, 'nv_getTime', {
      writable: true,
      value: Date.prototype.getTime,
    });
    Object.defineProperty(Date.prototype, 'nv_getFullYear', {
      writable: true,
      value: Date.prototype.getFullYear,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCFullYear', {
      writable: true,
      value: Date.prototype.getUTCFullYear,
    });
    Object.defineProperty(Date.prototype, 'nv_getMonth', {
      writable: true,
      value: Date.prototype.getMonth,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCMonth', {
      writable: true,
      value: Date.prototype.getUTCMonth,
    });
    Object.defineProperty(Date.prototype, 'nv_getDate', {
      writable: true,
      value: Date.prototype.getDate,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCDate', {
      writable: true,
      value: Date.prototype.getUTCDate,
    });
    Object.defineProperty(Date.prototype, 'nv_getDay', {
      writable: true,
      value: Date.prototype.getDay,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCDay', {
      writable: true,
      value: Date.prototype.getUTCDay,
    });
    Object.defineProperty(Date.prototype, 'nv_getHours', {
      writable: true,
      value: Date.prototype.getHours,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCHours', {
      writable: true,
      value: Date.prototype.getUTCHours,
    });
    Object.defineProperty(Date.prototype, 'nv_getMinutes', {
      writable: true,
      value: Date.prototype.getMinutes,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCMinutes', {
      writable: true,
      value: Date.prototype.getUTCMinutes,
    });
    Object.defineProperty(Date.prototype, 'nv_getSeconds', {
      writable: true,
      value: Date.prototype.getSeconds,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCSeconds', {
      writable: true,
      value: Date.prototype.getUTCSeconds,
    });
    Object.defineProperty(Date.prototype, 'nv_getMilliseconds', {
      writable: true,
      value: Date.prototype.getMilliseconds,
    });
    Object.defineProperty(Date.prototype, 'nv_getUTCMilliseconds', {
      writable: true,
      value: Date.prototype.getUTCMilliseconds,
    });
    Object.defineProperty(Date.prototype, 'nv_getTimezoneOffset', {
      writable: true,
      value: Date.prototype.getTimezoneOffset,
    });
    Object.defineProperty(Date.prototype, 'nv_setTime', {
      writable: true,
      value: Date.prototype.setTime,
    });
    Object.defineProperty(Date.prototype, 'nv_setMilliseconds', {
      writable: true,
      value: Date.prototype.setMilliseconds,
    });
    Object.defineProperty(Date.prototype, 'nv_setUTCMilliseconds', {
      writable: true,
      value: Date.prototype.setUTCMilliseconds,
    });
    Object.defineProperty(Date.prototype, 'nv_setSeconds', {
      writable: true,
      value: Date.prototype.setSeconds,
    });
    Object.defineProperty(Date.prototype, 'nv_setUTCSeconds', {
      writable: true,
      value: Date.prototype.setUTCSeconds,
    });
    Object.defineProperty(Date.prototype, 'nv_setMinutes', {
      writable: true,
      value: Date.prototype.setMinutes,
    });
    Object.defineProperty(Date.prototype, 'nv_setUTCMinutes', {
      writable: true,
      value: Date.prototype.setUTCMinutes,
    });
    Object.defineProperty(Date.prototype, 'nv_setHours', {
      writable: true,
      value: Date.prototype.setHours,
    });
    Object.defineProperty(Date.prototype, 'nv_setUTCHours', {
      writable: true,
      value: Date.prototype.setUTCHours,
    });
    Object.defineProperty(Date.prototype, 'nv_setDate', {
      writable: true,
      value: Date.prototype.setDate,
    });
    Object.defineProperty(Date.prototype, 'nv_setUTCDate', {
      writable: true,
      value: Date.prototype.setUTCDate,
    });
    Object.defineProperty(Date.prototype, 'nv_setMonth', {
      writable: true,
      value: Date.prototype.setMonth,
    });
    Object.defineProperty(Date.prototype, 'nv_setUTCMonth', {
      writable: true,
      value: Date.prototype.setUTCMonth,
    });
    Object.defineProperty(Date.prototype, 'nv_setFullYear', {
      writable: true,
      value: Date.prototype.setFullYear,
    });
    Object.defineProperty(Date.prototype, 'nv_setUTCFullYear', {
      writable: true,
      value: Date.prototype.setUTCFullYear,
    });
    Object.defineProperty(Date.prototype, 'nv_toUTCString', {
      writable: true,
      value: Date.prototype.toUTCString,
    });
    Object.defineProperty(Date.prototype, 'nv_toISOString', {
      writable: true,
      value: Date.prototype.toISOString,
    });
    Object.defineProperty(Date.prototype, 'nv_toJSON', {
      writable: true,
      value: Date.prototype.toJSON,
    });
  };
  var nf_init_RegExp = function () {
    Object.defineProperty(RegExp.prototype, 'nv_constructor', { writable: true, value: 'RegExp' });
    Object.defineProperty(RegExp.prototype, 'nv_exec', {
      writable: true,
      value: RegExp.prototype.exec,
    });
    Object.defineProperty(RegExp.prototype, 'nv_test', {
      writable: true,
      value: RegExp.prototype.test,
    });
    Object.defineProperty(RegExp.prototype, 'nv_toString', {
      writable: true,
      value: RegExp.prototype.toString,
    });
    Object.defineProperty(RegExp.prototype, 'nv_source', {
      get: function () {
        return this.source;
      },
      set: function () {},
    });
    Object.defineProperty(RegExp.prototype, 'nv_global', {
      get: function () {
        return this.global;
      },
      set: function () {},
    });
    Object.defineProperty(RegExp.prototype, 'nv_ignoreCase', {
      get: function () {
        return this.ignoreCase;
      },
      set: function () {},
    });
    Object.defineProperty(RegExp.prototype, 'nv_multiline', {
      get: function () {
        return this.multiline;
      },
      set: function () {},
    });
    Object.defineProperty(RegExp.prototype, 'nv_lastIndex', {
      get: function () {
        return this.lastIndex;
      },
      set: function (v) {
        this.lastIndex = v;
      },
    });
  };
  nf_init();
  var nv_getDate = function () {
    var args = Array.prototype.slice.call(arguments);
    args.unshift(Date);
    return new (Function.prototype.bind.apply(Date, args))();
  };
  var nv_getRegExp = function () {
    var args = Array.prototype.slice.call(arguments);
    args.unshift(RegExp);
    return new (Function.prototype.bind.apply(RegExp, args))();
  };
  var nv_console = {};
  nv_console.nv_log = function () {
    var res = 'WXSRT:';
    for (var i = 0; i < arguments.length; ++i) res += arguments[i] + ' ';
    console.log(res);
  };
  var nv_parseInt = parseInt,
    nv_parseFloat = parseFloat,
    nv_isNaN = isNaN,
    nv_isFinite = isFinite,
    nv_decodeURI = decodeURI,
    nv_decodeURIComponent = decodeURIComponent,
    nv_encodeURI = encodeURI,
    nv_encodeURIComponent = encodeURIComponent;
  function $gdc(o, p, r) {
    o = wh.rv(o);
    if (o === null || o === undefined) return o;
    if (typeof o === 'string' || typeof o === 'boolean' || typeof o === 'number') return o;
    if (o.constructor === Object) {
      var copy = {};
      for (var k in o)
        if (Object.prototype.hasOwnProperty.call(o, k))
          if (undefined === p) copy[k.substring(3)] = $gdc(o[k], p, r);
          else copy[p + k] = $gdc(o[k], p, r);
      return copy;
    }
    if (o.constructor === Array) {
      var copy = [];
      for (var i = 0; i < o.length; i++) copy.push($gdc(o[i], p, r));
      return copy;
    }
    if (o.constructor === Date) {
      var copy = new Date();
      copy.setTime(o.getTime());
      return copy;
    }
    if (o.constructor === RegExp) {
      var f = '';
      if (o.global) f += 'g';
      if (o.ignoreCase) f += 'i';
      if (o.multiline) f += 'm';
      return new RegExp(o.source, f);
    }
    if (r && typeof o === 'function') {
      if (r == 1) return $gdc(o(), undefined, 2);
      if (r == 2) return o;
    }
    return null;
  }
  var nv_JSON = {};
  nv_JSON.nv_stringify = function (o) {
    JSON.stringify(o);
    return JSON.stringify($gdc(o));
  };
  nv_JSON.nv_parse = function (o) {
    if (o === undefined) return undefined;
    var t = JSON.parse(o);
    return $gdc(t, 'nv_');
  };

  function _af(p, a, r, c) {
    p.extraAttr = { t_action: a, t_rawid: r };
    if (typeof c != 'undefined') p.extraAttr.t_cid = c;
  }

  function _gv() {
    if (typeof window.__webview_engine_version__ == 'undefined') return 0.0;
    return window.__webview_engine_version__;
  }
  function _ai(i, p, e, me, r, c) {
    var x = _grp(p, e, me);
    if (x) i.push(x);
    else {
      i.push('');
      _wp(me + ':import:' + r + ':' + c + ': Path `' + p + '` not found from `' + me + '`.');
    }
  }
  function _grp(p, e, me) {
    if (p[0] != '/') {
      var mepart = me.split('/');
      mepart.pop();
      var ppart = p.split('/');
      for (var i = 0; i < ppart.length; i++) {
        if (ppart[i] == '..') mepart.pop();
        else if (!ppart[i] || ppart[i] == '.') continue;
        else mepart.push(ppart[i]);
      }
      p = mepart.join('/');
    }
    if (me[0] == '.' && p[0] == '/') p = '.' + p;
    if (e[p]) return p;
    if (e[p + '.wxml']) return p + '.wxml';
  }
  function _gd(p, c, e, d) {
    if (!c) return;
    if (d[p][c]) return d[p][c];
    for (var x = e[p].i.length - 1; x >= 0; x--) {
      if (e[p].i[x] && d[e[p].i[x]][c]) return d[e[p].i[x]][c];
    }
    for (var x = e[p].ti.length - 1; x >= 0; x--) {
      var q = _grp(e[p].ti[x], e, p);
      if (q && d[q][c]) return d[q][c];
    }
    var ii = _gapi(e, p);
    for (var x = 0; x < ii.length; x++) {
      if (ii[x] && d[ii[x]][c]) return d[ii[x]][c];
    }
    for (var k = e[p].j.length - 1; k >= 0; k--)
      if (e[p].j[k]) {
        for (var q = e[e[p].j[k]].ti.length - 1; q >= 0; q--) {
          var pp = _grp(e[e[p].j[k]].ti[q], e, p);
          if (pp && d[pp][c]) {
            return d[pp][c];
          }
        }
      }
  }
  function _gapi(e, p) {
    if (!p) return [];
    if ($gaic[p]) {
      return $gaic[p];
    }
    var ret = [],
      q = [],
      h = 0,
      t = 0,
      put = {},
      visited = {};
    q.push(p);
    visited[p] = true;
    t++;
    while (h < t) {
      var a = q[h++];
      for (var i = 0; i < e[a].ic.length; i++) {
        var nd = e[a].ic[i];
        var np = _grp(nd, e, a);
        if (np && !visited[np]) {
          visited[np] = true;
          q.push(np);
          t++;
        }
      }
      for (var i = 0; a != p && i < e[a].ti.length; i++) {
        var ni = e[a].ti[i];
        var nm = _grp(ni, e, a);
        if (nm && !put[nm]) {
          put[nm] = true;
          ret.push(nm);
        }
      }
    }
    $gaic[p] = ret;
    return ret;
  }
  var $ixc = {};
  function _ic(p, ent, me, e, s, r, gg) {
    var x = _grp(p, ent, me);
    ent[me].j.push(x);
    if (x) {
      if ($ixc[x]) {
        _wp('-1:include:-1:-1: `' + p + '` is being included in a loop, will be stop.');
        return;
      }
      $ixc[x] = true;
      try {
        ent[x].f(e, s, r, gg);
      } catch (e) {}
      $ixc[x] = false;
    } else {
      _wp(me + ':include:-1:-1: Included path `' + p + '` not found from `' + me + '`.');
    }
  }
  function _w(tn, f, line, c) {
    _wp(f + ':template:' + line + ':' + c + ': Template `' + tn + '` not found.');
  }
  function _ev(dom) {
    var changed = false;
    delete dom.properities;
    delete dom.n;
    if (dom.children) {
      do {
        changed = false;
        var newch = [];
        for (var i = 0; i < dom.children.length; i++) {
          var ch = dom.children[i];
          if (ch.tag == 'virtual') {
            changed = true;
            for (var j = 0; ch.children && j < ch.children.length; j++) {
              newch.push(ch.children[j]);
            }
          } else {
            newch.push(ch);
          }
        }
        dom.children = newch;
      } while (changed);
      for (var i = 0; i < dom.children.length; i++) {
        _ev(dom.children[i]);
      }
    }
    return dom;
  }
  function _tsd(root) {
    if (root.tag == 'wx-wx-scope') {
      root.tag = 'virtual';
      root.wxCkey = '11';
      root['wxScopeData'] = root.attr['wx:scope-data'];
      delete root.n;
      delete root.raw;
      delete root.generics;
      delete root.attr;
    }
    for (var i = 0; root.children && i < root.children.length; i++) {
      _tsd(root.children[i]);
    }
    return root;
  }

  var e_ = {};
  if (typeof global.entrys === 'undefined') global.entrys = {};
  e_ = global.entrys;
  var d_ = {};
  if (typeof global.defines === 'undefined') global.defines = {};
  d_ = global.defines;
  var f_ = {};
  if (typeof global.modules === 'undefined') global.modules = {};
  f_ = global.modules || {};
  var p_ = {};
  __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
  __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
  __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
  var z = __WXML_GLOBAL__.ops_set.$gwx || [];
  function gz$gwx_1() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_1) return __WXML_GLOBAL__.ops_cached.$gwx_1;
    __WXML_GLOBAL__.ops_cached.$gwx_1 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'OnClickMask']);
      Z([
        a,
        [3, 'dialog-mask '],
        [
          [2, '?:'],
          [[7], [3, 'showDialog']],
          [1, 'dialog-show'],
          [1, 'dialog-hide'],
        ],
      ]);
      Z([a, [3, 'z-index:'], [[7], [3, 'zIndexMaskValue']]]);
      Z([a, [3, 'dialog-container '], z[1][2]]);
      Z([
        a,
        [3, 'background-color:'],
        [[7], [3, 'bgColor']],
        [3, ';z-index:'],
        [
          [2, '+'],
          [[7], [3, 'zIndexMaskValue']],
          [1, 1],
        ],
      ]);
      Z([3, 'dialog-content']);
      Z([3, 'dialog-body']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_1);
    return __WXML_GLOBAL__.ops_cached.$gwx_1;
  }
  function gz$gwx_2() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_2) return __WXML_GLOBAL__.ops_cached.$gwx_2;
    __WXML_GLOBAL__.ops_cached.$gwx_2 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'OnClickMask']);
      Z([
        a,
        [3, 'dialog-mask '],
        [
          [2, '?:'],
          [[7], [3, 'showDialog']],
          [1, 'dialog-show'],
          [1, 'dialog-hide'],
        ],
      ]);
      Z([a, [3, 'z-index:'], [[7], [3, 'zIndexMaskValue']]]);
      Z([a, [3, 'dialog-container '], z[1][2]]);
      Z([
        a,
        z[2][1],
        [
          [2, '+'],
          [[7], [3, 'zIndexMaskValue']],
          [1, 1],
        ],
      ]);
      Z([3, 'dialog-body']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_2);
    return __WXML_GLOBAL__.ops_cached.$gwx_2;
  }
  function gz$gwx_3() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_3) return __WXML_GLOBAL__.ops_cached.$gwx_3;
    __WXML_GLOBAL__.ops_cached.$gwx_3 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([3, 'rect']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.4'],
      ]);
      Z([[7], [3, 'buttonAnimation']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'icon-on'],
        [1, 'icon'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOn']],
        ],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOff']],
        ],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_3);
    return __WXML_GLOBAL__.ops_cached.$gwx_3;
  }
  function gz$gwx_4() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_4) return __WXML_GLOBAL__.ops_cached.$gwx_4;
    __WXML_GLOBAL__.ops_cached.$gwx_4 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'rect-on'],
        [1, 'rect'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.4'],
      ]);
      Z([[7], [3, 'buttonAnimation']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'icon-on'],
        [1, 'icon'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOn']],
        ],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOff']],
        ],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([3, 'div-info']);
      Z([3, 'div-title-with-point']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showRedPoint']]);
      Z([3, 'red-point']);
      Z([[7], [3, 'showContent']]);
      Z([3, 'text-state']);
      Z([a, [[7], [3, 'content']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_4);
    return __WXML_GLOBAL__.ops_cached.$gwx_4;
  }
  function gz$gwx_5() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_5) return __WXML_GLOBAL__.ops_cached.$gwx_5;
    __WXML_GLOBAL__.ops_cached.$gwx_5 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'bindChange']);
      Z([3, 'picker-view']);
      Z([1, true]);
      Z([3, 'height: 55px;background:transparent']);
      Z([3, 'mask']);
      Z([[7], [3, 'value']]);
      Z([[7], [3, 'values']]);
      Z([3, 'item']);
      Z([3, 'picker-view-item']);
      Z([a, [[7], [3, 'item']], [[7], [3, 'unit']]]);
      Z([3, 'bottom']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_5);
    return __WXML_GLOBAL__.ops_cached.$gwx_5;
  }
  function gz$gwx_6() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_6) return __WXML_GLOBAL__.ops_cached.$gwx_6;
    __WXML_GLOBAL__.ops_cached.$gwx_6 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'div-main']);
      Z([
        [2, '?:'],
        [[7], [3, 'visible']],
        [1, 'opacity:100'],
        [1, 'opacity:0'],
      ]);
      Z([3, 'div-canvas']);
      Z([3, 'myCanvas']);
      Z([3, '2d']);
      Z([3, 'photo']);
      Z([a, [3, '/image/'], [[7], [3, 'icon']], [3, '.png']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_6);
    return __WXML_GLOBAL__.ops_cached.$gwx_6;
  }
  function gz$gwx_7() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_7) return __WXML_GLOBAL__.ops_cached.$gwx_7;
    __WXML_GLOBAL__.ops_cached.$gwx_7 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([3, 'ranging-canvas-container']);
      Z([3, 'ranging-canvas']);
      Z([3, 'myCanvas']);
      Z([3, '2d']);
      Z([[7], [3, 'hasHuman']]);
      Z([3, 'container']);
      Z([3, 'myPhoto']);
      Z([3, 'photo-container']);
      Z(z[7]);
      Z([3, 'photo1']);
      Z([3, 'photo']);
      Z([3, '../../images/ic_user_pos_1.png']);
      Z([
        a,
        [3, 'margin-left:'],
        [[7], [3, 'humanX']],
        [3, ';margin-top:'],
        [[7], [3, 'humanY']],
        [3, ';'],
      ]);
      Z([
        [2, '!'],
        [[7], [3, 'hasHuman']],
      ]);
      Z(z[6]);
      Z(z[8]);
      Z(z[10]);
      Z([3, 'aspectFill']);
      Z(z[12]);
      Z([3, 'margin-left:40rpx;margin-top:200rpx;']);
      Z([3, 'ranging-canvas-container-1']);
      Z(z[2]);
      Z([3, 'myCanvas1']);
      Z(z[4]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_7);
    return __WXML_GLOBAL__.ops_cached.$gwx_7;
  }
  function gz$gwx_8() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_8) return __WXML_GLOBAL__.ops_cached.$gwx_8;
    __WXML_GLOBAL__.ops_cached.$gwx_8 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([3, 'ranging-canvas-container']);
      Z([3, 'ranging-canvas']);
      Z([3, 'myCanvas']);
      Z([3, '2d']);
      Z([3, 'ranging-canvas-container-1']);
      Z(z[2]);
      Z([3, 'myCanvas1']);
      Z(z[4]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_8);
    return __WXML_GLOBAL__.ops_cached.$gwx_8;
  }
  function gz$gwx_9() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_9) return __WXML_GLOBAL__.ops_cached.$gwx_9;
    __WXML_GLOBAL__.ops_cached.$gwx_9 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([3, 'ranging-canvas-container']);
      Z([3, 'ranging-canvas']);
      Z([3, 'myCanvas']);
      Z([3, '2d']);
      Z([3, 'container']);
      Z([3, 'myPhoto']);
      Z([3, 'photo-container']);
      Z(z[6]);
      Z([3, 'photo1']);
      Z([3, 'photo']);
      Z([
        3,
        'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_ai_ranging_human.png',
      ]);
      Z([
        a,
        [3, 'margin-left:'],
        [[7], [3, 'humanX']],
        [3, ';margin-top:'],
        [[7], [3, 'humanY']],
        [3, ';'],
      ]);
      Z([
        [2, '!'],
        [[7], [3, 'hasHuman']],
      ]);
      Z(z[5]);
      Z(z[7]);
      Z(z[9]);
      Z([3, 'aspectFill']);
      Z([3, '../../images/ic_user_pos_1.png']);
      Z([3, 'margin-left:40rpx;margin-top:200rpx;']);
      Z([3, 'ranging-canvas-container-1']);
      Z(z[2]);
      Z([3, 'myCanvas1']);
      Z(z[4]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_9);
    return __WXML_GLOBAL__.ops_cached.$gwx_9;
  }
  function gz$gwx_10() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_10) return __WXML_GLOBAL__.ops_cached.$gwx_10;
    __WXML_GLOBAL__.ops_cached.$gwx_10 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'container']);
      Z([3, 'content']);
      Z([a, [[7], [3, 'alertContent']]]);
      Z([3, 'bottom']);
      Z([3, 'onClickConfirm']);
      Z([3, 'bottom-btn']);
      Z([a, [[7], [3, 'confirmText']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_10);
    return __WXML_GLOBAL__.ops_cached.$gwx_10;
  }
  function gz$gwx_11() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_11) return __WXML_GLOBAL__.ops_cached.$gwx_11;
    __WXML_GLOBAL__.ops_cached.$gwx_11 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClose']);
      Z([3, 'preventTouchMove']);
      Z([1, true]);
      Z([3, 'settings-dialog']);
      Z([3, 'bath_voice_dlg_container']);
      Z([3, 'bath_voice_dlg_title_container']);
      Z(z[0]);
      Z([3, 'photo-back']);
      Z([3, '/image/ic_back.png']);
      Z([3, 'bath_voice_dlg_title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'height:40rpx;']);
      Z([3, 'bath_voice_dlg_title_2']);
      Z([3, '1. 语音指令']);
      Z([3, 'height:24rpx;']);
      Z([3, 'bath_voice_dlg_content_line']);
      Z([3, 'bath_voice_dlg_dot']);
      Z([3, 'bath_voice_dlg_label']);
      Z([3, 'bath_voice_dlg_content_1']);
      Z([3, '唤醒词+指令']);
      Z([3, 'height:16rpx;']);
      Z([3, 'bath_voice_dlg_desc_container_1']);
      Z([a, [[7], [3, 'wakeFreeOffExample']]]);
      Z(z[11]);
      Z(z[12]);
      Z([3, '2. 语音指令集']);
      Z(z[14]);
      Z([3, 'bath-voice-setting-container']);
      Z([[7], [3, 'orders']]);
      Z([3, 'index']);
      Z([3, 'bath-voice-setting-item']);
      Z([
        a,
        [
          [2, '+'],
          [[7], [3, 'index']],
          [1, 1],
        ],
        [3, '. '],
        [[7], [3, 'item']],
      ]);
      Z([3, 'height:100rpx;']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_11);
    return __WXML_GLOBAL__.ops_cached.$gwx_11;
  }
  function gz$gwx_12() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_12) return __WXML_GLOBAL__.ops_cached.$gwx_12;
    __WXML_GLOBAL__.ops_cached.$gwx_12 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'half-screen']);
      Z([[7], [3, 'showModalStatus']]);
      Z([3, 'hideModal']);
      Z([3, 'background_screen']);
      Z(z[1]);
      Z([[7], [3, 'animationData']]);
      Z([3, 'attr_box']);
      Z([3, 'dialog-box']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_12);
    return __WXML_GLOBAL__.ops_cached.$gwx_12;
  }
  function gz$gwx_13() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_13) return __WXML_GLOBAL__.ops_cached.$gwx_13;
    __WXML_GLOBAL__.ops_cached.$gwx_13 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onMaskClick']);
      Z([
        a,
        [3, 'dialog-mask '],
        [
          [2, '?:'],
          [[7], [3, 'show']],
          [1, 'show'],
          [1, ''],
        ],
      ]);
      Z([3, 'stopPropagation']);
      Z([3, 'dialog-container']);
      Z([3, 'dialog-content']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_13);
    return __WXML_GLOBAL__.ops_cached.$gwx_13;
  }
  function gz$gwx_14() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_14) return __WXML_GLOBAL__.ops_cached.$gwx_14;
    __WXML_GLOBAL__.ops_cached.$gwx_14 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, '_selectColor']);
      Z([3, 'main']);
      Z([3, 'colorpicker']);
      Z([3, 'image']);
      Z([
        3,
        'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/icon_color_selector.png',
      ]);
      Z([3, 'circle']);
      Z([
        a,
        [3, 'background-color:'],
        [[7], [3, 'rgb']],
        [3, ';left:'],
        [[7], [3, 'spotLeft']],
        [3, 'rpx;top:'],
        [[7], [3, 'spotTop']],
        [3, 'rpx'],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_14);
    return __WXML_GLOBAL__.ops_cached.$gwx_14;
  }
  function gz$gwx_15() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_15) return __WXML_GLOBAL__.ops_cached.$gwx_15;
    __WXML_GLOBAL__.ops_cached.$gwx_15 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'padding-top:16rpx;']);
      Z([3, 'bottom']);
      Z([[7], [3, 'hasCancel']]);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([a, [[7], [3, 'cancleText']]]);
      Z([
        [2, '&&'],
        [[7], [3, 'hasCancel']],
        [[7], [3, 'hasConfirm']],
      ]);
      Z([3, 'width:24rpx;']);
      Z([[7], [3, 'hasConfirm']]);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([a, [[7], [3, 'confirmText']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_15);
    return __WXML_GLOBAL__.ops_cached.$gwx_15;
  }
  function gz$gwx_16() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_16) return __WXML_GLOBAL__.ops_cached.$gwx_16;
    __WXML_GLOBAL__.ops_cached.$gwx_16 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'div-main']);
      Z([[7], [3, 'isCustomEnable']]);
      Z([3, 'onClickCustomMore']);
      Z([3, 'div-main-custom-setting']);
      Z([3, 'div-main-custom-setting-title']);
      Z([3, '私人定制']);
      Z([3, 'div-main-custom-setting-right-block']);
      Z([3, 'div-main-custom-setting-right-title']);
      Z([3, '更多\x3e']);
      Z([
        [2, '&&'],
        [[7], [3, 'isCustomEnable']],
        [
          [2, '>'],
          [[6], [[7], [3, 'customList']], [3, 'length']],
          [1, 0],
        ],
      ]);
      Z([3, 'div-main-custom-setting-divider']);
      Z([[7], [3, 'customList']]);
      Z([3, 'mode']);
      Z([
        [2, '&&'],
        [
          [2, '=='],
          [[6], [[7], [3, 'customList']], [3, 'length']],
          [1, 1],
        ],
        [[7], [3, 'isCustomEnable']],
      ]);
      Z([3, 'custom-button-wrapper']);
      Z([3, 'onClickCustomMode']);
      Z([[7], [3, 'isStartCleanActionEnable']]);
      Z([[6], [[7], [3, 'item']], [3, 'icon']]);
      Z([[6], [[7], [3, 'item']], [3, 'mode']]);
      Z([
        [2, '=='],
        [[7], [3, 'customMode']],
        [[6], [[7], [3, 'item']], [3, 'mode']],
      ]);
      Z([1, false]);
      Z([3, 'flex:1;']);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
      Z([
        [2, '&&'],
        [
          [2, '=='],
          [[6], [[7], [3, 'item']], [3, 'cleanModeId']],
          [1, 2],
        ],
        [[7], [3, 'isShowPeriodBadge']],
      ]);
      Z([3, 'period-badge-large']);
      Z([
        a,
        [3, 'opacity:'],
        [
          [2, '?:'],
          [[7], [3, 'isStartCleanActionEnable']],
          [1, 1],
          [1, 0.4],
        ],
        [3, ';'],
      ]);
      Z([3, 'period-badge-text']);
      Z([a, [[7], [3, 'periodBadgeText']]]);
      Z([
        [2, '&&'],
        [
          [2, '>'],
          [[6], [[7], [3, 'customList']], [3, 'length']],
          [1, 1],
        ],
        [[7], [3, 'isCustomEnable']],
      ]);
      Z([[7], [3, 'customListStyle']]);
      Z(z[11]);
      Z(z[12]);
      Z(z[14]);
      Z(z[15]);
      Z(z[16]);
      Z(z[17]);
      Z(z[18]);
      Z(z[19]);
      Z(z[22]);
      Z(z[23]);
      Z([3, 'period-badge']);
      Z([a, z[25][1], z[25][2], z[25][3]]);
      Z(z[26]);
      Z([a, z[27][1]]);
      Z([
        [2, '>'],
        [[7], [3, 'customMode']],
        [1, 0],
      ]);
      Z([3, 'div-slot']);
      Z([[7], [3, 'expand']]);
      Z([[7], [3, 'isExpandVisible']]);
      Z([3, 'div-expand']);
      Z([3, 'onClickExpand']);
      Z([3, 'div-view-expand']);
      Z([
        [2, '?:'],
        [[7], [3, 'expand']],
        [1, 'arrow-rotated'],
        [1, 'arrow'],
      ]);
      Z([3, '/image/ic_arrow_down.png']);
      Z([3, 'title']);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'expand']],
          [1, '收起'],
          [1, '展开'],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_16);
    return __WXML_GLOBAL__.ops_cached.$gwx_16;
  }
  function gz$gwx_17() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_17) return __WXML_GLOBAL__.ops_cached.$gwx_17;
    __WXML_GLOBAL__.ops_cached.$gwx_17 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([3, 'rect']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([3, 'div-info']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([
        [2, '&&'],
        [[7], [3, 'insufficient']],
        [[7], [3, 'showState']],
      ]);
      Z([3, 'state']);
      Z([a, [[7], [3, 'insufficientName']]]);
      Z([
        [2, '&&'],
        [
          [2, '!'],
          [[7], [3, 'insufficient']],
        ],
        [[7], [3, 'showState']],
      ]);
      Z([3, 'state_sufficient']);
      Z([3, '充足']);
      Z([3, 'content']);
      Z([a, [[7], [3, 'content']]]);
      Z([3, 'arrow']);
      Z([3, '../../image/ic_arrow_right.png']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_17);
    return __WXML_GLOBAL__.ops_cached.$gwx_17;
  }
  function gz$gwx_18() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_18) return __WXML_GLOBAL__.ops_cached.$gwx_18;
    __WXML_GLOBAL__.ops_cached.$gwx_18 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity: 1'],
        [1, 'opacity: 0.4'],
      ]);
      Z([3, 'component-left']);
      Z([3, 'text-title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'text-content']);
      Z([a, [[7], [3, 'valueContent']]]);
      Z([3, 'component-right']);
      Z([3, 'jmSlider']);
      Z([3, 'div-canvas-custom']);
      Z([3, 'front']);
      Z([[7], [3, 'mainSliderWidth']]);
      Z([3, 'ball']);
      Z([3, 'smallball']);
      Z([3, 'component-text']);
      Z([[7], [3, 'titles']]);
      Z([3, 'titles']);
      Z([3, 'div-slider-title-item']);
      Z([3, 'onClickItem']);
      Z([3, 'div-slider-title-item-text']);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
      Z([3, 'rawSlider']);
      Z([3, 'sliderchange']);
      Z([3, 'sliderchanging']);
      Z([3, '28']);
      Z([
        [2, '!'],
        [[7], [3, 'enable']],
      ]);
      Z([[7], [3, 'max']]);
      Z([[7], [3, 'min']]);
      Z([[7], [3, 'value']]);
      Z(z[26]);
      Z([3, 'onUnableClick']);
      Z([3, 'div-canvas']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_18);
    return __WXML_GLOBAL__.ops_cached.$gwx_18;
  }
  function gz$gwx_19() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_19) return __WXML_GLOBAL__.ops_cached.$gwx_19;
    __WXML_GLOBAL__.ops_cached.$gwx_19 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity: 1'],
        [1, 'opacity: 0.4'],
      ]);
      Z([3, 'component-left']);
      Z([3, 'text-title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'text-content']);
      Z([a, [[7], [3, 'valueContent']]]);
      Z([3, 'component-right']);
      Z([3, 'jmSlider']);
      Z([3, 'div-canvas-custom']);
      Z([3, 'front']);
      Z([[7], [3, 'mainSliderWidth']]);
      Z([3, 'ball']);
      Z([3, 'smallball']);
      Z([3, 'component-text']);
      Z([[7], [3, 'titles']]);
      Z([3, 'titles']);
      Z([3, 'div-slider-title-item']);
      Z([3, 'onClickItem']);
      Z([3, 'div-slider-title-item-text']);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
      Z([3, 'rawSlider']);
      Z([3, 'sliderchange']);
      Z([3, 'sliderchanging']);
      Z([3, '28']);
      Z([
        [2, '!'],
        [[7], [3, 'enable']],
      ]);
      Z([[7], [3, 'max']]);
      Z([[7], [3, 'min']]);
      Z([[7], [3, 'value']]);
      Z(z[26]);
      Z([3, 'onUnableClick']);
      Z([3, 'div-canvas']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_19);
    return __WXML_GLOBAL__.ops_cached.$gwx_19;
  }
  function gz$gwx_20() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_20) return __WXML_GLOBAL__.ops_cached.$gwx_20;
    __WXML_GLOBAL__.ops_cached.$gwx_20 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'rect-on'],
        [1, 'rect'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_20);
    return __WXML_GLOBAL__.ops_cached.$gwx_20;
  }
  function gz$gwx_21() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_21) return __WXML_GLOBAL__.ops_cached.$gwx_21;
    __WXML_GLOBAL__.ops_cached.$gwx_21 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'rect-on'],
        [1, 'rect'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([[7], [3, 'buttonAnimation']]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_21);
    return __WXML_GLOBAL__.ops_cached.$gwx_21;
  }
  function gz$gwx_22() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_22) return __WXML_GLOBAL__.ops_cached.$gwx_22;
    __WXML_GLOBAL__.ops_cached.$gwx_22 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([3, 'rect']);
      Z([3, 'image']);
      Z([a, [3, '/image/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'flex:1;']);
      Z([3, 'arrow']);
      Z([3, '/image/ic_arrow_right.png']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_22);
    return __WXML_GLOBAL__.ops_cached.$gwx_22;
  }
  function gz$gwx_23() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_23) return __WXML_GLOBAL__.ops_cached.$gwx_23;
    __WXML_GLOBAL__.ops_cached.$gwx_23 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'rect-on'],
        [1, 'rect'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'image']);
      Z([a, [3, '/image/'], [[7], [3, 'imageIcon']], [3, '.png']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_23);
    return __WXML_GLOBAL__.ops_cached.$gwx_23;
  }
  function gz$gwx_24() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_24) return __WXML_GLOBAL__.ops_cached.$gwx_24;
    __WXML_GLOBAL__.ops_cached.$gwx_24 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'rect-on'],
        [1, 'rect'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([3, 'div-info']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showContent']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-state-on'],
        [1, 'text-state'],
      ]);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'on']],
          [1, '已开启'],
          [1, '关闭'],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_24);
    return __WXML_GLOBAL__.ops_cached.$gwx_24;
  }
  function gz$gwx_25() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_25) return __WXML_GLOBAL__.ops_cached.$gwx_25;
    __WXML_GLOBAL__.ops_cached.$gwx_25 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'rect-on'],
        [1, 'rect'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'icon-on'],
        [1, 'icon'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOn']],
        ],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOff']],
        ],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([3, 'div-info']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showContent']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-state-on'],
        [1, 'text-state'],
      ]);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'on']],
          [1, '开启'],
          [1, '关闭'],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_25);
    return __WXML_GLOBAL__.ops_cached.$gwx_25;
  }
  function gz$gwx_26() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_26) return __WXML_GLOBAL__.ops_cached.$gwx_26;
    __WXML_GLOBAL__.ops_cached.$gwx_26 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([3, 'rect']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([3, 'div-info']);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'text-state}']);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'on']],
          [1, '开启'],
          [1, '关闭'],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_26);
    return __WXML_GLOBAL__.ops_cached.$gwx_26;
  }
  function gz$gwx_27() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_27) return __WXML_GLOBAL__.ops_cached.$gwx_27;
    __WXML_GLOBAL__.ops_cached.$gwx_27 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([
        [2, '!='],
        [[7], [3, 'state']],
        [1, 0],
      ]);
      Z([3, 'top']);
      Z([3, 'icon']);
      Z([a, [3, '/image/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([
        [2, '=='],
        [[7], [3, 'state']],
        [1, 0],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'showOld']],
        [1, 'state-connect-old'],
        [1, 'state-connect'],
      ]);
      Z([3, 'icon-connect']);
      Z([a, z[4][1], z[4][2], z[4][3]]);
      Z(z[5]);
      Z([a, z[6][1]]);
      Z([
        [2, '&&'],
        [
          [2, '=='],
          [[7], [3, 'state']],
          [1, 0],
        ],
        [
          [2, '!'],
          [[7], [3, 'showOld']],
        ],
      ]);
      Z([3, 'bottom1']);
      Z([3, 'onClickCancel']);
      Z([3, 'button-high']);
      Z([3, 'width:78%;']);
      Z([3, '取消连接']);
      Z([3, 'height:30px;']);
      Z([
        [2, '=='],
        [[7], [3, 'state']],
        [1, 2],
      ]);
      Z([3, 'bottom']);
      Z([3, 'detail']);
      Z([3, '请检查:']);
      Z([[7], [3, 'showMsg']]);
      Z(z[22]);
      Z([a, [3, '1.'], [[7], [3, 'errMsg']], [3, ';']]);
      Z([
        [2, '!'],
        [[7], [3, 'showMsg']],
      ]);
      Z(z[22]);
      Z([3, '1.设备已上电且手机蓝牙已开启;']);
      Z(z[27]);
      Z(z[22]);
      Z([3, '2.设备与手机的距离是否小于10米;']);
      Z([3, 'onClickReConnect']);
      Z(z[16]);
      Z(z[17]);
      Z([3, '重新连接']);
      Z(z[15]);
      Z([3, 'button']);
      Z(z[17]);
      Z([a, [[7], [3, 'cancelTitle']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_27);
    return __WXML_GLOBAL__.ops_cached.$gwx_27;
  }
  function gz$gwx_28() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_28) return __WXML_GLOBAL__.ops_cached.$gwx_28;
    __WXML_GLOBAL__.ops_cached.$gwx_28 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'rect']);
      Z([3, 'onClickItem']);
      Z([3, 'left']);
      Z([3, 'photo']);
      Z([a, [3, '/image/bright/modelist/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'onSwitchChange']);
      Z([[7], [3, 'checked']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_28);
    return __WXML_GLOBAL__.ops_cached.$gwx_28;
  }
  function gz$gwx_29() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_29) return __WXML_GLOBAL__.ops_cached.$gwx_29;
    __WXML_GLOBAL__.ops_cached.$gwx_29 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickBar']);
      Z([3, 'rect']);
      Z([3, 'text-style']);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showRedPoint']]);
      Z([3, 'red-point']);
      Z([3, 'flex:1;']);
      Z([3, 'content']);
      Z([a, [[7], [3, 'content']]]);
      Z([[7], [3, 'witharrow']]);
      Z([3, 'arrow']);
      Z([3, '../../image/ic_arrow_right.png']);
      Z([[7], [3, 'withdivider']]);
      Z([3, 'line']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_29);
    return __WXML_GLOBAL__.ops_cached.$gwx_29;
  }
  function gz$gwx_30() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_30) return __WXML_GLOBAL__.ops_cached.$gwx_30;
    __WXML_GLOBAL__.ops_cached.$gwx_30 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'bottom']);
      Z([3, 'title']);
      Z([3, '提示']);
      Z([3, 'content']);
      Z([a, [[7], [3, 'content']]]);
      Z([3, 'onClickReConnect']);
      Z([3, 'button-high']);
      Z([3, 'width:78%;']);
      Z([a, [[7], [3, 'confirmText']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_30);
    return __WXML_GLOBAL__.ops_cached.$gwx_30;
  }
  function gz$gwx_31() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_31) return __WXML_GLOBAL__.ops_cached.$gwx_31;
    __WXML_GLOBAL__.ops_cached.$gwx_31 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'image']);
      Z([[7], [3, 'imageUrl']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_31);
    return __WXML_GLOBAL__.ops_cached.$gwx_31;
  }
  function gz$gwx_32() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_32) return __WXML_GLOBAL__.ops_cached.$gwx_32;
    __WXML_GLOBAL__.ops_cached.$gwx_32 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'text-value']);
      Z([a, [[7], [3, 'value']]]);
      Z([[7], [3, 'unitVisible']]);
      Z([3, 'text-unit']);
      Z([a, [[7], [3, 'unit']]]);
      Z([3, 'text-title']);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_32);
    return __WXML_GLOBAL__.ops_cached.$gwx_32;
  }
  function gz$gwx_33() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_33) return __WXML_GLOBAL__.ops_cached.$gwx_33;
    __WXML_GLOBAL__.ops_cached.$gwx_33 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'bindKeyInput']);
      Z([3, 'input']);
      Z([[7], [3, 'maxLength']]);
      Z([[7], [3, 'placeholder']]);
      Z([[7], [3, 'content']]);
      Z([3, 'bottom']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_33);
    return __WXML_GLOBAL__.ops_cached.$gwx_33;
  }
  function gz$gwx_34() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_34) return __WXML_GLOBAL__.ops_cached.$gwx_34;
    __WXML_GLOBAL__.ops_cached.$gwx_34 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'imageLoadError']);
      Z([3, 'image']);
      Z([[7], [3, 'avatar']]);
      Z([3, 'div-detail']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'content']);
      Z([a, [[7], [3, 'content']]]);
      Z([3, 'imglevel']);
      Z([[7], [3, 'rssiImageIcon']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_34);
    return __WXML_GLOBAL__.ops_cached.$gwx_34;
  }
  function gz$gwx_35() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_35) return __WXML_GLOBAL__.ops_cached.$gwx_35;
    __WXML_GLOBAL__.ops_cached.$gwx_35 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickContent']);
      Z([3, 'rect']);
      Z([
        a,
        [3, 'height:'],
        [
          [2, '?:'],
          [
            [2, '>'],
            [[6], [[7], [3, 'detail']], [3, 'length']],
            [1, 0],
          ],
          [1, 128],
          [1, 96],
        ],
        [3, 'rpx;'],
      ]);
      Z([
        [2, '&&'],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, null],
        ],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, ''],
        ],
      ]);
      Z([3, 'icon']);
      Z([a, [3, '/image/bright/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([3, 'div-title']);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([
        [2, '>'],
        [[6], [[7], [3, 'detail']], [3, 'length']],
        [1, 0],
      ]);
      Z([3, 'detail']);
      Z([a, [[7], [3, 'detail']]]);
      Z([3, 'flex:1;']);
      Z([3, 'content']);
      Z([a, [[7], [3, 'content']]]);
      Z([
        [2, '&&'],
        [[7], [3, 'withClick']],
        [[7], [3, 'isExecute']],
      ]);
      Z([3, 'arrow']);
      Z([3, '/image/ic_arrow_right.png']);
      Z([[7], [3, 'withdivider']]);
      Z([3, 'line']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_35);
    return __WXML_GLOBAL__.ops_cached.$gwx_35;
  }
  function gz$gwx_36() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_36) return __WXML_GLOBAL__.ops_cached.$gwx_36;
    __WXML_GLOBAL__.ops_cached.$gwx_36 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'rect']);
      Z([
        a,
        [3, 'height:'],
        [
          [2, '?:'],
          [
            [2, '>'],
            [[6], [[7], [3, 'detail']], [3, 'length']],
            [1, 0],
          ],
          [1, 128],
          [1, 96],
        ],
        [3, 'rpx;'],
      ]);
      Z([
        [2, '&&'],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, null],
        ],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, ''],
        ],
      ]);
      Z([3, 'icon']);
      Z([a, [3, '/image/bright/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([3, 'div-title']);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([
        [2, '>'],
        [[6], [[7], [3, 'detail']], [3, 'length']],
        [1, 0],
      ]);
      Z([3, 'detail']);
      Z([a, [[7], [3, 'detail']]]);
      Z([3, 'flex:1;']);
      Z([3, 'onSwitchChange']);
      Z([[7], [3, 'checked']]);
      Z([[7], [3, 'withdivider']]);
      Z([3, 'line']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_36);
    return __WXML_GLOBAL__.ops_cached.$gwx_36;
  }
  function gz$gwx_37() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_37) return __WXML_GLOBAL__.ops_cached.$gwx_37;
    __WXML_GLOBAL__.ops_cached.$gwx_37 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'bg']);
      Z([3, '/image/ic_menu_bg.png']);
      Z(z[0]);
      Z([3, 'div-small-btn']);
      Z([3, 'smallBtn']);
      Z([3, '/image/ic_menu_order.png']);
      Z([3, 'small-btn-text']);
      Z([3, '定时']);
      Z([3, 'onTabButton']);
      Z([3, 'btn']);
      Z([[7], [3, 'iconBtn']]);
      Z(z[4]);
      Z(z[5]);
      Z([3, '/image/ic_menu_setting.png']);
      Z(z[7]);
      Z([3, '设置']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_37);
    return __WXML_GLOBAL__.ops_cached.$gwx_37;
  }
  function gz$gwx_38() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_38) return __WXML_GLOBAL__.ops_cached.$gwx_38;
    __WXML_GLOBAL__.ops_cached.$gwx_38 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-main-product']);
      Z([a, [[7], [3, 'model']], [3, '/product.png']]);
      Z([3, 'title']);
      Z([a, [[7], [3, 'name']]]);
      Z([3, 'bottom']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_38);
    return __WXML_GLOBAL__.ops_cached.$gwx_38;
  }
  function gz$gwx_39() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_39) return __WXML_GLOBAL__.ops_cached.$gwx_39;
    __WXML_GLOBAL__.ops_cached.$gwx_39 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'bottom']);
      Z([3, 'title']);
      Z([3, '将拨通客服电话']);
      Z([3, 'content']);
      Z([3, '400-1919-999']);
      Z([3, 'onClickReConnect']);
      Z([3, 'button-high']);
      Z([3, 'width:78%;']);
      Z([3, '拨打']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z(z[8]);
      Z([3, '取消']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_39);
    return __WXML_GLOBAL__.ops_cached.$gwx_39;
  }
  function gz$gwx_40() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_40) return __WXML_GLOBAL__.ops_cached.$gwx_40;
    __WXML_GLOBAL__.ops_cached.$gwx_40 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([
        [2, '+'],
        [
          [2, '+'],
          [1, 'height: '],
          [[7], [3, 'navigationBarAndStatusBarHeight']],
        ],
        [1, 'px'],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_40);
    return __WXML_GLOBAL__.ops_cached.$gwx_40;
  }
  function gz$gwx_41() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_41) return __WXML_GLOBAL__.ops_cached.$gwx_41;
    __WXML_GLOBAL__.ops_cached.$gwx_41 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'bg-disk-canvas']);
      Z([3, 'myCanvas']);
      Z([3, '2d']);
      Z([3, 'body']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'topTitle']]]);
      Z([3, 'center_value']);
      Z([a, [[7], [3, 'centerValue']]]);
      Z([3, 'bottom_txt']);
      Z([3, '剩余时长']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_41);
    return __WXML_GLOBAL__.ops_cached.$gwx_41;
  }
  function gz$gwx_42() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_42) return __WXML_GLOBAL__.ops_cached.$gwx_42;
    __WXML_GLOBAL__.ops_cached.$gwx_42 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'rect']);
      Z([3, 'onClickItem']);
      Z([3, 'top-container']);
      Z([3, 'photo']);
      Z([[7], [3, 'icon']]);
      Z([3, 'top-head']);
      Z([3, 'top-head-title-container']);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'title2']);
      Z([a, [[7], [3, 'whoSet']]]);
      Z(z[6]);
      Z([3, 'subtitle1']);
      Z([3, '已绑定: ']);
      Z([3, 'subtitle2']);
      Z([a, [[7], [3, 'selectedModeTitle']]]);
      Z([3, 'line']);
      Z([3, 'custom-desc-container']);
      Z([3, 'custom-desc']);
      Z([a, [3, '切换以下功能可更新定制洗'], [[7], [3, 'remoteId']], [3, '按键绑定关系']]);
      Z([3, 'page-body']);
      Z([3, 'button-group']);
      Z([[7], [3, 'customs']]);
      Z([3, 'btn-card']);
      Z([3, 'onSelectCustom']);
      Z([3, 'logo-container']);
      Z([[7], [3, 'index']]);
      Z([[7], [3, 'item']]);
      Z([3, 'btn-logo']);
      Z([3, 'aspectFit']);
      Z([
        a,
        [3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/'],
        [[6], [[7], [3, 'item']], [3, 'icon']],
        [3, '.png'],
      ]);
      Z([3, 'new-badge']);
      Z([
        a,
        [3, '../../image/'],
        [
          [2, '?:'],
          [
            [2, '=='],
            [[6], [[7], [3, 'item']], [3, 'mode']],
            [[7], [3, 'selectedId']],
          ],
          [1, 'ic_check_on'],
          [1, 'ic_check_off'],
        ],
        z[30][3],
      ]);
      Z([3, 'btn-title']);
      Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_42);
    return __WXML_GLOBAL__.ops_cached.$gwx_42;
  }
  function gz$gwx_43() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_43) return __WXML_GLOBAL__.ops_cached.$gwx_43;
    __WXML_GLOBAL__.ops_cached.$gwx_43 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'list']);
      Z([3, 'true']);
      Z(z[2]);
      Z([3, 'false']);
      Z([[7], [3, 'musicModes']]);
      Z([3, 'title']);
      Z([3, 'onModelick']);
      Z([3, 'image']);
      Z([[6], [[7], [3, 'item']], [3, 'mode']]);
      Z([[6], [[7], [3, 'item']], [3, 'url']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_43);
    return __WXML_GLOBAL__.ops_cached.$gwx_43;
  }
  function gz$gwx_44() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_44) return __WXML_GLOBAL__.ops_cached.$gwx_44;
    __WXML_GLOBAL__.ops_cached.$gwx_44 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-left']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'content']);
      Z([a, [[7], [3, 'value']]]);
      Z([3, 'process_wrap']);
      Z([3, 'container']);
      Z([3, 'tapLine']);
      Z([3, 'line']);
      Z(z[8]);
      Z([3, 'active_line']);
      Z([a, [3, 'width:'], [[7], [3, 'activeLineWidth']], [3, 'rpx;']]);
      Z([3, 'touchEnd']);
      Z([3, 'moveTo']);
      Z([3, 'buttonStart']);
      Z([3, 'spot']);
      Z([a, [3, 'left:'], [[7], [3, 'spotLeft']], [3, 'rpx']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_44);
    return __WXML_GLOBAL__.ops_cached.$gwx_44;
  }
  function gz$gwx_45() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_45) return __WXML_GLOBAL__.ops_cached.$gwx_45;
    __WXML_GLOBAL__.ops_cached.$gwx_45 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-left']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'content']);
      Z([a, [[7], [3, 'showValueTitle']]]);
      Z([3, 'div-right']);
      Z([3, 'process_wrap']);
      Z([3, 'container']);
      Z([3, 'tapLine']);
      Z([3, 'line']);
      Z(z[9]);
      Z([3, 'active_line']);
      Z([a, [3, 'width:'], [[7], [3, 'activeLineWidth']], [3, 'rpx;']]);
      Z([3, 'touchEnd']);
      Z([3, 'moveTo']);
      Z([3, 'buttonStart']);
      Z([3, 'spot']);
      Z([a, [3, 'left:'], [[7], [3, 'spotLeft']], [3, 'rpx']]);
      Z([3, 'div-slider-title']);
      Z([[7], [3, 'valueTitles']]);
      Z([3, 'div-slider-title-item']);
      Z([3, 'div-slider-title-item-text']);
      Z([a, [[7], [3, 'item']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_45);
    return __WXML_GLOBAL__.ops_cached.$gwx_45;
  }
  function gz$gwx_46() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_46) return __WXML_GLOBAL__.ops_cached.$gwx_46;
    __WXML_GLOBAL__.ops_cached.$gwx_46 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([a, [3, 'height:'], [[7], [3, 'viewHeight']], [3, 'rpx;']]);
      Z([3, 'circle_normal']);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/bg_state_bottom.png']);
      Z([3, 'circle']);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/bg_state_center.png']);
      Z(z[2]);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/bg_state_top.png']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'shadow']);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_shadow.png']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_46);
    return __WXML_GLOBAL__.ops_cached.$gwx_46;
  }
  function gz$gwx_47() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_47) return __WXML_GLOBAL__.ops_cached.$gwx_47;
    __WXML_GLOBAL__.ops_cached.$gwx_47 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([1, false]);
      Z([3, 'swiperChange']);
      Z([3, 'true']);
      Z([3, 'swiper-block']);
      Z([3, '0']);
      Z([3, '#333']);
      Z([3, '#8a8a8a']);
      Z(z[0]);
      Z([3, '5000']);
      Z([3, '190rpx']);
      Z(z[9]);
      Z([[7], [3, 'imgUrls']]);
      Z([[7], [3, 'index']]);
      Z([3, 'swiper-item ']);
      Z([
        a,
        [3, 'slide-image '],
        [
          [2, '?:'],
          [
            [2, '=='],
            [[7], [3, 'currentIndex']],
            [[7], [3, 'index']],
          ],
          [1, 'active'],
          [1, 'common'],
        ],
      ]);
      Z([3, 'aspectFill']);
      Z([[7], [3, 'item']]);
      Z([3, 'dots-box own-class']);
      Z(z[11]);
      Z([
        a,
        [3, 'dots '],
        [
          [2, '?:'],
          [
            [2, '=='],
            [[7], [3, 'currentIndex']],
            [[7], [3, 'index']],
          ],
          [1, 'bg-333'],
          [1, ''],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_47);
    return __WXML_GLOBAL__.ops_cached.$gwx_47;
  }
  function gz$gwx_48() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_48) return __WXML_GLOBAL__.ops_cached.$gwx_48;
    __WXML_GLOBAL__.ops_cached.$gwx_48 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'tapSwitch']);
      Z([
        a,
        [3, 'switch '],
        [
          [2, '?:'],
          [[7], [3, 'isChecked']],
          [1, 'toggle-on'],
          [1, 'toggle-off'],
        ],
      ]);
      Z([[7], [3, 'id']]);
      Z([
        a,
        [3, 'background-color:'],
        [
          [2, '?:'],
          [[7], [3, 'isChecked']],
          [
            [2, '||'],
            [[7], [3, 'onTintColor']],
            [1, '#724FFD'],
          ],
          [1, '#EAEAFB'],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_48);
    return __WXML_GLOBAL__.ops_cached.$gwx_48;
  }
  function gz$gwx_49() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_49) return __WXML_GLOBAL__.ops_cached.$gwx_49;
    __WXML_GLOBAL__.ops_cached.$gwx_49 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'xmswitchbar-main']);
      Z([3, 'onClickMain']);
      Z([
        [2, '?:'],
        [[7], [3, 'isRoundRect']],
        [1, 'rect-round'],
        [1, 'rect'],
      ]);
      Z([
        a,
        [3, 'height:'],
        [
          [2, '?:'],
          [
            [2, '>'],
            [[6], [[7], [3, 'detail']], [3, 'length']],
            [1, 0],
          ],
          [1, 128],
          [1, 96],
        ],
        [3, 'rpx;'],
      ]);
      Z([3, 'onClickItem']);
      Z([3, 'left']);
      Z([3, 'title-container']);
      Z([
        [2, '!'],
        [[7], [3, 'hasTip']],
      ]);
      Z([3, 'text']);
      Z([
        a,
        [3, 'opacity:'],
        [
          [2, '?:'],
          [[7], [3, 'enable']],
          [1, 1],
          [1, 0.4],
        ],
        [3, ';'],
      ]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'hasTip']]);
      Z([3, 'onClickTitleTip']);
      Z([3, 'title-container1']);
      Z(z[8]);
      Z([a, z[9][1], z[9][2], z[9][3]]);
      Z([a, z[10][1]]);
      Z([3, 'title-tip']);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_tip.png']);
      Z([[7], [3, 'showStateChange']]);
      Z([3, 'state-change-container1']);
      Z([3, '未同步']);
      Z([
        [2, '>'],
        [[6], [[7], [3, 'detail']], [3, 'length']],
        [1, 0],
      ]);
      Z([3, 'detail']);
      Z([
        a,
        z[9][1],
        [
          [2, '?:'],
          [[7], [3, 'enable']],
          [1, 0.6],
          [1, 0.4],
        ],
        z[9][3],
      ]);
      Z([a, [[7], [3, 'detail']]]);
      Z([[7], [3, 'isExecute']]);
      Z([3, 'onSwitchChange']);
      Z([[7], [3, 'enable']]);
      Z([[7], [3, 'checked']]);
      Z([
        a,
        z[9][1],
        [
          [2, '?:'],
          [[7], [3, 'enable']],
          [1, 1],
          [1, 0.6],
        ],
        z[9][3],
      ]);
      Z([3, 'onClickState']);
      Z([
        [2, '?:'],
        [[7], [3, 'checked']],
        [1, 'content_checked'],
        [1, 'content'],
      ]);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'checked']],
          [1, '已开启'],
          [1, '已关闭'],
        ],
      ]);
      Z([[7], [3, 'withdivider']]);
      Z([3, 'divider']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_49);
    return __WXML_GLOBAL__.ops_cached.$gwx_49;
  }
  function gz$gwx_50() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_50) return __WXML_GLOBAL__.ops_cached.$gwx_50;
    __WXML_GLOBAL__.ops_cached.$gwx_50 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'hd']);
      Z([[7], [3, 'navList']]);
      Z([3, 'navList']);
      Z([3, 'changeType']);
      Z([
        a,
        [3, 'hd_flex '],
        [
          [2, '?:'],
          [
            [2, '=='],
            [[7], [3, 'nav_type']],
            [[7], [3, 'index']],
          ],
          [1, 'hd_flex_on'],
          [1, ''],
        ],
      ]);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_50);
    return __WXML_GLOBAL__.ops_cached.$gwx_50;
  }
  function gz$gwx_51() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_51) return __WXML_GLOBAL__.ops_cached.$gwx_51;
    __WXML_GLOBAL__.ops_cached.$gwx_51 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'canvasIdErrorCallback']);
      Z([3, 'EventHandle']);
      Z([3, 'EventHandleMove']);
      Z([3, 'EventHandleStart']);
      Z([3, 'true']);
      Z([3, 'canvas2']);
      Z([a, [3, 'width:216rpx;height:'], [[7], [3, 'height']], [3, 'rpx;']]);
      Z([3, '2d']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_51);
    return __WXML_GLOBAL__.ops_cached.$gwx_51;
  }
  function gz$gwx_52() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_52) return __WXML_GLOBAL__.ops_cached.$gwx_52;
    __WXML_GLOBAL__.ops_cached.$gwx_52 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'selectColor']);
      Z([3, 'rect']);
      Z([3, 'onBrightnessChange']);
      Z([3, '100']);
      Z([3, '1']);
      Z([3, '亮度']);
      Z([[7], [3, 'brightness']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_52);
    return __WXML_GLOBAL__.ops_cached.$gwx_52;
  }
  function gz$gwx_53() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_53) return __WXML_GLOBAL__.ops_cached.$gwx_53;
    __WXML_GLOBAL__.ops_cached.$gwx_53 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'bg-photo']);
      Z([[7], [3, 'src']]);
      Z([3, 'div-blur']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'onClickBtn']);
      Z([3, 'btn']);
      Z([[7], [3, 'iconBtn']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_53);
    return __WXML_GLOBAL__.ops_cached.$gwx_53;
  }
  function gz$gwx_54() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_54) return __WXML_GLOBAL__.ops_cached.$gwx_54;
    __WXML_GLOBAL__.ops_cached.$gwx_54 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'list']);
      Z([3, 'true']);
      Z(z[2]);
      Z([3, 'false']);
      Z([[7], [3, 'musicModes']]);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
      Z([3, 'item']);
      Z([3, 'onModelick']);
      Z([[6], [[7], [3, 'item']], [3, 'mode']]);
      Z([
        [2, '=='],
        [[7], [3, 'mode']],
        [[6], [[7], [3, 'item']], [3, 'mode']],
      ]);
      Z([[6], [[7], [3, 'item']], [3, 'url']]);
      Z(z[6]);
      Z([[7], [3, 'showSpeedBrightness']]);
      Z([3, 'rect']);
      Z([3, 'onBrightnessChange']);
      Z([3, '100']);
      Z([3, '0']);
      Z([3, '亮度']);
      Z([[7], [3, 'brightness']]);
      Z([3, 'height:48rpx;']);
      Z([3, 'onSpeedChange']);
      Z([3, '10']);
      Z([3, '1']);
      Z([3, '速度']);
      Z([[7], [3, 'speed']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_54);
    return __WXML_GLOBAL__.ops_cached.$gwx_54;
  }
  function gz$gwx_55() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_55) return __WXML_GLOBAL__.ops_cached.$gwx_55;
    __WXML_GLOBAL__.ops_cached.$gwx_55 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'list']);
      Z([3, 'true']);
      Z(z[2]);
      Z([3, 'false']);
      Z([[7], [3, 'musicModes']]);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
      Z([3, 'item']);
      Z([3, 'onModelick']);
      Z([[6], [[7], [3, 'item']], [3, 'mode']]);
      Z([
        [2, '=='],
        [[7], [3, 'mode']],
        [[6], [[7], [3, 'item']], [3, 'mode']],
      ]);
      Z([[6], [[7], [3, 'item']], [3, 'url']]);
      Z(z[6]);
      Z([[7], [3, 'showSpeedBrightness']]);
      Z([3, 'rect']);
      Z([3, 'onBrightnessChange']);
      Z([3, '100']);
      Z([3, '0']);
      Z([3, '亮度']);
      Z([[7], [3, 'brightness']]);
      Z([3, 'height:48rpx;']);
      Z([3, 'onSpeedChange']);
      Z([3, '10']);
      Z([3, '1']);
      Z([3, '速度']);
      Z([[7], [3, 'speed']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_55);
    return __WXML_GLOBAL__.ops_cached.$gwx_55;
  }
  function gz$gwx_56() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_56) return __WXML_GLOBAL__.ops_cached.$gwx_56;
    __WXML_GLOBAL__.ops_cached.$gwx_56 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[6], [[7], [3, 'computed']], [3, 'onClick']]);
      Z([[6], [[7], [3, 'computed']], [3, 'onTouchEnd']]);
      Z(z[1]);
      Z([[6], [[7], [3, 'computed']], [3, 'onTouchStart']]);
      Z([[6], [[7], [3, 'computed']], [3, 'onTouchMove']]);
      Z([[6], [[7], [3, 'computed']], [3, 'propObserver']]);
      Z([
        a,
        [3, 'n-slider '],
        [
          [2, '?:'],
          [[7], [3, 'disabled']],
          [1, 'n-slider__disabled'],
          [1, ''],
        ],
      ]);
      Z([[7], [3, 'propValue']]);
      Z([3, 'n-slider-rail']);
      Z([3, 'n-slider-rail__fill']);
      Z([3, 'n-slider-handles']);
      Z([3, 'n-slider-handle-wrapper']);
      Z([3, 'n-slider-handle']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_56);
    return __WXML_GLOBAL__.ops_cached.$gwx_56;
  }
  function gz$gwx_57() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_57) return __WXML_GLOBAL__.ops_cached.$gwx_57;
    __WXML_GLOBAL__.ops_cached.$gwx_57 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'navigation-container']);
      Z([
        [2, '+'],
        [
          [2, '+'],
          [1, 'background-color:'],
          [[7], [3, 'navBarColor']],
        ],
        [1, ';'],
      ]);
      Z([
        [2, '+'],
        [1, 'height: '],
        [[7], [3, 'statusBarHeight']],
      ]);
      Z([3, 'navigation-bar']);
      Z([
        [2, '+'],
        [1, 'height:'],
        [[7], [3, 'navigationBarHeight']],
      ]);
      Z([[7], [3, 'withback']]);
      Z([3, 'onBack']);
      Z([3, 'nav-img']);
      Z([3, '/image/ic_back.png']);
      Z([3, 'navigation-title']);
      Z([
        [2, '+'],
        [1, 'line-height:'],
        [[7], [3, 'navigationBarHeight']],
      ]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_57);
    return __WXML_GLOBAL__.ops_cached.$gwx_57;
  }
  function gz$gwx_58() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_58) return __WXML_GLOBAL__.ops_cached.$gwx_58;
    __WXML_GLOBAL__.ops_cached.$gwx_58 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'width:100%;display:flex;flex-direction:column;']);
      Z([[7], [3, 'values']]);
      Z([3, 'item']);
      Z([3, 'picker-view-item']);
      Z([3, 'onChooseRadio']);
      Z([3, 'div-radio']);
      Z([[7], [3, 'index']]);
      Z([[7], [3, 'item']]);
      Z([3, 'text-item']);
      Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
      Z([
        [2, '=='],
        [[6], [[7], [3, 'item']], [3, 'type']],
        [[7], [3, 'selected']],
      ]);
      Z([3, 'img-item']);
      Z([3, '/image/ic_radio_on.png']);
      Z([
        [2, '!='],
        [[6], [[7], [3, 'item']], [3, 'type']],
        [[7], [3, 'selected']],
      ]);
      Z(z[15]);
      Z([3, '/image/ic_radio_off.png']);
      Z([
        [2, '!='],
        [[7], [3, 'index']],
        [
          [2, '-'],
          [[6], [[7], [3, 'values']], [3, 'length']],
          [1, 1],
        ],
      ]);
      Z([3, 'img-line']);
      Z([3, 'bottom']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([3, 'margin-left:24rpx;']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_58);
    return __WXML_GLOBAL__.ops_cached.$gwx_58;
  }
  function gz$gwx_59() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_59) return __WXML_GLOBAL__.ops_cached.$gwx_59;
    __WXML_GLOBAL__.ops_cached.$gwx_59 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'width:100%;display:flex;flex-direction:column;']);
      Z([[7], [3, 'values']]);
      Z([3, 'item']);
      Z([3, 'picker-view-item']);
      Z([3, 'onChooseRadio']);
      Z([3, 'div-radio']);
      Z([[7], [3, 'index']]);
      Z([[7], [3, 'item']]);
      Z([3, 'text-item']);
      Z([a, [[7], [3, 'item']]]);
      Z([
        [2, '=='],
        [[7], [3, 'index']],
        [[7], [3, 'selected']],
      ]);
      Z([3, 'img-item']);
      Z([3, '/image/ic_radio_on.png']);
      Z([
        [2, '!='],
        [[7], [3, 'index']],
        [[7], [3, 'selected']],
      ]);
      Z(z[15]);
      Z([3, '/image/ic_radio_off.png']);
      Z([
        [2, '!='],
        [[7], [3, 'index']],
        [
          [2, '-'],
          [[6], [[7], [3, 'values']], [3, 'length']],
          [1, 1],
        ],
      ]);
      Z([3, 'img-line']);
      Z([3, 'bottom']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([3, 'margin-left:24rpx;']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_59);
    return __WXML_GLOBAL__.ops_cached.$gwx_59;
  }
  function gz$gwx_60() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_60) return __WXML_GLOBAL__.ops_cached.$gwx_60;
    __WXML_GLOBAL__.ops_cached.$gwx_60 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'hasDevice']]);
      Z([3, 'main_hasdevice']);
      Z([3, 'img-scan-small']);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/jomoocodetrial1/ic_scan.png']);
      Z([3, 'title-hasdevice']);
      Z([3, '正在扫描']);
      Z([3, 'main_nodevice']);
      Z([3, 'img-scan']);
      Z(z[3]);
      Z([3, 'title']);
      Z(z[5]);
      Z([3, 'detail']);
      Z([3, '请将手机尽量靠近要添加的设备']);
      Z([3, 'div-detail']);
      Z(z[11]);
      Z([a, [[7], [3, 'hintMsg']]]);
      Z(z[11]);
      Z([3, 'color:#724FFD;font-weight:500;']);
      Z([3, '蓝牙开启']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_60);
    return __WXML_GLOBAL__.ops_cached.$gwx_60;
  }
  function gz$gwx_61() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_61) return __WXML_GLOBAL__.ops_cached.$gwx_61;
    __WXML_GLOBAL__.ops_cached.$gwx_61 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'canvas']);
      Z(z[0]);
      Z([3, '2d']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_61);
    return __WXML_GLOBAL__.ops_cached.$gwx_61;
  }
  function gz$gwx_62() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_62) return __WXML_GLOBAL__.ops_cached.$gwx_62;
    __WXML_GLOBAL__.ops_cached.$gwx_62 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'bindChange']);
      Z([3, 'picker-view']);
      Z([3, 'height: 55px;background:transparent']);
      Z([3, 'mask']);
      Z([[7], [3, 'value']]);
      Z([[7], [3, 'values']]);
      Z([3, 'item']);
      Z([3, 'picker-view-item']);
      Z([a, [[7], [3, 'item']], [[7], [3, 'unit']]]);
      Z([3, 'bottom']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_62);
    return __WXML_GLOBAL__.ops_cached.$gwx_62;
  }
  function gz$gwx_63() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_63) return __WXML_GLOBAL__.ops_cached.$gwx_63;
    __WXML_GLOBAL__.ops_cached.$gwx_63 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'paradjustbar-small']);
      Z([3, 'div-title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'div-button-small']);
      Z([3, 'onReduce']);
      Z([3, 'button-small']);
      Z([
        a,
        [3, 'opacity:'],
        [
          [2, '?:'],
          [[7], [3, 'reduceBtnValid']],
          [1, 1],
          [1, 0.3],
        ],
      ]);
      Z([3, 'all/ic_reduce.png']);
      Z([3, 'div-value']);
      Z([3, 'txt-value-small']);
      Z([a, [[7], [3, 'temp']], [[7], [3, 'unit']]]);
      Z([3, 'txt-unit-small']);
      Z([a, [[7], [3, 'content']]]);
      Z([3, 'onAdd']);
      Z(z[5]);
      Z([
        a,
        z[6][1],
        [
          [2, '?:'],
          [[7], [3, 'addBtnValid']],
          [1, 1],
          [1, 0.3],
        ],
      ]);
      Z([3, 'all/ic_add.png']);
      Z([3, 'bottom']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_63);
    return __WXML_GLOBAL__.ops_cached.$gwx_63;
  }
  function gz$gwx_64() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_64) return __WXML_GLOBAL__.ops_cached.$gwx_64;
    __WXML_GLOBAL__.ops_cached.$gwx_64 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'countdown']);
      Z([a, [[7], [3, 'displayContent']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_64);
    return __WXML_GLOBAL__.ops_cached.$gwx_64;
  }
  function gz$gwx_65() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_65) return __WXML_GLOBAL__.ops_cached.$gwx_65;
    __WXML_GLOBAL__.ops_cached.$gwx_65 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'statusDisk']);
      Z([3, 'main']);
      Z([3, 'div-status']);
      Z([3, 'bg-disk']);
      Z([3, 'scaleToFill']);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/bg_disk.png']);
      Z([3, 'div-real-status']);
      Z([a, [3, 'bg-circle '], [[7], [3, 'animationClass']]]);
      Z([3, '/image/ic_circle.png']);
      Z([
        [2, '!'],
        [[7], [3, 'showIcon']],
      ]);
      Z([3, 'div-remain-time']);
      Z([[7], [3, 'content']]);
      Z([[7], [3, 'showIcon']]);
      Z([3, 'div-photo']);
      Z([[7], [3, 'icon']]);
      Z([3, 'text-title']);
      Z([a, [[7], [3, 'getTitle']]]);
      Z([
        [2, '&&'],
        [[7], [3, 'isAuto']],
        [
          [2, '||'],
          [
            [2, '!'],
            [[7], [3, 'canDryWhenRedBlueLight']],
          ],
          [
            [2, '!'],
            [[7], [3, 'isRedBlueLight']],
          ],
        ],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'isDryMode']],
        [1, 'div-status-left status-unselected'],
        [1, 'div-status-left status-selected'],
      ]);
      Z([3, '水洗\n阶段']);
      Z(z[17]);
      Z([
        [2, '?:'],
        [[7], [3, 'isDryMode']],
        [1, 'div-status-left-bar status-bar-unselected'],
        [1, 'div-status-left-bar status-bar-selected'],
      ]);
      Z(z[17]);
      Z([
        [2, '?:'],
        [[7], [3, 'isDryMode']],
        [1, 'div-status-right status-selected'],
        [1, 'div-status-right status-unselected'],
      ]);
      Z([3, '暖风\n阶段']);
      Z(z[17]);
      Z([
        [2, '?:'],
        [[7], [3, 'isDryMode']],
        [1, 'div-status-right-bar status-bar-selected'],
        [1, 'div-status-right-bar status-bar-unselected'],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_65);
    return __WXML_GLOBAL__.ops_cached.$gwx_65;
  }
  function gz$gwx_66() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_66) return __WXML_GLOBAL__.ops_cached.$gwx_66;
    __WXML_GLOBAL__.ops_cached.$gwx_66 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([1, false]);
      Z([3, 'swiperChange']);
      Z([3, 'true']);
      Z([3, 'swiper-block']);
      Z([3, '0']);
      Z([3, '#333']);
      Z([3, '#8a8a8a']);
      Z(z[1]);
      Z([3, '5000']);
      Z([3, '190rpx']);
      Z(z[10]);
      Z([[7], [3, 'imgUrls']]);
      Z([[7], [3, 'index']]);
      Z([3, 'swiper-item ']);
      Z([
        a,
        [3, 'slide-image '],
        [
          [2, '?:'],
          [
            [2, '=='],
            [[7], [3, 'currentIndex']],
            [[7], [3, 'index']],
          ],
          [1, 'active'],
          [1, 'common'],
        ],
      ]);
      Z([3, 'aspectFill']);
      Z([[7], [3, 'item']]);
      Z([3, 'dots-box own-class']);
      Z(z[12]);
      Z([
        a,
        [3, 'dots '],
        [
          [2, '?:'],
          [
            [2, '=='],
            [[7], [3, 'currentIndex']],
            [[7], [3, 'index']],
          ],
          [1, 'bg-333'],
          [1, ''],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_66);
    return __WXML_GLOBAL__.ops_cached.$gwx_66;
  }
  function gz$gwx_67() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_67) return __WXML_GLOBAL__.ops_cached.$gwx_67;
    __WXML_GLOBAL__.ops_cached.$gwx_67 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([3, '编辑闹钟']);
      Z([3, 'bindChange']);
      Z([3, 'picker-view']);
      Z([3, 'height: 55px;background:transparent']);
      Z([3, 'mask']);
      Z([[7], [3, 'value']]);
      Z([[7], [3, 'hours']]);
      Z([3, 'item']);
      Z([3, 'picker-view-item']);
      Z([a, [[7], [3, 'item']], [3, '时']]);
      Z([[7], [3, 'mins']]);
      Z(z[10]);
      Z([3, ' picker-view-item']);
      Z([a, z[12][1], [3, '分']]);
      Z([3, 'onClickRepeat']);
      Z([3, 'div-repeat']);
      Z([3, 'title-repeat']);
      Z([3, '重复']);
      Z([3, 'content-repeat']);
      Z([a, [[7], [3, 'weekStrings']]]);
      Z([3, 'arrow-repeat']);
      Z([3, '/image/ic_arrow_right.png']);
      Z([3, 'bottom']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_67);
    return __WXML_GLOBAL__.ops_cached.$gwx_67;
  }
  function gz$gwx_68() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_68) return __WXML_GLOBAL__.ops_cached.$gwx_68;
    __WXML_GLOBAL__.ops_cached.$gwx_68 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'navigation-container']);
      Z([3, 'bg']);
      Z([3, 'widthFix']);
      Z([
        a,
        [3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/'],
        [[7], [3, 'bgIcon']],
        [3, '.png'],
      ]);
      Z([
        [2, '+'],
        [1, 'height: '],
        [[7], [3, 'navigationBarAndStatusBarHeight']],
      ]);
      Z([3, 'main']);
      Z([[7], [3, 'animationData']]);
      Z([3, 'div-toilet']);
      Z([3, 'bg-toilet']);
      Z([
        a,
        [3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/nfctoilet/'],
        [[7], [3, 'model']],
        [3, '/product_open.png'],
      ]);
      Z([a, z[3][1], [[7], [3, 'toiletSeatIcon']], z[3][3]]);
      Z([[7], [3, 'allTemp']]);
      Z([3, 'onTempSelected']);
      Z([3, 'onTouchTemp']);
      Z([3, 'div-jmtemp']);
      Z([[7], [3, 'enable']]);
      Z([
        [2, '+'],
        [[7], [3, 'seatTempLevel']],
        [1, 1],
      ]);
      Z([3, 'div-temp']);
      Z([3, 'text-temp-value']);
      Z([a, [[7], [3, 'tempState']]]);
      Z([3, 'text-temp-title']);
      Z([3, '座温']);
      Z([[7], [3, 'showError']]);
      Z([3, 'onClickErrorBar']);
      Z([3, 'div-error']);
      Z([3, 'img-tip']);
      Z([3, '../../image/ic_tips.png']);
      Z([3, 'tip-text']);
      Z([a, [[7], [3, 'errorMsg']]]);
      Z([3, 'img-arrow']);
      Z([3, '../../image/ic_arrow_right.png']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_68);
    return __WXML_GLOBAL__.ops_cached.$gwx_68;
  }
  function gz$gwx_69() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_69) return __WXML_GLOBAL__.ops_cached.$gwx_69;
    __WXML_GLOBAL__.ops_cached.$gwx_69 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'navigation-container']);
      Z([3, 'main']);
      Z([3, 'image-bg']);
      Z([3, 'all/bg_toilet_v2.png']);
      Z([3, 'div-product-info']);
      Z([3, 'product-name']);
      Z([3, 'image-logo']);
      Z([3, 'temp/ic_jomoo.png']);
      Z([3, 'div-state']);
      Z([
        a,
        [3, 'opacity:'],
        [
          [2, '?:'],
          [[7], [3, 'isOnWorking']],
          [1, 1],
          [1, 0],
        ],
      ]);
      Z([3, 'image-state']);
      Z([a, [3, 'temp/'], [[7], [3, 'workIcon']], [3, '.png']]);
      Z([3, 'text-state']);
      Z([a, [[7], [3, 'workState']]]);
      Z([[7], [3, 'version2']]);
      Z([3, 'onClickCustomSetting']);
      Z([3, 'div-custom']);
      Z([3, 'image-custom']);
      Z([3, 'temp/ic_custom_setting.png']);
      Z([3, 'text-custom']);
      Z([3, '私人定制']);
      Z([3, 'product-list']);
      Z([[7], [3, 'toiletPhoto']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_69);
    return __WXML_GLOBAL__.ops_cached.$gwx_69;
  }
  function gz$gwx_70() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_70) return __WXML_GLOBAL__.ops_cached.$gwx_70;
    __WXML_GLOBAL__.ops_cached.$gwx_70 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickBar']);
      Z([3, 'rect']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([3, 'div-info']);
      Z([3, 'div-title']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([
        [2, '&&'],
        [[7], [3, 'insufficient']],
        [[7], [3, 'showState']],
      ]);
      Z([3, 'state']);
      Z([3, '不足']);
      Z([
        [2, '&&'],
        [
          [2, '!'],
          [[7], [3, 'insufficient']],
        ],
        [[7], [3, 'showState']],
      ]);
      Z([3, 'state_sufficient']);
      Z([3, '充足']);
      Z([3, 'content']);
      Z([a, [[7], [3, 'content']]]);
      Z([[7], [3, 'showButton']]);
      Z([3, 'onClickButton']);
      Z([3, 'div-buy']);
      Z([a, [[7], [3, 'buttonText']]]);
      Z([3, 'arrow']);
      Z([3, '/image/ic_arrow_right.png']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_70);
    return __WXML_GLOBAL__.ops_cached.$gwx_70;
  }
  function gz$gwx_71() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_71) return __WXML_GLOBAL__.ops_cached.$gwx_71;
    __WXML_GLOBAL__.ops_cached.$gwx_71 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'show']]);
      Z([3, 'onClickError']);
      Z([3, 'div-error']);
      Z([3, 'img-tip']);
      Z([3, '/image/all/ic_alarm.png']);
      Z([3, 'tip-error-text']);
      Z([a, [[7], [3, 'errorMsg']]]);
      Z([1, false]);
      Z([3, 'img-arrow']);
      Z([3, '/image/all/ic_close.png']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_71);
    return __WXML_GLOBAL__.ops_cached.$gwx_71;
  }
  function gz$gwx_72() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_72) return __WXML_GLOBAL__.ops_cached.$gwx_72;
    __WXML_GLOBAL__.ops_cached.$gwx_72 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([
        a,
        [3, 'card-wrapper '],
        [
          [2, '?:'],
          [[7], [3, 'isEditing']],
          [1, 'is-editing'],
          [1, ''],
        ],
      ]);
      Z([3, 'onClickItem']);
      Z([3, 'card-main']);
      Z([3, 'time']);
      Z([a, [[7], [3, 'time']]]);
      Z([3, 'sub-row']);
      Z([3, 'sub-text']);
      Z([a, [[7], [3, 'name']]]);
      Z([3, 'arrow']);
      Z([3, 'aspectFit']);
      Z([3, '/image/ic_arrow_right.png']);
      Z([
        [2, '!'],
        [[7], [3, 'isEditing']],
      ]);
      Z([3, 'card-right']);
      Z([3, 'onToggleSwitch']);
      Z([1, true]);
      Z([[7], [3, 'enabled']]);
      Z([3, 'onClickDelete']);
      Z([3, 'delete-btn']);
      Z([3, 'trash']);
      Z([3, 'trash-handle']);
      Z([3, 'trash-lid']);
      Z([3, 'trash-body']);
      Z([3, 'trash-line']);
      Z(z[22]);
      Z(z[22]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_72);
    return __WXML_GLOBAL__.ops_cached.$gwx_72;
  }
  function gz$gwx_73() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_73) return __WXML_GLOBAL__.ops_cached.$gwx_73;
    __WXML_GLOBAL__.ops_cached.$gwx_73 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([1, true]);
      Z([3, 'onBackScan']);
      Z([[7], [3, 'scrollTop']]);
      Z([[7], [3, 'title']]);
      Z([[7], [3, 'titleInCenter']]);
      Z([[7], [3, 'withback']]);
      Z([3, 'div-main']);
      Z([[7], [3, 'showBg']]);
      Z([3, 'div-main-top']);
      Z([a, [3, 'height:'], [[7], [3, 'bgUrlHeight']], [3, 'rpx;']]);
      Z([[7], [3, 'bgUrl']]);
      Z([3, 'div-top']);
      Z([3, 'top']);
      Z([[7], [3, 'showProduct']]);
      Z([3, 'div-main-product']);
      Z([[7], [3, 'productPhotoUrl']]);
      Z([3, 'handleScroll']);
      Z([3, 'div-content']);
      Z(z[1]);
      Z([1, false]);
      Z([a, [3, 'margin-top:'], [[7], [3, 'mainTop']], z[10][3]]);
      Z([3, 'div-column']);
      Z([3, 'div-bottom']);
      Z([3, 'bottom']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'connect-dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([3, '返回搜索']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_73);
    return __WXML_GLOBAL__.ops_cached.$gwx_73;
  }
  function gz$gwx_74() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_74) return __WXML_GLOBAL__.ops_cached.$gwx_74;
    __WXML_GLOBAL__.ops_cached.$gwx_74 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([
        [2, '!='],
        [[7], [3, 'state']],
        [1, 0],
      ]);
      Z([3, 'top']);
      Z([3, 'icon']);
      Z([a, [3, '/image/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([
        [2, '=='],
        [[7], [3, 'state']],
        [1, 0],
      ]);
      Z([3, 'state-connect']);
      Z([3, 'icon-connect']);
      Z([a, z[4][1], z[4][2], z[4][3]]);
      Z(z[5]);
      Z([a, z[6][1]]);
      Z([
        [2, '=='],
        [[7], [3, 'state']],
        [1, 2],
      ]);
      Z([3, 'bottom']);
      Z([3, 'detail']);
      Z([3, '请检查:']);
      Z([[7], [3, 'showMsg']]);
      Z(z[15]);
      Z([a, [3, '1.'], [[7], [3, 'errMsg']], [3, ';']]);
      Z([
        [2, '!'],
        [[7], [3, 'showMsg']],
      ]);
      Z(z[15]);
      Z([3, '1.设备已上电且手机蓝牙已开启;']);
      Z(z[20]);
      Z(z[15]);
      Z([3, '2.设备与手机的距离是否小于10米;']);
      Z(z[20]);
      Z(z[15]);
      Z([3, '3.设备是否未被其他手机连接;']);
      Z([3, 'onClickReConnect']);
      Z([3, 'button-high']);
      Z([3, 'width:78%;']);
      Z([3, '重新连接']);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z(z[31]);
      Z([a, [[7], [3, 'cancleText']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_74);
    return __WXML_GLOBAL__.ops_cached.$gwx_74;
  }
  function gz$gwx_75() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_75) return __WXML_GLOBAL__.ops_cached.$gwx_75;
    __WXML_GLOBAL__.ops_cached.$gwx_75 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'OnClickMask']);
      Z([
        a,
        [3, 'dialog-mask '],
        [
          [2, '?:'],
          [[7], [3, 'showDialog']],
          [1, 'dialog-show'],
          [1, 'dialog-hide'],
        ],
      ]);
      Z([a, [3, 'dialog-container '], z[1][2]]);
      Z([3, 'dialog-content']);
      Z([3, 'dialog-body']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_75);
    return __WXML_GLOBAL__.ops_cached.$gwx_75;
  }
  function gz$gwx_76() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_76) return __WXML_GLOBAL__.ops_cached.$gwx_76;
    __WXML_GLOBAL__.ops_cached.$gwx_76 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'div-bottom-menu']);
      Z([3, 'divider']);
      Z([3, 'div-bottom-menu-container']);
      Z([a, [3, 'padding-bottom:'], [[7], [3, 'bottomSafeHeight']], [3, 'px;']]);
      Z([3, 'div-left']);
      Z([3, 'div-center']);
      Z([3, 'onClickPause']);
      Z([3, 'btn-stop']);
      Z([
        a,
        [3, './src/ic_menu_btn_'],
        [
          [2, '?:'],
          [[7], [3, 'powerOn']],
          [1, 'on'],
          [1, 'off'],
        ],
        [3, '.png'],
      ]);
      Z([[7], [3, 'showStopText']]);
      Z([3, 'text-stop']);
      Z([3, '待机']);
      Z([3, 'onClickSaveCustomMode']);
      Z([3, 'div-right']);
      Z([3, 'div-menuButton']);
      Z([a, [3, 'height:'], [[7], [3, 'menuButtonHeight']], [3, 'rpx']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_76);
    return __WXML_GLOBAL__.ops_cached.$gwx_76;
  }
  function gz$gwx_77() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_77) return __WXML_GLOBAL__.ops_cached.$gwx_77;
    __WXML_GLOBAL__.ops_cached.$gwx_77 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'isSmallIconMode']],
        [1, 'rect-small'],
        [
          [2, '?:'],
          [[7], [3, 'on']],
          [1, 'rect-on'],
          [1, 'rect'],
        ],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.4'],
      ]);
      Z([[7], [3, 'isSmallIconMode']]);
      Z([3, 'image-small']);
      Z([[7], [3, 'displayIcon']]);
      Z([3, 'div-info-small']);
      Z([3, 'text-small']);
      Z([a, [[7], [3, 'title']]]);
      Z([
        [2, '&&'],
        [
          [2, '&&'],
          [[7], [3, 'showContent']],
          [[7], [3, 'content']],
        ],
        [
          [2, '>'],
          [[6], [[7], [3, 'content']], [3, 'length']],
          [1, 0],
        ],
      ]);
      Z([3, 'text-state-small']);
      Z([a, [[7], [3, 'content']]]);
      Z([[7], [3, 'buttonAnimation']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'icon-on'],
        [1, 'icon'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOn']],
        ],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOff']],
        ],
      ]);
      Z([3, 'image']);
      Z(z[5]);
      Z([3, 'div-info']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, z[8][1]]);
      Z([[7], [3, 'showContent']]);
      Z([3, 'text-state']);
      Z([a, z[11][1]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_77);
    return __WXML_GLOBAL__.ops_cached.$gwx_77;
  }
  function gz$gwx_78() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_78) return __WXML_GLOBAL__.ops_cached.$gwx_78;
    __WXML_GLOBAL__.ops_cached.$gwx_78 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([
        [2, '=='],
        [[7], [3, 'flexDirection']],
        [1, 'column'],
      ]);
      Z([3, 'onClickButton']);
      Z([3, 'rect']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([[7], [3, 'buttonAnimation']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'icon-on'],
        [1, 'icon'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOn']],
        ],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOff']],
        ],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
      Z(z[1]);
      Z([3, 'rect-row']);
      Z(z[3]);
      Z(z[4]);
      Z(z[5]);
      Z(z[6]);
      Z(z[7]);
      Z(z[8]);
      Z(z[9]);
      Z([a, z[10][1]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_78);
    return __WXML_GLOBAL__.ops_cached.$gwx_78;
  }
  function gz$gwx_79() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_79) return __WXML_GLOBAL__.ops_cached.$gwx_79;
    __WXML_GLOBAL__.ops_cached.$gwx_79 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'jbuttonsContainer']);
      Z([[7], [3, 'mainClass']]);
      Z([[7], [3, 'mainStyle']]);
      Z([3, 'bottom-view']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_79);
    return __WXML_GLOBAL__.ops_cached.$gwx_79;
  }
  function gz$gwx_80() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_80) return __WXML_GLOBAL__.ops_cached.$gwx_80;
    __WXML_GLOBAL__.ops_cached.$gwx_80 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onMaskClick']);
      Z([
        a,
        [3, 'dialog-mask '],
        [
          [2, '?:'],
          [[7], [3, 'show']],
          [1, 'show'],
          [1, ''],
        ],
      ]);
      Z([3, 'stopPropagation']);
      Z([3, 'dialog-container']);
      Z([3, 'dialog-content']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_80);
    return __WXML_GLOBAL__.ops_cached.$gwx_80;
  }
  function gz$gwx_81() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_81) return __WXML_GLOBAL__.ops_cached.$gwx_81;
    __WXML_GLOBAL__.ops_cached.$gwx_81 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([a, [3, 'background-color:'], [[7], [3, 'backgroundColor']], [3, ';']]);
      Z([3, 'header']);
      Z([[7], [3, 'hasBack']]);
      Z([3, 'onClickBack']);
      Z([3, 'back']);
      Z([3, '/image/ic_back.png']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'right-btn']);
      Z([3, 'right']);
      Z([
        3,
        'padding-top:16rpx;width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;',
      ]);
      Z([3, 'bottom']);
      Z([[7], [3, 'hasCancel']]);
      Z([3, 'onClickCancel']);
      Z([3, 'button']);
      Z([a, [[7], [3, 'cancleText']]]);
      Z([
        [2, '&&'],
        [[7], [3, 'hasCancel']],
        [[7], [3, 'hasConfirm']],
      ]);
      Z([3, 'width:24rpx;']);
      Z([[7], [3, 'hasConfirm']]);
      Z([3, 'onClickConfirm']);
      Z([3, 'button-high']);
      Z([a, [[7], [3, 'confirmText']]]);
      Z(z[12]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_81);
    return __WXML_GLOBAL__.ops_cached.$gwx_81;
  }
  function gz$gwx_82() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_82) return __WXML_GLOBAL__.ops_cached.$gwx_82;
    __WXML_GLOBAL__.ops_cached.$gwx_82 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([3, 'rect']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'value']);
      Z([a, [3, 'color:'], [[7], [3, 'mainColor']], [3, ';']]);
      Z([a, [[7], [3, 'value']]]);
      Z([3, 'unit']);
      Z([a, z[4][1], z[4][2], z[4][3]]);
      Z([a, [[7], [3, 'unit']]]);
      Z([3, 'text']);
      Z([a, z[4][1], z[4][2], z[4][3]]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_82);
    return __WXML_GLOBAL__.ops_cached.$gwx_82;
  }
  function gz$gwx_83() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_83) return __WXML_GLOBAL__.ops_cached.$gwx_83;
    __WXML_GLOBAL__.ops_cached.$gwx_83 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([3, 'rect']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([3, 'value']);
      Z([a, [3, 'color:'], [[7], [3, 'mainColor']], [3, ';']]);
      Z([a, [[7], [3, 'value']]]);
      Z([3, 'unit']);
      Z([a, z[4][1], z[4][2], z[4][3]]);
      Z([a, [[7], [3, 'unit']]]);
      Z([3, 'text']);
      Z([a, z[4][1], z[4][2], z[4][3]]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_83);
    return __WXML_GLOBAL__.ops_cached.$gwx_83;
  }
  function gz$gwx_84() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_84) return __WXML_GLOBAL__.ops_cached.$gwx_84;
    __WXML_GLOBAL__.ops_cached.$gwx_84 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'line']);
      Z([[7], [3, 'lineStyle']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_84);
    return __WXML_GLOBAL__.ops_cached.$gwx_84;
  }
  function gz$gwx_85() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_85) return __WXML_GLOBAL__.ops_cached.$gwx_85;
    __WXML_GLOBAL__.ops_cached.$gwx_85 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'show']]);
      Z([3, 'onClickError']);
      Z([3, 'div-error']);
      Z([3, 'img-tip']);
      Z([3, '/image/all/ic_error.png']);
      Z([3, 'tip-error-text']);
      Z([a, [[7], [3, 'errorMsg']]]);
      Z([3, 'img-arrow']);
      Z([3, '/image/ic_arrow_right.png']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_85);
    return __WXML_GLOBAL__.ops_cached.$gwx_85;
  }
  function gz$gwx_86() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_86) return __WXML_GLOBAL__.ops_cached.$gwx_86;
    __WXML_GLOBAL__.ops_cached.$gwx_86 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'grid-container']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_86);
    return __WXML_GLOBAL__.ops_cached.$gwx_86;
  }
  function gz$gwx_87() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_87) return __WXML_GLOBAL__.ops_cached.$gwx_87;
    __WXML_GLOBAL__.ops_cached.$gwx_87 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'image']);
      Z([[7], [3, 'mode']]);
      Z([[7], [3, 'imageUrl']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_87);
    return __WXML_GLOBAL__.ops_cached.$gwx_87;
  }
  function gz$gwx_88() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_88) return __WXML_GLOBAL__.ops_cached.$gwx_88;
    __WXML_GLOBAL__.ops_cached.$gwx_88 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickButton']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'rect-on'],
        [1, 'rect'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity:1'],
        [1, 'opacity:0.6'],
      ]);
      Z([[7], [3, 'buttonAnimation']]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'icon-on'],
        [1, 'icon'],
      ]);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOn']],
        ],
        [
          [2, '+'],
          [1, 'background-color: '],
          [[7], [3, 'colorOff']],
        ],
      ]);
      Z([3, 'image']);
      Z([[7], [3, 'imageIcon']]);
      Z([3, 'div-info']);
      Z([
        [2, '?:'],
        [[7], [3, 'on']],
        [1, 'text-on'],
        [1, 'text'],
      ]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showContent']]);
      Z([3, 'text-state']);
      Z([a, [[7], [3, 'content']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_88);
    return __WXML_GLOBAL__.ops_cached.$gwx_88;
  }
  function gz$gwx_89() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_89) return __WXML_GLOBAL__.ops_cached.$gwx_89;
    __WXML_GLOBAL__.ops_cached.$gwx_89 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'device-card']);
      Z([3, 'product-img']);
      Z([[7], [3, 'imageMode']]);
      Z([[7], [3, 'imageUrl']]);
      Z([3, 'product-info']);
      Z([3, 'product-title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'product-meta']);
      Z([
        [2, '&&'],
        [[7], [3, 'tagText']],
        [
          [2, '>'],
          [[6], [[7], [3, 'tagText']], [3, 'length']],
          [1, 0],
        ],
      ]);
      Z([3, 'tag']);
      Z([a, [[7], [3, 'tagText']]]);
      Z([3, 'detail']);
      Z([a, [[7], [3, 'detailText']]]);
      Z([
        [2, '=='],
        [[7], [3, 'rightType']],
        [1, 'button'],
      ]);
      Z([3, 'onClickButton']);
      Z([a, [3, 'buy-btn btn-'], [[7], [3, 'buttonType']]]);
      Z([a, [[7], [3, 'buttonText']]]);
      Z([
        [2, '=='],
        [[7], [3, 'rightType']],
        [1, 'radio'],
      ]);
      Z([3, 'onRadioToggle']);
      Z([3, 'padding:25rpx;']);
      Z([3, 'img-item']);
      Z([
        a,
        [3, '/image/'],
        [
          [2, '?:'],
          [[7], [3, 'checked']],
          [1, 'ic_radio_on'],
          [1, 'ic_radio_off'],
        ],
        [3, '.png'],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_89);
    return __WXML_GLOBAL__.ops_cached.$gwx_89;
  }
  function gz$gwx_90() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_90) return __WXML_GLOBAL__.ops_cached.$gwx_90;
    __WXML_GLOBAL__.ops_cached.$gwx_90 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickContent']);
      Z([3, 'rect']);
      Z([
        a,
        [3, 'height:'],
        [
          [2, '?:'],
          [[7], [3, 'hasInfo']],
          [1, 144],
          [1, 112],
        ],
        [3, 'rpx;'],
      ]);
      Z([
        [2, '&&'],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, null],
        ],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, ''],
        ],
      ]);
      Z([3, 'icon']);
      Z([a, [3, '/image/bright/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([3, 'div-title']);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'content']);
      Z([a, [[7], [3, 'info']]]);
      Z([3, 'info']);
      Z([3, 'flex:1;']);
      Z(z[9]);
      Z([a, [[7], [3, 'content']]]);
      Z([[7], [3, 'withClick']]);
      Z([3, 'arrow']);
      Z([3, '/image/ic_arrow_right.png']);
      Z([[7], [3, 'withdivider']]);
      Z([3, 'line']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_90);
    return __WXML_GLOBAL__.ops_cached.$gwx_90;
  }
  function gz$gwx_91() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_91) return __WXML_GLOBAL__.ops_cached.$gwx_91;
    __WXML_GLOBAL__.ops_cached.$gwx_91 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClickContent']);
      Z([3, 'rect']);
      Z([
        a,
        [3, 'height:'],
        [
          [2, '?:'],
          [[7], [3, 'hasInfo']],
          [1, 144],
          [1, 112],
        ],
        [3, 'rpx;'],
      ]);
      Z([
        [2, '&&'],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, null],
        ],
        [
          [2, '!='],
          [[7], [3, 'icon']],
          [1, ''],
        ],
      ]);
      Z([3, 'icon']);
      Z([a, [3, '/image/bright/'], [[7], [3, 'icon']], [3, '.png']]);
      Z([
        a,
        [3, 'opacity:'],
        [
          [2, '?:'],
          [[7], [3, 'enable']],
          [1, 1],
          [1, 0.4],
        ],
        [3, ';'],
      ]);
      Z([3, 'div-title']);
      Z([a, z[6][1], z[6][2], z[6][3]]);
      Z([3, 'text']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'content']);
      Z([a, [[7], [3, 'info']]]);
      Z([3, 'flex:1;']);
      Z(z[11]);
      Z([a, z[6][1], z[6][2], z[6][3]]);
      Z([a, [[7], [3, 'content']]]);
      Z([
        [2, '&&'],
        [[7], [3, 'withClick']],
        [[7], [3, 'enable']],
      ]);
      Z([3, 'arrow']);
      Z([3, '/image/ic_arrow_right.png']);
      Z([a, z[6][1], z[6][2], z[6][3]]);
      Z([[7], [3, 'withdivider']]);
      Z([3, 'line']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_91);
    return __WXML_GLOBAL__.ops_cached.$gwx_91;
  }
  function gz$gwx_92() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_92) return __WXML_GLOBAL__.ops_cached.$gwx_92;
    __WXML_GLOBAL__.ops_cached.$gwx_92 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'xmswitchbar-main']);
      Z([
        a,
        [3, 'rect_all '],
        [
          [2, '?:'],
          [[7], [3, 'isRoundRect']],
          [1, 'rect-round'],
          [1, 'rect'],
        ],
        [3, ' '],
        [
          [2, '?:'],
          [
            [2, '&&'],
            [[7], [3, 'icon']],
            [
              [2, '>'],
              [[6], [[7], [3, 'icon']], [3, 'length']],
              [1, 0],
            ],
          ],
          [1, 'has-icon'],
          [1, ''],
        ],
      ]);
      Z([3, 'onClickItem']);
      Z([3, 'left-container']);
      Z([
        [2, '&&'],
        [[7], [3, 'icon']],
        [
          [2, '>'],
          [[6], [[7], [3, 'icon']], [3, 'length']],
          [1, 0],
        ],
      ]);
      Z([3, 'icon']);
      Z([3, 'aspectFit']);
      Z([[7], [3, 'icon']]);
      Z([
        a,
        [3, 'opacity:'],
        [
          [2, '?:'],
          [[7], [3, 'enable']],
          [1, 1],
          [1, 0.4],
        ],
        [3, ';'],
      ]);
      Z([3, 'left']);
      Z([
        [2, '!'],
        [[7], [3, 'hasTip']],
      ]);
      Z([3, 'text']);
      Z([a, z[8][1], z[8][2], z[8][3]]);
      Z([a, [[7], [3, 'titleString']]]);
      Z([[7], [3, 'hasTip']]);
      Z([3, 'onClickTitleTip']);
      Z([3, 'title-container1']);
      Z(z[11]);
      Z([a, z[8][1], z[8][2], z[8][3]]);
      Z([a, z[13][1]]);
      Z([3, 'title-tip']);
      Z([3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_tip.png']);
      Z([
        [2, '>'],
        [[6], [[7], [3, 'detail']], [3, 'length']],
        [1, 0],
      ]);
      Z([3, 'detail']);
      Z([a, z[8][1], z[8][2], z[8][3]]);
      Z([a, [[7], [3, 'detailString']]]);
      Z([[7], [3, 'isExecute']]);
      Z([3, 'onSwitchChange']);
      Z([[7], [3, 'enable']]);
      Z([[7], [3, 'checked']]);
      Z([
        a,
        z[8][1],
        [
          [2, '?:'],
          [[7], [3, 'enable']],
          [1, 1],
          [1, 0.6],
        ],
        z[8][3],
      ]);
      Z([3, 'onClickState']);
      Z([
        [2, '?:'],
        [[7], [3, 'checked']],
        [1, 'content_checked'],
        [1, 'content'],
      ]);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'checked']],
          [1, '已开启'],
          [1, '已关闭'],
        ],
      ]);
      Z([[7], [3, 'withdivider']]);
      Z([3, 'divider']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_92);
    return __WXML_GLOBAL__.ops_cached.$gwx_92;
  }
  function gz$gwx_93() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_93) return __WXML_GLOBAL__.ops_cached.$gwx_93;
    __WXML_GLOBAL__.ops_cached.$gwx_93 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'navigation-container']);
      Z([
        [2, '+'],
        [
          [2, '+'],
          [1, 'background-color:'],
          [[7], [3, 'navBarColor']],
        ],
        [1, ';'],
      ]);
      Z([
        [2, '+'],
        [1, 'height: '],
        [[7], [3, 'statusBarHeight']],
      ]);
      Z([3, 'navigation-bar']);
      Z([
        [2, '+'],
        [1, 'height:'],
        [[7], [3, 'navigationBarHeight']],
      ]);
      Z([[7], [3, 'withback']]);
      Z([3, 'onBack']);
      Z([3, 'nav-img']);
      Z([3, '/image/ic_back.png']);
      Z([
        [2, '?:'],
        [[7], [3, 'titleInCenter']],
        [1, 'navigation-title'],
        [1, 'navigation-title-left'],
      ]);
      Z([
        [2, '+'],
        [1, 'line-height:'],
        [[7], [3, 'navigationBarHeight']],
      ]);
      Z([a, [[7], [3, 'title']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_93);
    return __WXML_GLOBAL__.ops_cached.$gwx_93;
  }
  function gz$gwx_94() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_94) return __WXML_GLOBAL__.ops_cached.$gwx_94;
    __WXML_GLOBAL__.ops_cached.$gwx_94 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([
        [2, '+'],
        [
          [2, '+'],
          [1, 'height: '],
          [[7], [3, 'navigationBarAndStatusBarHeight']],
        ],
        [1, 'px'],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_94);
    return __WXML_GLOBAL__.ops_cached.$gwx_94;
  }
  function gz$gwx_95() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_95) return __WXML_GLOBAL__.ops_cached.$gwx_95;
    __WXML_GLOBAL__.ops_cached.$gwx_95 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'rect']);
      Z([[7], [3, 'jStyle']]);
      Z([3, 'rect_last_item']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_95);
    return __WXML_GLOBAL__.ops_cached.$gwx_95;
  }
  function gz$gwx_96() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_96) return __WXML_GLOBAL__.ops_cached.$gwx_96;
    __WXML_GLOBAL__.ops_cached.$gwx_96 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onTap']);
      Z([3, 'scene-card']);
      Z([[7], [3, 'viewStyle']]);
      Z([3, 'scene-img']);
      Z([3, 'aspectFill']);
      Z([[7], [3, 'imageUrl']]);
      Z([3, 'scene-info']);
      Z([3, 'row-top']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'status-pill']);
      Z([
        a,
        [3, 'background-color:#EEF0F8;color:'],
        [
          [2, '?:'],
          [[7], [3, 'enable']],
          [1, '#724FFD'],
          [1, '#000000'],
        ],
        [3, ';'],
      ]);
      Z([a, [[7], [3, 'statusText']]]);
      Z([3, 'desc']);
      Z([a, [[7], [3, 'desc']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_96);
    return __WXML_GLOBAL__.ops_cached.$gwx_96;
  }
  function gz$gwx_97() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_97) return __WXML_GLOBAL__.ops_cached.$gwx_97;
    __WXML_GLOBAL__.ops_cached.$gwx_97 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([
        [2, '?:'],
        [[7], [3, 'enable']],
        [1, 'opacity: 1'],
        [1, 'opacity: 0.4'],
      ]);
      Z([3, 'component-left']);
      Z([3, 'text-title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'text-content']);
      Z([a, [[7], [3, 'valueContent']]]);
      Z([3, 'component-right']);
      Z([3, 'jmSlider']);
      Z([3, 'div-canvas-custom']);
      Z([3, 'front']);
      Z([[7], [3, 'mainSliderWidth']]);
      Z([3, 'ball']);
      Z([3, 'smallball']);
      Z([3, 'component-text']);
      Z([[7], [3, 'titles']]);
      Z([3, 'titles']);
      Z([3, 'div-slider-title-item']);
      Z([3, 'onClickItem']);
      Z([3, 'div-slider-title-item-text']);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
      Z([3, 'rawSlider']);
      Z([3, 'sliderchange']);
      Z([3, 'sliderchanging']);
      Z([3, '28']);
      Z([
        [2, '!'],
        [[7], [3, 'enable']],
      ]);
      Z([[7], [3, 'max']]);
      Z([[7], [3, 'min']]);
      Z([[7], [3, 'value']]);
      Z(z[26]);
      Z([3, 'onUnableClick']);
      Z([3, 'div-canvas']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_97);
    return __WXML_GLOBAL__.ops_cached.$gwx_97;
  }
  function gz$gwx_98() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_98) return __WXML_GLOBAL__.ops_cached.$gwx_98;
    __WXML_GLOBAL__.ops_cached.$gwx_98 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'slider']);
      Z([
        [2, '?:'],
        [[7], [3, 'disabled']],
        [1, 'opacity: 0.4'],
        [1, 'opacity: 1'],
      ]);
      Z([3, 'slider-left']);
      Z([a, [3, 'slider-title '], [[7], [3, 'titleFontClass']]]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showHandle']]);
      Z([3, 'slider-value']);
      Z([a, [[7], [3, 'valueString']]]);
      Z([3, 'slider-component']);
      Z([3, 'onSliderTap']);
      Z([3, 'slider-container']);
      Z([3, 'slider-track']);
      Z(z[5]);
      Z([3, 'slider-progress']);
      Z([a, [3, 'width:'], [[7], [3, 'sliderProgressWidth']], [3, 'px']]);
      Z(z[5]);
      Z([3, 'onSliderTouchEnd']);
      Z([3, 'onSliderTouchMove']);
      Z([3, 'onSliderTouchStart']);
      Z([3, 'slider-handle']);
      Z([a, [3, 'left:'], [[7], [3, 'sliderLeft']], [3, 'px;']]);
      Z([3, 'item']);
      Z([3, 'component-text']);
      Z([[7], [3, 'titles']]);
      Z([3, 'titles']);
      Z([3, 'div-slider-title-item']);
      Z([3, 'onClickItem']);
      Z([3, 'div-slider-title-item-text']);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_98);
    return __WXML_GLOBAL__.ops_cached.$gwx_98;
  }
  function gz$gwx_99() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_99) return __WXML_GLOBAL__.ops_cached.$gwx_99;
    __WXML_GLOBAL__.ops_cached.$gwx_99 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'slider']);
      Z([3, 'slider-left']);
      Z([a, [3, 'slider-title '], [[7], [3, 'titleFontClass']]]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showHandle']]);
      Z([3, 'slider-value']);
      Z([a, [[7], [3, 'valueString']]]);
      Z([3, 'slider-component']);
      Z([3, 'onSliderTap']);
      Z([3, 'slider-container']);
      Z([3, 'slider-track']);
      Z(z[4]);
      Z([3, 'slider-progress']);
      Z([a, [3, 'width:'], [[7], [3, 'sliderProgressWidth']], [3, 'px']]);
      Z(z[4]);
      Z([3, 'onSliderTouchEnd']);
      Z([3, 'onSliderTouchMove']);
      Z([3, 'onSliderTouchStart']);
      Z([3, 'slider-handle']);
      Z([a, [3, 'left:'], [[7], [3, 'sliderLeft']], [3, 'px;']]);
      Z([3, 'item']);
      Z([3, 'component-text']);
      Z([[7], [3, 'titles']]);
      Z([3, 'titles']);
      Z([3, 'div-slider-title-item']);
      Z([3, 'onClickItem']);
      Z([3, 'div-slider-title-item-text']);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_99);
    return __WXML_GLOBAL__.ops_cached.$gwx_99;
  }
  function gz$gwx_100() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_100) return __WXML_GLOBAL__.ops_cached.$gwx_100;
    __WXML_GLOBAL__.ops_cached.$gwx_100 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'slider']);
      Z([
        [2, '?:'],
        [[7], [3, 'disabled']],
        [1, 'opacity: 0.4'],
        [1, 'opacity: 1'],
      ]);
      Z([3, 'slider-left']);
      Z([a, [3, 'slider-title '], [[7], [3, 'titleFontClass']]]);
      Z([a, [[7], [3, 'title']]]);
      Z([[7], [3, 'showHandle']]);
      Z([3, 'slider-value']);
      Z([a, [[7], [3, 'valueString']]]);
      Z([3, 'slider-component']);
      Z([3, 'onSliderTap']);
      Z([3, 'slider-container']);
      Z([3, 'slider-track']);
      Z(z[5]);
      Z([3, 'slider-progress']);
      Z([a, [3, 'width:'], [[7], [3, 'sliderProgressWidth']], [3, 'px']]);
      Z(z[5]);
      Z([3, 'onSliderTouchEnd']);
      Z([3, 'onSliderTouchMove']);
      Z([3, 'onSliderTouchStart']);
      Z([3, 'slider-handle']);
      Z([a, [3, 'left:'], [[7], [3, 'sliderLeft']], [3, 'px;']]);
      Z([3, 'item']);
      Z([3, 'component-text']);
      Z([[7], [3, 'titles']]);
      Z([3, 'titles']);
      Z([3, 'div-slider-title-item']);
      Z([3, 'onClickItem']);
      Z([3, 'div-slider-title-item-text']);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_100);
    return __WXML_GLOBAL__.ops_cached.$gwx_100;
  }
  function gz$gwx_101() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_101) return __WXML_GLOBAL__.ops_cached.$gwx_101;
    __WXML_GLOBAL__.ops_cached.$gwx_101 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([3, 'div-title']);
      Z([3, 'div-title-left']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'div-title-left-value']);
      Z([a, [[7], [3, 'timeString']]]);
      Z([[7], [3, 'showEnableSwitch']]);
      Z([3, 'onSwitchChange']);
      Z([[7], [3, 'checked']]);
      Z([3, 'div-nav']);
      Z([3, 'onClickStartTime']);
      Z([
        [2, '?:'],
        [[7], [3, 'showStartTime']],
        [1, 'div-nav-selected'],
        [1, 'div-nav-unSelected'],
      ]);
      Z([3, '开始时间']);
      Z([3, 'onClickEndTime']);
      Z([
        [2, '?:'],
        [
          [2, '!'],
          [[7], [3, 'showStartTime']],
        ],
        [1, 'div-nav-selected'],
        [1, 'div-nav-unSelected'],
      ]);
      Z([3, '结束时间']);
      Z([[7], [3, 'showStartTime']]);
      Z([3, 'onStartTimeChange']);
      Z([[7], [3, 'startHour']]);
      Z([[7], [3, 'startMinute']]);
      Z([1, false]);
      Z(z[21]);
      Z([
        [2, '!'],
        [[7], [3, 'showStartTime']],
      ]);
      Z([3, 'onEndTimeChange']);
      Z([[7], [3, 'endHour']]);
      Z([[7], [3, 'endMinute']]);
      Z(z[21]);
      Z(z[21]);
      Z([3, 'bottom']);
      Z([3, 'onCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_101);
    return __WXML_GLOBAL__.ops_cached.$gwx_101;
  }
  function gz$gwx_102() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_102) return __WXML_GLOBAL__.ops_cached.$gwx_102;
    __WXML_GLOBAL__.ops_cached.$gwx_102 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'tapSwitch']);
      Z([
        a,
        [3, 'switch '],
        [
          [2, '?:'],
          [[7], [3, 'isChecked']],
          [1, 'toggle-on'],
          [1, 'toggle-off'],
        ],
      ]);
      Z([[7], [3, 'id']]);
      Z([
        a,
        [3, 'background-color:'],
        [
          [2, '?:'],
          [[7], [3, 'isChecked']],
          [
            [2, '||'],
            [[7], [3, 'onTintColor']],
            [1, '#724FFD'],
          ],
          [1, '#EAEAFB'],
        ],
      ]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_102);
    return __WXML_GLOBAL__.ops_cached.$gwx_102;
  }
  function gz$gwx_103() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_103) return __WXML_GLOBAL__.ops_cached.$gwx_103;
    __WXML_GLOBAL__.ops_cached.$gwx_103 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'hd']);
      Z([[7], [3, 'titles']]);
      Z([3, 'navList']);
      Z([3, 'changeType']);
      Z([
        a,
        [3, 'hd_flex '],
        [
          [2, '?:'],
          [
            [2, '=='],
            [[7], [3, 'nav_type']],
            [[7], [3, 'index']],
          ],
          [1, 'hd_flex_on'],
          [1, ''],
        ],
      ]);
      Z([[7], [3, 'index']]);
      Z([a, [[7], [3, 'item']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_103);
    return __WXML_GLOBAL__.ops_cached.$gwx_103;
  }
  function gz$gwx_104() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_104) return __WXML_GLOBAL__.ops_cached.$gwx_104;
    __WXML_GLOBAL__.ops_cached.$gwx_104 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([[7], [3, 'showTitile']]);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'onChange']);
      Z([3, 'picker-view']);
      Z([1, true]);
      Z([3, 'picker-indicator']);
      Z([[7], [3, 'value']]);
      Z([[7], [3, 'hours']]);
      Z([3, '*this']);
      Z([3, 'picker-item']);
      Z([
        [2, '?:'],
        [
          [2, '==='],
          [[6], [[7], [3, 'value']], [1, 0]],
          [[7], [3, 'index']],
        ],
        [1, 'selected'],
        [1, ''],
      ]);
      Z([a, [[7], [3, 'item']]]);
      Z([[7], [3, 'minutes']]);
      Z(z[10]);
      Z(z[11]);
      Z([
        [2, '?:'],
        [
          [2, '==='],
          [[6], [[7], [3, 'value']], [1, 1]],
          [[7], [3, 'index']],
        ],
        [1, 'selected'],
        [1, ''],
      ]);
      Z([a, z[13][1]]);
      Z([[7], [3, 'showButton']]);
      Z([3, 'bottom']);
      Z([3, 'onCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_104);
    return __WXML_GLOBAL__.ops_cached.$gwx_104;
  }
  function gz$gwx_105() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_105) return __WXML_GLOBAL__.ops_cached.$gwx_105;
    __WXML_GLOBAL__.ops_cached.$gwx_105 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'onChange']);
      Z([3, 'picker-view']);
      Z([1, true]);
      Z([3, 'picker-indicator']);
      Z([[7], [3, 'value']]);
      Z([[7], [3, 'items']]);
      Z([3, '*this']);
      Z([3, 'picker-item']);
      Z([
        [2, '?:'],
        [
          [2, '==='],
          [[6], [[7], [3, 'value']], [1, 0]],
          [[7], [3, 'index']],
        ],
        [1, 'selected'],
        [1, ''],
      ]);
      Z([a, [[7], [3, 'item']]]);
      Z([3, 'bottom']);
      Z([3, 'onCancel']);
      Z([3, 'button']);
      Z([3, '取消']);
      Z([3, 'width:24rpx;']);
      Z([3, 'onConfirm']);
      Z([3, 'button-high']);
      Z([3, '确定']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_105);
    return __WXML_GLOBAL__.ops_cached.$gwx_105;
  }
  function gz$gwx_106() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_106) return __WXML_GLOBAL__.ops_cached.$gwx_106;
    __WXML_GLOBAL__.ops_cached.$gwx_106 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'auto-ranging-container']);
      Z([3, 'auto-ranging-bg-container']);
      Z([3, 'auto-ranging-bg']);
      Z([3, 'widthFix']);
      Z([
        3,
        'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_toilet_visual_sense_gear_bg.png',
      ]);
      Z([3, 'whole-container1']);
      Z([3, 'tip-for-show']);
      Z([3, '功能示意图，外观以实物为准']);
      Z([3, 'whole-container-center']);
      Z([3, 'angle-pos']);
      Z([
        3,
        'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_toilet_visual_sense_angle_pos.png',
      ]);
      Z([3, 'angle-pos-txt']);
      Z([3, '感应角度：约30°']);
      Z([3, 'ranging-container']);
      Z([1, true]);
      Z([3, 'auto-ranging']);
      Z(z[14]);
      Z([1, false]);
      Z([1, 45]);
      Z([[7], [3, 'rangingRadio']]);
      Z([[7], [3, 'quickDistanceDesc']]);
      Z([3, 'auto-ranging-card']);
      Z([3, 'row-container']);
      Z([3, 'margin-top:8rpx;']);
      Z([3, 'row-title']);
      Z([3, '当前感应距离：']);
      Z([3, 'row-value']);
      Z([a, [[7], [3, 'quickDistanceDesc']]]);
      Z(z[22]);
      Z(z[23]);
      Z(z[24]);
      Z([3, '当前感应范围：']);
      Z(z[26]);
      Z([3, '扇形区域']);
      Z([3, 'whole-container']);
      Z(z[8]);
      Z([3, 'human-img']);
      Z([
        3,
        'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_toilet_visual_sense_human.png',
      ]);
      Z([a, [3, 'margin-top:'], [[7], [3, 'humanMarginTop']], [3, 'rpx;']]);
      Z([3, 'current-distance-desc']);
      Z([a, z[38][1], [[7], [3, 'currentDistanceTop']], z[38][3]]);
      Z([a, [3, '距离:'], z[27][1]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_106);
    return __WXML_GLOBAL__.ops_cached.$gwx_106;
  }
  function gz$gwx_107() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_107) return __WXML_GLOBAL__.ops_cached.$gwx_107;
    __WXML_GLOBAL__.ops_cached.$gwx_107 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'onClose']);
      Z([3, 'preventTouchMove']);
      Z([1, true]);
      Z([3, 'settings-dialog']);
      Z([3, 'ia_voice_setting_dlg_container']);
      Z([3, 'ia_voice_setting_dlg_title_container']);
      Z(z[0]);
      Z([3, 'photo-back']);
      Z([3, '/image/ic_back.png']);
      Z([3, 'ia_voice_setting_dlg_title']);
      Z([3, '离线语音']);
      Z([3, 'height:40rpx;']);
      Z([[7], [3, 'hasNotNeedWakeUpOrders']]);
      Z([3, 'ia_voice_setting_dlg_title_2']);
      Z([3, '免唤醒指令']);
      Z([3, 'ia_voice_setting_dlg_content_1']);
      Z([3, '无需唤醒词，直接说出指令，设备立马响应']);
      Z([3, 'height:24rpx;']);
      Z([3, 'ia_voice_setting_dlg_desc_container']);
      Z([3, '例：直接说“我要开盖”']);
      Z(z[17]);
      Z([3, 'ai-voice-setting-container']);
      Z([[7], [3, 'notNeedWakeUpOrders']]);
      Z([3, 'index']);
      Z([3, 'ai-voice-setting-item']);
      Z([
        a,
        [
          [2, '+'],
          [[7], [3, 'index']],
          [1, 1],
        ],
        [3, '.'],
        [[6], [[7], [3, 'item']], [3, 'name']],
      ]);
      Z(z[11]);
      Z([[7], [3, 'hasNeedWakeUpOrders']]);
      Z(z[13]);
      Z([3, '需唤醒指令']);
      Z(z[15]);
      Z([3, '先说唤醒词，再说出控制指令']);
      Z(z[17]);
      Z([3, 'ia_voice_setting_dlg_desc_container_1']);
      Z([3, '例：“小牧小牧，座圈常温” 或 “你好小牧，座圈常温”']);
      Z(z[17]);
      Z(z[21]);
      Z([[7], [3, 'needWakeUpOrders']]);
      Z(z[23]);
      Z(z[24]);
      Z([a, z[25][1], z[25][2], z[25][3]]);
      Z([3, 'height:100rpx;']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_107);
    return __WXML_GLOBAL__.ops_cached.$gwx_107;
  }
  function gz$gwx_108() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_108) return __WXML_GLOBAL__.ops_cached.$gwx_108;
    __WXML_GLOBAL__.ops_cached.$gwx_108 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'isShow']]);
      Z([3, 'watermark']);
      Z([a, [3, 'background-image:url('], [[7], [3, 'watermarkImg']], [3, ')']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_108);
    return __WXML_GLOBAL__.ops_cached.$gwx_108;
  }
  function gz$gwx_109() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_109) return __WXML_GLOBAL__.ops_cached.$gwx_109;
    __WXML_GLOBAL__.ops_cached.$gwx_109 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'onClickBack']);
      Z([3, '设备搜索']);
      Z([1, true]);
      Z([
        [2, '!'],
        [[7], [3, 'isDeviceFound']],
      ]);
      Z([3, 'div-scan']);
      Z([3, 'height:244rpx;']);
      Z([1, false]);
      Z([3, 'display:flex;flex-direction:column;']);
      Z(z[5]);
      Z([3, 'scanDetailView']);
      Z(z[10]);
      Z([
        3,
        'height:240rpx;display:flex;flex-direction:column;justify-content:center;align-items:center;',
      ]);
      Z(z[3]);
      Z([3, 'true']);
      Z([a, [3, 'height:'], [[7], [3, 'scrollviewHeight']], [3, 'px;padding-bottom:50rpx;']]);
      Z([[7], [3, 'devices']]);
      Z([3, 'onDeviceClick']);
      Z([
        a,
        [[6], [[7], [3, 'item']], [3, 'mac']],
        [3, ' RSSI:'],
        [[6], [[7], [3, 'item']], [3, 'RSSI']],
      ]);
      Z([[6], [[7], [3, 'item']], [3, 'deviceId']]);
      Z([[7], [3, 'item']]);
      Z([[6], [[7], [3, 'item']], [3, 'typeCode']]);
      Z(z[18][1]);
      Z([[6], [[7], [3, 'item']], [3, 'model']]);
      Z(z[18][3]);
      Z([[6], [[7], [3, 'item']], [3, 'productName']]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'checkToReStartScan']);
      Z([3, '重新搜索']);
      Z([[7], [3, 'dialogContent']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_109);
    return __WXML_GLOBAL__.ops_cached.$gwx_109;
  }
  function gz$gwx_110() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_110) return __WXML_GLOBAL__.ops_cached.$gwx_110;
    __WXML_GLOBAL__.ops_cached.$gwx_110 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'page']);
      Z([
        [2, '!'],
        [[7], [3, 'nfcWriteValid']],
      ]);
      Z([3, 'width:100%;text-align:center;color:red;']);
      Z([3, '只支持Android系统烧录标签']);
      Z([3, 'title']);
      Z([3, '产品信息']);
      Z([3, 'rect']);
      Z([3, 'margin-top:20rpx;']);
      Z([[6], [[7], [3, 'category']], [3, 'title']]);
      Z([3, '产品品类']);
      Z([1, false]);
      Z([
        [2, '>'],
        [[6], [[7], [3, 'category']], [3, 'id']],
        [1, 0],
      ]);
      Z(z[11]);
      Z([[6], [[7], [3, 'product']], [3, 'title']]);
      Z([3, '产品名']);
      Z(z[10]);
      Z([1, true]);
      Z(z[11]);
      Z([[6], [[7], [3, 'product']], [3, 'jmZtmxm']]);
      Z([3, '条码型码']);
      Z(z[10]);
      Z(z[10]);
      Z([[7], [3, 'showBleView']]);
      Z(z[4]);
      Z([3, '设备信息']);
      Z(z[22]);
      Z(z[6]);
      Z(z[7]);
      Z([3, 'onClickScanCode']);
      Z([[7], [3, 'barCode']]);
      Z([3, '扫描母码']);
      Z(z[16]);
      Z([
        [2, '&&'],
        [[7], [3, 'barCode']],
        [
          [2, '>'],
          [[6], [[7], [3, 'barCode']], [3, 'length']],
          [1, 0],
        ],
      ]);
      Z([[7], [3, 'barCodeValid']]);
      Z([3, 'onClickChooseDevice']);
      Z([[6], [[7], [3, 'ble']], [3, 'mac']]);
      Z([3, 'MAC地址']);
      Z(z[16]);
      Z(z[16]);
      Z(z[33]);
      Z([[6], [[7], [3, 'ble']], [3, 'jmZtmxm']]);
      Z(z[19]);
      Z(z[10]);
      Z([
        [2, '=='],
        [[7], [3, 'connectState']],
        [1, 1],
      ]);
      Z(z[43]);
      Z([3, 'onClickOpenNightLight']);
      Z([3, '']);
      Z([3, '打开夜灯']);
      Z(z[16]);
      Z(z[16]);
      Z(z[43]);
      Z([3, 'onClickCloseNightLight']);
      Z(z[46]);
      Z([3, '关闭夜灯']);
      Z(z[16]);
      Z(z[10]);
      Z([[7], [3, 'showNFCView']]);
      Z(z[4]);
      Z([3, 'NFC标签信息']);
      Z(z[56]);
      Z(z[6]);
      Z(z[7]);
      Z([[7], [3, 'nfcMac']]);
      Z(z[36]);
      Z(z[10]);
      Z(z[16]);
      Z([[7], [3, 'nfcJmZtmxm']]);
      Z(z[19]);
      Z(z[10]);
      Z(z[10]);
      Z([3, 'flex:1;']);
      Z([3, 'div-bottom']);
      Z([[7], [3, 'showNextStep']]);
      Z([3, 'startNextAction']);
      Z([3, 'btn-next']);
      Z([3, 'margin-bottom:100rpx;']);
      Z([a, [[7], [3, 'btnTitle']]]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'connectState']]);
      Z(z[77]);
      Z(z[78]);
      Z([3, 'model-dialog']);
      Z([3, 'onClickCancelModel']);
      Z([3, 'onClickConfirmModel']);
      Z([[6], [[7], [3, 'product']], [3, 'model']]);
      Z([[6], [[7], [3, 'product']], [3, 'showName']]);
      Z([
        [2, '!='],
        [[7], [3, 'connectState']],
        [1, 1],
      ]);
      Z(z[77]);
      Z(z[78]);
      Z(z[10]);
      Z([3, 'dialog-bind-error']);
      Z([1, 100000]);
      Z([3, 'onClickBindError']);
      Z([3, '关闭']);
      Z(z[10]);
      Z(z[10]);
      Z([3, '母码绑定失败']);
      Z([3, 'tv-dialog-content']);
      Z([a, [[7], [3, 'bindErrorMsg']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_110);
    return __WXML_GLOBAL__.ops_cached.$gwx_110;
  }
  function gz$gwx_111() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_111) return __WXML_GLOBAL__.ops_cached.$gwx_111;
    __WXML_GLOBAL__.ops_cached.$gwx_111 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'scrollTop']]);
      Z([3, '设备故障']);
      Z([1, true]);
      Z([3, 'main']);
      Z([3, 'position:relative;']);
      Z([3, 'img-product']);
      Z([
        a,
        [3, 'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/nfctoilet/'],
        [[7], [3, 'model']],
        [3, '/product.png'],
      ]);
      Z([3, 'img-warn']);
      Z([3, '/image/ic_warn.png']);
      Z([3, 'error-title']);
      Z([a, [[7], [3, 'title']]]);
      Z([3, 'error-detail']);
      Z([3, 'title']);
      Z([3, '故障原因，可能是由于']);
      Z([3, 'content']);
      Z([a, [[7], [3, 'reason']]]);
      Z(z[12]);
      Z([3, 'margin-top:32rpx;']);
      Z([3, '如无法恢复，请尝试以下操作：']);
      Z([[7], [3, 'solution']]);
      Z(z[14]);
      Z([a, [3, '1.'], [[7], [3, 'item']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_111);
    return __WXML_GLOBAL__.ops_cached.$gwx_111;
  }
  function gz$gwx_112() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_112) return __WXML_GLOBAL__.ops_cached.$gwx_112;
    __WXML_GLOBAL__.ops_cached.$gwx_112 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([3, 'div-top']);
      Z([3, 'http://qiniu.labsci.top/jomoo/exhibition/bg_house_main_top1.png']);
      Z([3, 'onTabSelected']);
      Z([[7], [3, 'tabIndex']]);
      Z([3, 'home']);
      Z([1, false]);
      Z([3, 'swiperChange']);
      Z([3, 'swiper']);
      Z(z[4]);
      Z(z[6]);
      Z([3, 'onModeChange']);
      Z([3, 'devices']);
      Z([3, 'http://qiniu.labsci.top/jomoo/exhibition/ic_devices.png']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_112);
    return __WXML_GLOBAL__.ops_cached.$gwx_112;
  }
  function gz$gwx_113() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_113) return __WXML_GLOBAL__.ops_cached.$gwx_113;
    __WXML_GLOBAL__.ops_cached.$gwx_113 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([1, false]);
      Z([[7], [3, 'scrollTop']]);
      Z([3, '小牧多功能智能浴霸']);
      Z([1, true]);
      Z([3, 'div-main']);
      Z([3, 'div-main-top']);
      Z([3, 'jd176s/bg_bathheater_top.png']);
      Z([3, 'div-main-product']);
      Z([3, 'jd176s/ic_product.png']);
      Z([3, 'div-info']);
      Z([3, 'flex:1;']);
      Z([3, '实时温度']);
      Z([3, '℃']);
      Z([[7], [3, 'temp']]);
      Z([3, 'div-info-line']);
      Z(z[11]);
      Z([[7], [3, 'firstTitle']]);
      Z([[7], [3, 'firstTime']]);
      Z(z[15]);
      Z(z[11]);
      Z([[7], [3, 'secondTitle']]);
      Z([[7], [3, 'secondTime']]);
      Z([3, 'div-action']);
      Z([3, 'clickOpenLight']);
      Z([3, 'jd176s/ic_light']);
      Z([[7], [3, 'light']]);
      Z(z[11]);
      Z([3, '照明']);
      Z([3, 'clickNightLight']);
      Z([3, 'jd176s/ic_nightlight']);
      Z([[7], [3, 'nightLight']]);
      Z([3, 'flex:1;margin-left:24rpx;']);
      Z([3, '夜灯']);
      Z([3, 'div-action2']);
      Z([3, 'clickDry']);
      Z([3, 'jd176s/ic_dry']);
      Z([[7], [3, 'dry']]);
      Z(z[11]);
      Z([3, '干燥']);
      Z([3, 'clickWind']);
      Z([3, 'jd176s/ic_wind']);
      Z([[7], [3, 'wind']]);
      Z(z[11]);
      Z([3, '清新']);
      Z([3, 'clickWarmStrong']);
      Z([3, 'jd176s/ic_warmstrong']);
      Z([[7], [3, 'strongWarm']]);
      Z(z[11]);
      Z([3, '强暖']);
      Z([3, 'clickWarmWeak']);
      Z([3, 'jd176s/ic_warmweak']);
      Z([[7], [3, 'weakWarm']]);
      Z(z[11]);
      Z([3, '弱暖']);
      Z([3, 'clickVentilation']);
      Z([3, 'jd176s/ic_air']);
      Z([[7], [3, 'ventilation']]);
      Z([3, 'margin-left:40rpx;margin-right:40rpx;']);
      Z([3, '换气']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_113);
    return __WXML_GLOBAL__.ops_cached.$gwx_113;
  }
  function gz$gwx_114() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_114) return __WXML_GLOBAL__.ops_cached.$gwx_114;
    __WXML_GLOBAL__.ops_cached.$gwx_114 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'onCancel']);
      Z([3, 'onConfirm']);
      Z([1, 5]);
      Z([1, 9]);
      Z([1, 3]);
      Z([3, '选择时间']);
      Z([3, '秒']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_114);
    return __WXML_GLOBAL__.ops_cached.$gwx_114;
  }
  function gz$gwx_115() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_115) return __WXML_GLOBAL__.ops_cached.$gwx_115;
    __WXML_GLOBAL__.ops_cached.$gwx_115 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([1, false]);
      Z([3, '#FFFFFF']);
      Z([[7], [3, 'scrollTop']]);
      Z([3, '九牧智能灯镜']);
      Z(z[1]);
      Z([3, 'height:32rpx;']);
      Z([3, 'onTabSelected']);
      Z([3, '46']);
      Z([3, 'div-main']);
      Z([3, 'height:36rpx;']);
      Z([
        [2, '=='],
        [[7], [3, 'tabIndex']],
        [1, 0],
      ]);
      Z([3, 'onBrightnessChange']);
      Z([3, 'onColorChange']);
      Z([[7], [3, 'brightness']]);
      Z([
        [2, '=='],
        [[7], [3, 'tabIndex']],
        [1, 1],
      ]);
      Z(z[12]);
      Z([3, 'onModeChange']);
      Z([[7], [3, 'selectedModeBrightness']]);
      Z([[7], [3, 'mode']]);
      Z([[7], [3, 'selectedModeSpeed']]);
      Z([
        [2, '=='],
        [[7], [3, 'tabIndex']],
        [1, 2],
      ]);
      Z(z[12]);
      Z(z[17]);
      Z(z[18]);
      Z(z[19]);
      Z(z[20]);
      Z([3, 'height:100rpx;']);
      Z([3, 'onPowerBtnClick']);
      Z([[7], [3, 'powerOn']]);
      Z([3, 'position:absolute;bottom:0;width:100%;z-index:999;']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_115);
    return __WXML_GLOBAL__.ops_cached.$gwx_115;
  }
  function gz$gwx_116() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_116) return __WXML_GLOBAL__.ops_cached.$gwx_116;
    __WXML_GLOBAL__.ops_cached.$gwx_116 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([3, 'bg-shower']);
      Z([3, 'http://qiniu.labsci.top/bg_shower.png']);
      Z([[7], [3, 'scrollTop']]);
      Z([3, '智能淋浴器']);
      Z([1, false]);
      Z([3, 'ic-shower']);
      Z([3, 'http://qiniu.labsci.top/ic_shower.png']);
      Z([[7], [3, 'onDischarge']]);
      Z([3, 'shower-photo']);
      Z([
        3,
        'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/nfctoilet/shower1/images/bg_showering.png',
      ]);
      Z([3, 'div-temp']);
      Z([3, 'div-temp-top']);
      Z([3, 'text-temp']);
      Z([a, [[7], [3, 'currentTemp']]]);
      Z([3, 'img-centigrade']);
      Z([3, '/image/ic_centigrade.png']);
      Z([3, 'div-temp-title']);
      Z([3, '实时温度']);
      Z([3, 'onClickDischarge']);
      Z([3, 'img-button']);
      Z([[7], [3, 'dischargeIcon']]);
      Z([3, 'menu']);
      Z([3, 'img-menu']);
      Z([3, 'http://qiniu.labsci.top/bg_shower_nav.png']);
      Z([3, 'div-menu-main']);
      Z([3, 'onClickChosseShowerType']);
      Z([3, 'div-menu-btn']);
      Z([3, 'img-menu-btn']);
      Z([[7], [3, 'showerTypeIcon']]);
      Z([3, 'text-menu-btn']);
      Z([a, [[7], [3, 'currentDischageType']]]);
      Z([3, 'text-menu-title']);
      Z([a, [[7], [3, 'workState']]]);
      Z([3, 'onClickChosseDischargeTemp']);
      Z(z[27]);
      Z(z[28]);
      Z([3, '/image/ic_shower_temp.png']);
      Z(z[30]);
      Z([3, '温度']);
      Z([3, 'showerTypeDialog']);
      Z([3, 'onCancelDischargeTypePicker']);
      Z([3, 'onChooseDischargeType']);
      Z([[7], [3, 'clocktime']]);
      Z([[7], [3, 'selectDischargeType']]);
      Z([3, 'width:100%;']);
      Z([3, 'dischargeTempDialog']);
      Z([3, 'onCancelDischargeTempPicker']);
      Z([3, 'onChooseDischargeTemp']);
      Z([[7], [3, 'aimTemp']]);
      Z(z[45]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_116);
    return __WXML_GLOBAL__.ops_cached.$gwx_116;
  }
  function gz$gwx_117() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_117) return __WXML_GLOBAL__.ops_cached.$gwx_117;
    __WXML_GLOBAL__.ops_cached.$gwx_117 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([1, true]);
      Z([3, 'onClickBack']);
      Z([[7], [3, 'scrollTop']]);
      Z([[7], [3, 'deviceName']]);
      Z(z[1]);
      Z([3, 'div-main']);
      Z([
        [2, '!'],
        [[7], [3, 'isOnWorking']],
      ]);
      Z([[7], [3, 'showAllTemp']]);
      Z([3, 'onClickErrorBar']);
      Z([3, 'onTempSelected']);
      Z([[7], [3, 'isDeviceReady']]);
      Z([[7], [3, 'toiletErrorCode']]);
      Z([[6], [[7], [3, 'toiletError']], [3, 'title']]);
      Z([[7], [3, 'model']]);
      Z([[7], [3, 'seatTempLevel']]);
      Z([[7], [3, 'workTitle']]);
      Z([3, 'div-main-container']);
      Z([[7], [3, 'showCoverRing']]);
      Z([3, 'div-buttons']);
      Z([3, 'onClickCover']);
      Z([[7], [3, 'isCoverEnable']]);
      Z([3, 'mzy7260/ic_cover']);
      Z([[7], [3, 'isCoverOn']]);
      Z([3, 'flex:1;']);
      Z([3, '翻盖']);
      Z([3, 'onClickRing']);
      Z([[7], [3, 'isRingEnable']]);
      Z([3, 'mzy7260/ic_ring']);
      Z([[7], [3, 'isRingOn']]);
      Z([3, 'flex:1;margin-left:24rpx;']);
      Z([3, '翻圈']);
      Z(z[19]);
      Z([3, 'margin-top:32rpx;']);
      Z([3, 'onClickflushingLarge']);
      Z([[7], [3, 'isFlushingLargeEnable']]);
      Z([3, 'ic_flush_large']);
      Z([[7], [3, 'flushingLarge']]);
      Z([3, '大冲']);
      Z([3, 'onClickflushingSmall']);
      Z([[7], [3, 'isFlushingSmallEnable']]);
      Z([3, 'ic_flush_small']);
      Z([[7], [3, 'flushingSmall']]);
      Z([3, '小冲']);
      Z([3, 'onClickBubble']);
      Z([[7], [3, 'isBubbleEnable']]);
      Z([3, 'ic_bubble']);
      Z([[7], [3, 'bubble']]);
      Z([3, '魔力泡']);
      Z([3, 'div-bar']);
      Z([3, 'onClickSetting']);
      Z([3, 'ic_setting']);
      Z([3, '设置']);
      Z(z[49]);
      Z([3, 'onClickCallService']);
      Z([3, 'ic_service']);
      Z([3, '联系客服']);
      Z([3, 'margin-bottom:50rpx;']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
      Z(z[58]);
      Z(z[59]);
      Z([3, 'telephone-dialog']);
      Z([3, 'onClickCancelPhone']);
      Z([3, 'onClickCallPhone']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_117);
    return __WXML_GLOBAL__.ops_cached.$gwx_117;
  }
  function gz$gwx_118() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_118) return __WXML_GLOBAL__.ops_cached.$gwx_118;
    __WXML_GLOBAL__.ops_cached.$gwx_118 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'scrollTop']]);
      Z([3, '设置']);
      Z([1, true]);
      Z([3, 'rect']);
      Z([3, 'margin-top:48rpx;']);
      Z([3, 'doSwitchAutoBubble']);
      Z([[7], [3, 'isAutoBubble']]);
      Z([3, '自动发泡']);
      Z([3, 'doSwitchAutoFlush']);
      Z([[7], [3, 'isAutoFlush']]);
      Z([3, '自动冲刷']);
      Z([3, 'doSwitchAutoFoot']);
      Z([[7], [3, 'isAutoFoot']]);
      Z([3, '脚感控制']);
      Z([3, 'doSwitchAutoLight']);
      Z([[7], [3, 'isAutoLight']]);
      Z([3, '光感夜灯']);
      Z([[7], [3, 'showPreWet']]);
      Z(z[17]);
      Z([3, 'doSwitchPreWetting']);
      Z([[7], [3, 'isPreWetting']]);
      Z([3, '着座预湿润']);
      Z([1, false]);
      Z(z[3]);
      Z([3, 'margin-top:28rpx;']);
      Z([3, 'onClickDeviceName']);
      Z([[7], [3, 'deviceName']]);
      Z([3, '设备名称']);
      Z(z[22]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onCancelChangeDeviceName']);
      Z([3, 'onChangeDeviceName']);
      Z(z[26]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_118);
    return __WXML_GLOBAL__.ops_cached.$gwx_118;
  }
  function gz$gwx_119() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_119) return __WXML_GLOBAL__.ops_cached.$gwx_119;
    __WXML_GLOBAL__.ops_cached.$gwx_119 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([[7], [3, 'scrollTop']]);
      Z([3, '个性定制']);
      Z([1, true]);
      Z([3, 'height:48rpx;']);
      Z([3, 'list']);
      Z(z[4]);
      Z([3, 'photo']);
      Z([3, 'all/ic_custom_woman.png']);
      Z([3, 'title']);
      Z([a, [[7], [3, 'name']]]);
      Z([3, 'line']);
      Z([3, 'title-step']);
      Z([3, '阶段1']);
      Z([3, 'div-step']);
      Z([3, 'key']);
      Z([[7], [3, 'stpes']]);
      Z([3, 'onClickStep']);
      Z([3, 'step-rect']);
      Z([3, 'step-photo']);
      Z([a, [3, 'all/'], [[6], [[7], [3, 'item']], [3, 'icon']], [3, '.png']]);
      Z([3, 'step-title']);
      Z([a, [[6], [[7], [3, 'item']], [3, 'title']]]);
      Z([3, 'flex:1;']);
      Z([3, 'step-content']);
      Z([a, [[6], [[7], [3, 'item']], [3, 'content']]]);
      Z([3, 'step-arrow']);
      Z([3, '/image/ic_arrow_right.png']);
      Z([
        [2, '!='],
        [[7], [3, 'key']],
        [
          [2, '-'],
          [[6], [[7], [3, 'stpes']], [3, 'length']],
          [1, 1],
        ],
      ]);
      Z([3, 'step-line']);
      Z(z[12]);
      Z([3, 'margin-top:32rpx;']);
      Z([3, '阶段2']);
      Z(z[14]);
      Z(z[15]);
      Z([[7], [3, 'stpes2']]);
      Z(z[17]);
      Z(z[18]);
      Z(z[19]);
      Z([a, z[20][1], z[20][2], z[20][3]]);
      Z(z[21]);
      Z([a, z[22][1]]);
      Z(z[23]);
      Z(z[24]);
      Z([a, z[25][1]]);
      Z(z[26]);
      Z(z[27]);
      Z(z[28]);
      Z(z[29]);
      Z([3, 'height:50rpx;']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'chooseWaterPressurePopUp']);
      Z([3, 'onCancelChangeDeviceName']);
      Z([3, 'onChangeDeviceName']);
      Z([3, 'xxx']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_119);
    return __WXML_GLOBAL__.ops_cached.$gwx_119;
  }
  function gz$gwx_120() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_120) return __WXML_GLOBAL__.ops_cached.$gwx_120;
    __WXML_GLOBAL__.ops_cached.$gwx_120 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([[7], [3, 'scrollTop']]);
      Z([3, '选择模式']);
      Z([1, true]);
      Z([3, 'height:48rpx;']);
      Z([3, 'title']);
      Z([3, '请选择希望执行模式']);
      Z([[7], [3, 'customs']]);
      Z([[7], [3, 'index']]);
      Z([3, 'onClickItem']);
      Z([3, 'onClickEdit']);
      Z([[6], [[7], [3, 'item']], [3, 'on']]);
      Z(z[8]);
      Z([[7], [3, 'item']]);
      Z([[6], [[7], [3, 'item']], [3, 'icon']]);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_120);
    return __WXML_GLOBAL__.ops_cached.$gwx_120;
  }
  function gz$gwx_121() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_121) return __WXML_GLOBAL__.ops_cached.$gwx_121;
    __WXML_GLOBAL__.ops_cached.$gwx_121 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([3, 'div-main']);
      Z([[7], [3, 'showAllTemp']]);
      Z([3, 'onClickCustomSetting']);
      Z([3, 'onClickErrorBar']);
      Z([3, 'onTempSelected']);
      Z([1, true]);
      Z([[7], [3, 'toiletErrorCode']]);
      Z([[6], [[7], [3, 'toiletError']], [3, 'title']]);
      Z([[7], [3, 'isOnWorking']]);
      Z([[7], [3, 'model']]);
      Z([[7], [3, 'seatTempLevel']]);
      Z([[7], [3, 'workTitle']]);
      Z([3, 'div-main-container']);
      Z([
        [2, '>'],
        [[6], [[7], [3, 'selectedList']], [3, 'length']],
        [1, 0],
      ]);
      Z([3, 'div-action-custom']);
      Z([
        [2, '=='],
        [[6], [[7], [3, 'selectedList']], [3, 'length']],
        [1, 1],
      ]);
      Z([3, 'div-custom-first']);
      Z([[7], [3, 'selectedList']]);
      Z([[7], [3, 'index']]);
      Z([3, 'onClickCustom']);
      Z([[7], [3, 'item']]);
      Z([[6], [[7], [3, 'item']], [3, 'icon']]);
      Z([
        [2, '=='],
        [[7], [3, 'currentCustomTitle']],
        [[6], [[7], [3, 'item']], [3, 'title']],
      ]);
      Z([1, false]);
      Z([3, 'flex:1;']);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
      Z([
        [2, '&&'],
        [
          [2, '>'],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 1],
        ],
        [
          [2, '!='],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 4],
        ],
      ]);
      Z(z[17]);
      Z(z[18]);
      Z(z[19]);
      Z([
        [2, '<'],
        [[7], [3, 'index']],
        [1, 3],
      ]);
      Z(z[20]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[25]);
      Z(z[26]);
      Z([
        [2, '&&'],
        [
          [2, '>'],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 3],
        ],
        [
          [2, '!='],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 4],
        ],
      ]);
      Z(z[17]);
      Z(z[18]);
      Z(z[19]);
      Z([
        [2, '>='],
        [[7], [3, 'index']],
        [1, 3],
      ]);
      Z(z[20]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[25]);
      Z(z[26]);
      Z([
        [2, '=='],
        [[6], [[7], [3, 'selectedList']], [3, 'length']],
        [1, 4],
      ]);
      Z(z[17]);
      Z(z[18]);
      Z(z[19]);
      Z([
        [2, '<'],
        [[7], [3, 'index']],
        [1, 2],
      ]);
      Z(z[20]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[25]);
      Z(z[26]);
      Z(z[49]);
      Z(z[17]);
      Z(z[18]);
      Z(z[19]);
      Z([
        [2, '>'],
        [[7], [3, 'index']],
        [1, 1],
      ]);
      Z(z[20]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[25]);
      Z(z[26]);
      Z([3, 'div-action-top']);
      Z([3, 'onClickflushingLarge']);
      Z([3, 'jd176s/ic_dry']);
      Z([[7], [3, 'flushingLarge']]);
      Z(z[25]);
      Z([3, '大冲']);
      Z([3, 'onClickflushingSmall']);
      Z([3, 'jd176s/ic_wind']);
      Z([[7], [3, 'flushingSmall']]);
      Z(z[25]);
      Z([3, '小冲']);
      Z([3, 'onClickBubble']);
      Z([3, 'jd176s/ic_warmstrong']);
      Z([[7], [3, 'bubble']]);
      Z(z[25]);
      Z([3, '魔力泡']);
      Z(z[71]);
      Z([3, 'onSpeedChange']);
      Z([3, '5']);
      Z([3, '0']);
      Z([3, '座温']);
      Z(z[11]);
      Z([3, 'div-action']);
      Z([3, 'onClickSetting']);
      Z([3, 'temp/ic_setting']);
      Z([[7], [3, 'light']]);
      Z(z[24]);
      Z(z[25]);
      Z([3, '设置']);
      Z([3, 'onClickCallService']);
      Z([3, 'temp/ic_call_service']);
      Z([[7], [3, 'nightLight']]);
      Z(z[24]);
      Z([3, 'flex:1;margin-left:24rpx;']);
      Z([3, '联系客服']);
      Z([3, 'margin-bottom:50rpx;']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
      Z(z[107]);
      Z(z[108]);
      Z([3, 'telephone-dialog']);
      Z([3, 'onClickCancelPhone']);
      Z([3, 'onClickCallPhone']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_121);
    return __WXML_GLOBAL__.ops_cached.$gwx_121;
  }
  function gz$gwx_122() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_122) return __WXML_GLOBAL__.ops_cached.$gwx_122;
    __WXML_GLOBAL__.ops_cached.$gwx_122 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'container']);
      Z([3, 'div-main']);
      Z([[7], [3, 'showAllTemp']]);
      Z([3, 'onClickCustomSetting']);
      Z([3, 'onClickErrorBar']);
      Z([3, 'onTempSelected']);
      Z([1, true]);
      Z([[7], [3, 'toiletErrorCode']]);
      Z([[6], [[7], [3, 'toiletError']], [3, 'title']]);
      Z([[7], [3, 'isOnWorking']]);
      Z([[7], [3, 'model']]);
      Z([[7], [3, 'seatTempLevel']]);
      Z([[7], [3, 'version2']]);
      Z([[7], [3, 'workTitle']]);
      Z([3, 'div-main-container']);
      Z([
        [2, '&&'],
        [
          [2, '>'],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 0],
        ],
        [[7], [3, 'version2']],
      ]);
      Z([3, 'div-action-custom']);
      Z([
        [2, '=='],
        [[6], [[7], [3, 'selectedList']], [3, 'length']],
        [1, 1],
      ]);
      Z([3, 'div-custom-first']);
      Z([[7], [3, 'selectedList']]);
      Z([[7], [3, 'index']]);
      Z([3, 'onClickCustom']);
      Z([[7], [3, 'item']]);
      Z([[6], [[7], [3, 'item']], [3, 'icon']]);
      Z([
        [2, '=='],
        [[7], [3, 'currentCustomTitle']],
        [[6], [[7], [3, 'item']], [3, 'title']],
      ]);
      Z([1, false]);
      Z([3, 'flex:1;']);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
      Z([
        [2, '&&'],
        [
          [2, '>'],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 1],
        ],
        [
          [2, '!='],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 4],
        ],
      ]);
      Z(z[18]);
      Z(z[19]);
      Z(z[20]);
      Z([
        [2, '<'],
        [[7], [3, 'index']],
        [1, 3],
      ]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[24]);
      Z(z[26]);
      Z(z[27]);
      Z([
        [2, '&&'],
        [
          [2, '>'],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 3],
        ],
        [
          [2, '!='],
          [[6], [[7], [3, 'selectedList']], [3, 'length']],
          [1, 4],
        ],
      ]);
      Z(z[18]);
      Z(z[19]);
      Z(z[20]);
      Z([
        [2, '>='],
        [[7], [3, 'index']],
        [1, 3],
      ]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[24]);
      Z(z[26]);
      Z(z[27]);
      Z([
        [2, '=='],
        [[6], [[7], [3, 'selectedList']], [3, 'length']],
        [1, 4],
      ]);
      Z(z[18]);
      Z(z[19]);
      Z(z[20]);
      Z([
        [2, '<'],
        [[7], [3, 'index']],
        [1, 2],
      ]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[24]);
      Z(z[26]);
      Z(z[27]);
      Z(z[50]);
      Z(z[18]);
      Z(z[19]);
      Z(z[20]);
      Z([
        [2, '>'],
        [[7], [3, 'index']],
        [1, 1],
      ]);
      Z(z[21]);
      Z(z[22]);
      Z(z[23]);
      Z(z[24]);
      Z(z[26]);
      Z(z[27]);
      Z([3, 'div-action-top']);
      Z(z[12]);
      Z([3, 'onClickflushingLarge']);
      Z([3, 'jd176s/ic_dry']);
      Z([[7], [3, 'flushingLarge']]);
      Z(z[26]);
      Z([3, '大冲']);
      Z(z[12]);
      Z([3, 'onClickflushingSmall']);
      Z([3, 'jd176s/ic_wind']);
      Z([[7], [3, 'flushingSmall']]);
      Z(z[26]);
      Z([3, '小冲']);
      Z(z[12]);
      Z([3, 'onClickBubble']);
      Z([3, 'jd176s/ic_warmstrong']);
      Z([[7], [3, 'bubble']]);
      Z(z[26]);
      Z([3, '魔力泡']);
      Z(z[72]);
      Z([3, 'onSpeedChange']);
      Z([3, '5']);
      Z([3, '0']);
      Z([3, '座温']);
      Z(z[11]);
      Z([3, 'div-action']);
      Z([3, 'onClickSetting']);
      Z([3, 'temp/ic_setting']);
      Z([[7], [3, 'light']]);
      Z(z[25]);
      Z(z[26]);
      Z([3, '设置']);
      Z([3, 'onClickCallService']);
      Z([3, 'temp/ic_call_service']);
      Z([[7], [3, 'nightLight']]);
      Z(z[25]);
      Z([3, 'flex:1;margin-left:24rpx;']);
      Z([3, '联系客服']);
      Z([3, 'margin-bottom:50rpx;']);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z([[7], [3, 'bleErrMsg']]);
      Z([[7], [3, 'connectState']]);
      Z(z[111]);
      Z(z[112]);
      Z([3, 'telephone-dialog']);
      Z([3, 'onClickCancelPhone']);
      Z([3, 'onClickCallPhone']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_122);
    return __WXML_GLOBAL__.ops_cached.$gwx_122;
  }
  function gz$gwx_123() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_123) return __WXML_GLOBAL__.ops_cached.$gwx_123;
    __WXML_GLOBAL__.ops_cached.$gwx_123 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main-container']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_123);
    return __WXML_GLOBAL__.ops_cached.$gwx_123;
  }
  function gz$gwx_124() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_124) return __WXML_GLOBAL__.ops_cached.$gwx_124;
    __WXML_GLOBAL__.ops_cached.$gwx_124 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'scrollTop']]);
      Z([3, '设置']);
      Z([1, true]);
      Z([3, 'rect']);
      Z([3, 'margin-top:48rpx;']);
      Z([3, 'doSwitchAutoBubble']);
      Z([[7], [3, 'isAutoBubble']]);
      Z([3, '自动发泡']);
      Z([3, 'doSwitchAutoFlush']);
      Z([[7], [3, 'isAutoFlush']]);
      Z([3, '自动冲刷']);
      Z([3, 'doSwitchAutoFoot']);
      Z([[7], [3, 'isAutoFoot']]);
      Z([3, '脚感控制']);
      Z([3, 'doSwitchAutoLight']);
      Z([[7], [3, 'isAutoLight']]);
      Z([3, '光感夜灯']);
      Z([[7], [3, 'showPreWet']]);
      Z(z[17]);
      Z([3, 'doSwitchPreWetting']);
      Z([[7], [3, 'isPreWetting']]);
      Z([3, '着座预湿润']);
      Z([1, false]);
      Z(z[3]);
      Z([3, 'margin-top:28rpx;']);
      Z([3, 'onClickDeviceName']);
      Z([[7], [3, 'deviceName']]);
      Z([3, '设备名称']);
      Z(z[22]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onCancelChangeDeviceName']);
      Z([3, 'onChangeDeviceName']);
      Z(z[26]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_124);
    return __WXML_GLOBAL__.ops_cached.$gwx_124;
  }
  function gz$gwx_125() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_125) return __WXML_GLOBAL__.ops_cached.$gwx_125;
    __WXML_GLOBAL__.ops_cached.$gwx_125 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, 'onClickBack']);
      Z([3, '设备搜索']);
      Z([1, true]);
      Z([
        [2, '!'],
        [[7], [3, 'isDeviceFound']],
      ]);
      Z([3, 'div-scan']);
      Z([3, 'height:244rpx;']);
      Z([1, false]);
      Z([3, 'display:flex;flex-direction:column;']);
      Z(z[5]);
      Z([3, 'scanDetailView']);
      Z(z[10]);
      Z([
        3,
        'height:240rpx;display:flex;flex-direction:column;justify-content:center;align-items:center;',
      ]);
      Z(z[3]);
      Z([3, 'true']);
      Z([a, [3, 'height:'], [[7], [3, 'scrollviewHeight']], [3, 'px;padding-bottom:50rpx;']]);
      Z([[7], [3, 'devices']]);
      Z([3, 'onDeviceClick']);
      Z([
        a,
        [[6], [[7], [3, 'item']], [3, 'mac']],
        [3, ' RSSI:'],
        [[6], [[7], [3, 'item']], [3, 'RSSI']],
      ]);
      Z([[6], [[7], [3, 'item']], [3, 'deviceId']]);
      Z([[7], [3, 'item']]);
      Z([[6], [[7], [3, 'item']], [3, 'typeCode']]);
      Z(z[18][1]);
      Z([[6], [[7], [3, 'item']], [3, 'model']]);
      Z(z[18][3]);
      Z([[6], [[7], [3, 'item']], [3, 'productName']]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'checkToReStartScan']);
      Z([3, '重新搜索']);
      Z([[7], [3, 'dialogContent']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_125);
    return __WXML_GLOBAL__.ops_cached.$gwx_125;
  }
  function gz$gwx_126() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_126) return __WXML_GLOBAL__.ops_cached.$gwx_126;
    __WXML_GLOBAL__.ops_cached.$gwx_126 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'page']);
      Z([[7], [3, 'categorys']]);
      Z([3, 'categorys']);
      Z([3, 'onClickChooseCategory']);
      Z([[7], [3, 'title']]);
      Z([[7], [3, 'item']]);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
      Z([1, true]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_126);
    return __WXML_GLOBAL__.ops_cached.$gwx_126;
  }
  function gz$gwx_127() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_127) return __WXML_GLOBAL__.ops_cached.$gwx_127;
    __WXML_GLOBAL__.ops_cached.$gwx_127 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'openBluetoothAdapter']);
      Z([3, '开始扫描']);
      Z([3, 'stopBluetoothDevicesDiscovery']);
      Z([3, '停止扫描']);
      Z([3, 'closeBluetoothAdapter']);
      Z([3, '结束流程']);
      Z([3, 'devices_summary']);
      Z([a, [3, '已发现 '], [[6], [[7], [3, 'devices']], [3, 'length']], [3, ' 个外围设备：']]);
      Z([3, 'device_list']);
      Z([[7], [3, 'devices']]);
      Z([3, 'index']);
      Z([3, 'createBLEConnection']);
      Z([3, 'device_item']);
      Z([[6], [[7], [3, 'item']], [3, 'deviceId']]);
      Z([
        [2, '||'],
        [[6], [[7], [3, 'item']], [3, 'name']],
        [[6], [[7], [3, 'item']], [3, 'localName']],
      ]);
      Z([3, 'device_item_hover']);
      Z([3, 'font-size:16px;color:#333;']);
      Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
      Z([3, 'font-size:10px']);
      Z([
        a,
        [3, '信号强度: '],
        [[6], [[7], [3, 'item']], [3, 'RSSI']],
        [3, 'dBm ('],
        [
          [12],
          [[6], [[7], [3, 'utils']], [3, 'max']],
          [
            [5],
            [[5], [1, 0]],
            [
              [2, '+'],
              [[6], [[7], [3, 'item']], [3, 'RSSI']],
              [1, 100],
            ],
          ],
        ],
        [3, '%)'],
      ]);
      Z(z[18]);
      Z([a, [3, 'UUID: '], [[6], [[7], [3, 'item']], [3, 'deviceId']]]);
      Z(z[18]);
      Z([
        a,
        [3, 'Service数量: '],
        [
          [12],
          [[6], [[7], [3, 'utils']], [3, 'len']],
          [[5], [[6], [[7], [3, 'item']], [3, 'advertisServiceUUIDs']]],
        ],
      ]);
      Z([[7], [3, 'connected']]);
      Z([3, 'connected_info']);
      Z([a, [3, '已连接到 '], [[7], [3, 'name']]]);
      Z([3, 'operation']);
      Z([[7], [3, 'canWrite']]);
      Z([3, 'writeBLECharacteristicValue']);
      Z([3, 'mini']);
      Z([3, '写数据']);
      Z([3, 'closeBLEConnection']);
      Z(z[30]);
      Z([3, '断开连接']);
      Z([3, 'writeDeviceInfo']);
      Z(z[30]);
      Z([3, '写设备信息']);
      Z([3, 'readDeviceInfo']);
      Z(z[30]);
      Z([3, '读设备信息']);
      Z([[7], [3, 'chs']]);
      Z(z[10]);
      Z([3, 'font-size:12px;margin-top:10px;']);
      Z([a, [3, '特性UUID: '], [[6], [[7], [3, 'item']], [3, 'uuid']]]);
      Z([a, [3, '特性值: '], [[6], [[7], [3, 'item']], [3, 'value']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_127);
    return __WXML_GLOBAL__.ops_cached.$gwx_127;
  }
  function gz$gwx_128() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_128) return __WXML_GLOBAL__.ops_cached.$gwx_128;
    __WXML_GLOBAL__.ops_cached.$gwx_128 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'page']);
      Z([
        [2, '!'],
        [[7], [3, 'nfcWriteValid']],
      ]);
      Z([3, 'width:100%;text-align:center;color:red;']);
      Z([3, '只支持Android系统烧录标签']);
      Z([3, 'title']);
      Z([3, '产品信息']);
      Z([3, 'rect']);
      Z([3, 'margin-top:20rpx;']);
      Z([[6], [[7], [3, 'category']], [3, 'title']]);
      Z([3, '产品品类']);
      Z([1, false]);
      Z([
        [2, '>'],
        [[6], [[7], [3, 'category']], [3, 'id']],
        [1, 0],
      ]);
      Z(z[11]);
      Z([[6], [[7], [3, 'product']], [3, 'title']]);
      Z([3, '产品名']);
      Z(z[10]);
      Z([1, true]);
      Z(z[11]);
      Z([[6], [[7], [3, 'product']], [3, 'jmZtmxm']]);
      Z([3, '条码型码']);
      Z(z[10]);
      Z(z[10]);
      Z([[7], [3, 'showBleView']]);
      Z(z[4]);
      Z([3, '设备信息']);
      Z(z[22]);
      Z(z[6]);
      Z(z[7]);
      Z([3, 'onClickChooseDevice']);
      Z([[6], [[7], [3, 'ble']], [3, 'mac']]);
      Z([3, 'MAC地址']);
      Z(z[16]);
      Z(z[16]);
      Z([[6], [[7], [3, 'ble']], [3, 'jmZtmxm']]);
      Z(z[19]);
      Z(z[16]);
      Z([
        [2, '=='],
        [[7], [3, 'connectState']],
        [1, 1],
      ]);
      Z([
        [2, '&&'],
        [
          [2, '=='],
          [[7], [3, 'connectState']],
          [1, 1],
        ],
        [
          [2, '=='],
          [[7], [3, 'categoryId']],
          [1, 1],
        ],
      ]);
      Z([3, 'onClickOpenNightLight']);
      Z([3, '']);
      Z([3, '打开夜灯']);
      Z(z[16]);
      Z(z[16]);
      Z(z[37]);
      Z([3, 'onClickCloseNightLight']);
      Z(z[39]);
      Z([3, '关闭夜灯']);
      Z(z[16]);
      Z(z[10]);
      Z([[7], [3, 'showNFCView']]);
      Z(z[4]);
      Z([3, 'NFC标签信息']);
      Z(z[49]);
      Z(z[6]);
      Z(z[7]);
      Z([[7], [3, 'nfcMac']]);
      Z(z[30]);
      Z(z[10]);
      Z(z[16]);
      Z([[7], [3, 'nfcJmZtmxm']]);
      Z(z[19]);
      Z(z[10]);
      Z(z[10]);
      Z([3, 'flex:1;']);
      Z([3, 'div-bottom']);
      Z([[7], [3, 'showNextStep']]);
      Z([3, 'startNextAction']);
      Z([3, 'btn-next']);
      Z([3, 'margin-bottom:100rpx;']);
      Z([a, [[7], [3, 'btnTitle']]]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'onClickCancelConnect']);
      Z([3, 'onClickReconnect']);
      Z(z[16]);
      Z([[7], [3, 'connectState']]);
      Z(z[70]);
      Z(z[71]);
      Z([3, 'model-dialog']);
      Z([3, 'onClickCancelModel']);
      Z([3, 'onClickConfirmModel']);
      Z([[6], [[7], [3, 'product']], [3, 'model']]);
      Z([[6], [[7], [3, 'product']], [3, 'showName']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_128);
    return __WXML_GLOBAL__.ops_cached.$gwx_128;
  }
  function gz$gwx_129() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_129) return __WXML_GLOBAL__.ops_cached.$gwx_129;
    __WXML_GLOBAL__.ops_cached.$gwx_129 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'page']);
      Z([3, 'rect']);
      Z([3, 'margin-top:28rpx;']);
      Z([[7], [3, 'name']]);
      Z([3, '设备名']);
      Z([1, false]);
      Z([1, true]);
      Z([[7], [3, 'model']]);
      Z([3, '设备型号']);
      Z(z[5]);
      Z(z[6]);
      Z([[7], [3, 'nfcMac']]);
      Z([3, 'Mac地址']);
      Z(z[5]);
      Z(z[5]);
      Z([3, 'flex:1;']);
      Z([3, 'readDeviceNFC']);
      Z([3, 'button']);
      Z([3, 'margin-bottom:60rpx;']);
      Z([3, '读取NFC标签']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_129);
    return __WXML_GLOBAL__.ops_cached.$gwx_129;
  }
  function gz$gwx_130() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_130) return __WXML_GLOBAL__.ops_cached.$gwx_130;
    __WXML_GLOBAL__.ops_cached.$gwx_130 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'page']);
      Z([
        [2, '!'],
        [[7], [3, 'nfcWriteValid']],
      ]);
      Z([3, 'width:100%;text-align:center;color:red;']);
      Z([3, '只支持Android系统烧录标签']);
      Z([3, 'big-title']);
      Z([3, '九牧NFC标签烧录']);
      Z([3, 'img-box']);
      Z([3, 'write-nfc-img']);
      Z([3, 'widthFix']);
      Z([
        3,
        'https://muyun.jomoo.cn/jomoo/organic/muyun/wechat/images/photo/ic_to_write_nfc_card.png',
      ]);
      Z([3, 'flex:1;']);
      Z([3, 'div-bottom']);
      Z([[7], [3, 'showNextStep']]);
      Z([3, 'startNextAction']);
      Z([3, 'btn-next']);
      Z([3, 'margin-bottom:100rpx;']);
      Z([a, [[7], [3, 'btnTitle']]]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_130);
    return __WXML_GLOBAL__.ops_cached.$gwx_130;
  }
  function gz$gwx_131() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_131) return __WXML_GLOBAL__.ops_cached.$gwx_131;
    __WXML_GLOBAL__.ops_cached.$gwx_131 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'page']);
      Z([[7], [3, 'items']]);
      Z([3, 'items']);
      Z([3, 'background-color:white;']);
      Z([3, 'onClickChooseProduct']);
      Z([[7], [3, 'title']]);
      Z([[7], [3, 'item']]);
      Z([[6], [[7], [3, 'item']], [3, 'title']]);
      Z([1, true]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_131);
    return __WXML_GLOBAL__.ops_cached.$gwx_131;
  }
  function gz$gwx_132() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_132) return __WXML_GLOBAL__.ops_cached.$gwx_132;
    __WXML_GLOBAL__.ops_cached.$gwx_132 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, '工厂调测']);
      Z([1, false]);
      Z([
        [2, '!'],
        [[7], [3, 'isDeviceFound']],
      ]);
      Z([3, 'div-scan']);
      Z([3, 'height:244rpx;']);
      Z(z[2]);
      Z([3, 'display:flex;flex-direction:column;']);
      Z(z[4]);
      Z([3, 'scanDetailView']);
      Z(z[9]);
      Z([
        3,
        'height:240rpx;display:flex;flex-direction:column;justify-content:center;align-items:center;',
      ]);
      Z([1, true]);
      Z([3, 'true']);
      Z([a, [3, 'height:'], [[7], [3, 'scrollviewHeight']], [3, 'px;padding-bottom:50rpx;']]);
      Z([[7], [3, 'devices']]);
      Z([3, 'onDeviceClick']);
      Z([[6], [[7], [3, 'item']], [3, 'deviceId']]);
      Z([[6], [[7], [3, 'item']], [3, 'typeCode']]);
      Z([[6], [[7], [3, 'item']], [3, 'mac']]);
      Z([[6], [[7], [3, 'item']], [3, 'model']]);
      Z([[6], [[7], [3, 'item']], [3, 'RSSI']]);
      Z([[6], [[7], [3, 'item']], [3, 'productName']]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'checkToReStartScan']);
      Z([3, '重新搜索']);
      Z([[7], [3, 'dialogContent']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_132);
    return __WXML_GLOBAL__.ops_cached.$gwx_132;
  }
  function gz$gwx_133() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_133) return __WXML_GLOBAL__.ops_cached.$gwx_133;
    __WXML_GLOBAL__.ops_cached.$gwx_133 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([3, 'main']);
      Z([3, '九牧智联']);
      Z([1, false]);
      Z([
        [2, '!'],
        [[7], [3, 'isDeviceFound']],
      ]);
      Z([3, 'div-scan']);
      Z([3, 'height:244rpx;']);
      Z(z[2]);
      Z([3, 'display:flex;flex-direction:column;']);
      Z(z[4]);
      Z([3, 'scanDetailView']);
      Z(z[9]);
      Z([
        3,
        'height:240rpx;display:flex;flex-direction:column;justify-content:center;align-items:center;',
      ]);
      Z([1, true]);
      Z([3, 'true']);
      Z([a, [3, 'height:'], [[7], [3, 'scrollviewHeight']], [3, 'px;padding-bottom:50rpx;']]);
      Z([[7], [3, 'devices']]);
      Z([3, 'index']);
      Z([3, 'onDeviceClick']);
      Z([[6], [[7], [3, 'item']], [3, 'mac']]);
      Z([[6], [[7], [3, 'item']], [3, 'deviceId']]);
      Z([[6], [[7], [3, 'item']], [3, 'typeCode']]);
      Z(z[18]);
      Z([[6], [[7], [3, 'item']], [3, 'RSSI']]);
      Z([[6], [[7], [3, 'item']], [3, 'model']]);
      Z(z[22]);
      Z([[6], [[7], [3, 'item']], [3, 'secondPlan']]);
      Z([[6], [[7], [3, 'item']], [3, 'productName']]);
      Z([3, 'customEvent']);
      Z([3, 'preventTouchMove']);
      Z([3, 'dialog']);
      Z([3, 'checkToReStartScan']);
      Z([3, '重新搜索']);
      Z([[7], [3, 'dialogContent']]);
    })(__WXML_GLOBAL__.ops_cached.$gwx_133);
    return __WXML_GLOBAL__.ops_cached.$gwx_133;
  }
  function gz$gwx_134() {
    if (__WXML_GLOBAL__.ops_cached.$gwx_134) return __WXML_GLOBAL__.ops_cached.$gwx_134;
    __WXML_GLOBAL__.ops_cached.$gwx_134 = [];
    (function (z) {
      var a = 11;
      function Z(ops) {
        z.push(ops);
      }
      Z([[7], [3, 'visible']]);
      Z([
        [2, '!'],
        [[7], [3, 'expanded']],
      ]);
      Z([3, 'onBallTap']);
      Z([3, 'onBallTouchMove']);
      Z([3, 'onBallTouchStart']);
      Z([3, 'mock-ball']);
      Z([
        a,
        [3, 'top:'],
        [[7], [3, 'ballTop']],
        [3, 'px;left:'],
        [[7], [3, 'ballLeft']],
        [3, 'px'],
      ]);
      Z([3, 'mock-ball-text']);
      Z([3, 'MOCK']);
      Z([[7], [3, 'expanded']]);
      Z([3, 'onClose']);
      Z([3, 'preventTouchMove']);
      Z([3, 'mock-mask']);
      Z([3, 'stopTap']);
      Z([3, 'mock-sheet']);
      Z([3, 'mock-head']);
      Z([3, 'mock-title']);
      Z([3, '模拟数据调试']);
      Z([3, 'mock-reason']);
      Z([a, [3, '依据：'], [[7], [3, 'reason']]]);
      Z(z[10]);
      Z([3, 'mock-close']);
      Z([3, '收起']);
      Z([3, 'mock-body']);
      Z([1, false]);
      Z([
        [2, '&&'],
        [[7], [3, 'isBathPage']],
        [
          [2, '!'],
          [[7], [3, 'bathActive']],
        ],
      ]);
      Z([3, 'mock-section']);
      Z([3, 'mock-section-title']);
      Z([3, '未接入模拟']);
      Z([3, 'mock-hint']);
      Z([3, '浴霸只接管 G8061A（型码 287408），当前型号走真实蓝牙，面板只保留下方总开关。']);
      Z([
        [2, '&&'],
        [
          [2, '!'],
          [[7], [3, 'isLinkPage']],
        ],
        [
          [2, '||'],
          [
            [2, '!'],
            [[7], [3, 'isBathPage']],
          ],
          [[7], [3, 'bathActive']],
        ],
      ]);
      Z(z[26]);
      Z(z[27]);
      Z([3, '演示剧本']);
      Z([3, 'mock-step-note']);
      Z([
        a,
        [
          [2, '?:'],
          [
            [2, '>='],
            [[7], [3, 'stepIndex']],
            [1, 0],
          ],
          [
            [2, '+'],
            [
              [2, '+'],
              [
                [2, '+'],
                [
                  [2, '+'],
                  [
                    [2, '+'],
                    [1, '第 '],
                    [
                      [2, '+'],
                      [[7], [3, 'stepIndex']],
                      [1, 1],
                    ],
                  ],
                  [1, '/'],
                ],
                [[7], [3, 'stepTotal']],
              ],
              [1, ' 步 · '],
            ],
            [[7], [3, 'stepNote']],
          ],
          [1, '未开始'],
        ],
      ]);
      Z([3, 'mock-row']);
      Z([3, 'onPrevStep']);
      Z([3, 'mock-btn']);
      Z([3, '上一步']);
      Z([3, 'onTogglePlay']);
      Z([3, 'mock-btn mock-btn-primary']);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'playing']],
          [1, '暂停'],
          [1, '播放'],
        ],
      ]);
      Z([3, 'onNextStep']);
      Z(z[39]);
      Z([3, '下一步']);
      Z([3, 'onReplay']);
      Z(z[39]);
      Z([3, '重播']);
      Z([
        [2, '!'],
        [[7], [3, 'isBathPage']],
      ]);
      Z(z[26]);
      Z(z[27]);
      Z([3, '闪回复现']);
      Z(z[37]);
      Z([3, 'onReproSlowStart']);
      Z(z[39]);
      Z([3, '复现·慢启动']);
      Z([3, 'onReproEnum2']);
      Z(z[39]);
      Z([3, '复现·回报2']);
      Z(z[29]);
      Z([
        3,
        '\n              慢启动：置 0 并暂停剧本，6 秒后自动跳到 1，模拟指令有物理启动延迟、期间仍回报旧值的窗口；\n              回报2：钉在 2 不回退，模拟真机样帧里预排开启态实际回报的是非 1 枚举值。\n            ',
      ]);
      Z(z[26]);
      Z(z[27]);
      Z([3, '一键跳到 UI 分支']);
      Z([3, 'mock-row mock-row-wrap']);
      Z([[7], [3, 'presets']]);
      Z([3, 'name']);
      Z([3, 'onPresetTap']);
      Z([3, 'mock-chip']);
      Z([[7], [3, 'index']]);
      Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
      Z(z[50]);
      Z(z[26]);
      Z(z[27]);
      Z([3, '状态直控']);
      Z(z[29]);
      Z([3, '（改动会自动暂停剧本）']);
      Z([3, 'mock-field']);
      Z([3, 'mock-label']);
      Z([3, '冷水预排 preDischarge']);
      Z(z[37]);
      Z([3, 'onPreDischargeTap']);
      Z([
        a,
        [3, 'mock-chip '],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'preDischarge']],
            [1, 0],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z([3, '0']);
      Z([3, '0 关']);
      Z(z[83]);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'preDischarge']],
            [1, 1],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z([3, '1']);
      Z([3, '1 开']);
      Z(z[83]);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'preDischarge']],
            [1, 2],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z([3, '2']);
      Z([3, '2']);
      Z(z[83]);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'preDischarge']],
            [1, 3],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z([3, '3']);
      Z([3, '3']);
      Z(z[29]);
      Z([
        3,
        '0 为关闭，1/2/3 一律算预排激活（页面判据走语义表 PRE_DRAIN_ACTIVE）。2 是真机样帧里的实际取值',
      ]);
      Z(z[79]);
      Z(z[80]);
      Z([a, [3, '水温 '], [[6], [[7], [3, 'state']], [3, 'temp']], [3, ' ℃']]);
      Z([3, '#724FFD']);
      Z([3, 'onTempChange']);
      Z([3, 'onTempChanging']);
      Z([3, '20']);
      Z([3, '60']);
      Z(z[85]);
      Z(z[24]);
      Z([[6], [[7], [3, 'state']], [3, 'temp']]);
      Z(z[79]);
      Z(z[80]);
      Z([3, '电池 batteryState']);
      Z(z[37]);
      Z([3, 'onBatteryTap']);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'batteryState']],
            [1, 0],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z(z[85]);
      Z([3, '0 正常']);
      Z(z[116]);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'batteryState']],
            [1, 1],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z(z[89]);
      Z([3, '1 低压故障']);
      Z(z[116]);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'batteryState']],
            [1, 2],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z(z[93]);
      Z([3, '2 欠压']);
      Z(z[79]);
      Z(z[66]);
      Z([[7], [3, 'boolFields']]);
      Z([3, 'key']);
      Z([3, 'onToggleBool']);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [[6], [[7], [3, 'item']], [3, 'value']],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z([[6], [[7], [3, 'item']], [3, 'key']]);
      Z([a, [[6], [[7], [3, 'item']], [3, 'label']]]);
      Z(z[37]);
      Z([3, 'onResetDevice']);
      Z(z[39]);
      Z([3, '复位设备状态']);
      Z([[7], [3, 'isBathPage']]);
      Z(z[26]);
      Z(z[27]);
      Z(z[76]);
      Z(z[29]);
      Z([3, '（改动会自动暂停剧本；直控不做互斥，合规组合请用预设）']);
      Z(z[79]);
      Z(z[80]);
      Z([a, [3, '温度 '], z[103][2], z[103][3]]);
      Z(z[104]);
      Z([3, 'onBathFieldChange']);
      Z([3, 'onBathFieldChanging']);
      Z(z[107]);
      Z([3, 'temp']);
      Z([3, '50']);
      Z(z[85]);
      Z(z[24]);
      Z(z[111]);
      Z(z[79]);
      Z(z[80]);
      Z([a, [3, '湿度 '], [[6], [[7], [3, 'state']], [3, 'humidity']], [3, ' %']]);
      Z(z[104]);
      Z(z[150]);
      Z(z[151]);
      Z(z[107]);
      Z([3, 'humidity']);
      Z([3, '100']);
      Z(z[85]);
      Z(z[24]);
      Z([[6], [[7], [3, 'state']], [3, 'humidity']]);
      Z(z[79]);
      Z(z[80]);
      Z([
        a,
        [3, '空气质量 '],
        [[6], [[7], [3, 'state']], [3, 'odorConcentration']],
        [3, '（页面阈值：51 起为良，101 起为差）'],
      ]);
      Z(z[104]);
      Z(z[150]);
      Z(z[151]);
      Z(z[107]);
      Z([3, 'odorConcentration']);
      Z([3, '300']);
      Z(z[85]);
      Z(z[24]);
      Z([[6], [[7], [3, 'state']], [3, 'odorConcentration']]);
      Z(z[79]);
      Z(z[80]);
      Z([3, '沐浴模式 customModeId']);
      Z(z[37]);
      Z([3, 'onBathModeTap']);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'customModeId']],
            [1, 0],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z(z[85]);
      Z([3, '0 无']);
      Z(z[186]);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'customModeId']],
            [1, 1],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z(z[89]);
      Z([3, '1 男士']);
      Z(z[186]);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [
            [2, '==='],
            [[6], [[7], [3, 'state']], [3, 'customModeId']],
            [1, 2],
          ],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z(z[93]);
      Z([3, '2 母婴']);
      Z(z[79]);
      Z(z[66]);
      Z(z[130]);
      Z(z[131]);
      Z(z[132]);
      Z([a, z[84][1], z[133][2]]);
      Z(z[134]);
      Z([a, z[135][1]]);
      Z(z[37]);
      Z(z[137]);
      Z(z[39]);
      Z(z[139]);
      Z(z[140]);
      Z(z[26]);
      Z(z[27]);
      Z([3, '连接']);
      Z(z[37]);
      Z([3, 'onBathDisconnect']);
      Z(z[39]);
      Z([3, '模拟断连']);
      Z(z[29]);
      Z([3, '断开后页面弹出断连框，点「重新连接」即恢复。']);
      Z(z[26]);
      Z(z[27]);
      Z([3, '场景联动卡片']);
      Z(z[37]);
      Z([3, 'onToggleSceneLink']);
      Z([
        a,
        z[84][1],
        [
          [2, '?:'],
          [[7], [3, 'sceneEnabled']],
          [1, 'on'],
          [1, ''],
        ],
      ]);
      Z([
        a,
        [
          [2, '?:'],
          [[7], [3, 'sceneEnabled']],
          [1, '已联动'],
          [1, '未联动'],
        ],
      ]);
      Z(z[29]);
      Z([
        3,
        '\n              卡片状态来自云端假响应，改完需退回上一页再进来（触发 onShow 重新拉取）才会刷新。\n            ',
      ]);
      Z(z[26]);
      Z(z[27]);
      Z([3, '当前上报帧（0xFC 透传）']);
      Z([3, 'mock-hex']);
      Z([
        a,
        [
          [2, '||'],
          [[7], [3, 'frameHex']],
          [1, '（尚未上报）'],
        ],
      ]);
      Z([[7], [3, 'isLinkPage']]);
      Z(z[26]);
      Z(z[27]);
      Z([3, '联动状态']);
      Z(z[66]);
      Z([3, 'onLinkBound']);
      Z(z[42]);
      Z([3, '跳到已绑定态']);
      Z([3, 'onLinkOffline']);
      Z(z[39]);
      Z([3, '触发掉线']);
      Z([3, 'onLinkUnbind']);
      Z(z[39]);
      Z([3, '清空绑定']);
      Z(z[29]);
      Z([
        3,
        '\n              「跳到已绑定态」只摆页面呈现状态，不重放配置帧；要验证真实配置时序请走页面上的正常绑定流程\n              （连接 0.3s + 等待 2s + 5 × 600ms 步进）。\n            ',
      ]);
      Z(z[26]);
      Z(z[37]);
      Z([3, 'onResetSwitch']);
      Z(z[39]);
      Z([3, '恢复默认开关']);
      Z([3, 'onDisableMock']);
      Z([3, 'mock-btn mock-btn-danger']);
      Z([3, '关闭模拟数据']);
      Z(z[29]);
      Z([
        3,
        '\n            「关闭」会写入持久化设置，优先级最高 —— 之后要再打开，用「恢复默认开关」回落到环境判定。\n          ',
      ]);
      Z([3, 'height:40rpx;']);
    })(__WXML_GLOBAL__.ops_cached.$gwx_134);
    return __WXML_GLOBAL__.ops_cached.$gwx_134;
  }
  __WXML_GLOBAL__.ops_set.$gwx = z;
  __WXML_GLOBAL__.ops_init.$gwx = true;
  var nv_require = (function () {
    var nnm = {
      'm_./pages/factory/index/index.wxml:utils': np_1,
      'p_./components/mySlider/index.wxs': np_0,
    };
    var nom = {};
    return function (n) {
      if (n[0] === 'p' && n[1] === '_' && f_[n.slice(2)]) return f_[n.slice(2)];
      return function () {
        if (!nnm[n]) return undefined;
        try {
          if (!nom[n]) nom[n] = nnm[n]();
          return nom[n];
        } catch (e) {
          e.message = e.message.replace(/nv_/g, '');
          var tmp = e.stack.substring(0, e.stack.lastIndexOf(n));
          e.stack = tmp.substring(0, tmp.lastIndexOf('\n'));
          e.stack = e.stack.replace(/\snv_/g, ' ');
          e.stack = $gstack(e.stack);
          e.stack += '\n    at ' + n.substring(2);
          console.error(e);
        }
      };
    };
  })();
  f_['./components/mySlider/index.wxml'] = {};
  f_['./components/mySlider/index.wxml']['computed'] =
    f_['./components/mySlider/index.wxs'] || nv_require('p_./components/mySlider/index.wxs');
  f_['./components/mySlider/index.wxml']['computed']();

  f_['./components/mySlider/index.wxs'] = nv_require('p_./components/mySlider/index.wxs');
  function np_0() {
    var nv_module = { nv_exports: {} };
    var nv_DRAG_STATUS = { nv_START: 'start', nv_MOVING: 'moving', nv_END: 'end' };
    var nv_dragStatus = nv_DRAG_STATUS.nv_START;
    var nv_propValue = {
      nv_disabled: false,
      nv_max: 100,
      nv_min: 0,
      nv_step: 1,
      nv_value: 0,
      nv_hasClick: false,
    };
    var nv_newValue;
    var nv_touchStartX;
    function nv_onTouchStart(nv_event, nv_ins) {
      nv_console.nv_log('slider 按下');
      var nv_isHuawei = nv_propValue.nv_isHuawei;
      if (nv_isHuawei) {
        var nv_touch = nv_event.nv_touches[0];
        nv_touchStartX = nv_touch.nv_clientX;
        var nv_disabled = nv_propValue.nv_disabled;
        if (nv_disabled) {
          return;
        }
        nv_newValue = nv_propValue.nv_value;
        nv_dragStatus = nv_DRAG_STATUS.nv_START;
      } else {
        var nv_touch = nv_event.nv_touches[0];
        nv_touchStartX = nv_touch.nv_clientX;
        var nv_disabled = nv_propValue.nv_disabled;
        if (nv_disabled) {
          return;
        }
        nv_newValue = nv_propValue.nv_value;
        nv_dragStatus = nv_DRAG_STATUS.nv_START;
      }
    }
    function nv_onTouchMove(nv_event, nv_ins) {
      var nv_isHuawei = nv_propValue.nv_isHuawei;
      if (nv_isHuawei) {
        var nv_disabled = nv_propValue.nv_disabled;
        if (nv_disabled) {
          return;
        }
        var nv_touch = nv_event.nv_touches[0];
        var nv_rect = nv_ins.nv_selectComponent('.n-slider-handles').nv_getBoundingClientRect();
        var nv_delta = nv_rect.nv_width / (2 * (nv_propValue.nv_max - nv_propValue.nv_min));
        if (Math.nv_abs(nv_touchStartX - nv_touch.nv_clientX) < nv_delta) {
          return;
        }
        if (nv_dragStatus === nv_DRAG_STATUS.nv_START) {
          nv_ins.nv_triggerEvent('drag-start');
        }
        nv_dragStatus = nv_DRAG_STATUS.nv_MOVING;
        var nv_percentage = (nv_touch.nv_clientX - nv_rect.nv_left) / nv_rect.nv_width;
        nv_newValue = nv_percentageToValue(nv_percentage);
        nv_updateValue(nv_ins, nv_newValue, false, true);
      } else {
        var nv_disabled = nv_propValue.nv_disabled;
        if (nv_disabled) {
          return;
        }
        var nv_touch = nv_event.nv_touches[0];
        var nv_rect = nv_ins.nv_selectComponent('.n-slider-handles').nv_getBoundingClientRect();
        var nv_delta = nv_rect.nv_width / (2 * (nv_propValue.nv_max - nv_propValue.nv_min));
        if (Math.nv_abs(nv_touchStartX - nv_touch.nv_clientX) < nv_delta) {
          return;
        }
        if (nv_dragStatus === nv_DRAG_STATUS.nv_START) {
          nv_ins.nv_triggerEvent('drag-start');
        }
        nv_dragStatus = nv_DRAG_STATUS.nv_MOVING;
        var nv_percentage = (nv_touch.nv_clientX - nv_rect.nv_left) / nv_rect.nv_width;
        nv_newValue = nv_percentageToValue(nv_percentage);
        nv_updateValue(nv_ins, nv_newValue, false, true);
      }
    }
    function nv_onTouchEnd(nv_event, nv_ins) {
      var nv_disabled = nv_propValue.nv_disabled;
      if (nv_disabled) {
        return;
      }
      if (nv_dragStatus === nv_DRAG_STATUS.nv_MOVING) {
        nv_dragStatus = nv_DRAG_STATUS.nv_END;
        nv_updateValue(nv_ins, nv_newValue, true);
        nv_ins.nv_triggerEvent('drag-end');
      }
    }
    function nv_onClick(nv_event, nv_ins) {
      nv_console.nv_log('slider 点击');
      var nv_disabled = nv_propValue.nv_disabled;
      var nv_hasClick = nv_propValue.nv_hasClick;
      if (nv_disabled) {
        return;
      }
      if (nv_hasClick) {
        return;
      }
      var nv_touch = nv_event.nv_touches[0];
      var nv_rect = nv_ins.nv_selectComponent('.n-slider-handles').nv_getBoundingClientRect();
      var nv_percentage = (nv_touch.nv_clientX - nv_rect.nv_left) / nv_rect.nv_width;
      nv_updateValue(nv_ins, nv_percentageToValue(nv_percentage), true, false, true);
    }
    function nv_format(nv_value) {
      return (
        Math.nv_round(
          Math.nv_max(nv_propValue.nv_min, Math.nv_min(nv_value, nv_propValue.nv_max)) /
            nv_propValue.nv_step
        ) * nv_propValue.nv_step
      );
    }
    function nv_updateValue(nv_ins, nv_val, nv_end, nv_drag, nv_isClick) {
      nv_value = nv_format(nv_val);
      nv_ins
        .nv_selectComponent('.n-slider-handle-wrapper')
        .nv_setStyle({
          nv_left: nv_getOffsetWidth(nv_value),
          nv_transition: nv_drag ? 'none' : 'all .2s',
        });
      nv_ins
        .nv_selectComponent('.n-slider-rail__fill')
        .nv_setStyle({
          nv_width: nv_getOffsetWidth(nv_value),
          nv_transition: nv_drag ? 'none' : 'all .2s',
        });
      if (nv_drag) {
        nv_ins.nv_triggerEvent('drag', { nv_value: nv_value });
      }
      if (nv_end) {
        if (nv_isClick) {
          nv_ins.nv_callMethod('setVal', nv_value);
        }
        nv_ins.nv_triggerEvent('change', { nv_value: nv_value });
      }
    }
    function nv_getScope() {
      return Number(nv_propValue.nv_max) - Number(nv_propValue.nv_min);
    }
    function nv_getOffsetWidth(nv_current) {
      var nv_scope = nv_getScope();
      return ''.nv_concat(
        Math.nv_max(((nv_current - Number(nv_propValue.nv_min)) * 100) / nv_scope, 0),
        '%'
      );
    }
    function nv_percentageToValue(nv_percentage) {
      return nv_propValue.nv_min + (nv_propValue.nv_max - nv_propValue.nv_min) * nv_percentage;
    }
    function nv_propObserver(nv_newValue, nv_oldValue, nv_ownerInstance, nv_instance) {
      if (nv_newValue.nv_value || nv_newValue.nv_value === 0) {
        nv_propValue = nv_newValue;
        nv_updateValue(nv_ownerInstance, nv_propValue.nv_value);
      }
    }
    nv_module.nv_exports = {
      nv_onTouchStart: nv_onTouchStart,
      nv_onTouchMove: nv_onTouchMove,
      nv_onTouchEnd: nv_onTouchEnd,
      nv_onClick: nv_onClick,
      nv_propObserver: nv_propObserver,
    };
    return nv_module.nv_exports;
  }

  f_['./pages/factory/index/index.wxml'] = {};
  f_['./pages/factory/index/index.wxml']['utils'] = nv_require(
    'm_./pages/factory/index/index.wxml:utils'
  );
  function np_1() {
    var nv_module = { nv_exports: {} };
    nv_module.nv_exports.nv_max = function (nv_n1, nv_n2) {
      return Math.nv_max(nv_n1, nv_n2);
    };
    nv_module.nv_exports.nv_len = function (nv_arr) {
      nv_arr = nv_arr || [];
      return nv_arr.nv_length;
    };
    return nv_module.nv_exports;
  }

  var x = [
    './components/JMBottomDialog/index.wxml',
    './components/JMGuideView/index.wxml',
    './components/JOMOOWidget/jmItem/index.wxml',
    './components/JOMOOWidget/jmItembar/index.wxml',
    './components/JOMOOWidget/singlepicker/index.wxml',
    './components/JOMOOWidget/statusBar/index.wxml',
    './components/Ranging1/index.wxml',
    './components/RangingGear/index.wxml',
    './components/RangingShow1/index.wxml',
    './components/alertDialog/index.wxml',
    './components/bathVoiceNoWakeSettingsDialog/bathVoiceSettingsDialog.wxml',
    './components/bottomdialog/bottomdialog.wxml',
    './components/centerdialog/index.wxml',
    './components/color-picker/color-picker.wxml',
    './components/confirmDialog/index.wxml',
    './components/customButtonBar/index.wxml',
    './components/jmConsumeBar/index.wxml',
    './components/jmSliderV4/index.wxml',
    './components/jmSliderV41/index.wxml',
    './components/jmactionitem/index.wxml',
    './components/jmactionitem2/index.wxml',
    './components/jmbar/jmbar.wxml',
    './components/jmbutton/jmbutton.wxml',
    './components/jmbuttonbar/index.wxml',
    './components/jmbuttonbar2/index.wxml',
    './components/jmbuttonbig/index.wxml',
    './components/jmconnect/jmconnect.wxml',
    './components/jmcustom/index.wxml',
    './components/jmdetailbar/jmdetailbar.wxml',
    './components/jmdialog/jmdialog.wxml',
    './components/jmimage/index.wxml',
    './components/jminfoitem/index.wxml',
    './components/jminputdialog/jminputdialog.wxml',
    './components/jmitem/jmitem.wxml',
    './components/jmitembar/index.wxml',
    './components/jmitembarSwitch/index.wxml',
    './components/jmmenu/jmmenu.wxml',
    './components/jmmodelconfirm/index.wxml',
    './components/jmphone/jmphone.wxml',
    './components/jmplacehold/jmplacehold.wxml',
    './components/jmprogressstate/jmstate.wxml',
    './components/jmremotecustom/index.wxml',
    './components/jmscene/index.wxml',
    './components/jmslider/jmslider.wxml',
    './components/jmslider2/jmslider.wxml',
    './components/jmstate/jmstate.wxml',
    './components/jmswiper/index.wxml',
    './components/jmswitch/jmswitch.wxml',
    './components/jmswitchbar/jmswitchbar.wxml',
    './components/jmtab/jmtab.wxml',
    './components/jmtemp/jmtemp.wxml',
    './components/lightcolor/lightcolor.wxml',
    './components/lightmodeitem/lightmodeitem.wxml',
    './components/lightscene/lightscene.wxml',
    './components/musicmode/musicmode.wxml',
    './components/mySlider/index.wxml',
    './components/navbar/navbar.wxml',
    './components/radiopicker/index.wxml',
    './components/radiopicker1/index.wxml',
    './components/scan/scan.wxml',
    './components/showeranim/index.wxml',
    './components/singlepicker/index.wxml',
    './components/smallparadjustbar/index.wxml',
    './components/statusDisk/countDownText/index.wxml',
    './components/statusDisk/index.wxml',
    './components/theswiper/theSwiper.wxml',
    './components/timepicker/index.wxml',
    './components/topview/topview.wxml',
    './components/topview2/topview.wxml',
    './components/v2/JActionBar/index.wxml',
    './components/v2/JAlarmBar/index.wxml',
    './components/v2/JAppointmentItem/index.wxml',
    './components/v2/JAutoBlePage/index.wxml',
    './components/v2/JBleConnect/index.wxml',
    './components/v2/JBottomDialog/index.wxml',
    './components/v2/JBottomMenu/index.wxml',
    './components/v2/JButtonBar/index.wxml',
    './components/v2/JButtonItem/index.wxml',
    './components/v2/JButtonsContainer/index.wxml',
    './components/v2/JCenterdialog/index.wxml',
    './components/v2/JConfirmDialog/index.wxml',
    './components/v2/JDataItem/index.wxml',
    './components/v2/JDataItem1/index.wxml',
    './components/v2/JDivider/index.wxml',
    './components/v2/JErrorBar/index.wxml',
    './components/v2/JGrid/index.wxml',
    './components/v2/JImage/index.wxml',
    './components/v2/JItemBar/index.wxml',
    './components/v2/JItemDeviceBar/index.wxml',
    './components/v2/JItemInfoBar/index.wxml',
    './components/v2/JItemPeriodInfoBar/index.wxml',
    './components/v2/JItemSwitchBar/index.wxml',
    './components/v2/JNavbar/index.wxml',
    './components/v2/JPlaceHold/index.wxml',
    './components/v2/JRect/index.wxml',
    './components/v2/JSceneCard/index.wxml',
    './components/v2/JSlider/index.wxml',
    './components/v2/JSlider2/index.wxml',
    './components/v2/JSlider3/index.wxml',
    './components/v2/JSlider4/index.wxml',
    './components/v2/JStartEndTimePicker/index.wxml',
    './components/v2/JSwitch/index.wxml',
    './components/v2/JTab/index.wxml',
    './components/v2/JTimePicker/index.wxml',
    './components/v2/JWheelPicker/index.wxml',
    './components/visualsense/index.wxml',
    './components/voiceSettingsDialog/voiceSettingsDialog.wxml',
    './components/watermark/watermark.wxml',
    './factory/pages/blescan/index.wxml',
    './factory/pages/main/index.wxml',
    './pages/common/help/help.wxml',
    './pages/common/logs/logs.wxml',
    './pages/device/bathheater/index.wxml',
    './pages/device/demo/index.wxml',
    './pages/device/light/index/index.wxml',
    './pages/device/shower/index/index.wxml',
    './pages/device/toilet/index/index.wxml',
    './pages/device/toilet/setting/setting.wxml',
    './pages/device/xmtoilet/customedit/index.wxml',
    './pages/device/xmtoilet/customsetting/index.wxml',
    './pages/device/xmtoilet/demo/index.wxml',
    './pages/device/xmtoilet/index/index.wxml',
    './pages/device/xmtoilet/nouse/index.wxml',
    './pages/device/xmtoilet/setting/index.wxml',
    './pages/factory/blescan/index.wxml',
    './pages/factory/category/index.wxml',
    './pages/factory/index/index.wxml',
    './pages/factory/main/index.wxml',
    './pages/factory/nfc/nfc.wxml',
    './pages/factory/onlynfc/index.wxml',
    './pages/factory/productlist/index.wxml',
    './pages/factory/scan/scan.wxml',
    './pages/scan/scan.wxml',
    './utils/mock/panel/index.wxml',
  ];
  d_[x[0]] = {};
  var m0 = function (e, s, r, gg) {
    var z = gz$gwx_1();
    var oB = _mz(z, 'view', ['bind:tap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    _(r, oB);
    var xC = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg);
    var oD = _n('view');
    _rz(z, oD, 'class', 5, e, s, gg);
    var fE = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 6], [], e, s, gg);
    var cF = _n('slot');
    _(fE, cF);
    _(oD, fE);
    _(xC, oD);
    _(r, xC);
    return r;
  };
  e_[x[0]] = { f: m0, j: [], i: [], ti: [], ic: [] };
  d_[x[1]] = {};
  var m1 = function (e, s, r, gg) {
    var z = gz$gwx_2();
    var oH = _mz(z, 'view', ['bind:tap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    _(r, oH);
    var cI = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg);
    var oJ = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 5], [], e, s, gg);
    var lK = _n('slot');
    _(oJ, lK);
    _(cI, oJ);
    _(r, cI);
    return r;
  };
  e_[x[1]] = { f: m1, j: [], i: [], ti: [], ic: [] };
  d_[x[2]] = {};
  var m2 = function (e, s, r, gg) {
    var z = gz$gwx_3();
    var tM = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var eN = _mz(z, 'view', ['animation', 3, 'class', 1, 'style', 2], [], e, s, gg);
    var bO = _mz(z, 'image', ['class', 6, 'src', 1], [], e, s, gg);
    _(eN, bO);
    _(tM, eN);
    var oP = _n('text');
    _rz(z, oP, 'class', 8, e, s, gg);
    var xQ = _oz(z, 9, e, s, gg);
    _(oP, xQ);
    _(tM, oP);
    _(r, tM);
    return r;
  };
  e_[x[2]] = { f: m2, j: [], i: [], ti: [], ic: [] };
  d_[x[3]] = {};
  var m3 = function (e, s, r, gg) {
    var z = gz$gwx_4();
    var fS = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var cT = _mz(z, 'view', ['animation', 3, 'class', 1, 'style', 2], [], e, s, gg);
    var hU = _mz(z, 'image', ['class', 6, 'src', 1], [], e, s, gg);
    _(cT, hU);
    _(fS, cT);
    var oV = _n('div');
    _rz(z, oV, 'class', 8, e, s, gg);
    var oX = _n('view');
    _rz(z, oX, 'class', 9, e, s, gg);
    var aZ = _n('text');
    _rz(z, aZ, 'class', 10, e, s, gg);
    var t1 = _oz(z, 11, e, s, gg);
    _(aZ, t1);
    _(oX, aZ);
    var lY = _v();
    _(oX, lY);
    if (_oz(z, 12, e, s, gg)) {
      lY.wxVkey = 1;
      var e2 = _n('view');
      _rz(z, e2, 'class', 13, e, s, gg);
      _(lY, e2);
    }
    lY.wxXCkey = 1;
    _(oV, oX);
    var cW = _v();
    _(oV, cW);
    if (_oz(z, 14, e, s, gg)) {
      cW.wxVkey = 1;
      var b3 = _n('text');
      _rz(z, b3, 'class', 15, e, s, gg);
      var o4 = _oz(z, 16, e, s, gg);
      _(b3, o4);
      _(cW, b3);
    }
    cW.wxXCkey = 1;
    _(fS, oV);
    _(r, fS);
    return r;
  };
  e_[x[3]] = { f: m3, j: [], i: [], ti: [], ic: [] };
  d_[x[4]] = {};
  var m4 = function (e, s, r, gg) {
    var z = gz$gwx_5();
    var o6 = _n('view');
    _rz(z, o6, 'class', 0, e, s, gg);
    var f7 = _n('view');
    _rz(z, f7, 'class', 1, e, s, gg);
    var c8 = _n('text');
    _rz(z, c8, 'class', 2, e, s, gg);
    var h9 = _oz(z, 3, e, s, gg);
    _(c8, h9);
    _(f7, c8);
    _(o6, f7);
    var o0 = _mz(
      z,
      'picker-view',
      [
        'bindchange',
        4,
        'class',
        1,
        'immediateChange',
        2,
        'indicatorStyle',
        3,
        'maskClass',
        4,
        'value',
        5,
      ],
      [],
      e,
      s,
      gg
    );
    var cAB = _n('picker-view-column');
    var oBB = _v();
    _(cAB, oBB);
    var lCB = function (tEB, aDB, eFB, gg) {
      var oHB = _n('view');
      _rz(z, oHB, 'class', 12, tEB, aDB, gg);
      var xIB = _oz(z, 13, tEB, aDB, gg);
      _(oHB, xIB);
      _(eFB, oHB);
      return eFB;
    };
    oBB.wxXCkey = 2;
    _2z(z, 10, lCB, e, s, gg, oBB, 'item', 'index', 'item');
    _(o0, cAB);
    _(o6, o0);
    var oJB = _n('view');
    _rz(z, oJB, 'class', 14, e, s, gg);
    var fKB = _mz(z, 'button', ['bindtap', 15, 'class', 1], [], e, s, gg);
    var cLB = _oz(z, 17, e, s, gg);
    _(fKB, cLB);
    _(oJB, fKB);
    var hMB = _n('view');
    _rz(z, hMB, 'style', 18, e, s, gg);
    _(oJB, hMB);
    var oNB = _mz(z, 'button', ['bindtap', 19, 'class', 1], [], e, s, gg);
    var cOB = _oz(z, 21, e, s, gg);
    _(oNB, cOB);
    _(oJB, oNB);
    _(o6, oJB);
    _(r, o6);
    return r;
  };
  e_[x[4]] = { f: m4, j: [], i: [], ti: [], ic: [] };
  d_[x[5]] = {};
  var m5 = function (e, s, r, gg) {
    var z = gz$gwx_6();
    var lQB = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var aRB = _mz(z, 'canvas', ['class', 2, 'id', 1, 'type', 2], [], e, s, gg);
    _(lQB, aRB);
    var tSB = _mz(z, 'image', ['class', 5, 'src', 1], [], e, s, gg);
    _(lQB, tSB);
    _(r, lQB);
    return r;
  };
  e_[x[5]] = { f: m5, j: [], i: [], ti: [], ic: [] };
  d_[x[6]] = {};
  var m6 = function (e, s, r, gg) {
    var z = gz$gwx_7();
    var bUB = _n('view');
    _rz(z, bUB, 'class', 0, e, s, gg);
    var oXB = _n('view');
    _rz(z, oXB, 'class', 1, e, s, gg);
    var fYB = _mz(z, 'canvas', ['class', 2, 'id', 1, 'type', 2], [], e, s, gg);
    _(oXB, fYB);
    _(bUB, oXB);
    var oVB = _v();
    _(bUB, oVB);
    if (_oz(z, 5, e, s, gg)) {
      oVB.wxVkey = 1;
      var cZB = _mz(z, 'view', ['class', 6, 'id', 1], [], e, s, gg);
      var h1B = _mz(z, 'view', ['class', 8, 'id', 1], [], e, s, gg);
      var o2B = _mz(z, 'image', ['class', 10, 'id', 1, 'src', 2, 'style', 3], [], e, s, gg);
      _(h1B, o2B);
      _(cZB, h1B);
      _(oVB, cZB);
    }
    var xWB = _v();
    _(bUB, xWB);
    if (_oz(z, 14, e, s, gg)) {
      xWB.wxVkey = 1;
      var c3B = _n('view');
      _rz(z, c3B, 'class', 15, e, s, gg);
      var o4B = _n('view');
      _rz(z, o4B, 'class', 16, e, s, gg);
      var l5B = _mz(z, 'image', ['class', 17, 'mode', 1, 'src', 2, 'style', 3], [], e, s, gg);
      _(o4B, l5B);
      _(c3B, o4B);
      _(xWB, c3B);
    }
    var a6B = _n('view');
    _rz(z, a6B, 'class', 21, e, s, gg);
    var t7B = _mz(z, 'canvas', ['class', 22, 'id', 1, 'type', 2], [], e, s, gg);
    _(a6B, t7B);
    _(bUB, a6B);
    oVB.wxXCkey = 1;
    xWB.wxXCkey = 1;
    _(r, bUB);
    return r;
  };
  e_[x[6]] = { f: m6, j: [], i: [], ti: [], ic: [] };
  d_[x[7]] = {};
  var m7 = function (e, s, r, gg) {
    var z = gz$gwx_8();
    var b9B = _n('view');
    _rz(z, b9B, 'class', 0, e, s, gg);
    var o0B = _n('view');
    _rz(z, o0B, 'class', 1, e, s, gg);
    var xAC = _mz(z, 'canvas', ['class', 2, 'id', 1, 'type', 2], [], e, s, gg);
    _(o0B, xAC);
    _(b9B, o0B);
    var oBC = _n('view');
    _rz(z, oBC, 'class', 5, e, s, gg);
    var fCC = _mz(z, 'canvas', ['class', 6, 'id', 1, 'type', 2], [], e, s, gg);
    _(oBC, fCC);
    _(b9B, oBC);
    _(r, b9B);
    return r;
  };
  e_[x[7]] = { f: m7, j: [], i: [], ti: [], ic: [] };
  d_[x[8]] = {};
  var m8 = function (e, s, r, gg) {
    var z = gz$gwx_9();
    var hEC = _n('view');
    _rz(z, hEC, 'class', 0, e, s, gg);
    var cGC = _n('view');
    _rz(z, cGC, 'class', 1, e, s, gg);
    var oHC = _mz(z, 'canvas', ['class', 2, 'id', 1, 'type', 2], [], e, s, gg);
    _(cGC, oHC);
    _(hEC, cGC);
    var lIC = _mz(z, 'view', ['class', 5, 'id', 1], [], e, s, gg);
    var aJC = _mz(z, 'view', ['class', 7, 'id', 1], [], e, s, gg);
    var tKC = _mz(z, 'image', ['class', 9, 'id', 1, 'src', 2, 'style', 3], [], e, s, gg);
    _(aJC, tKC);
    _(lIC, aJC);
    _(hEC, lIC);
    var oFC = _v();
    _(hEC, oFC);
    if (_oz(z, 13, e, s, gg)) {
      oFC.wxVkey = 1;
      var eLC = _n('view');
      _rz(z, eLC, 'class', 14, e, s, gg);
      var bMC = _n('view');
      _rz(z, bMC, 'class', 15, e, s, gg);
      var oNC = _mz(z, 'image', ['class', 16, 'mode', 1, 'src', 2, 'style', 3], [], e, s, gg);
      _(bMC, oNC);
      _(eLC, bMC);
      _(oFC, eLC);
    }
    var xOC = _n('view');
    _rz(z, xOC, 'class', 20, e, s, gg);
    var oPC = _mz(z, 'canvas', ['class', 21, 'id', 1, 'type', 2], [], e, s, gg);
    _(xOC, oPC);
    _(hEC, xOC);
    oFC.wxXCkey = 1;
    _(r, hEC);
    return r;
  };
  e_[x[8]] = { f: m8, j: [], i: [], ti: [], ic: [] };
  d_[x[9]] = {};
  var m9 = function (e, s, r, gg) {
    var z = gz$gwx_10();
    var cRC = _n('view');
    _rz(z, cRC, 'class', 0, e, s, gg);
    var hSC = _n('view');
    _rz(z, hSC, 'class', 1, e, s, gg);
    var oTC = _n('text');
    _rz(z, oTC, 'class', 2, e, s, gg);
    var cUC = _oz(z, 3, e, s, gg);
    _(oTC, cUC);
    _(hSC, oTC);
    _(cRC, hSC);
    var oVC = _n('view');
    _rz(z, oVC, 'class', 4, e, s, gg);
    var lWC = _mz(z, 'view', ['bindtap', 5, 'class', 1], [], e, s, gg);
    var aXC = _oz(z, 7, e, s, gg);
    _(lWC, aXC);
    _(oVC, lWC);
    _(cRC, oVC);
    _(r, cRC);
    return r;
  };
  e_[x[9]] = { f: m9, j: [], i: [], ti: [], ic: [] };
  d_[x[10]] = {};
  var m10 = function (e, s, r, gg) {
    var z = gz$gwx_11();
    var eZC = _mz(
      z,
      'bottomdialog',
      ['bind:onClickHide', 0, 'catchtouchmove', 1, 'clickOutHide', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var b1C = _n('view');
    _rz(z, b1C, 'class', 4, e, s, gg);
    var o2C = _n('view');
    _rz(z, o2C, 'class', 5, e, s, gg);
    var x3C = _mz(z, 'image', ['bind:tap', 6, 'class', 1, 'src', 2], [], e, s, gg);
    _(o2C, x3C);
    var o4C = _n('view');
    _rz(z, o4C, 'class', 9, e, s, gg);
    var f5C = _oz(z, 10, e, s, gg);
    _(o4C, f5C);
    _(o2C, o4C);
    _(b1C, o2C);
    var c6C = _n('view');
    _rz(z, c6C, 'style', 11, e, s, gg);
    _(b1C, c6C);
    var h7C = _n('view');
    _rz(z, h7C, 'class', 12, e, s, gg);
    var o8C = _oz(z, 13, e, s, gg);
    _(h7C, o8C);
    _(b1C, h7C);
    var c9C = _n('view');
    _rz(z, c9C, 'style', 14, e, s, gg);
    _(b1C, c9C);
    var o0C = _n('view');
    _rz(z, o0C, 'class', 15, e, s, gg);
    var lAD = _n('view');
    _rz(z, lAD, 'class', 16, e, s, gg);
    _(o0C, lAD);
    var aBD = _n('view');
    _rz(z, aBD, 'class', 17, e, s, gg);
    _(o0C, aBD);
    var tCD = _n('view');
    _rz(z, tCD, 'class', 18, e, s, gg);
    var eDD = _oz(z, 19, e, s, gg);
    _(tCD, eDD);
    _(o0C, tCD);
    _(b1C, o0C);
    var bED = _n('view');
    _rz(z, bED, 'style', 20, e, s, gg);
    _(b1C, bED);
    var oFD = _n('view');
    _rz(z, oFD, 'class', 21, e, s, gg);
    var xGD = _oz(z, 22, e, s, gg);
    _(oFD, xGD);
    _(b1C, oFD);
    var oHD = _n('view');
    _rz(z, oHD, 'style', 23, e, s, gg);
    _(b1C, oHD);
    var fID = _n('view');
    _rz(z, fID, 'class', 24, e, s, gg);
    var cJD = _oz(z, 25, e, s, gg);
    _(fID, cJD);
    _(b1C, fID);
    var hKD = _n('view');
    _rz(z, hKD, 'style', 26, e, s, gg);
    _(b1C, hKD);
    var oLD = _n('view');
    _rz(z, oLD, 'class', 27, e, s, gg);
    var cMD = _v();
    _(oLD, cMD);
    var oND = function (aPD, lOD, tQD, gg) {
      var bSD = _n('view');
      _rz(z, bSD, 'class', 30, aPD, lOD, gg);
      var oTD = _oz(z, 31, aPD, lOD, gg);
      _(bSD, oTD);
      _(tQD, bSD);
      return tQD;
    };
    cMD.wxXCkey = 2;
    _2z(z, 28, oND, e, s, gg, cMD, 'item', 'index', 'index');
    _(b1C, oLD);
    var xUD = _n('view');
    _rz(z, xUD, 'style', 32, e, s, gg);
    _(b1C, xUD);
    _(eZC, b1C);
    _(r, eZC);
    return r;
  };
  e_[x[10]] = { f: m10, j: [], i: [], ti: [], ic: [] };
  d_[x[11]] = {};
  var m11 = function (e, s, r, gg) {
    var z = gz$gwx_12();
    var fWD = _n('view');
    _rz(z, fWD, 'class', 0, e, s, gg);
    var cXD = _v();
    _(fWD, cXD);
    if (_oz(z, 1, e, s, gg)) {
      cXD.wxVkey = 1;
      var oZD = _mz(z, 'view', ['catchtap', 2, 'class', 1], [], e, s, gg);
      _(cXD, oZD);
    }
    var hYD = _v();
    _(fWD, hYD);
    if (_oz(z, 4, e, s, gg)) {
      hYD.wxVkey = 1;
      var c1D = _mz(z, 'view', ['animation', 5, 'class', 1], [], e, s, gg);
      var o2D = _n('view');
      _rz(z, o2D, 'class', 7, e, s, gg);
      var l3D = _n('slot');
      _(o2D, l3D);
      _(c1D, o2D);
      _(hYD, c1D);
    }
    cXD.wxXCkey = 1;
    hYD.wxXCkey = 1;
    _(r, fWD);
    return r;
  };
  e_[x[11]] = { f: m11, j: [], i: [], ti: [], ic: [] };
  d_[x[12]] = {};
  var m12 = function (e, s, r, gg) {
    var z = gz$gwx_13();
    var t5D = _mz(z, 'view', ['bindtap', 0, 'class', 1], [], e, s, gg);
    var e6D = _mz(z, 'view', ['catchtap', 2, 'class', 1], [], e, s, gg);
    var b7D = _n('view');
    _rz(z, b7D, 'class', 4, e, s, gg);
    var o8D = _n('slot');
    _(b7D, o8D);
    _(e6D, b7D);
    _(t5D, e6D);
    _(r, t5D);
    return r;
  };
  e_[x[12]] = { f: m12, j: [], i: [], ti: [], ic: [] };
  d_[x[13]] = {};
  var m13 = function (e, s, r, gg) {
    var z = gz$gwx_14();
    var o0D = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'id', 1], [], e, s, gg);
    var fAE = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(o0D, fAE);
    var cBE = _mz(z, 'view', ['class', 5, 'style', 1], [], e, s, gg);
    _(o0D, cBE);
    _(r, o0D);
    return r;
  };
  e_[x[13]] = { f: m13, j: [], i: [], ti: [], ic: [] };
  d_[x[14]] = {};
  var m14 = function (e, s, r, gg) {
    var z = gz$gwx_15();
    var oDE = _n('view');
    _rz(z, oDE, 'class', 0, e, s, gg);
    var cEE = _n('text');
    _rz(z, cEE, 'class', 1, e, s, gg);
    var oFE = _oz(z, 2, e, s, gg);
    _(cEE, oFE);
    _(oDE, cEE);
    var lGE = _n('view');
    _rz(z, lGE, 'style', 3, e, s, gg);
    var aHE = _n('slot');
    _(lGE, aHE);
    _(oDE, lGE);
    var tIE = _n('view');
    _rz(z, tIE, 'class', 4, e, s, gg);
    var eJE = _v();
    _(tIE, eJE);
    if (_oz(z, 5, e, s, gg)) {
      eJE.wxVkey = 1;
      var xME = _mz(z, 'button', ['bindtap', 6, 'class', 1], [], e, s, gg);
      var oNE = _oz(z, 8, e, s, gg);
      _(xME, oNE);
      _(eJE, xME);
    }
    var bKE = _v();
    _(tIE, bKE);
    if (_oz(z, 9, e, s, gg)) {
      bKE.wxVkey = 1;
      var fOE = _n('view');
      _rz(z, fOE, 'style', 10, e, s, gg);
      _(bKE, fOE);
    }
    var oLE = _v();
    _(tIE, oLE);
    if (_oz(z, 11, e, s, gg)) {
      oLE.wxVkey = 1;
      var cPE = _mz(z, 'button', ['bindtap', 12, 'class', 1], [], e, s, gg);
      var hQE = _oz(z, 14, e, s, gg);
      _(cPE, hQE);
      _(oLE, cPE);
    }
    eJE.wxXCkey = 1;
    bKE.wxXCkey = 1;
    oLE.wxXCkey = 1;
    _(oDE, tIE);
    _(r, oDE);
    return r;
  };
  e_[x[14]] = { f: m14, j: [], i: [], ti: [], ic: [] };
  d_[x[15]] = {};
  var m15 = function (e, s, r, gg) {
    var z = gz$gwx_16();
    var cSE = _n('view');
    _rz(z, cSE, 'class', 0, e, s, gg);
    var oTE = _v();
    _(cSE, oTE);
    if (_oz(z, 1, e, s, gg)) {
      oTE.wxVkey = 1;
      var bYE = _mz(z, 'view', ['bind:tap', 2, 'class', 1], [], e, s, gg);
      var oZE = _n('view');
      _rz(z, oZE, 'class', 4, e, s, gg);
      var x1E = _oz(z, 5, e, s, gg);
      _(oZE, x1E);
      _(bYE, oZE);
      var o2E = _n('view');
      _rz(z, o2E, 'class', 6, e, s, gg);
      var f3E = _n('view');
      _rz(z, f3E, 'class', 7, e, s, gg);
      var c4E = _oz(z, 8, e, s, gg);
      _(f3E, c4E);
      _(o2E, f3E);
      _(bYE, o2E);
      _(oTE, bYE);
    }
    var lUE = _v();
    _(cSE, lUE);
    if (_oz(z, 9, e, s, gg)) {
      lUE.wxVkey = 1;
      var h5E = _n('view');
      _rz(z, h5E, 'class', 10, e, s, gg);
      _(lUE, h5E);
    }
    var o6E = _v();
    _(cSE, o6E);
    var c7E = function (l9E, o8E, a0E, gg) {
      var eBF = _v();
      _(a0E, eBF);
      if (_oz(z, 13, l9E, o8E, gg)) {
        eBF.wxVkey = 1;
        var bCF = _n('view');
        _rz(z, bCF, 'class', 14, l9E, o8E, gg);
        var xEF = _mz(
          z,
          'jmbuttonbarLarge',
          [
            'bind:onclick',
            15,
            'enable',
            1,
            'icon',
            2,
            'mode',
            3,
            'on',
            4,
            'showContent',
            5,
            'style',
            6,
            'title',
            7,
          ],
          [],
          l9E,
          o8E,
          gg
        );
        _(bCF, xEF);
        var oDF = _v();
        _(bCF, oDF);
        if (_oz(z, 23, l9E, o8E, gg)) {
          oDF.wxVkey = 1;
          var oFF = _mz(z, 'view', ['class', 24, 'style', 1], [], l9E, o8E, gg);
          var fGF = _n('text');
          _rz(z, fGF, 'class', 26, l9E, o8E, gg);
          var cHF = _oz(z, 27, l9E, o8E, gg);
          _(fGF, cHF);
          _(oFF, fGF);
          _(oDF, oFF);
        }
        oDF.wxXCkey = 1;
        _(eBF, bCF);
      }
      eBF.wxXCkey = 1;
      eBF.wxXCkey = 3;
      return a0E;
    };
    o6E.wxXCkey = 4;
    _2z(z, 11, c7E, e, s, gg, o6E, 'item', 'index', 'mode');
    var aVE = _v();
    _(cSE, aVE);
    if (_oz(z, 28, e, s, gg)) {
      aVE.wxVkey = 1;
      var hIF = _n('view');
      _rz(z, hIF, 'class', 29, e, s, gg);
      var oJF = _v();
      _(hIF, oJF);
      var cKF = function (lMF, oLF, aNF, gg) {
        var ePF = _n('view');
        _rz(z, ePF, 'class', 32, lMF, oLF, gg);
        var oRF = _mz(
          z,
          'jmbutton',
          ['bind:onclick', 33, 'enable', 1, 'icon', 2, 'mode', 3, 'on', 4, 'title', 5],
          [],
          lMF,
          oLF,
          gg
        );
        _(ePF, oRF);
        var bQF = _v();
        _(ePF, bQF);
        if (_oz(z, 39, lMF, oLF, gg)) {
          bQF.wxVkey = 1;
          var xSF = _mz(z, 'view', ['class', 40, 'style', 1], [], lMF, oLF, gg);
          var oTF = _n('text');
          _rz(z, oTF, 'class', 42, lMF, oLF, gg);
          var fUF = _oz(z, 43, lMF, oLF, gg);
          _(oTF, fUF);
          _(xSF, oTF);
          _(bQF, xSF);
        }
        bQF.wxXCkey = 1;
        _(aNF, ePF);
        return aNF;
      };
      oJF.wxXCkey = 4;
      _2z(z, 30, cKF, e, s, gg, oJF, 'item', 'index', 'mode');
      _(aVE, hIF);
    }
    var tWE = _v();
    _(cSE, tWE);
    if (_oz(z, 44, e, s, gg)) {
      tWE.wxVkey = 1;
      var cVF = _n('view');
      _rz(z, cVF, 'class', 45, e, s, gg);
      var hWF = _v();
      _(cVF, hWF);
      if (_oz(z, 46, e, s, gg)) {
        hWF.wxVkey = 1;
        var oXF = _n('slot');
        _(hWF, oXF);
      }
      hWF.wxXCkey = 1;
      _(tWE, cVF);
    }
    var eXE = _v();
    _(cSE, eXE);
    if (_oz(z, 47, e, s, gg)) {
      eXE.wxVkey = 1;
      var cYF = _n('view');
      _rz(z, cYF, 'class', 48, e, s, gg);
      var oZF = _mz(z, 'view', ['bind:tap', 49, 'class', 1], [], e, s, gg);
      var l1F = _mz(z, 'image', ['class', 51, 'src', 1], [], e, s, gg);
      _(oZF, l1F);
      var a2F = _n('text');
      _rz(z, a2F, 'class', 53, e, s, gg);
      var t3F = _oz(z, 54, e, s, gg);
      _(a2F, t3F);
      _(oZF, a2F);
      _(cYF, oZF);
      _(eXE, cYF);
    }
    oTE.wxXCkey = 1;
    lUE.wxXCkey = 1;
    aVE.wxXCkey = 1;
    aVE.wxXCkey = 3;
    tWE.wxXCkey = 1;
    eXE.wxXCkey = 1;
    _(r, cSE);
    return r;
  };
  e_[x[15]] = { f: m15, j: [], i: [], ti: [], ic: [] };
  d_[x[16]] = {};
  var m16 = function (e, s, r, gg) {
    var z = gz$gwx_17();
    var b5F = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var o6F = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(b5F, o6F);
    var x7F = _n('view');
    _rz(z, x7F, 'class', 5, e, s, gg);
    var o8F = _n('view');
    _rz(z, o8F, 'class', 6, e, s, gg);
    var hAG = _n('text');
    _rz(z, hAG, 'class', 7, e, s, gg);
    var oBG = _oz(z, 8, e, s, gg);
    _(hAG, oBG);
    _(o8F, hAG);
    var f9F = _v();
    _(o8F, f9F);
    if (_oz(z, 9, e, s, gg)) {
      f9F.wxVkey = 1;
      var cCG = _n('text');
      _rz(z, cCG, 'class', 10, e, s, gg);
      var oDG = _oz(z, 11, e, s, gg);
      _(cCG, oDG);
      _(f9F, cCG);
    }
    var c0F = _v();
    _(o8F, c0F);
    if (_oz(z, 12, e, s, gg)) {
      c0F.wxVkey = 1;
      var lEG = _n('text');
      _rz(z, lEG, 'class', 13, e, s, gg);
      var aFG = _oz(z, 14, e, s, gg);
      _(lEG, aFG);
      _(c0F, lEG);
    }
    f9F.wxXCkey = 1;
    c0F.wxXCkey = 1;
    _(x7F, o8F);
    var tGG = _n('text');
    _rz(z, tGG, 'class', 15, e, s, gg);
    var eHG = _oz(z, 16, e, s, gg);
    _(tGG, eHG);
    _(x7F, tGG);
    _(b5F, x7F);
    var bIG = _mz(z, 'image', ['class', 17, 'src', 1], [], e, s, gg);
    _(b5F, bIG);
    _(r, b5F);
    return r;
  };
  e_[x[16]] = { f: m16, j: [], i: [], ti: [], ic: [] };
  d_[x[17]] = {};
  var m17 = function (e, s, r, gg) {
    var z = gz$gwx_18();
    var xKG = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var oLG = _n('view');
    _rz(z, oLG, 'class', 2, e, s, gg);
    var fMG = _n('text');
    _rz(z, fMG, 'class', 3, e, s, gg);
    var cNG = _oz(z, 4, e, s, gg);
    _(fMG, cNG);
    _(oLG, fMG);
    var hOG = _n('text');
    _rz(z, hOG, 'class', 5, e, s, gg);
    var oPG = _oz(z, 6, e, s, gg);
    _(hOG, oPG);
    _(oLG, hOG);
    _(xKG, oLG);
    var cQG = _mz(z, 'view', ['class', 7, 'id', 1], [], e, s, gg);
    var lSG = _n('view');
    _rz(z, lSG, 'class', 9, e, s, gg);
    var aTG = _mz(z, 'view', ['class', 10, 'style', 1], [], e, s, gg);
    var tUG = _n('view');
    _rz(z, tUG, 'class', 12, e, s, gg);
    var eVG = _n('view');
    _rz(z, eVG, 'class', 13, e, s, gg);
    _(tUG, eVG);
    _(aTG, tUG);
    _(lSG, aTG);
    _(cQG, lSG);
    var bWG = _n('view');
    _rz(z, bWG, 'class', 14, e, s, gg);
    var oXG = _v();
    _(bWG, oXG);
    var xYG = function (f1G, oZG, c2G, gg) {
      var o4G = _n('view');
      _rz(z, o4G, 'class', 17, f1G, oZG, gg);
      var c5G = _mz(z, 'view', ['bind:tap', 18, 'class', 1, 'data-index', 2], [], f1G, oZG, gg);
      var o6G = _oz(z, 21, f1G, oZG, gg);
      _(c5G, o6G);
      _(o4G, c5G);
      _(c2G, o4G);
      return c2G;
    };
    oXG.wxXCkey = 2;
    _2z(z, 15, xYG, e, s, gg, oXG, 'item', 'index', 'titles');
    _(cQG, bWG);
    var l7G = _n('view');
    _rz(z, l7G, 'class', 22, e, s, gg);
    var a8G = _mz(
      z,
      'slider',
      [
        'bindchange',
        23,
        'bindchanging',
        1,
        'blockSize',
        2,
        'disabled',
        3,
        'max',
        4,
        'min',
        5,
        'value',
        6,
      ],
      [],
      e,
      s,
      gg
    );
    _(l7G, a8G);
    _(cQG, l7G);
    var oRG = _v();
    _(cQG, oRG);
    if (_oz(z, 30, e, s, gg)) {
      oRG.wxVkey = 1;
      var t9G = _mz(z, 'view', ['bind:tap', 31, 'class', 1], [], e, s, gg);
      _(oRG, t9G);
    }
    oRG.wxXCkey = 1;
    _(xKG, cQG);
    _(r, xKG);
    return r;
  };
  e_[x[17]] = { f: m17, j: [], i: [], ti: [], ic: [] };
  d_[x[18]] = {};
  var m18 = function (e, s, r, gg) {
    var z = gz$gwx_19();
    var bAH = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var oBH = _n('view');
    _rz(z, oBH, 'class', 2, e, s, gg);
    var xCH = _n('text');
    _rz(z, xCH, 'class', 3, e, s, gg);
    var oDH = _oz(z, 4, e, s, gg);
    _(xCH, oDH);
    _(oBH, xCH);
    var fEH = _n('text');
    _rz(z, fEH, 'class', 5, e, s, gg);
    var cFH = _oz(z, 6, e, s, gg);
    _(fEH, cFH);
    _(oBH, fEH);
    _(bAH, oBH);
    var hGH = _mz(z, 'view', ['class', 7, 'id', 1], [], e, s, gg);
    var cIH = _n('view');
    _rz(z, cIH, 'class', 9, e, s, gg);
    var oJH = _mz(z, 'view', ['class', 10, 'style', 1], [], e, s, gg);
    var lKH = _n('view');
    _rz(z, lKH, 'class', 12, e, s, gg);
    var aLH = _n('view');
    _rz(z, aLH, 'class', 13, e, s, gg);
    _(lKH, aLH);
    _(oJH, lKH);
    _(cIH, oJH);
    _(hGH, cIH);
    var tMH = _n('view');
    _rz(z, tMH, 'class', 14, e, s, gg);
    var eNH = _v();
    _(tMH, eNH);
    var bOH = function (xQH, oPH, oRH, gg) {
      var cTH = _n('view');
      _rz(z, cTH, 'class', 17, xQH, oPH, gg);
      var hUH = _mz(z, 'view', ['bind:tap', 18, 'class', 1, 'data-index', 2], [], xQH, oPH, gg);
      var oVH = _oz(z, 21, xQH, oPH, gg);
      _(hUH, oVH);
      _(cTH, hUH);
      _(oRH, cTH);
      return oRH;
    };
    eNH.wxXCkey = 2;
    _2z(z, 15, bOH, e, s, gg, eNH, 'item', 'index', 'titles');
    _(hGH, tMH);
    var cWH = _n('view');
    _rz(z, cWH, 'class', 22, e, s, gg);
    var oXH = _mz(
      z,
      'slider',
      [
        'bind:change',
        23,
        'bind:drag',
        1,
        'blockSize',
        2,
        'disabled',
        3,
        'max',
        4,
        'min',
        5,
        'value',
        6,
      ],
      [],
      e,
      s,
      gg
    );
    _(cWH, oXH);
    _(hGH, cWH);
    var oHH = _v();
    _(hGH, oHH);
    if (_oz(z, 30, e, s, gg)) {
      oHH.wxVkey = 1;
      var lYH = _mz(z, 'view', ['bind:tap', 31, 'class', 1], [], e, s, gg);
      _(oHH, lYH);
    }
    oHH.wxXCkey = 1;
    _(bAH, hGH);
    _(r, bAH);
    return r;
  };
  e_[x[18]] = { f: m18, j: [], i: [], ti: [], ic: [] };
  d_[x[19]] = {};
  var m19 = function (e, s, r, gg) {
    var z = gz$gwx_20();
    var t1H = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var e2H = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(t1H, e2H);
    var b3H = _n('text');
    _rz(z, b3H, 'class', 5, e, s, gg);
    var o4H = _oz(z, 6, e, s, gg);
    _(b3H, o4H);
    _(t1H, b3H);
    _(r, t1H);
    return r;
  };
  e_[x[19]] = { f: m19, j: [], i: [], ti: [], ic: [] };
  d_[x[20]] = {};
  var m20 = function (e, s, r, gg) {
    var z = gz$gwx_21();
    var o6H = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var f7H = _mz(z, 'image', ['animation', 3, 'class', 1, 'src', 2], [], e, s, gg);
    _(o6H, f7H);
    var c8H = _n('text');
    _rz(z, c8H, 'class', 6, e, s, gg);
    var h9H = _oz(z, 7, e, s, gg);
    _(c8H, h9H);
    _(o6H, c8H);
    _(r, o6H);
    return r;
  };
  e_[x[20]] = { f: m20, j: [], i: [], ti: [], ic: [] };
  d_[x[21]] = {};
  var m21 = function (e, s, r, gg) {
    var z = gz$gwx_22();
    var cAI = _mz(z, 'view', ['bindtap', 0, 'class', 1], [], e, s, gg);
    var oBI = _mz(z, 'image', ['class', 2, 'src', 1], [], e, s, gg);
    _(cAI, oBI);
    var lCI = _n('text');
    _rz(z, lCI, 'class', 4, e, s, gg);
    var aDI = _oz(z, 5, e, s, gg);
    _(lCI, aDI);
    _(cAI, lCI);
    var tEI = _n('div');
    _rz(z, tEI, 'style', 6, e, s, gg);
    _(cAI, tEI);
    var eFI = _mz(z, 'image', ['class', 7, 'src', 1], [], e, s, gg);
    _(cAI, eFI);
    _(r, cAI);
    return r;
  };
  e_[x[21]] = { f: m21, j: [], i: [], ti: [], ic: [] };
  d_[x[22]] = {};
  var m22 = function (e, s, r, gg) {
    var z = gz$gwx_23();
    var oHI = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var xII = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(oHI, xII);
    var oJI = _n('text');
    _rz(z, oJI, 'class', 5, e, s, gg);
    var fKI = _oz(z, 6, e, s, gg);
    _(oJI, fKI);
    _(oHI, oJI);
    _(r, oHI);
    return r;
  };
  e_[x[22]] = { f: m22, j: [], i: [], ti: [], ic: [] };
  d_[x[23]] = {};
  var m23 = function (e, s, r, gg) {
    var z = gz$gwx_24();
    var hMI = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var oNI = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(hMI, oNI);
    var cOI = _n('div');
    _rz(z, cOI, 'class', 5, e, s, gg);
    var lQI = _n('text');
    _rz(z, lQI, 'class', 6, e, s, gg);
    var aRI = _oz(z, 7, e, s, gg);
    _(lQI, aRI);
    _(cOI, lQI);
    var oPI = _v();
    _(cOI, oPI);
    if (_oz(z, 8, e, s, gg)) {
      oPI.wxVkey = 1;
      var tSI = _n('text');
      _rz(z, tSI, 'class', 9, e, s, gg);
      var eTI = _oz(z, 10, e, s, gg);
      _(tSI, eTI);
      _(oPI, tSI);
    }
    oPI.wxXCkey = 1;
    _(hMI, cOI);
    _(r, hMI);
    return r;
  };
  e_[x[23]] = { f: m23, j: [], i: [], ti: [], ic: [] };
  d_[x[24]] = {};
  var m24 = function (e, s, r, gg) {
    var z = gz$gwx_25();
    var oVI = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var xWI = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg);
    var oXI = _mz(z, 'image', ['class', 5, 'src', 1], [], e, s, gg);
    _(xWI, oXI);
    _(oVI, xWI);
    var fYI = _n('div');
    _rz(z, fYI, 'class', 7, e, s, gg);
    var h1I = _n('text');
    _rz(z, h1I, 'class', 8, e, s, gg);
    var o2I = _oz(z, 9, e, s, gg);
    _(h1I, o2I);
    _(fYI, h1I);
    var cZI = _v();
    _(fYI, cZI);
    if (_oz(z, 10, e, s, gg)) {
      cZI.wxVkey = 1;
      var c3I = _n('text');
      _rz(z, c3I, 'class', 11, e, s, gg);
      var o4I = _oz(z, 12, e, s, gg);
      _(c3I, o4I);
      _(cZI, c3I);
    }
    cZI.wxXCkey = 1;
    _(oVI, fYI);
    _(r, oVI);
    return r;
  };
  e_[x[24]] = { f: m24, j: [], i: [], ti: [], ic: [] };
  d_[x[25]] = {};
  var m25 = function (e, s, r, gg) {
    var z = gz$gwx_26();
    var a6I = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var t7I = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(a6I, t7I);
    var e8I = _n('div');
    _rz(z, e8I, 'class', 5, e, s, gg);
    var b9I = _n('text');
    _rz(z, b9I, 'class', 6, e, s, gg);
    var o0I = _oz(z, 7, e, s, gg);
    _(b9I, o0I);
    _(e8I, b9I);
    var xAJ = _n('text');
    _rz(z, xAJ, 'class', 8, e, s, gg);
    var oBJ = _oz(z, 9, e, s, gg);
    _(xAJ, oBJ);
    _(e8I, xAJ);
    _(a6I, e8I);
    _(r, a6I);
    return r;
  };
  e_[x[25]] = { f: m25, j: [], i: [], ti: [], ic: [] };
  d_[x[26]] = {};
  var m26 = function (e, s, r, gg) {
    var z = gz$gwx_27();
    var cDJ = _n('view');
    _rz(z, cDJ, 'class', 0, e, s, gg);
    var hEJ = _v();
    _(cDJ, hEJ);
    if (_oz(z, 1, e, s, gg)) {
      hEJ.wxVkey = 1;
      var lIJ = _n('view');
      _rz(z, lIJ, 'class', 2, e, s, gg);
      var aJJ = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
      _(lIJ, aJJ);
      var tKJ = _n('text');
      _rz(z, tKJ, 'class', 5, e, s, gg);
      var eLJ = _oz(z, 6, e, s, gg);
      _(tKJ, eLJ);
      _(lIJ, tKJ);
      _(hEJ, lIJ);
    }
    var oFJ = _v();
    _(cDJ, oFJ);
    if (_oz(z, 7, e, s, gg)) {
      oFJ.wxVkey = 1;
      var bMJ = _n('view');
      _rz(z, bMJ, 'class', 8, e, s, gg);
      var oNJ = _mz(z, 'image', ['class', 9, 'src', 1], [], e, s, gg);
      _(bMJ, oNJ);
      var xOJ = _n('text');
      _rz(z, xOJ, 'class', 11, e, s, gg);
      var oPJ = _oz(z, 12, e, s, gg);
      _(xOJ, oPJ);
      _(bMJ, xOJ);
      _(oFJ, bMJ);
    }
    var cGJ = _v();
    _(cDJ, cGJ);
    if (_oz(z, 13, e, s, gg)) {
      cGJ.wxVkey = 1;
      var fQJ = _n('view');
      _rz(z, fQJ, 'class', 14, e, s, gg);
      var cRJ = _mz(z, 'button', ['bindtap', 15, 'class', 1, 'style', 2], [], e, s, gg);
      var hSJ = _oz(z, 18, e, s, gg);
      _(cRJ, hSJ);
      _(fQJ, cRJ);
      var oTJ = _n('view');
      _rz(z, oTJ, 'style', 19, e, s, gg);
      _(fQJ, oTJ);
      _(cGJ, fQJ);
    }
    var oHJ = _v();
    _(cDJ, oHJ);
    if (_oz(z, 20, e, s, gg)) {
      oHJ.wxVkey = 1;
      var cUJ = _n('view');
      _rz(z, cUJ, 'class', 21, e, s, gg);
      var tYJ = _n('text');
      _rz(z, tYJ, 'class', 22, e, s, gg);
      var eZJ = _oz(z, 23, e, s, gg);
      _(tYJ, eZJ);
      _(cUJ, tYJ);
      var oVJ = _v();
      _(cUJ, oVJ);
      if (_oz(z, 24, e, s, gg)) {
        oVJ.wxVkey = 1;
        var b1J = _n('text');
        _rz(z, b1J, 'class', 25, e, s, gg);
        var o2J = _oz(z, 26, e, s, gg);
        _(b1J, o2J);
        _(oVJ, b1J);
      }
      var lWJ = _v();
      _(cUJ, lWJ);
      if (_oz(z, 27, e, s, gg)) {
        lWJ.wxVkey = 1;
        var x3J = _n('text');
        _rz(z, x3J, 'class', 28, e, s, gg);
        var o4J = _oz(z, 29, e, s, gg);
        _(x3J, o4J);
        _(lWJ, x3J);
      }
      var aXJ = _v();
      _(cUJ, aXJ);
      if (_oz(z, 30, e, s, gg)) {
        aXJ.wxVkey = 1;
        var f5J = _n('text');
        _rz(z, f5J, 'class', 31, e, s, gg);
        var c6J = _oz(z, 32, e, s, gg);
        _(f5J, c6J);
        _(aXJ, f5J);
      }
      var h7J = _mz(z, 'button', ['bindtap', 33, 'class', 1, 'style', 2], [], e, s, gg);
      var o8J = _oz(z, 36, e, s, gg);
      _(h7J, o8J);
      _(cUJ, h7J);
      var c9J = _mz(z, 'button', ['bindtap', 37, 'class', 1, 'style', 2], [], e, s, gg);
      var o0J = _oz(z, 40, e, s, gg);
      _(c9J, o0J);
      _(cUJ, c9J);
      oVJ.wxXCkey = 1;
      lWJ.wxXCkey = 1;
      aXJ.wxXCkey = 1;
      _(oHJ, cUJ);
    }
    hEJ.wxXCkey = 1;
    oFJ.wxXCkey = 1;
    cGJ.wxXCkey = 1;
    oHJ.wxXCkey = 1;
    _(r, cDJ);
    return r;
  };
  e_[x[26]] = { f: m26, j: [], i: [], ti: [], ic: [] };
  d_[x[27]] = {};
  var m27 = function (e, s, r, gg) {
    var z = gz$gwx_28();
    var aBK = _n('view');
    _rz(z, aBK, 'class', 0, e, s, gg);
    var tCK = _mz(z, 'view', ['bind:tap', 1, 'class', 1], [], e, s, gg);
    var eDK = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(tCK, eDK);
    var bEK = _n('text');
    _rz(z, bEK, 'class', 5, e, s, gg);
    var oFK = _oz(z, 6, e, s, gg);
    _(bEK, oFK);
    _(tCK, bEK);
    _(aBK, tCK);
    var xGK = _mz(z, 'jmswitch', ['bind:onchecked', 7, 'isChecked', 1], [], e, s, gg);
    _(aBK, xGK);
    _(r, aBK);
    return r;
  };
  e_[x[27]] = { f: m27, j: [], i: [], ti: [], ic: [] };
  d_[x[28]] = {};
  var m28 = function (e, s, r, gg) {
    var z = gz$gwx_29();
    var fIK = _n('view');
    var hKK = _mz(z, 'view', ['bindtap', 0, 'class', 1], [], e, s, gg);
    var oNK = _n('text');
    _rz(z, oNK, 'class', 2, e, s, gg);
    var lOK = _oz(z, 3, e, s, gg);
    _(oNK, lOK);
    _(hKK, oNK);
    var oLK = _v();
    _(hKK, oLK);
    if (_oz(z, 4, e, s, gg)) {
      oLK.wxVkey = 1;
      var aPK = _n('view');
      _rz(z, aPK, 'class', 5, e, s, gg);
      _(oLK, aPK);
    }
    var tQK = _n('div');
    _rz(z, tQK, 'style', 6, e, s, gg);
    _(hKK, tQK);
    var eRK = _n('text');
    _rz(z, eRK, 'class', 7, e, s, gg);
    var bSK = _oz(z, 8, e, s, gg);
    _(eRK, bSK);
    _(hKK, eRK);
    var cMK = _v();
    _(hKK, cMK);
    if (_oz(z, 9, e, s, gg)) {
      cMK.wxVkey = 1;
      var oTK = _mz(z, 'image', ['class', 10, 'src', 1], [], e, s, gg);
      _(cMK, oTK);
    }
    oLK.wxXCkey = 1;
    cMK.wxXCkey = 1;
    _(fIK, hKK);
    var cJK = _v();
    _(fIK, cJK);
    if (_oz(z, 12, e, s, gg)) {
      cJK.wxVkey = 1;
      var xUK = _n('view');
      _rz(z, xUK, 'class', 13, e, s, gg);
      _(cJK, xUK);
    }
    cJK.wxXCkey = 1;
    _(r, fIK);
    return r;
  };
  e_[x[28]] = { f: m28, j: [], i: [], ti: [], ic: [] };
  d_[x[29]] = {};
  var m29 = function (e, s, r, gg) {
    var z = gz$gwx_30();
    var fWK = _n('view');
    _rz(z, fWK, 'class', 0, e, s, gg);
    var cXK = _n('view');
    _rz(z, cXK, 'class', 1, e, s, gg);
    var hYK = _n('text');
    _rz(z, hYK, 'class', 2, e, s, gg);
    var oZK = _oz(z, 3, e, s, gg);
    _(hYK, oZK);
    _(cXK, hYK);
    var c1K = _n('text');
    _rz(z, c1K, 'class', 4, e, s, gg);
    var o2K = _oz(z, 5, e, s, gg);
    _(c1K, o2K);
    _(cXK, c1K);
    var l3K = _mz(z, 'button', ['bindtap', 6, 'class', 1, 'style', 2], [], e, s, gg);
    var a4K = _oz(z, 9, e, s, gg);
    _(l3K, a4K);
    _(cXK, l3K);
    _(fWK, cXK);
    _(r, fWK);
    return r;
  };
  e_[x[29]] = { f: m29, j: [], i: [], ti: [], ic: [] };
  d_[x[30]] = {};
  var m30 = function (e, s, r, gg) {
    var z = gz$gwx_31();
    var e6K = _mz(z, 'image', ['class', 0, 'src', 1], [], e, s, gg);
    _(r, e6K);
    return r;
  };
  e_[x[30]] = { f: m30, j: [], i: [], ti: [], ic: [] };
  d_[x[31]] = {};
  var m31 = function (e, s, r, gg) {
    var z = gz$gwx_32();
    var o8K = _n('view');
    _rz(z, o8K, 'class', 0, e, s, gg);
    var x9K = _n('div');
    var fAL = _n('text');
    _rz(z, fAL, 'class', 1, e, s, gg);
    var cBL = _oz(z, 2, e, s, gg);
    _(fAL, cBL);
    _(x9K, fAL);
    var o0K = _v();
    _(x9K, o0K);
    if (_oz(z, 3, e, s, gg)) {
      o0K.wxVkey = 1;
      var hCL = _n('text');
      _rz(z, hCL, 'class', 4, e, s, gg);
      var oDL = _oz(z, 5, e, s, gg);
      _(hCL, oDL);
      _(o0K, hCL);
    }
    o0K.wxXCkey = 1;
    _(o8K, x9K);
    var cEL = _n('text');
    _rz(z, cEL, 'class', 6, e, s, gg);
    var oFL = _oz(z, 7, e, s, gg);
    _(cEL, oFL);
    _(o8K, cEL);
    _(r, o8K);
    return r;
  };
  e_[x[31]] = { f: m31, j: [], i: [], ti: [], ic: [] };
  d_[x[32]] = {};
  var m32 = function (e, s, r, gg) {
    var z = gz$gwx_33();
    var aHL = _n('view');
    _rz(z, aHL, 'class', 0, e, s, gg);
    var tIL = _n('view');
    _rz(z, tIL, 'class', 1, e, s, gg);
    var eJL = _n('text');
    _rz(z, eJL, 'class', 2, e, s, gg);
    var bKL = _oz(z, 3, e, s, gg);
    _(eJL, bKL);
    _(tIL, eJL);
    _(aHL, tIL);
    var oLL = _mz(
      z,
      'input',
      ['bindinput', 4, 'class', 1, 'maxlength', 2, 'placeholder', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    _(aHL, oLL);
    var xML = _n('view');
    _rz(z, xML, 'class', 9, e, s, gg);
    var oNL = _mz(z, 'button', ['bindtap', 10, 'class', 1], [], e, s, gg);
    var fOL = _oz(z, 12, e, s, gg);
    _(oNL, fOL);
    _(xML, oNL);
    var cPL = _n('view');
    _rz(z, cPL, 'style', 13, e, s, gg);
    _(xML, cPL);
    var hQL = _mz(z, 'button', ['bindtap', 14, 'class', 1], [], e, s, gg);
    var oRL = _oz(z, 16, e, s, gg);
    _(hQL, oRL);
    _(xML, hQL);
    _(aHL, xML);
    _(r, aHL);
    return r;
  };
  e_[x[32]] = { f: m32, j: [], i: [], ti: [], ic: [] };
  d_[x[33]] = {};
  var m33 = function (e, s, r, gg) {
    var z = gz$gwx_34();
    var oTL = _n('view');
    _rz(z, oTL, 'class', 0, e, s, gg);
    var lUL = _mz(z, 'image', ['binderror', 1, 'class', 1, 'src', 2], [], e, s, gg);
    _(oTL, lUL);
    var aVL = _n('view');
    _rz(z, aVL, 'class', 4, e, s, gg);
    var tWL = _n('text');
    _rz(z, tWL, 'class', 5, e, s, gg);
    var eXL = _oz(z, 6, e, s, gg);
    _(tWL, eXL);
    _(aVL, tWL);
    var bYL = _n('text');
    _rz(z, bYL, 'class', 7, e, s, gg);
    var oZL = _oz(z, 8, e, s, gg);
    _(bYL, oZL);
    _(aVL, bYL);
    _(oTL, aVL);
    var x1L = _mz(z, 'image', ['class', 9, 'src', 1], [], e, s, gg);
    _(oTL, x1L);
    _(r, oTL);
    return r;
  };
  e_[x[33]] = { f: m33, j: [], i: [], ti: [], ic: [] };
  d_[x[34]] = {};
  var m34 = function (e, s, r, gg) {
    var z = gz$gwx_35();
    var f3L = _n('view');
    var h5L = _mz(z, 'view', ['bind:tap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var o6L = _v();
    _(h5L, o6L);
    if (_oz(z, 3, e, s, gg)) {
      o6L.wxVkey = 1;
      var o8L = _mz(z, 'image', ['class', 4, 'src', 1], [], e, s, gg);
      _(o6L, o8L);
    }
    var l9L = _n('view');
    _rz(z, l9L, 'class', 6, e, s, gg);
    var tAM = _n('text');
    _rz(z, tAM, 'class', 7, e, s, gg);
    var eBM = _oz(z, 8, e, s, gg);
    _(tAM, eBM);
    _(l9L, tAM);
    var a0L = _v();
    _(l9L, a0L);
    if (_oz(z, 9, e, s, gg)) {
      a0L.wxVkey = 1;
      var bCM = _n('text');
      _rz(z, bCM, 'class', 10, e, s, gg);
      var oDM = _oz(z, 11, e, s, gg);
      _(bCM, oDM);
      _(a0L, bCM);
    }
    a0L.wxXCkey = 1;
    _(h5L, l9L);
    var xEM = _n('div');
    _rz(z, xEM, 'style', 12, e, s, gg);
    _(h5L, xEM);
    var oFM = _n('text');
    _rz(z, oFM, 'class', 13, e, s, gg);
    var fGM = _oz(z, 14, e, s, gg);
    _(oFM, fGM);
    _(h5L, oFM);
    var c7L = _v();
    _(h5L, c7L);
    if (_oz(z, 15, e, s, gg)) {
      c7L.wxVkey = 1;
      var cHM = _mz(z, 'image', ['class', 16, 'src', 1], [], e, s, gg);
      _(c7L, cHM);
    }
    o6L.wxXCkey = 1;
    c7L.wxXCkey = 1;
    _(f3L, h5L);
    var c4L = _v();
    _(f3L, c4L);
    if (_oz(z, 18, e, s, gg)) {
      c4L.wxVkey = 1;
      var hIM = _n('view');
      _rz(z, hIM, 'class', 19, e, s, gg);
      _(c4L, hIM);
    }
    c4L.wxXCkey = 1;
    _(r, f3L);
    return r;
  };
  e_[x[34]] = { f: m34, j: [], i: [], ti: [], ic: [] };
  d_[x[35]] = {};
  var m35 = function (e, s, r, gg) {
    var z = gz$gwx_36();
    var cKM = _n('view');
    var lMM = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var aNM = _v();
    _(lMM, aNM);
    if (_oz(z, 2, e, s, gg)) {
      aNM.wxVkey = 1;
      var tOM = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
      _(aNM, tOM);
    }
    var ePM = _n('view');
    _rz(z, ePM, 'class', 5, e, s, gg);
    var oRM = _n('text');
    _rz(z, oRM, 'class', 6, e, s, gg);
    var xSM = _oz(z, 7, e, s, gg);
    _(oRM, xSM);
    _(ePM, oRM);
    var bQM = _v();
    _(ePM, bQM);
    if (_oz(z, 8, e, s, gg)) {
      bQM.wxVkey = 1;
      var oTM = _n('text');
      _rz(z, oTM, 'class', 9, e, s, gg);
      var fUM = _oz(z, 10, e, s, gg);
      _(oTM, fUM);
      _(bQM, oTM);
    }
    bQM.wxXCkey = 1;
    _(lMM, ePM);
    var cVM = _n('div');
    _rz(z, cVM, 'style', 11, e, s, gg);
    _(lMM, cVM);
    var hWM = _mz(z, 'jmswitch', ['bind:onchecked', 12, 'isChecked', 1], [], e, s, gg);
    _(lMM, hWM);
    aNM.wxXCkey = 1;
    _(cKM, lMM);
    var oLM = _v();
    _(cKM, oLM);
    if (_oz(z, 14, e, s, gg)) {
      oLM.wxVkey = 1;
      var oXM = _n('view');
      _rz(z, oXM, 'class', 15, e, s, gg);
      _(oLM, oXM);
    }
    oLM.wxXCkey = 1;
    _(r, cKM);
    return r;
  };
  e_[x[35]] = { f: m35, j: [], i: [], ti: [], ic: [] };
  d_[x[36]] = {};
  var m36 = function (e, s, r, gg) {
    var z = gz$gwx_37();
    var oZM = _n('view');
    _rz(z, oZM, 'class', 0, e, s, gg);
    var l1M = _mz(z, 'image', ['class', 1, 'src', 1], [], e, s, gg);
    _(oZM, l1M);
    var a2M = _n('view');
    _rz(z, a2M, 'class', 3, e, s, gg);
    var t3M = _n('view');
    _rz(z, t3M, 'class', 4, e, s, gg);
    var e4M = _mz(z, 'image', ['class', 5, 'src', 1], [], e, s, gg);
    _(t3M, e4M);
    var b5M = _n('text');
    _rz(z, b5M, 'class', 7, e, s, gg);
    var o6M = _oz(z, 8, e, s, gg);
    _(b5M, o6M);
    _(t3M, b5M);
    _(a2M, t3M);
    var x7M = _mz(z, 'image', ['bind:tap', 9, 'class', 1, 'src', 2], [], e, s, gg);
    _(a2M, x7M);
    var o8M = _n('view');
    _rz(z, o8M, 'class', 12, e, s, gg);
    var f9M = _mz(z, 'image', ['class', 13, 'src', 1], [], e, s, gg);
    _(o8M, f9M);
    var c0M = _n('text');
    _rz(z, c0M, 'class', 15, e, s, gg);
    var hAN = _oz(z, 16, e, s, gg);
    _(c0M, hAN);
    _(o8M, c0M);
    _(a2M, o8M);
    _(oZM, a2M);
    _(r, oZM);
    return r;
  };
  e_[x[36]] = { f: m36, j: [], i: [], ti: [], ic: [] };
  d_[x[37]] = {};
  var m37 = function (e, s, r, gg) {
    var z = gz$gwx_38();
    var cCN = _n('view');
    _rz(z, cCN, 'class', 0, e, s, gg);
    var oDN = _mz(z, 'jmimage', ['class', 1, 'url', 1], [], e, s, gg);
    _(cCN, oDN);
    var lEN = _n('text');
    _rz(z, lEN, 'class', 3, e, s, gg);
    var aFN = _oz(z, 4, e, s, gg);
    _(lEN, aFN);
    _(cCN, lEN);
    var tGN = _n('view');
    _rz(z, tGN, 'class', 5, e, s, gg);
    var eHN = _mz(z, 'button', ['bindtap', 6, 'class', 1], [], e, s, gg);
    var bIN = _oz(z, 8, e, s, gg);
    _(eHN, bIN);
    _(tGN, eHN);
    var oJN = _n('view');
    _rz(z, oJN, 'style', 9, e, s, gg);
    _(tGN, oJN);
    var xKN = _mz(z, 'button', ['bindtap', 10, 'class', 1], [], e, s, gg);
    var oLN = _oz(z, 12, e, s, gg);
    _(xKN, oLN);
    _(tGN, xKN);
    _(cCN, tGN);
    _(r, cCN);
    return r;
  };
  e_[x[37]] = { f: m37, j: [], i: [], ti: [], ic: [] };
  d_[x[38]] = {};
  var m38 = function (e, s, r, gg) {
    var z = gz$gwx_39();
    var cNN = _n('view');
    _rz(z, cNN, 'class', 0, e, s, gg);
    var hON = _n('view');
    _rz(z, hON, 'class', 1, e, s, gg);
    var oPN = _n('text');
    _rz(z, oPN, 'class', 2, e, s, gg);
    var cQN = _oz(z, 3, e, s, gg);
    _(oPN, cQN);
    _(hON, oPN);
    var oRN = _n('text');
    _rz(z, oRN, 'class', 4, e, s, gg);
    var lSN = _oz(z, 5, e, s, gg);
    _(oRN, lSN);
    _(hON, oRN);
    var aTN = _mz(z, 'button', ['bindtap', 6, 'class', 1, 'style', 2], [], e, s, gg);
    var tUN = _oz(z, 9, e, s, gg);
    _(aTN, tUN);
    _(hON, aTN);
    var eVN = _mz(z, 'button', ['bindtap', 10, 'class', 1, 'style', 2], [], e, s, gg);
    var bWN = _oz(z, 13, e, s, gg);
    _(eVN, bWN);
    _(hON, eVN);
    _(cNN, hON);
    _(r, cNN);
    return r;
  };
  e_[x[38]] = { f: m38, j: [], i: [], ti: [], ic: [] };
  d_[x[39]] = {};
  var m39 = function (e, s, r, gg) {
    var z = gz$gwx_40();
    var xYN = _n('view');
    _rz(z, xYN, 'style', 0, e, s, gg);
    _(r, xYN);
    return r;
  };
  e_[x[39]] = { f: m39, j: [], i: [], ti: [], ic: [] };
  d_[x[40]] = {};
  var m40 = function (e, s, r, gg) {
    var z = gz$gwx_41();
    var f1N = _n('jmplacehold');
    _(r, f1N);
    var c2N = _n('view');
    _rz(z, c2N, 'class', 0, e, s, gg);
    var h3N = _mz(z, 'canvas', ['class', 1, 'id', 1, 'type', 2], [], e, s, gg);
    _(c2N, h3N);
    var o4N = _n('view');
    _rz(z, o4N, 'class', 4, e, s, gg);
    var c5N = _n('text');
    _rz(z, c5N, 'class', 5, e, s, gg);
    var o6N = _oz(z, 6, e, s, gg);
    _(c5N, o6N);
    _(o4N, c5N);
    var l7N = _n('text');
    _rz(z, l7N, 'class', 7, e, s, gg);
    var a8N = _oz(z, 8, e, s, gg);
    _(l7N, a8N);
    _(o4N, l7N);
    var t9N = _n('text');
    _rz(z, t9N, 'class', 9, e, s, gg);
    var e0N = _oz(z, 10, e, s, gg);
    _(t9N, e0N);
    _(o4N, t9N);
    _(c2N, o4N);
    _(r, c2N);
    return r;
  };
  e_[x[40]] = { f: m40, j: [], i: [], ti: [], ic: [] };
  d_[x[41]] = {};
  var m41 = function (e, s, r, gg) {
    var z = gz$gwx_42();
    var oBO = _n('view');
    _rz(z, oBO, 'class', 0, e, s, gg);
    var xCO = _mz(z, 'view', ['bind:tap', 1, 'class', 1], [], e, s, gg);
    var oDO = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(xCO, oDO);
    var fEO = _n('view');
    _rz(z, fEO, 'class', 5, e, s, gg);
    var cFO = _n('view');
    _rz(z, cFO, 'class', 6, e, s, gg);
    var hGO = _n('text');
    _rz(z, hGO, 'class', 7, e, s, gg);
    var oHO = _oz(z, 8, e, s, gg);
    _(hGO, oHO);
    _(cFO, hGO);
    var cIO = _n('view');
    _rz(z, cIO, 'class', 9, e, s, gg);
    var oJO = _oz(z, 10, e, s, gg);
    _(cIO, oJO);
    _(cFO, cIO);
    _(fEO, cFO);
    var lKO = _n('view');
    _rz(z, lKO, 'class', 11, e, s, gg);
    var aLO = _n('text');
    _rz(z, aLO, 'class', 12, e, s, gg);
    var tMO = _oz(z, 13, e, s, gg);
    _(aLO, tMO);
    _(lKO, aLO);
    var eNO = _n('text');
    _rz(z, eNO, 'class', 14, e, s, gg);
    var bOO = _oz(z, 15, e, s, gg);
    _(eNO, bOO);
    _(lKO, eNO);
    _(fEO, lKO);
    _(xCO, fEO);
    _(oBO, xCO);
    var oPO = _n('view');
    _rz(z, oPO, 'class', 16, e, s, gg);
    _(oBO, oPO);
    var xQO = _n('view');
    _rz(z, xQO, 'class', 17, e, s, gg);
    var oRO = _n('text');
    _rz(z, oRO, 'class', 18, e, s, gg);
    var fSO = _oz(z, 19, e, s, gg);
    _(oRO, fSO);
    _(xQO, oRO);
    _(oBO, xQO);
    var cTO = _n('view');
    _rz(z, cTO, 'class', 20, e, s, gg);
    var hUO = _n('view');
    _rz(z, hUO, 'class', 21, e, s, gg);
    var oVO = _v();
    _(hUO, oVO);
    var cWO = function (lYO, oXO, aZO, gg) {
      var e2O = _n('view');
      _rz(z, e2O, 'class', 23, lYO, oXO, gg);
      var b3O = _mz(
        z,
        'view',
        ['bindtap', 24, 'class', 1, 'data-index', 2, 'data-item', 3],
        [],
        lYO,
        oXO,
        gg
      );
      var o4O = _mz(z, 'image', ['class', 28, 'mode', 1, 'src', 2], [], lYO, oXO, gg);
      _(b3O, o4O);
      var x5O = _mz(z, 'image', ['class', 31, 'src', 1], [], lYO, oXO, gg);
      _(b3O, x5O);
      _(e2O, b3O);
      var o6O = _n('text');
      _rz(z, o6O, 'class', 33, lYO, oXO, gg);
      var f7O = _oz(z, 34, lYO, oXO, gg);
      _(o6O, f7O);
      _(e2O, o6O);
      _(aZO, e2O);
      return aZO;
    };
    oVO.wxXCkey = 2;
    _2z(z, 22, cWO, e, s, gg, oVO, 'item', 'index', '');
    _(cTO, hUO);
    _(oBO, cTO);
    _(r, oBO);
    return r;
  };
  e_[x[41]] = { f: m41, j: [], i: [], ti: [], ic: [] };
  d_[x[42]] = {};
  var m42 = function (e, s, r, gg) {
    var z = gz$gwx_43();
    var h9O = _n('view');
    _rz(z, h9O, 'class', 0, e, s, gg);
    var o0O = _mz(
      z,
      'scroll-view',
      ['class', 1, 'enhanced', 1, 'scrollY', 2, 'showScrollbar', 3],
      [],
      e,
      s,
      gg
    );
    var cAP = _v();
    _(o0O, cAP);
    var oBP = function (aDP, lCP, tEP, gg) {
      var bGP = _n('view');
      var oHP = _mz(
        z,
        'image',
        ['bindtap', 7, 'class', 1, 'data-mode', 2, 'src', 3],
        [],
        aDP,
        lCP,
        gg
      );
      _(bGP, oHP);
      _(tEP, bGP);
      return tEP;
    };
    cAP.wxXCkey = 2;
    _2z(z, 5, oBP, e, s, gg, cAP, 'item', 'index', 'title');
    _(h9O, o0O);
    _(r, h9O);
    return r;
  };
  e_[x[42]] = { f: m42, j: [], i: [], ti: [], ic: [] };
  d_[x[43]] = {};
  var m43 = function (e, s, r, gg) {
    var z = gz$gwx_44();
    var oJP = _n('view');
    _rz(z, oJP, 'class', 0, e, s, gg);
    var fKP = _n('view');
    _rz(z, fKP, 'class', 1, e, s, gg);
    var cLP = _n('text');
    _rz(z, cLP, 'class', 2, e, s, gg);
    var hMP = _oz(z, 3, e, s, gg);
    _(cLP, hMP);
    _(fKP, cLP);
    var oNP = _n('text');
    _rz(z, oNP, 'class', 4, e, s, gg);
    var cOP = _oz(z, 5, e, s, gg);
    _(oNP, cOP);
    _(fKP, oNP);
    _(oJP, fKP);
    var oPP = _mz(z, 'view', ['class', 6, 'id', 1], [], e, s, gg);
    var lQP = _mz(z, 'view', ['bindtap', 8, 'class', 1], [], e, s, gg);
    _(oPP, lQP);
    var aRP = _mz(z, 'view', ['bindtap', 10, 'class', 1, 'style', 2], [], e, s, gg);
    _(oPP, aRP);
    var tSP = _mz(
      z,
      'view',
      ['bindtouchend', 13, 'bindtouchmove', 1, 'catchtouchstart', 2, 'class', 3, 'style', 4],
      [],
      e,
      s,
      gg
    );
    _(oPP, tSP);
    _(oJP, oPP);
    _(r, oJP);
    return r;
  };
  e_[x[43]] = { f: m43, j: [], i: [], ti: [], ic: [] };
  d_[x[44]] = {};
  var m44 = function (e, s, r, gg) {
    var z = gz$gwx_45();
    var bUP = _n('view');
    _rz(z, bUP, 'class', 0, e, s, gg);
    var oVP = _n('view');
    _rz(z, oVP, 'class', 1, e, s, gg);
    var xWP = _n('text');
    _rz(z, xWP, 'class', 2, e, s, gg);
    var oXP = _oz(z, 3, e, s, gg);
    _(xWP, oXP);
    _(oVP, xWP);
    var fYP = _n('text');
    _rz(z, fYP, 'class', 4, e, s, gg);
    var cZP = _oz(z, 5, e, s, gg);
    _(fYP, cZP);
    _(oVP, fYP);
    _(bUP, oVP);
    var h1P = _n('view');
    _rz(z, h1P, 'class', 6, e, s, gg);
    var o2P = _mz(z, 'view', ['class', 7, 'id', 1], [], e, s, gg);
    var c3P = _mz(z, 'view', ['bindtap', 9, 'class', 1], [], e, s, gg);
    _(o2P, c3P);
    var o4P = _mz(z, 'view', ['bindtap', 11, 'class', 1, 'style', 2], [], e, s, gg);
    _(o2P, o4P);
    var l5P = _mz(
      z,
      'view',
      ['bindtouchend', 14, 'bindtouchmove', 1, 'catchtouchstart', 2, 'class', 3, 'style', 4],
      [],
      e,
      s,
      gg
    );
    _(o2P, l5P);
    _(h1P, o2P);
    var a6P = _n('view');
    _rz(z, a6P, 'class', 19, e, s, gg);
    var t7P = _v();
    _(a6P, t7P);
    var e8P = function (o0P, b9P, xAQ, gg) {
      var fCQ = _n('view');
      _rz(z, fCQ, 'class', 21, o0P, b9P, gg);
      var cDQ = _n('text');
      _rz(z, cDQ, 'class', 22, o0P, b9P, gg);
      var hEQ = _oz(z, 23, o0P, b9P, gg);
      _(cDQ, hEQ);
      _(fCQ, cDQ);
      _(xAQ, fCQ);
      return xAQ;
    };
    t7P.wxXCkey = 2;
    _2z(z, 20, e8P, e, s, gg, t7P, 'item', 'index', '');
    _(h1P, a6P);
    _(bUP, h1P);
    _(r, bUP);
    return r;
  };
  e_[x[44]] = { f: m44, j: [], i: [], ti: [], ic: [] };
  d_[x[45]] = {};
  var m45 = function (e, s, r, gg) {
    var z = gz$gwx_46();
    var cGQ = _n('jmplacehold');
    _(r, cGQ);
    var oHQ = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var lIQ = _mz(z, 'image', ['class', 2, 'src', 1], [], e, s, gg);
    _(oHQ, lIQ);
    var aJQ = _mz(z, 'image', ['class', 4, 'src', 1], [], e, s, gg);
    _(oHQ, aJQ);
    var tKQ = _mz(z, 'image', ['class', 6, 'src', 1], [], e, s, gg);
    _(oHQ, tKQ);
    var eLQ = _n('text');
    _rz(z, eLQ, 'class', 8, e, s, gg);
    var bMQ = _oz(z, 9, e, s, gg);
    _(eLQ, bMQ);
    _(oHQ, eLQ);
    var oNQ = _mz(z, 'image', ['class', 10, 'src', 1], [], e, s, gg);
    _(oHQ, oNQ);
    _(r, oHQ);
    return r;
  };
  e_[x[45]] = { f: m45, j: [], i: [], ti: [], ic: [] };
  d_[x[46]] = {};
  var m46 = function (e, s, r, gg) {
    var z = gz$gwx_47();
    var oPQ = _mz(
      z,
      'swiper',
      [
        'autoplay',
        0,
        'bindchange',
        1,
        'circular',
        1,
        'class',
        2,
        'current',
        3,
        'indicatorActiveColor',
        4,
        'indicatorColor',
        5,
        'indicatorDots',
        6,
        'interval',
        7,
        'nextMargin',
        8,
        'previousMargin',
        9,
      ],
      [],
      e,
      s,
      gg
    );
    var fQQ = _v();
    _(oPQ, fQQ);
    var cRQ = function (oTQ, hSQ, cUQ, gg) {
      var lWQ = _n('swiper-item');
      _rz(z, lWQ, 'class', 13, oTQ, hSQ, gg);
      var aXQ = _mz(z, 'image', ['class', 14, 'mode', 1, 'src', 2], [], oTQ, hSQ, gg);
      _(lWQ, aXQ);
      _(cUQ, lWQ);
      return cUQ;
    };
    fQQ.wxXCkey = 2;
    _2z(z, 11, cRQ, e, s, gg, fQQ, 'item', 'index', '');
    _(r, oPQ);
    var tYQ = _n('view');
    _rz(z, tYQ, 'class', 17, e, s, gg);
    var eZQ = _v();
    _(tYQ, eZQ);
    var b1Q = function (x3Q, o2Q, o4Q, gg) {
      var c6Q = _n('view');
      _rz(z, c6Q, 'class', 19, x3Q, o2Q, gg);
      _(o4Q, c6Q);
      return o4Q;
    };
    eZQ.wxXCkey = 2;
    _2z(z, 18, b1Q, e, s, gg, eZQ, 'item', 'index', '');
    _(r, tYQ);
    return r;
  };
  e_[x[46]] = { f: m46, j: [], i: [], ti: [], ic: [] };
  d_[x[47]] = {};
  var m47 = function (e, s, r, gg) {
    var z = gz$gwx_48();
    var o8Q = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'id', 1, 'style', 2], [], e, s, gg);
    _(r, o8Q);
    return r;
  };
  e_[x[47]] = { f: m47, j: [], i: [], ti: [], ic: [] };
  d_[x[48]] = {};
  var m48 = function (e, s, r, gg) {
    var z = gz$gwx_49();
    var o0Q = _n('view');
    _rz(z, o0Q, 'class', 0, e, s, gg);
    var aBR = _mz(z, 'view', ['bind:tap', 1, 'class', 1, 'style', 2], [], e, s, gg);
    var eDR = _mz(z, 'view', ['bind:tap', 4, 'class', 1], [], e, s, gg);
    var oFR = _n('view');
    _rz(z, oFR, 'class', 6, e, s, gg);
    var xGR = _v();
    _(oFR, xGR);
    if (_oz(z, 7, e, s, gg)) {
      xGR.wxVkey = 1;
      var cJR = _mz(z, 'text', ['class', 8, 'style', 1], [], e, s, gg);
      var hKR = _oz(z, 10, e, s, gg);
      _(cJR, hKR);
      _(xGR, cJR);
    }
    var oHR = _v();
    _(oFR, oHR);
    if (_oz(z, 11, e, s, gg)) {
      oHR.wxVkey = 1;
      var oLR = _mz(z, 'view', ['bind:tap', 12, 'class', 1], [], e, s, gg);
      var cMR = _mz(z, 'text', ['class', 14, 'style', 1], [], e, s, gg);
      var oNR = _oz(z, 16, e, s, gg);
      _(cMR, oNR);
      _(oLR, cMR);
      var lOR = _mz(z, 'image', ['class', 17, 'src', 1], [], e, s, gg);
      _(oLR, lOR);
      _(oHR, oLR);
    }
    var fIR = _v();
    _(oFR, fIR);
    if (_oz(z, 19, e, s, gg)) {
      fIR.wxVkey = 1;
      var aPR = _n('view');
      _rz(z, aPR, 'class', 20, e, s, gg);
      var tQR = _oz(z, 21, e, s, gg);
      _(aPR, tQR);
      _(fIR, aPR);
    }
    xGR.wxXCkey = 1;
    oHR.wxXCkey = 1;
    fIR.wxXCkey = 1;
    _(eDR, oFR);
    var bER = _v();
    _(eDR, bER);
    if (_oz(z, 22, e, s, gg)) {
      bER.wxVkey = 1;
      var eRR = _mz(z, 'view', ['class', 23, 'style', 1], [], e, s, gg);
      var bSR = _oz(z, 25, e, s, gg);
      _(eRR, bSR);
      _(bER, eRR);
    }
    bER.wxXCkey = 1;
    _(aBR, eDR);
    var tCR = _v();
    _(aBR, tCR);
    if (_oz(z, 26, e, s, gg)) {
      tCR.wxVkey = 1;
      var oTR = _mz(
        z,
        'jmswitch',
        ['bind:onchecked', 27, 'enable', 1, 'isChecked', 2, 'style', 3],
        [],
        e,
        s,
        gg
      );
      _(tCR, oTR);
    } else {
      tCR.wxVkey = 2;
      var xUR = _mz(z, 'view', ['bind:tap', 31, 'class', 1], [], e, s, gg);
      var oVR = _oz(z, 33, e, s, gg);
      _(xUR, oVR);
      _(tCR, xUR);
    }
    tCR.wxXCkey = 1;
    tCR.wxXCkey = 3;
    _(o0Q, aBR);
    var lAR = _v();
    _(o0Q, lAR);
    if (_oz(z, 34, e, s, gg)) {
      lAR.wxVkey = 1;
      var fWR = _n('view');
      _rz(z, fWR, 'class', 35, e, s, gg);
      _(lAR, fWR);
    }
    lAR.wxXCkey = 1;
    _(r, o0Q);
    return r;
  };
  e_[x[48]] = { f: m48, j: [], i: [], ti: [], ic: [] };
  d_[x[49]] = {};
  var m49 = function (e, s, r, gg) {
    var z = gz$gwx_50();
    var hYR = _n('view');
    _rz(z, hYR, 'class', 0, e, s, gg);
    var oZR = _v();
    _(hYR, oZR);
    var c1R = function (l3R, o2R, a4R, gg) {
      var e6R = _mz(z, 'view', ['catchtap', 3, 'class', 1, 'data-index', 2], [], l3R, o2R, gg);
      var b7R = _oz(z, 6, l3R, o2R, gg);
      _(e6R, b7R);
      _(a4R, e6R);
      return a4R;
    };
    oZR.wxXCkey = 2;
    _2z(z, 1, c1R, e, s, gg, oZR, 'item', 'index', 'navList');
    _(r, hYR);
    return r;
  };
  e_[x[49]] = { f: m49, j: [], i: [], ti: [], ic: [] };
  d_[x[50]] = {};
  var m50 = function (e, s, r, gg) {
    var z = gz$gwx_51();
    var x9R = _mz(
      z,
      'canvas',
      [
        'binderror',
        0,
        'bindtouchend',
        1,
        'bindtouchmove',
        1,
        'bindtouchstart',
        2,
        'disableScroll',
        3,
        'id',
        4,
        'style',
        5,
        'type',
        6,
      ],
      [],
      e,
      s,
      gg
    );
    _(r, x9R);
    return r;
  };
  e_[x[50]] = { f: m50, j: [], i: [], ti: [], ic: [] };
  d_[x[51]] = {};
  var m51 = function (e, s, r, gg) {
    var z = gz$gwx_52();
    var fAS = _n('view');
    _rz(z, fAS, 'class', 0, e, s, gg);
    var cBS = _n('colorpalette');
    _rz(z, cBS, 'bind:selectColor', 1, e, s, gg);
    _(fAS, cBS);
    var hCS = _n('view');
    _rz(z, hCS, 'class', 2, e, s, gg);
    var oDS = _mz(
      z,
      'jmslider',
      ['bind:onchange', 3, 'maxvalue', 1, 'minvalue', 2, 'title', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    _(hCS, oDS);
    _(fAS, hCS);
    _(r, fAS);
    return r;
  };
  e_[x[51]] = { f: m51, j: [], i: [], ti: [], ic: [] };
  d_[x[52]] = {};
  var m52 = function (e, s, r, gg) {
    var z = gz$gwx_53();
    var oFS = _n('view');
    _rz(z, oFS, 'class', 0, e, s, gg);
    var lGS = _mz(z, 'image', ['class', 1, 'src', 1], [], e, s, gg);
    _(oFS, lGS);
    var aHS = _n('view');
    _rz(z, aHS, 'class', 3, e, s, gg);
    var tIS = _n('text');
    _rz(z, tIS, 'class', 4, e, s, gg);
    var eJS = _oz(z, 5, e, s, gg);
    _(tIS, eJS);
    _(aHS, tIS);
    var bKS = _mz(z, 'image', ['bind:tap', 6, 'class', 1, 'src', 2], [], e, s, gg);
    _(aHS, bKS);
    _(oFS, aHS);
    _(r, oFS);
    return r;
  };
  e_[x[52]] = { f: m52, j: [], i: [], ti: [], ic: [] };
  d_[x[53]] = {};
  var m53 = function (e, s, r, gg) {
    var z = gz$gwx_54();
    var xMS = _n('view');
    _rz(z, xMS, 'class', 0, e, s, gg);
    var fOS = _mz(
      z,
      'scroll-view',
      ['class', 1, 'enhanced', 1, 'scrollX', 2, 'showScrollbar', 3],
      [],
      e,
      s,
      gg
    );
    var cPS = _v();
    _(fOS, cPS);
    var hQS = function (cSS, oRS, oTS, gg) {
      var aVS = _n('view');
      _rz(z, aVS, 'class', 7, cSS, oRS, gg);
      var tWS = _mz(
        z,
        'lightmodeitem',
        ['bindtap', 8, 'data-mode', 1, 'on', 2, 'src', 3, 'title', 4],
        [],
        cSS,
        oRS,
        gg
      );
      _(aVS, tWS);
      _(oTS, aVS);
      return oTS;
    };
    cPS.wxXCkey = 4;
    _2z(z, 5, hQS, e, s, gg, cPS, 'item', 'index', '{{item.title}}');
    _(xMS, fOS);
    var oNS = _v();
    _(xMS, oNS);
    if (_oz(z, 13, e, s, gg)) {
      oNS.wxVkey = 1;
      var eXS = _n('view');
      _rz(z, eXS, 'class', 14, e, s, gg);
      var bYS = _mz(
        z,
        'jmslider',
        ['bind:onchange', 15, 'maxvalue', 1, 'minvalue', 2, 'title', 3, 'value', 4],
        [],
        e,
        s,
        gg
      );
      _(eXS, bYS);
      var oZS = _n('view');
      _rz(z, oZS, 'style', 20, e, s, gg);
      _(eXS, oZS);
      var x1S = _mz(
        z,
        'jmslider',
        ['bind:onchange', 21, 'maxvalue', 1, 'minvalue', 2, 'title', 3, 'value', 4],
        [],
        e,
        s,
        gg
      );
      _(eXS, x1S);
      _(oNS, eXS);
    }
    oNS.wxXCkey = 1;
    oNS.wxXCkey = 3;
    _(r, xMS);
    return r;
  };
  e_[x[53]] = { f: m53, j: [], i: [], ti: [], ic: [] };
  d_[x[54]] = {};
  var m54 = function (e, s, r, gg) {
    var z = gz$gwx_55();
    var f3S = _n('view');
    _rz(z, f3S, 'class', 0, e, s, gg);
    var h5S = _mz(
      z,
      'scroll-view',
      ['class', 1, 'enhanced', 1, 'scrollX', 2, 'showScrollbar', 3],
      [],
      e,
      s,
      gg
    );
    var o6S = _v();
    _(h5S, o6S);
    var c7S = function (l9S, o8S, a0S, gg) {
      var eBT = _n('view');
      _rz(z, eBT, 'class', 7, l9S, o8S, gg);
      var bCT = _mz(
        z,
        'lightmodeitem',
        ['bindtap', 8, 'data-mode', 1, 'on', 2, 'src', 3, 'title', 4],
        [],
        l9S,
        o8S,
        gg
      );
      _(eBT, bCT);
      _(a0S, eBT);
      return a0S;
    };
    o6S.wxXCkey = 4;
    _2z(z, 5, c7S, e, s, gg, o6S, 'item', 'index', '{{item.title}}');
    _(f3S, h5S);
    var c4S = _v();
    _(f3S, c4S);
    if (_oz(z, 13, e, s, gg)) {
      c4S.wxVkey = 1;
      var oDT = _n('view');
      _rz(z, oDT, 'class', 14, e, s, gg);
      var xET = _mz(
        z,
        'jmslider',
        ['bind:onchange', 15, 'maxvalue', 1, 'minvalue', 2, 'title', 3, 'value', 4],
        [],
        e,
        s,
        gg
      );
      _(oDT, xET);
      var oFT = _n('view');
      _rz(z, oFT, 'style', 20, e, s, gg);
      _(oDT, oFT);
      var fGT = _mz(
        z,
        'jmslider',
        ['bind:onchange', 21, 'maxvalue', 1, 'minvalue', 2, 'title', 3, 'value', 4],
        [],
        e,
        s,
        gg
      );
      _(oDT, fGT);
      _(c4S, oDT);
    }
    c4S.wxXCkey = 1;
    c4S.wxXCkey = 3;
    _(r, f3S);
    return r;
  };
  e_[x[54]] = { f: m54, j: [], i: [], ti: [], ic: [] };
  d_[x[55]] = {};
  var m55 = function (e, s, r, gg) {
    var z = gz$gwx_56();
    var hIT = _mz(
      z,
      'view',
      [
        'bind:tap',
        0,
        'bind:touchcancel',
        1,
        'bind:touchend',
        1,
        'bind:touchstart',
        2,
        'catch:touchmove',
        3,
        'change:prop',
        4,
        'class',
        5,
        'prop',
        6,
      ],
      [],
      e,
      s,
      gg
    );
    var oJT = _n('view');
    _rz(z, oJT, 'class', 8, e, s, gg);
    var cKT = _n('view');
    _rz(z, cKT, 'class', 9, e, s, gg);
    _(oJT, cKT);
    var oLT = _n('view');
    _rz(z, oLT, 'class', 10, e, s, gg);
    var lMT = _n('view');
    _rz(z, lMT, 'class', 11, e, s, gg);
    var aNT = _n('view');
    _rz(z, aNT, 'class', 12, e, s, gg);
    var tOT = _n('slot');
    _(aNT, tOT);
    _(lMT, aNT);
    _(oLT, lMT);
    _(oJT, oLT);
    _(hIT, oJT);
    _(r, hIT);
    return r;
  };
  e_[x[55]] = { f: m55, j: [], i: [], ti: [], ic: [] };
  d_[x[56]] = {};
  var m56 = function (e, s, r, gg) {
    var z = gz$gwx_57();
    var bQT = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var oRT = _n('view');
    _rz(z, oRT, 'style', 2, e, s, gg);
    _(bQT, oRT);
    var xST = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg);
    var oTT = _v();
    _(xST, oTT);
    if (_oz(z, 5, e, s, gg)) {
      oTT.wxVkey = 1;
      var fUT = _mz(z, 'image', ['bindtap', 6, 'class', 1, 'src', 2], [], e, s, gg);
      _(oTT, fUT);
    }
    var cVT = _mz(z, 'view', ['class', 9, 'style', 1], [], e, s, gg);
    var hWT = _oz(z, 11, e, s, gg);
    _(cVT, hWT);
    _(xST, cVT);
    oTT.wxXCkey = 1;
    _(bQT, xST);
    var oXT = _n('slot');
    _(bQT, oXT);
    _(r, bQT);
    return r;
  };
  e_[x[56]] = { f: m56, j: [], i: [], ti: [], ic: [] };
  d_[x[57]] = {};
  var m57 = function (e, s, r, gg) {
    var z = gz$gwx_58();
    var oZT = _n('view');
    _rz(z, oZT, 'class', 0, e, s, gg);
    var l1T = _n('view');
    _rz(z, l1T, 'class', 1, e, s, gg);
    var a2T = _n('text');
    _rz(z, a2T, 'class', 2, e, s, gg);
    var t3T = _oz(z, 3, e, s, gg);
    _(a2T, t3T);
    _(l1T, a2T);
    _(oZT, l1T);
    var e4T = _n('view');
    _rz(z, e4T, 'style', 4, e, s, gg);
    var b5T = _v();
    _(e4T, b5T);
    var o6T = function (o8T, x7T, f9T, gg) {
      var hAU = _n('view');
      _rz(z, hAU, 'class', 7, o8T, x7T, gg);
      var oBU = _mz(
        z,
        'view',
        ['bind:tap', 8, 'class', 1, 'data-index', 2, 'data-value', 3],
        [],
        o8T,
        x7T,
        gg
      );
      var aFU = _n('text');
      _rz(z, aFU, 'class', 12, o8T, x7T, gg);
      var tGU = _oz(z, 13, o8T, x7T, gg);
      _(aFU, tGU);
      _(oBU, aFU);
      var cCU = _v();
      _(oBU, cCU);
      if (_oz(z, 14, o8T, x7T, gg)) {
        cCU.wxVkey = 1;
        var eHU = _mz(z, 'image', ['class', 15, 'src', 1], [], o8T, x7T, gg);
        _(cCU, eHU);
      }
      var oDU = _v();
      _(oBU, oDU);
      if (_oz(z, 17, o8T, x7T, gg)) {
        oDU.wxVkey = 1;
        var bIU = _mz(z, 'image', ['class', 18, 'src', 1], [], o8T, x7T, gg);
        _(oDU, bIU);
      }
      var lEU = _v();
      _(oBU, lEU);
      if (_oz(z, 20, o8T, x7T, gg)) {
        lEU.wxVkey = 1;
        var oJU = _n('view');
        _rz(z, oJU, 'class', 21, o8T, x7T, gg);
        _(lEU, oJU);
      }
      cCU.wxXCkey = 1;
      oDU.wxXCkey = 1;
      lEU.wxXCkey = 1;
      _(hAU, oBU);
      _(f9T, hAU);
      return f9T;
    };
    b5T.wxXCkey = 2;
    _2z(z, 5, o6T, e, s, gg, b5T, 'item', 'index', 'item');
    _(oZT, e4T);
    var xKU = _n('view');
    _rz(z, xKU, 'class', 22, e, s, gg);
    var oLU = _mz(z, 'button', ['bindtap', 23, 'class', 1], [], e, s, gg);
    var fMU = _oz(z, 25, e, s, gg);
    _(oLU, fMU);
    _(xKU, oLU);
    var cNU = _mz(z, 'button', ['bindtap', 26, 'class', 1, 'style', 2], [], e, s, gg);
    var hOU = _oz(z, 29, e, s, gg);
    _(cNU, hOU);
    _(xKU, cNU);
    _(oZT, xKU);
    _(r, oZT);
    return r;
  };
  e_[x[57]] = { f: m57, j: [], i: [], ti: [], ic: [] };
  d_[x[58]] = {};
  var m58 = function (e, s, r, gg) {
    var z = gz$gwx_59();
    var cQU = _n('view');
    _rz(z, cQU, 'class', 0, e, s, gg);
    var oRU = _n('view');
    _rz(z, oRU, 'class', 1, e, s, gg);
    var lSU = _n('text');
    _rz(z, lSU, 'class', 2, e, s, gg);
    var aTU = _oz(z, 3, e, s, gg);
    _(lSU, aTU);
    _(oRU, lSU);
    _(cQU, oRU);
    var tUU = _n('view');
    _rz(z, tUU, 'style', 4, e, s, gg);
    var eVU = _v();
    _(tUU, eVU);
    var bWU = function (xYU, oXU, oZU, gg) {
      var c2U = _n('view');
      _rz(z, c2U, 'class', 7, xYU, oXU, gg);
      var h3U = _mz(
        z,
        'view',
        ['bind:tap', 8, 'class', 1, 'data-index', 2, 'data-value', 3],
        [],
        xYU,
        oXU,
        gg
      );
      var l7U = _n('text');
      _rz(z, l7U, 'class', 12, xYU, oXU, gg);
      var a8U = _oz(z, 13, xYU, oXU, gg);
      _(l7U, a8U);
      _(h3U, l7U);
      var o4U = _v();
      _(h3U, o4U);
      if (_oz(z, 14, xYU, oXU, gg)) {
        o4U.wxVkey = 1;
        var t9U = _mz(z, 'image', ['class', 15, 'src', 1], [], xYU, oXU, gg);
        _(o4U, t9U);
      }
      var c5U = _v();
      _(h3U, c5U);
      if (_oz(z, 17, xYU, oXU, gg)) {
        c5U.wxVkey = 1;
        var e0U = _mz(z, 'image', ['class', 18, 'src', 1], [], xYU, oXU, gg);
        _(c5U, e0U);
      }
      var o6U = _v();
      _(h3U, o6U);
      if (_oz(z, 20, xYU, oXU, gg)) {
        o6U.wxVkey = 1;
        var bAV = _n('view');
        _rz(z, bAV, 'class', 21, xYU, oXU, gg);
        _(o6U, bAV);
      }
      o4U.wxXCkey = 1;
      c5U.wxXCkey = 1;
      o6U.wxXCkey = 1;
      _(c2U, h3U);
      _(oZU, c2U);
      return oZU;
    };
    eVU.wxXCkey = 2;
    _2z(z, 5, bWU, e, s, gg, eVU, 'item', 'index', 'item');
    _(cQU, tUU);
    var oBV = _n('view');
    _rz(z, oBV, 'class', 22, e, s, gg);
    var xCV = _mz(z, 'button', ['bindtap', 23, 'class', 1], [], e, s, gg);
    var oDV = _oz(z, 25, e, s, gg);
    _(xCV, oDV);
    _(oBV, xCV);
    var fEV = _mz(z, 'button', ['bindtap', 26, 'class', 1, 'style', 2], [], e, s, gg);
    var cFV = _oz(z, 29, e, s, gg);
    _(fEV, cFV);
    _(oBV, fEV);
    _(cQU, oBV);
    _(r, cQU);
    return r;
  };
  e_[x[58]] = { f: m58, j: [], i: [], ti: [], ic: [] };
  d_[x[59]] = {};
  var m59 = function (e, s, r, gg) {
    var z = gz$gwx_60();
    var oHV = _n('view');
    var cIV = _v();
    _(oHV, cIV);
    if (_oz(z, 0, e, s, gg)) {
      cIV.wxVkey = 1;
      var oJV = _n('view');
      _rz(z, oJV, 'class', 1, e, s, gg);
      var lKV = _mz(z, 'image', ['class', 2, 'src', 1], [], e, s, gg);
      _(oJV, lKV);
      var aLV = _n('text');
      _rz(z, aLV, 'class', 4, e, s, gg);
      var tMV = _oz(z, 5, e, s, gg);
      _(aLV, tMV);
      _(oJV, aLV);
      _(cIV, oJV);
    } else {
      cIV.wxVkey = 2;
      var eNV = _n('view');
      _rz(z, eNV, 'class', 6, e, s, gg);
      var bOV = _mz(z, 'image', ['class', 7, 'src', 1], [], e, s, gg);
      _(eNV, bOV);
      var oPV = _n('text');
      _rz(z, oPV, 'class', 9, e, s, gg);
      var xQV = _oz(z, 10, e, s, gg);
      _(oPV, xQV);
      _(eNV, oPV);
      var oRV = _n('text');
      _rz(z, oRV, 'class', 11, e, s, gg);
      var fSV = _oz(z, 12, e, s, gg);
      _(oRV, fSV);
      _(eNV, oRV);
      var cTV = _n('view');
      _rz(z, cTV, 'class', 13, e, s, gg);
      var hUV = _n('text');
      _rz(z, hUV, 'class', 14, e, s, gg);
      var oVV = _oz(z, 15, e, s, gg);
      _(hUV, oVV);
      _(cTV, hUV);
      var cWV = _mz(z, 'text', ['class', 16, 'style', 1], [], e, s, gg);
      var oXV = _oz(z, 18, e, s, gg);
      _(cWV, oXV);
      _(cTV, cWV);
      _(eNV, cTV);
      _(cIV, eNV);
    }
    cIV.wxXCkey = 1;
    _(r, oHV);
    return r;
  };
  e_[x[59]] = { f: m59, j: [], i: [], ti: [], ic: [] };
  d_[x[60]] = {};
  var m60 = function (e, s, r, gg) {
    var z = gz$gwx_61();
    var aZV = _mz(z, 'canvas', ['class', 0, 'id', 1, 'type', 1], [], e, s, gg);
    _(r, aZV);
    return r;
  };
  e_[x[60]] = { f: m60, j: [], i: [], ti: [], ic: [] };
  d_[x[61]] = {};
  var m61 = function (e, s, r, gg) {
    var z = gz$gwx_62();
    var e2V = _n('view');
    _rz(z, e2V, 'class', 0, e, s, gg);
    var b3V = _n('view');
    _rz(z, b3V, 'class', 1, e, s, gg);
    var o4V = _n('text');
    _rz(z, o4V, 'class', 2, e, s, gg);
    var x5V = _oz(z, 3, e, s, gg);
    _(o4V, x5V);
    _(b3V, o4V);
    _(e2V, b3V);
    var o6V = _mz(
      z,
      'picker-view',
      ['bindchange', 4, 'class', 1, 'indicatorStyle', 2, 'maskClass', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    var f7V = _n('picker-view-column');
    var c8V = _v();
    _(f7V, c8V);
    var h9V = function (cAW, o0V, oBW, gg) {
      var aDW = _n('view');
      _rz(z, aDW, 'class', 11, cAW, o0V, gg);
      var tEW = _oz(z, 12, cAW, o0V, gg);
      _(aDW, tEW);
      _(oBW, aDW);
      return oBW;
    };
    c8V.wxXCkey = 2;
    _2z(z, 9, h9V, e, s, gg, c8V, 'item', 'index', 'item');
    _(o6V, f7V);
    _(e2V, o6V);
    var eFW = _n('view');
    _rz(z, eFW, 'class', 13, e, s, gg);
    var bGW = _mz(z, 'button', ['bindtap', 14, 'class', 1], [], e, s, gg);
    var oHW = _oz(z, 16, e, s, gg);
    _(bGW, oHW);
    _(eFW, bGW);
    var xIW = _n('view');
    _rz(z, xIW, 'style', 17, e, s, gg);
    _(eFW, xIW);
    var oJW = _mz(z, 'button', ['bindtap', 18, 'class', 1], [], e, s, gg);
    var fKW = _oz(z, 20, e, s, gg);
    _(oJW, fKW);
    _(eFW, oJW);
    _(e2V, eFW);
    _(r, e2V);
    return r;
  };
  e_[x[61]] = { f: m61, j: [], i: [], ti: [], ic: [] };
  d_[x[62]] = {};
  var m62 = function (e, s, r, gg) {
    var z = gz$gwx_63();
    var hMW = _n('div');
    _rz(z, hMW, 'class', 0, e, s, gg);
    var oNW = _n('text');
    _rz(z, oNW, 'class', 1, e, s, gg);
    var cOW = _oz(z, 2, e, s, gg);
    _(oNW, cOW);
    _(hMW, oNW);
    var oPW = _n('div');
    _rz(z, oPW, 'class', 3, e, s, gg);
    var lQW = _mz(z, 'jmimage', ['bindtap', 4, 'class', 1, 'style', 2, 'url', 3], [], e, s, gg);
    _(oPW, lQW);
    var aRW = _n('div');
    _rz(z, aRW, 'class', 8, e, s, gg);
    var tSW = _n('text');
    _rz(z, tSW, 'class', 9, e, s, gg);
    var eTW = _oz(z, 10, e, s, gg);
    _(tSW, eTW);
    _(aRW, tSW);
    var bUW = _n('text');
    _rz(z, bUW, 'class', 11, e, s, gg);
    var oVW = _oz(z, 12, e, s, gg);
    _(bUW, oVW);
    _(aRW, bUW);
    _(oPW, aRW);
    var xWW = _mz(z, 'jmimage', ['bindtap', 13, 'class', 1, 'style', 2, 'url', 3], [], e, s, gg);
    _(oPW, xWW);
    _(hMW, oPW);
    var oXW = _n('div');
    _rz(z, oXW, 'class', 17, e, s, gg);
    _(hMW, oXW);
    _(r, hMW);
    return r;
  };
  e_[x[62]] = { f: m62, j: [], i: [], ti: [], ic: [] };
  d_[x[63]] = {};
  var m63 = function (e, s, r, gg) {
    var z = gz$gwx_64();
    var cZW = _n('view');
    _rz(z, cZW, 'class', 0, e, s, gg);
    var h1W = _oz(z, 1, e, s, gg);
    _(cZW, h1W);
    _(r, cZW);
    return r;
  };
  e_[x[63]] = { f: m63, j: [], i: [], ti: [], ic: [] };
  d_[x[64]] = {};
  var m64 = function (e, s, r, gg) {
    var z = gz$gwx_65();
    var c3W = _n('view');
    _rz(z, c3W, 'class', 0, e, s, gg);
    var o4W = _n('view');
    _rz(z, o4W, 'class', 1, e, s, gg);
    var l5W = _n('view');
    _rz(z, l5W, 'class', 2, e, s, gg);
    var o0W = _mz(z, 'image', ['class', 3, 'mode', 1, 'src', 2], [], e, s, gg);
    _(l5W, o0W);
    var xAX = _n('view');
    _rz(z, xAX, 'class', 6, e, s, gg);
    var cDX = _mz(z, 'image', ['class', 7, 'src', 1], [], e, s, gg);
    _(xAX, cDX);
    var oBX = _v();
    _(xAX, oBX);
    if (_oz(z, 9, e, s, gg)) {
      oBX.wxVkey = 1;
      var hEX = _n('view');
      _rz(z, hEX, 'class', 10, e, s, gg);
      var oFX = _n('countDownText');
      _rz(z, oFX, 'input', 11, e, s, gg);
      _(hEX, oFX);
      _(oBX, hEX);
    }
    var fCX = _v();
    _(xAX, fCX);
    if (_oz(z, 12, e, s, gg)) {
      fCX.wxVkey = 1;
      var cGX = _mz(z, 'image', ['class', 13, 'src', 1], [], e, s, gg);
      _(fCX, cGX);
    }
    var oHX = _n('text');
    _rz(z, oHX, 'class', 15, e, s, gg);
    var lIX = _oz(z, 16, e, s, gg);
    _(oHX, lIX);
    _(xAX, oHX);
    oBX.wxXCkey = 1;
    oBX.wxXCkey = 3;
    fCX.wxXCkey = 1;
    _(l5W, xAX);
    var a6W = _v();
    _(l5W, a6W);
    if (_oz(z, 17, e, s, gg)) {
      a6W.wxVkey = 1;
      var aJX = _n('text');
      _rz(z, aJX, 'class', 18, e, s, gg);
      var tKX = _oz(z, 19, e, s, gg);
      _(aJX, tKX);
      _(a6W, aJX);
    }
    var t7W = _v();
    _(l5W, t7W);
    if (_oz(z, 20, e, s, gg)) {
      t7W.wxVkey = 1;
      var eLX = _n('view');
      _rz(z, eLX, 'class', 21, e, s, gg);
      _(t7W, eLX);
    }
    var e8W = _v();
    _(l5W, e8W);
    if (_oz(z, 22, e, s, gg)) {
      e8W.wxVkey = 1;
      var bMX = _n('text');
      _rz(z, bMX, 'class', 23, e, s, gg);
      var oNX = _oz(z, 24, e, s, gg);
      _(bMX, oNX);
      _(e8W, bMX);
    }
    var b9W = _v();
    _(l5W, b9W);
    if (_oz(z, 25, e, s, gg)) {
      b9W.wxVkey = 1;
      var xOX = _n('view');
      _rz(z, xOX, 'class', 26, e, s, gg);
      _(b9W, xOX);
    }
    a6W.wxXCkey = 1;
    t7W.wxXCkey = 1;
    e8W.wxXCkey = 1;
    b9W.wxXCkey = 1;
    _(o4W, l5W);
    _(c3W, o4W);
    _(r, c3W);
    return r;
  };
  e_[x[64]] = { f: m64, j: [], i: [], ti: [], ic: [] };
  d_[x[65]] = {};
  var m65 = function (e, s, r, gg) {
    var z = gz$gwx_66();
    var fQX = _n('view');
    _rz(z, fQX, 'class', 0, e, s, gg);
    var cRX = _mz(
      z,
      'swiper',
      [
        'autoplay',
        1,
        'bindchange',
        1,
        'circular',
        2,
        'class',
        3,
        'current',
        4,
        'indicatorActiveColor',
        5,
        'indicatorColor',
        6,
        'indicatorDots',
        7,
        'interval',
        8,
        'nextMargin',
        9,
        'previousMargin',
        10,
      ],
      [],
      e,
      s,
      gg
    );
    var hSX = _v();
    _(cRX, hSX);
    var oTX = function (oVX, cUX, lWX, gg) {
      var tYX = _n('swiper-item');
      _rz(z, tYX, 'class', 14, oVX, cUX, gg);
      var eZX = _mz(z, 'image', ['class', 15, 'mode', 1, 'src', 2], [], oVX, cUX, gg);
      _(tYX, eZX);
      _(lWX, tYX);
      return lWX;
    };
    hSX.wxXCkey = 2;
    _2z(z, 12, oTX, e, s, gg, hSX, 'item', 'index', '');
    _(fQX, cRX);
    var b1X = _n('view');
    _rz(z, b1X, 'class', 18, e, s, gg);
    var o2X = _v();
    _(b1X, o2X);
    var x3X = function (f5X, o4X, c6X, gg) {
      var o8X = _n('view');
      _rz(z, o8X, 'class', 20, f5X, o4X, gg);
      _(c6X, o8X);
      return c6X;
    };
    o2X.wxXCkey = 2;
    _2z(z, 19, x3X, e, s, gg, o2X, 'item', 'index', '');
    _(fQX, b1X);
    _(r, fQX);
    return r;
  };
  e_[x[65]] = { f: m65, j: [], i: [], ti: [], ic: [] };
  d_[x[66]] = {};
  var m66 = function (e, s, r, gg) {
    var z = gz$gwx_67();
    var o0X = _n('view');
    _rz(z, o0X, 'class', 0, e, s, gg);
    var lAY = _n('view');
    _rz(z, lAY, 'class', 1, e, s, gg);
    var aBY = _n('text');
    _rz(z, aBY, 'class', 2, e, s, gg);
    var tCY = _oz(z, 3, e, s, gg);
    _(aBY, tCY);
    _(lAY, aBY);
    _(o0X, lAY);
    var eDY = _mz(
      z,
      'picker-view',
      ['bindchange', 4, 'class', 1, 'indicatorStyle', 2, 'maskClass', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    var bEY = _n('picker-view-column');
    var oFY = _v();
    _(bEY, oFY);
    var xGY = function (fIY, oHY, cJY, gg) {
      var oLY = _n('view');
      _rz(z, oLY, 'class', 11, fIY, oHY, gg);
      var cMY = _oz(z, 12, fIY, oHY, gg);
      _(oLY, cMY);
      _(cJY, oLY);
      return cJY;
    };
    oFY.wxXCkey = 2;
    _2z(z, 9, xGY, e, s, gg, oFY, 'item', 'index', 'item');
    _(eDY, bEY);
    var oNY = _n('picker-view-column');
    var lOY = _v();
    _(oNY, lOY);
    var aPY = function (eRY, tQY, bSY, gg) {
      var xUY = _n('view');
      _rz(z, xUY, 'class', 15, eRY, tQY, gg);
      var oVY = _oz(z, 16, eRY, tQY, gg);
      _(xUY, oVY);
      _(bSY, xUY);
      return bSY;
    };
    lOY.wxXCkey = 2;
    _2z(z, 13, aPY, e, s, gg, lOY, 'item', 'index', 'item');
    _(eDY, oNY);
    _(o0X, eDY);
    var fWY = _mz(z, 'view', ['bindtap', 17, 'class', 1], [], e, s, gg);
    var cXY = _n('text');
    _rz(z, cXY, 'class', 19, e, s, gg);
    var hYY = _oz(z, 20, e, s, gg);
    _(cXY, hYY);
    _(fWY, cXY);
    var oZY = _n('text');
    _rz(z, oZY, 'class', 21, e, s, gg);
    var c1Y = _oz(z, 22, e, s, gg);
    _(oZY, c1Y);
    _(fWY, oZY);
    var o2Y = _mz(z, 'image', ['class', 23, 'src', 1], [], e, s, gg);
    _(fWY, o2Y);
    _(o0X, fWY);
    var l3Y = _n('view');
    _rz(z, l3Y, 'class', 25, e, s, gg);
    var a4Y = _mz(z, 'button', ['bindtap', 26, 'class', 1], [], e, s, gg);
    var t5Y = _oz(z, 28, e, s, gg);
    _(a4Y, t5Y);
    _(l3Y, a4Y);
    var e6Y = _n('view');
    _rz(z, e6Y, 'style', 29, e, s, gg);
    _(l3Y, e6Y);
    var b7Y = _mz(z, 'button', ['bindtap', 30, 'class', 1], [], e, s, gg);
    var o8Y = _oz(z, 32, e, s, gg);
    _(b7Y, o8Y);
    _(l3Y, b7Y);
    _(o0X, l3Y);
    _(r, o0X);
    return r;
  };
  e_[x[66]] = { f: m66, j: [], i: [], ti: [], ic: [] };
  d_[x[67]] = {};
  var m67 = function (e, s, r, gg) {
    var z = gz$gwx_68();
    var o0Y = _n('view');
    _rz(z, o0Y, 'class', 0, e, s, gg);
    var fAZ = _mz(z, 'image', ['class', 1, 'mode', 1, 'src', 2], [], e, s, gg);
    _(o0Y, fAZ);
    var cBZ = _n('view');
    _rz(z, cBZ, 'style', 4, e, s, gg);
    _(o0Y, cBZ);
    var hCZ = _n('view');
    _rz(z, hCZ, 'class', 5, e, s, gg);
    var cEZ = _mz(z, 'view', ['animation', 6, 'class', 1], [], e, s, gg);
    var oFZ = _mz(z, 'image', ['class', 8, 'src', 1], [], e, s, gg);
    _(cEZ, oFZ);
    var lGZ = _n('image');
    _rz(z, lGZ, 'src', 10, e, s, gg);
    _(cEZ, lGZ);
    _(hCZ, cEZ);
    var aHZ = _mz(
      z,
      'jmtemp',
      ['allTemp', 11, 'bind:onstep', 1, 'bind:ontouch', 2, 'class', 3, 'enable', 4, 'step', 5],
      [],
      e,
      s,
      gg
    );
    _(hCZ, aHZ);
    var tIZ = _n('view');
    _rz(z, tIZ, 'class', 17, e, s, gg);
    var eJZ = _n('text');
    _rz(z, eJZ, 'class', 18, e, s, gg);
    var bKZ = _oz(z, 19, e, s, gg);
    _(eJZ, bKZ);
    _(tIZ, eJZ);
    var oLZ = _n('text');
    _rz(z, oLZ, 'class', 20, e, s, gg);
    var xMZ = _oz(z, 21, e, s, gg);
    _(oLZ, xMZ);
    _(tIZ, oLZ);
    _(hCZ, tIZ);
    var oDZ = _v();
    _(hCZ, oDZ);
    if (_oz(z, 22, e, s, gg)) {
      oDZ.wxVkey = 1;
      var oNZ = _mz(z, 'view', ['bind:tap', 23, 'class', 1], [], e, s, gg);
      var fOZ = _mz(z, 'image', ['class', 25, 'src', 1], [], e, s, gg);
      _(oNZ, fOZ);
      var cPZ = _n('text');
      _rz(z, cPZ, 'class', 27, e, s, gg);
      var hQZ = _oz(z, 28, e, s, gg);
      _(cPZ, hQZ);
      _(oNZ, cPZ);
      var oRZ = _mz(z, 'image', ['class', 29, 'src', 1], [], e, s, gg);
      _(oNZ, oRZ);
      _(oDZ, oNZ);
    }
    oDZ.wxXCkey = 1;
    _(o0Y, hCZ);
    _(r, o0Y);
    return r;
  };
  e_[x[67]] = { f: m67, j: [], i: [], ti: [], ic: [] };
  d_[x[68]] = {};
  var m68 = function (e, s, r, gg) {
    var z = gz$gwx_69();
    var oTZ = _n('view');
    _rz(z, oTZ, 'class', 0, e, s, gg);
    var lUZ = _n('view');
    _rz(z, lUZ, 'class', 1, e, s, gg);
    var tWZ = _mz(z, 'jmimage', ['class', 2, 'url', 1], [], e, s, gg);
    _(lUZ, tWZ);
    var eXZ = _n('view');
    _rz(z, eXZ, 'class', 4, e, s, gg);
    var bYZ = _n('text');
    _rz(z, bYZ, 'class', 5, e, s, gg);
    _(eXZ, bYZ);
    var oZZ = _mz(z, 'jmimage', ['class', 6, 'url', 1], [], e, s, gg);
    _(eXZ, oZZ);
    var x1Z = _mz(z, 'view', ['class', 8, 'style', 1], [], e, s, gg);
    var o2Z = _mz(z, 'jmimage', ['class', 10, 'url', 1], [], e, s, gg);
    _(x1Z, o2Z);
    var f3Z = _n('text');
    _rz(z, f3Z, 'class', 12, e, s, gg);
    var c4Z = _oz(z, 13, e, s, gg);
    _(f3Z, c4Z);
    _(x1Z, f3Z);
    _(eXZ, x1Z);
    _(lUZ, eXZ);
    var aVZ = _v();
    _(lUZ, aVZ);
    if (_oz(z, 14, e, s, gg)) {
      aVZ.wxVkey = 1;
      var h5Z = _mz(z, 'view', ['bind:tap', 15, 'class', 1], [], e, s, gg);
      var o6Z = _mz(z, 'jmimage', ['class', 17, 'url', 1], [], e, s, gg);
      _(h5Z, o6Z);
      var c7Z = _n('text');
      _rz(z, c7Z, 'class', 19, e, s, gg);
      var o8Z = _oz(z, 20, e, s, gg);
      _(c7Z, o8Z);
      _(h5Z, c7Z);
      _(aVZ, h5Z);
    }
    var l9Z = _mz(z, 'Swiper', ['class', 21, 'imgUrls', 1], [], e, s, gg);
    _(lUZ, l9Z);
    aVZ.wxXCkey = 1;
    aVZ.wxXCkey = 3;
    _(oTZ, lUZ);
    _(r, oTZ);
    return r;
  };
  e_[x[68]] = { f: m68, j: [], i: [], ti: [], ic: [] };
  d_[x[69]] = {};
  var m69 = function (e, s, r, gg) {
    var z = gz$gwx_70();
    var tA1 = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var bC1 = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
    _(tA1, bC1);
    var oD1 = _n('view');
    _rz(z, oD1, 'class', 5, e, s, gg);
    var xE1 = _n('view');
    _rz(z, xE1, 'class', 6, e, s, gg);
    var cH1 = _n('text');
    _rz(z, cH1, 'class', 7, e, s, gg);
    var hI1 = _oz(z, 8, e, s, gg);
    _(cH1, hI1);
    _(xE1, cH1);
    var oF1 = _v();
    _(xE1, oF1);
    if (_oz(z, 9, e, s, gg)) {
      oF1.wxVkey = 1;
      var oJ1 = _n('text');
      _rz(z, oJ1, 'class', 10, e, s, gg);
      var cK1 = _oz(z, 11, e, s, gg);
      _(oJ1, cK1);
      _(oF1, oJ1);
    }
    var fG1 = _v();
    _(xE1, fG1);
    if (_oz(z, 12, e, s, gg)) {
      fG1.wxVkey = 1;
      var oL1 = _n('text');
      _rz(z, oL1, 'class', 13, e, s, gg);
      var lM1 = _oz(z, 14, e, s, gg);
      _(oL1, lM1);
      _(fG1, oL1);
    }
    oF1.wxXCkey = 1;
    fG1.wxXCkey = 1;
    _(oD1, xE1);
    var aN1 = _n('text');
    _rz(z, aN1, 'class', 15, e, s, gg);
    var tO1 = _oz(z, 16, e, s, gg);
    _(aN1, tO1);
    _(oD1, aN1);
    _(tA1, oD1);
    var eB1 = _v();
    _(tA1, eB1);
    if (_oz(z, 17, e, s, gg)) {
      eB1.wxVkey = 1;
      var eP1 = _mz(z, 'text', ['bindtap', 18, 'class', 1], [], e, s, gg);
      var bQ1 = _oz(z, 20, e, s, gg);
      _(eP1, bQ1);
      _(eB1, eP1);
    } else {
      eB1.wxVkey = 2;
      var oR1 = _mz(z, 'image', ['class', 21, 'src', 1], [], e, s, gg);
      _(eB1, oR1);
    }
    eB1.wxXCkey = 1;
    _(r, tA1);
    return r;
  };
  e_[x[69]] = { f: m69, j: [], i: [], ti: [], ic: [] };
  d_[x[70]] = {};
  var m70 = function (e, s, r, gg) {
    var z = gz$gwx_71();
    var oT1 = _v();
    _(r, oT1);
    if (_oz(z, 0, e, s, gg)) {
      oT1.wxVkey = 1;
      var fU1 = _mz(z, 'view', ['bind:tap', 1, 'class', 1], [], e, s, gg);
      var hW1 = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
      _(fU1, hW1);
      var oX1 = _n('text');
      _rz(z, oX1, 'class', 5, e, s, gg);
      var cY1 = _oz(z, 6, e, s, gg);
      _(oX1, cY1);
      _(fU1, oX1);
      var cV1 = _v();
      _(fU1, cV1);
      if (_oz(z, 7, e, s, gg)) {
        cV1.wxVkey = 1;
        var oZ1 = _mz(z, 'image', ['class', 8, 'src', 1], [], e, s, gg);
        _(cV1, oZ1);
      }
      cV1.wxXCkey = 1;
      _(oT1, fU1);
    }
    oT1.wxXCkey = 1;
    return r;
  };
  e_[x[70]] = { f: m70, j: [], i: [], ti: [], ic: [] };
  d_[x[71]] = {};
  var m71 = function (e, s, r, gg) {
    var z = gz$gwx_72();
    var a21 = _n('view');
    _rz(z, a21, 'class', 0, e, s, gg);
    var e41 = _mz(z, 'view', ['bindtap', 1, 'class', 1], [], e, s, gg);
    var b51 = _n('text');
    _rz(z, b51, 'class', 3, e, s, gg);
    var o61 = _oz(z, 4, e, s, gg);
    _(b51, o61);
    _(e41, b51);
    var x71 = _n('view');
    _rz(z, x71, 'class', 5, e, s, gg);
    var o81 = _n('text');
    _rz(z, o81, 'class', 6, e, s, gg);
    var f91 = _oz(z, 7, e, s, gg);
    _(o81, f91);
    _(x71, o81);
    var c01 = _mz(z, 'image', ['class', 8, 'mode', 1, 'src', 2], [], e, s, gg);
    _(x71, c01);
    _(e41, x71);
    _(a21, e41);
    var t31 = _v();
    _(a21, t31);
    if (_oz(z, 11, e, s, gg)) {
      t31.wxVkey = 1;
      var hA2 = _n('view');
      _rz(z, hA2, 'class', 12, e, s, gg);
      var oB2 = _mz(
        z,
        'JSwitch',
        ['bind:onchecked', 13, 'enable', 1, 'isChecked', 2],
        [],
        e,
        s,
        gg
      );
      _(hA2, oB2);
      _(t31, hA2);
    } else {
      t31.wxVkey = 2;
      var cC2 = _mz(z, 'view', ['catchtap', 16, 'class', 1], [], e, s, gg);
      var oD2 = _n('view');
      _rz(z, oD2, 'class', 18, e, s, gg);
      var lE2 = _n('view');
      _rz(z, lE2, 'class', 19, e, s, gg);
      _(oD2, lE2);
      var aF2 = _n('view');
      _rz(z, aF2, 'class', 20, e, s, gg);
      _(oD2, aF2);
      var tG2 = _n('view');
      _rz(z, tG2, 'class', 21, e, s, gg);
      var eH2 = _n('view');
      _rz(z, eH2, 'class', 22, e, s, gg);
      _(tG2, eH2);
      var bI2 = _n('view');
      _rz(z, bI2, 'class', 23, e, s, gg);
      _(tG2, bI2);
      var oJ2 = _n('view');
      _rz(z, oJ2, 'class', 24, e, s, gg);
      _(tG2, oJ2);
      _(oD2, tG2);
      _(cC2, oD2);
      _(t31, cC2);
    }
    t31.wxXCkey = 1;
    t31.wxXCkey = 3;
    _(r, a21);
    return r;
  };
  e_[x[71]] = { f: m71, j: [], i: [], ti: [], ic: [] };
  d_[x[72]] = {};
  var m72 = function (e, s, r, gg) {
    var z = gz$gwx_73();
    var oL2 = _n('view');
    _rz(z, oL2, 'class', 0, e, s, gg);
    var fM2 = _mz(
      z,
      'JNavbar',
      [
        'backscan',
        1,
        'bind:onBackScan',
        1,
        'scrolltop',
        2,
        'title',
        3,
        'titleInCenter',
        4,
        'withback',
        5,
      ],
      [],
      e,
      s,
      gg
    );
    _(oL2, fM2);
    var cN2 = _n('view');
    _rz(z, cN2, 'class', 7, e, s, gg);
    var hO2 = _v();
    _(cN2, hO2);
    if (_oz(z, 8, e, s, gg)) {
      hO2.wxVkey = 1;
      var cQ2 = _mz(z, 'JImage', ['class', 9, 'style', 1, 'url', 2], [], e, s, gg);
      _(hO2, cQ2);
    }
    var oR2 = _n('view');
    _rz(z, oR2, 'class', 12, e, s, gg);
    var lS2 = _n('slot');
    _rz(z, lS2, 'name', 13, e, s, gg);
    _(oR2, lS2);
    _(cN2, oR2);
    var oP2 = _v();
    _(cN2, oP2);
    if (_oz(z, 14, e, s, gg)) {
      oP2.wxVkey = 1;
      var aT2 = _mz(z, 'JImage', ['class', 15, 'url', 1], [], e, s, gg);
      _(oP2, aT2);
    }
    var tU2 = _mz(
      z,
      'scroll-view',
      ['scrollY', -1, 'bindscroll', 17, 'class', 1, 'enhanced', 2, 'showScrollbar', 3, 'style', 4],
      [],
      e,
      s,
      gg
    );
    var eV2 = _n('view');
    _rz(z, eV2, 'class', 22, e, s, gg);
    var bW2 = _n('slot');
    _(eV2, bW2);
    _(tU2, eV2);
    _(cN2, tU2);
    hO2.wxXCkey = 1;
    hO2.wxXCkey = 3;
    oP2.wxXCkey = 1;
    oP2.wxXCkey = 3;
    _(oL2, cN2);
    var oX2 = _n('view');
    _rz(z, oX2, 'class', 23, e, s, gg);
    var xY2 = _n('slot');
    _rz(z, xY2, 'name', 24, e, s, gg);
    _(oX2, xY2);
    _(oL2, oX2);
    var oZ2 = _mz(
      z,
      'JBottomDialog',
      ['bind:customEventHandler', 25, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var f12 = _mz(
      z,
      'JBleConnect',
      [
        'bind:onclickcancel',
        28,
        'bind:onclickreconnect',
        1,
        'cancleText',
        2,
        'errMsg',
        3,
        'state',
        4,
      ],
      [],
      e,
      s,
      gg
    );
    _(oZ2, f12);
    _(oL2, oZ2);
    _(r, oL2);
    return r;
  };
  e_[x[72]] = { f: m72, j: [], i: [], ti: [], ic: [] };
  d_[x[73]] = {};
  var m73 = function (e, s, r, gg) {
    var z = gz$gwx_74();
    var h32 = _n('view');
    _rz(z, h32, 'class', 0, e, s, gg);
    var o42 = _v();
    _(h32, o42);
    if (_oz(z, 1, e, s, gg)) {
      o42.wxVkey = 1;
      var l72 = _n('view');
      _rz(z, l72, 'class', 2, e, s, gg);
      var a82 = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
      _(l72, a82);
      var t92 = _n('text');
      _rz(z, t92, 'class', 5, e, s, gg);
      var e02 = _oz(z, 6, e, s, gg);
      _(t92, e02);
      _(l72, t92);
      _(o42, l72);
    }
    var c52 = _v();
    _(h32, c52);
    if (_oz(z, 7, e, s, gg)) {
      c52.wxVkey = 1;
      var bA3 = _n('view');
      _rz(z, bA3, 'class', 8, e, s, gg);
      var oB3 = _mz(z, 'image', ['class', 9, 'src', 1], [], e, s, gg);
      _(bA3, oB3);
      var xC3 = _n('text');
      _rz(z, xC3, 'class', 11, e, s, gg);
      var oD3 = _oz(z, 12, e, s, gg);
      _(xC3, oD3);
      _(bA3, xC3);
      _(c52, bA3);
    }
    var o62 = _v();
    _(h32, o62);
    if (_oz(z, 13, e, s, gg)) {
      o62.wxVkey = 1;
      var fE3 = _n('view');
      _rz(z, fE3, 'class', 14, e, s, gg);
      var oJ3 = _n('text');
      _rz(z, oJ3, 'class', 15, e, s, gg);
      var lK3 = _oz(z, 16, e, s, gg);
      _(oJ3, lK3);
      _(fE3, oJ3);
      var cF3 = _v();
      _(fE3, cF3);
      if (_oz(z, 17, e, s, gg)) {
        cF3.wxVkey = 1;
        var aL3 = _n('text');
        _rz(z, aL3, 'class', 18, e, s, gg);
        var tM3 = _oz(z, 19, e, s, gg);
        _(aL3, tM3);
        _(cF3, aL3);
      }
      var hG3 = _v();
      _(fE3, hG3);
      if (_oz(z, 20, e, s, gg)) {
        hG3.wxVkey = 1;
        var eN3 = _n('text');
        _rz(z, eN3, 'class', 21, e, s, gg);
        var bO3 = _oz(z, 22, e, s, gg);
        _(eN3, bO3);
        _(hG3, eN3);
      }
      var oH3 = _v();
      _(fE3, oH3);
      if (_oz(z, 23, e, s, gg)) {
        oH3.wxVkey = 1;
        var oP3 = _n('text');
        _rz(z, oP3, 'class', 24, e, s, gg);
        var xQ3 = _oz(z, 25, e, s, gg);
        _(oP3, xQ3);
        _(oH3, oP3);
      }
      var cI3 = _v();
      _(fE3, cI3);
      if (_oz(z, 26, e, s, gg)) {
        cI3.wxVkey = 1;
        var oR3 = _n('text');
        _rz(z, oR3, 'class', 27, e, s, gg);
        var fS3 = _oz(z, 28, e, s, gg);
        _(oR3, fS3);
        _(cI3, oR3);
      }
      var cT3 = _mz(z, 'button', ['bindtap', 29, 'class', 1, 'style', 2], [], e, s, gg);
      var hU3 = _oz(z, 32, e, s, gg);
      _(cT3, hU3);
      _(fE3, cT3);
      var oV3 = _mz(z, 'button', ['bindtap', 33, 'class', 1, 'style', 2], [], e, s, gg);
      var cW3 = _oz(z, 36, e, s, gg);
      _(oV3, cW3);
      _(fE3, oV3);
      cF3.wxXCkey = 1;
      hG3.wxXCkey = 1;
      oH3.wxXCkey = 1;
      cI3.wxXCkey = 1;
      _(o62, fE3);
    }
    o42.wxXCkey = 1;
    c52.wxXCkey = 1;
    o62.wxXCkey = 1;
    _(r, h32);
    return r;
  };
  e_[x[73]] = { f: m73, j: [], i: [], ti: [], ic: [] };
  d_[x[74]] = {};
  var m74 = function (e, s, r, gg) {
    var z = gz$gwx_75();
    var lY3 = _mz(z, 'view', ['bind:tap', 0, 'class', 1], [], e, s, gg);
    _(r, lY3);
    var aZ3 = _n('view');
    _rz(z, aZ3, 'class', 2, e, s, gg);
    var t13 = _n('view');
    _rz(z, t13, 'class', 3, e, s, gg);
    var e23 = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4], [], e, s, gg);
    var b33 = _n('slot');
    _(e23, b33);
    _(t13, e23);
    _(aZ3, t13);
    _(r, aZ3);
    return r;
  };
  e_[x[74]] = { f: m74, j: [], i: [], ti: [], ic: [] };
  d_[x[75]] = {};
  var m75 = function (e, s, r, gg) {
    var z = gz$gwx_76();
    var x53 = _n('view');
    _rz(z, x53, 'class', 0, e, s, gg);
    var o63 = _n('view');
    _rz(z, o63, 'class', 1, e, s, gg);
    _(x53, o63);
    var f73 = _mz(z, 'view', ['class', 2, 'style', 1], [], e, s, gg);
    var c83 = _n('view');
    _rz(z, c83, 'class', 4, e, s, gg);
    _(f73, c83);
    var h93 = _n('view');
    _rz(z, h93, 'class', 5, e, s, gg);
    var cA4 = _mz(z, 'image', ['bind:tap', 6, 'class', 1, 'src', 2], [], e, s, gg);
    _(h93, cA4);
    var o03 = _v();
    _(h93, o03);
    if (_oz(z, 9, e, s, gg)) {
      o03.wxVkey = 1;
      var oB4 = _n('view');
      _rz(z, oB4, 'class', 10, e, s, gg);
      var lC4 = _oz(z, 11, e, s, gg);
      _(oB4, lC4);
      _(o03, oB4);
    }
    o03.wxXCkey = 1;
    _(f73, h93);
    var aD4 = _mz(z, 'view', ['bind:tap', 12, 'class', 1], [], e, s, gg);
    _(f73, aD4);
    _(x53, f73);
    var tE4 = _mz(z, 'view', ['class', 14, 'style', 1], [], e, s, gg);
    _(x53, tE4);
    _(r, x53);
    return r;
  };
  e_[x[75]] = { f: m75, j: [], i: [], ti: [], ic: [] };
  d_[x[76]] = {};
  var m76 = function (e, s, r, gg) {
    var z = gz$gwx_77();
    var bG4 = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var oH4 = _v();
    _(bG4, oH4);
    if (_oz(z, 3, e, s, gg)) {
      oH4.wxVkey = 1;
      var xI4 = _mz(z, 'image', ['class', 4, 'src', 1], [], e, s, gg);
      _(oH4, xI4);
      var oJ4 = _n('view');
      _rz(z, oJ4, 'class', 6, e, s, gg);
      var cL4 = _n('text');
      _rz(z, cL4, 'class', 7, e, s, gg);
      var hM4 = _oz(z, 8, e, s, gg);
      _(cL4, hM4);
      _(oJ4, cL4);
      var fK4 = _v();
      _(oJ4, fK4);
      if (_oz(z, 9, e, s, gg)) {
        fK4.wxVkey = 1;
        var oN4 = _n('text');
        _rz(z, oN4, 'class', 10, e, s, gg);
        var cO4 = _oz(z, 11, e, s, gg);
        _(oN4, cO4);
        _(fK4, oN4);
      }
      fK4.wxXCkey = 1;
      _(oH4, oJ4);
    } else {
      oH4.wxVkey = 2;
      var oP4 = _mz(z, 'view', ['animation', 12, 'class', 1, 'style', 2], [], e, s, gg);
      var lQ4 = _mz(z, 'image', ['class', 15, 'src', 1], [], e, s, gg);
      _(oP4, lQ4);
      _(oH4, oP4);
      var aR4 = _n('view');
      _rz(z, aR4, 'class', 17, e, s, gg);
      var eT4 = _n('text');
      _rz(z, eT4, 'class', 18, e, s, gg);
      var bU4 = _oz(z, 19, e, s, gg);
      _(eT4, bU4);
      _(aR4, eT4);
      var tS4 = _v();
      _(aR4, tS4);
      if (_oz(z, 20, e, s, gg)) {
        tS4.wxVkey = 1;
        var oV4 = _n('text');
        _rz(z, oV4, 'class', 21, e, s, gg);
        var xW4 = _oz(z, 22, e, s, gg);
        _(oV4, xW4);
        _(tS4, oV4);
      }
      tS4.wxXCkey = 1;
      _(oH4, aR4);
    }
    oH4.wxXCkey = 1;
    _(r, bG4);
    return r;
  };
  e_[x[76]] = { f: m76, j: [], i: [], ti: [], ic: [] };
  d_[x[77]] = {};
  var m77 = function (e, s, r, gg) {
    var z = gz$gwx_78();
    var fY4 = _v();
    _(r, fY4);
    if (_oz(z, 0, e, s, gg)) {
      fY4.wxVkey = 1;
      var cZ4 = _mz(z, 'view', ['bindtap', 1, 'class', 1, 'style', 2], [], e, s, gg);
      var h14 = _mz(z, 'view', ['animation', 4, 'class', 1, 'style', 2], [], e, s, gg);
      var o24 = _mz(z, 'image', ['class', 7, 'src', 1], [], e, s, gg);
      _(h14, o24);
      _(cZ4, h14);
      var c34 = _n('text');
      _rz(z, c34, 'class', 9, e, s, gg);
      var o44 = _oz(z, 10, e, s, gg);
      _(c34, o44);
      _(cZ4, c34);
      _(fY4, cZ4);
    } else {
      fY4.wxVkey = 2;
      var l54 = _mz(z, 'view', ['bindtap', 11, 'class', 1, 'style', 2], [], e, s, gg);
      var a64 = _mz(z, 'view', ['animation', 14, 'class', 1, 'style', 2], [], e, s, gg);
      var t74 = _mz(z, 'image', ['class', 17, 'src', 1], [], e, s, gg);
      _(a64, t74);
      _(l54, a64);
      var e84 = _n('text');
      _rz(z, e84, 'class', 19, e, s, gg);
      var b94 = _oz(z, 20, e, s, gg);
      _(e84, b94);
      _(l54, e84);
      _(fY4, l54);
    }
    fY4.wxXCkey = 1;
    return r;
  };
  e_[x[77]] = { f: m77, j: [], i: [], ti: [], ic: [] };
  d_[x[78]] = {};
  var m78 = function (e, s, r, gg) {
    var z = gz$gwx_79();
    var xA5 = _n('view');
    _rz(z, xA5, 'class', 0, e, s, gg);
    var oB5 = _mz(z, 'view', ['class', 1, 'style', 1], [], e, s, gg);
    var fC5 = _n('slot');
    _(oB5, fC5);
    _(xA5, oB5);
    var cD5 = _n('slot');
    _rz(z, cD5, 'name', 3, e, s, gg);
    _(xA5, cD5);
    _(r, xA5);
    return r;
  };
  e_[x[78]] = { f: m78, j: [], i: [], ti: [], ic: [] };
  d_[x[79]] = {};
  var m79 = function (e, s, r, gg) {
    var z = gz$gwx_80();
    var oF5 = _mz(z, 'view', ['bindtap', 0, 'class', 1], [], e, s, gg);
    var cG5 = _mz(z, 'view', ['catchtap', 2, 'class', 1], [], e, s, gg);
    var oH5 = _n('view');
    _rz(z, oH5, 'class', 4, e, s, gg);
    var lI5 = _n('slot');
    _(oH5, lI5);
    _(cG5, oH5);
    _(oF5, cG5);
    _(r, oF5);
    return r;
  };
  e_[x[79]] = { f: m79, j: [], i: [], ti: [], ic: [] };
  d_[x[80]] = {};
  var m80 = function (e, s, r, gg) {
    var z = gz$gwx_81();
    var tK5 = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var eL5 = _n('view');
    _rz(z, eL5, 'class', 2, e, s, gg);
    var bM5 = _v();
    _(eL5, bM5);
    if (_oz(z, 3, e, s, gg)) {
      bM5.wxVkey = 1;
      var oN5 = _mz(z, 'image', ['bindtap', 4, 'class', 1, 'src', 2], [], e, s, gg);
      _(bM5, oN5);
    }
    var xO5 = _n('text');
    _rz(z, xO5, 'class', 7, e, s, gg);
    var oP5 = _oz(z, 8, e, s, gg);
    _(xO5, oP5);
    _(eL5, xO5);
    var fQ5 = _n('view');
    _rz(z, fQ5, 'class', 9, e, s, gg);
    var cR5 = _n('slot');
    _rz(z, cR5, 'name', 10, e, s, gg);
    _(fQ5, cR5);
    _(eL5, fQ5);
    bM5.wxXCkey = 1;
    _(tK5, eL5);
    var hS5 = _n('view');
    _rz(z, hS5, 'style', 11, e, s, gg);
    var oT5 = _n('slot');
    _(hS5, oT5);
    _(tK5, hS5);
    var cU5 = _n('view');
    _rz(z, cU5, 'class', 12, e, s, gg);
    var oV5 = _v();
    _(cU5, oV5);
    if (_oz(z, 13, e, s, gg)) {
      oV5.wxVkey = 1;
      var tY5 = _mz(z, 'button', ['bindtap', 14, 'class', 1], [], e, s, gg);
      var eZ5 = _oz(z, 16, e, s, gg);
      _(tY5, eZ5);
      _(oV5, tY5);
    }
    var lW5 = _v();
    _(cU5, lW5);
    if (_oz(z, 17, e, s, gg)) {
      lW5.wxVkey = 1;
      var b15 = _n('view');
      _rz(z, b15, 'style', 18, e, s, gg);
      _(lW5, b15);
    }
    var aX5 = _v();
    _(cU5, aX5);
    if (_oz(z, 19, e, s, gg)) {
      aX5.wxVkey = 1;
      var o25 = _mz(z, 'button', ['bindtap', 20, 'class', 1], [], e, s, gg);
      var x35 = _oz(z, 22, e, s, gg);
      _(o25, x35);
      _(aX5, o25);
    }
    oV5.wxXCkey = 1;
    lW5.wxXCkey = 1;
    aX5.wxXCkey = 1;
    _(tK5, cU5);
    var o45 = _n('slot');
    _rz(z, o45, 'name', 23, e, s, gg);
    _(tK5, o45);
    _(r, tK5);
    return r;
  };
  e_[x[80]] = { f: m80, j: [], i: [], ti: [], ic: [] };
  d_[x[81]] = {};
  var m81 = function (e, s, r, gg) {
    var z = gz$gwx_82();
    var c65 = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var h75 = _n('view');
    var o85 = _mz(z, 'text', ['class', 3, 'style', 1], [], e, s, gg);
    var c95 = _oz(z, 5, e, s, gg);
    _(o85, c95);
    _(h75, o85);
    var o05 = _mz(z, 'text', ['class', 6, 'style', 1], [], e, s, gg);
    var lA6 = _oz(z, 8, e, s, gg);
    _(o05, lA6);
    _(h75, o05);
    _(c65, h75);
    var aB6 = _mz(z, 'text', ['class', 9, 'style', 1], [], e, s, gg);
    var tC6 = _oz(z, 11, e, s, gg);
    _(aB6, tC6);
    _(c65, aB6);
    _(r, c65);
    return r;
  };
  e_[x[81]] = { f: m81, j: [], i: [], ti: [], ic: [] };
  d_[x[82]] = {};
  var m82 = function (e, s, r, gg) {
    var z = gz$gwx_83();
    var bE6 = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var oF6 = _n('view');
    var xG6 = _mz(z, 'text', ['class', 3, 'style', 1], [], e, s, gg);
    var oH6 = _oz(z, 5, e, s, gg);
    _(xG6, oH6);
    _(oF6, xG6);
    var fI6 = _mz(z, 'text', ['class', 6, 'style', 1], [], e, s, gg);
    var cJ6 = _oz(z, 8, e, s, gg);
    _(fI6, cJ6);
    _(oF6, fI6);
    _(bE6, oF6);
    var hK6 = _mz(z, 'text', ['class', 9, 'style', 1], [], e, s, gg);
    var oL6 = _oz(z, 11, e, s, gg);
    _(hK6, oL6);
    _(bE6, hK6);
    _(r, bE6);
    return r;
  };
  e_[x[82]] = { f: m82, j: [], i: [], ti: [], ic: [] };
  d_[x[83]] = {};
  var m83 = function (e, s, r, gg) {
    var z = gz$gwx_84();
    var oN6 = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    _(r, oN6);
    return r;
  };
  e_[x[83]] = { f: m83, j: [], i: [], ti: [], ic: [] };
  d_[x[84]] = {};
  var m84 = function (e, s, r, gg) {
    var z = gz$gwx_85();
    var aP6 = _v();
    _(r, aP6);
    if (_oz(z, 0, e, s, gg)) {
      aP6.wxVkey = 1;
      var tQ6 = _mz(z, 'view', ['bind:tap', 1, 'class', 1], [], e, s, gg);
      var eR6 = _mz(z, 'image', ['class', 3, 'src', 1], [], e, s, gg);
      _(tQ6, eR6);
      var bS6 = _n('text');
      _rz(z, bS6, 'class', 5, e, s, gg);
      var oT6 = _oz(z, 6, e, s, gg);
      _(bS6, oT6);
      _(tQ6, bS6);
      var xU6 = _mz(z, 'image', ['class', 7, 'src', 1], [], e, s, gg);
      _(tQ6, xU6);
      _(aP6, tQ6);
    }
    aP6.wxXCkey = 1;
    return r;
  };
  e_[x[84]] = { f: m84, j: [], i: [], ti: [], ic: [] };
  d_[x[85]] = {};
  var m85 = function (e, s, r, gg) {
    var z = gz$gwx_86();
    var fW6 = _n('view');
    _rz(z, fW6, 'class', 0, e, s, gg);
    var cX6 = _n('slot');
    _(fW6, cX6);
    _(r, fW6);
    return r;
  };
  e_[x[85]] = { f: m85, j: [], i: [], ti: [], ic: [] };
  d_[x[86]] = {};
  var m86 = function (e, s, r, gg) {
    var z = gz$gwx_87();
    var oZ6 = _mz(z, 'image', ['class', 0, 'mode', 1, 'src', 1], [], e, s, gg);
    _(r, oZ6);
    return r;
  };
  e_[x[86]] = { f: m86, j: [], i: [], ti: [], ic: [] };
  d_[x[87]] = {};
  var m87 = function (e, s, r, gg) {
    var z = gz$gwx_88();
    var o26 = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var l36 = _mz(z, 'view', ['animation', 3, 'class', 1, 'style', 2], [], e, s, gg);
    var a46 = _mz(z, 'image', ['class', 6, 'src', 1], [], e, s, gg);
    _(l36, a46);
    _(o26, l36);
    var t56 = _n('div');
    _rz(z, t56, 'class', 8, e, s, gg);
    var b76 = _n('text');
    _rz(z, b76, 'class', 9, e, s, gg);
    var o86 = _oz(z, 10, e, s, gg);
    _(b76, o86);
    _(t56, b76);
    var e66 = _v();
    _(t56, e66);
    if (_oz(z, 11, e, s, gg)) {
      e66.wxVkey = 1;
      var x96 = _n('text');
      _rz(z, x96, 'class', 12, e, s, gg);
      var o06 = _oz(z, 13, e, s, gg);
      _(x96, o06);
      _(e66, x96);
    }
    e66.wxXCkey = 1;
    _(o26, t56);
    _(r, o26);
    return r;
  };
  e_[x[87]] = { f: m87, j: [], i: [], ti: [], ic: [] };
  d_[x[88]] = {};
  var m88 = function (e, s, r, gg) {
    var z = gz$gwx_89();
    var cB7 = _n('view');
    _rz(z, cB7, 'class', 0, e, s, gg);
    var cE7 = _mz(z, 'JImage', ['class', 1, 'mode', 1, 'url', 2], [], e, s, gg);
    _(cB7, cE7);
    var oF7 = _n('view');
    _rz(z, oF7, 'class', 4, e, s, gg);
    var lG7 = _n('text');
    _rz(z, lG7, 'class', 5, e, s, gg);
    var aH7 = _oz(z, 6, e, s, gg);
    _(lG7, aH7);
    _(oF7, lG7);
    var tI7 = _n('view');
    _rz(z, tI7, 'class', 7, e, s, gg);
    var eJ7 = _v();
    _(tI7, eJ7);
    if (_oz(z, 8, e, s, gg)) {
      eJ7.wxVkey = 1;
      var bK7 = _n('view');
      _rz(z, bK7, 'class', 9, e, s, gg);
      var oL7 = _oz(z, 10, e, s, gg);
      _(bK7, oL7);
      _(eJ7, bK7);
    }
    var xM7 = _n('view');
    _rz(z, xM7, 'class', 11, e, s, gg);
    var oN7 = _oz(z, 12, e, s, gg);
    _(xM7, oN7);
    _(tI7, xM7);
    eJ7.wxXCkey = 1;
    _(oF7, tI7);
    _(cB7, oF7);
    var hC7 = _v();
    _(cB7, hC7);
    if (_oz(z, 13, e, s, gg)) {
      hC7.wxVkey = 1;
      var fO7 = _mz(z, 'view', ['bindtap', 14, 'class', 1], [], e, s, gg);
      var cP7 = _oz(z, 16, e, s, gg);
      _(fO7, cP7);
      _(hC7, fO7);
    }
    var oD7 = _v();
    _(cB7, oD7);
    if (_oz(z, 17, e, s, gg)) {
      oD7.wxVkey = 1;
      var hQ7 = _mz(z, 'view', ['bindtap', 18, 'style', 1], [], e, s, gg);
      var oR7 = _mz(z, 'image', ['class', 20, 'src', 1], [], e, s, gg);
      _(hQ7, oR7);
      _(oD7, hQ7);
    }
    hC7.wxXCkey = 1;
    oD7.wxXCkey = 1;
    _(r, cB7);
    return r;
  };
  e_[x[88]] = { f: m88, j: [], i: [], ti: [], ic: [] };
  d_[x[89]] = {};
  var m89 = function (e, s, r, gg) {
    var z = gz$gwx_90();
    var oT7 = _n('view');
    var aV7 = _mz(z, 'view', ['bind:tap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var tW7 = _v();
    _(aV7, tW7);
    if (_oz(z, 3, e, s, gg)) {
      tW7.wxVkey = 1;
      var bY7 = _mz(z, 'image', ['class', 4, 'src', 1], [], e, s, gg);
      _(tW7, bY7);
    }
    var oZ7 = _n('view');
    _rz(z, oZ7, 'class', 6, e, s, gg);
    var x17 = _n('text');
    _rz(z, x17, 'class', 7, e, s, gg);
    var o27 = _oz(z, 8, e, s, gg);
    _(x17, o27);
    _(oZ7, x17);
    var f37 = _n('view');
    _rz(z, f37, 'class', 9, e, s, gg);
    var c47 = _oz(z, 10, e, s, gg);
    _(f37, c47);
    var h57 = _n('slot');
    _rz(z, h57, 'name', 11, e, s, gg);
    _(f37, h57);
    _(oZ7, f37);
    _(aV7, oZ7);
    var o67 = _n('div');
    _rz(z, o67, 'style', 12, e, s, gg);
    _(aV7, o67);
    var c77 = _n('text');
    _rz(z, c77, 'class', 13, e, s, gg);
    var o87 = _oz(z, 14, e, s, gg);
    _(c77, o87);
    _(aV7, c77);
    var eX7 = _v();
    _(aV7, eX7);
    if (_oz(z, 15, e, s, gg)) {
      eX7.wxVkey = 1;
      var l97 = _mz(z, 'image', ['class', 16, 'src', 1], [], e, s, gg);
      _(eX7, l97);
    }
    tW7.wxXCkey = 1;
    eX7.wxXCkey = 1;
    _(oT7, aV7);
    var lU7 = _v();
    _(oT7, lU7);
    if (_oz(z, 18, e, s, gg)) {
      lU7.wxVkey = 1;
      var a07 = _n('view');
      _rz(z, a07, 'class', 19, e, s, gg);
      _(lU7, a07);
    }
    lU7.wxXCkey = 1;
    _(r, oT7);
    return r;
  };
  e_[x[89]] = { f: m89, j: [], i: [], ti: [], ic: [] };
  d_[x[90]] = {};
  var m90 = function (e, s, r, gg) {
    var z = gz$gwx_91();
    var eB8 = _n('view');
    var oD8 = _mz(z, 'view', ['bind:tap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var xE8 = _v();
    _(oD8, xE8);
    if (_oz(z, 3, e, s, gg)) {
      xE8.wxVkey = 1;
      var fG8 = _mz(z, 'image', ['class', 4, 'src', 1, 'style', 2], [], e, s, gg);
      _(xE8, fG8);
    }
    var cH8 = _mz(z, 'view', ['class', 7, 'style', 1], [], e, s, gg);
    var hI8 = _n('text');
    _rz(z, hI8, 'class', 9, e, s, gg);
    var oJ8 = _oz(z, 10, e, s, gg);
    _(hI8, oJ8);
    _(cH8, hI8);
    var cK8 = _n('text');
    _rz(z, cK8, 'class', 11, e, s, gg);
    var oL8 = _oz(z, 12, e, s, gg);
    _(cK8, oL8);
    _(cH8, cK8);
    _(oD8, cH8);
    var lM8 = _n('div');
    _rz(z, lM8, 'style', 13, e, s, gg);
    _(oD8, lM8);
    var aN8 = _mz(z, 'text', ['class', 14, 'style', 1], [], e, s, gg);
    var tO8 = _oz(z, 16, e, s, gg);
    _(aN8, tO8);
    _(oD8, aN8);
    var oF8 = _v();
    _(oD8, oF8);
    if (_oz(z, 17, e, s, gg)) {
      oF8.wxVkey = 1;
      var eP8 = _mz(z, 'image', ['class', 18, 'src', 1, 'style', 2], [], e, s, gg);
      _(oF8, eP8);
    }
    xE8.wxXCkey = 1;
    oF8.wxXCkey = 1;
    _(eB8, oD8);
    var bC8 = _v();
    _(eB8, bC8);
    if (_oz(z, 21, e, s, gg)) {
      bC8.wxVkey = 1;
      var bQ8 = _n('view');
      _rz(z, bQ8, 'class', 22, e, s, gg);
      _(bC8, bQ8);
    }
    bC8.wxXCkey = 1;
    _(r, eB8);
    return r;
  };
  e_[x[90]] = { f: m90, j: [], i: [], ti: [], ic: [] };
  d_[x[91]] = {};
  var m91 = function (e, s, r, gg) {
    var z = gz$gwx_92();
    var xS8 = _n('view');
    _rz(z, xS8, 'class', 0, e, s, gg);
    var fU8 = _n('view');
    _rz(z, fU8, 'class', 1, e, s, gg);
    var hW8 = _mz(z, 'view', ['bind:tap', 2, 'class', 1], [], e, s, gg);
    var oX8 = _v();
    _(hW8, oX8);
    if (_oz(z, 4, e, s, gg)) {
      oX8.wxVkey = 1;
      var cY8 = _mz(z, 'image', ['class', 5, 'mode', 1, 'src', 2, 'style', 3], [], e, s, gg);
      _(oX8, cY8);
    }
    var oZ8 = _n('view');
    _rz(z, oZ8, 'class', 9, e, s, gg);
    var l18 = _v();
    _(oZ8, l18);
    if (_oz(z, 10, e, s, gg)) {
      l18.wxVkey = 1;
      var e48 = _mz(z, 'text', ['class', 11, 'style', 1], [], e, s, gg);
      var b58 = _oz(z, 13, e, s, gg);
      _(e48, b58);
      _(l18, e48);
    }
    var a28 = _v();
    _(oZ8, a28);
    if (_oz(z, 14, e, s, gg)) {
      a28.wxVkey = 1;
      var o68 = _mz(z, 'view', ['bind:tap', 15, 'class', 1], [], e, s, gg);
      var x78 = _mz(z, 'text', ['class', 17, 'style', 1], [], e, s, gg);
      var o88 = _oz(z, 19, e, s, gg);
      _(x78, o88);
      _(o68, x78);
      var f98 = _mz(z, 'image', ['class', 20, 'src', 1], [], e, s, gg);
      _(o68, f98);
      _(a28, o68);
    }
    var t38 = _v();
    _(oZ8, t38);
    if (_oz(z, 22, e, s, gg)) {
      t38.wxVkey = 1;
      var c08 = _mz(z, 'view', ['class', 23, 'style', 1], [], e, s, gg);
      var hA9 = _oz(z, 25, e, s, gg);
      _(c08, hA9);
      _(t38, c08);
    }
    l18.wxXCkey = 1;
    a28.wxXCkey = 1;
    t38.wxXCkey = 1;
    _(hW8, oZ8);
    oX8.wxXCkey = 1;
    _(fU8, hW8);
    var cV8 = _v();
    _(fU8, cV8);
    if (_oz(z, 26, e, s, gg)) {
      cV8.wxVkey = 1;
      var oB9 = _mz(
        z,
        'JSwitch',
        ['bind:onchecked', 27, 'enable', 1, 'isChecked', 2, 'style', 3],
        [],
        e,
        s,
        gg
      );
      _(cV8, oB9);
    } else {
      cV8.wxVkey = 2;
      var cC9 = _mz(z, 'view', ['bind:tap', 31, 'class', 1], [], e, s, gg);
      var oD9 = _oz(z, 33, e, s, gg);
      _(cC9, oD9);
      _(cV8, cC9);
    }
    cV8.wxXCkey = 1;
    cV8.wxXCkey = 3;
    _(xS8, fU8);
    var oT8 = _v();
    _(xS8, oT8);
    if (_oz(z, 34, e, s, gg)) {
      oT8.wxVkey = 1;
      var lE9 = _n('view');
      _rz(z, lE9, 'class', 35, e, s, gg);
      _(oT8, lE9);
    }
    oT8.wxXCkey = 1;
    _(r, xS8);
    return r;
  };
  e_[x[91]] = { f: m91, j: [], i: [], ti: [], ic: [] };
  d_[x[92]] = {};
  var m92 = function (e, s, r, gg) {
    var z = gz$gwx_93();
    var tG9 = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var eH9 = _n('view');
    _rz(z, eH9, 'style', 2, e, s, gg);
    _(tG9, eH9);
    var bI9 = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg);
    var oJ9 = _v();
    _(bI9, oJ9);
    if (_oz(z, 5, e, s, gg)) {
      oJ9.wxVkey = 1;
      var xK9 = _mz(z, 'image', ['bindtap', 6, 'class', 1, 'src', 2], [], e, s, gg);
      _(oJ9, xK9);
    }
    var oL9 = _mz(z, 'view', ['class', 9, 'style', 1], [], e, s, gg);
    var fM9 = _oz(z, 11, e, s, gg);
    _(oL9, fM9);
    _(bI9, oL9);
    oJ9.wxXCkey = 1;
    _(tG9, bI9);
    var cN9 = _n('slot');
    _(tG9, cN9);
    _(r, tG9);
    return r;
  };
  e_[x[92]] = { f: m92, j: [], i: [], ti: [], ic: [] };
  d_[x[93]] = {};
  var m93 = function (e, s, r, gg) {
    var z = gz$gwx_94();
    var oP9 = _n('view');
    _rz(z, oP9, 'style', 0, e, s, gg);
    _(r, oP9);
    return r;
  };
  e_[x[93]] = { f: m93, j: [], i: [], ti: [], ic: [] };
  d_[x[94]] = {};
  var m94 = function (e, s, r, gg) {
    var z = gz$gwx_95();
    var oR9 = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var lS9 = _n('slot');
    _(oR9, lS9);
    var aT9 = _n('view');
    _rz(z, aT9, 'class', 2, e, s, gg);
    _(oR9, aT9);
    _(r, oR9);
    return r;
  };
  e_[x[94]] = { f: m94, j: [], i: [], ti: [], ic: [] };
  d_[x[95]] = {};
  var m95 = function (e, s, r, gg) {
    var z = gz$gwx_96();
    var eV9 = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'style', 1], [], e, s, gg);
    var bW9 = _mz(z, 'JImage', ['class', 3, 'mode', 1, 'url', 2], [], e, s, gg);
    _(eV9, bW9);
    var oX9 = _n('view');
    _rz(z, oX9, 'class', 6, e, s, gg);
    var xY9 = _n('view');
    _rz(z, xY9, 'class', 7, e, s, gg);
    var oZ9 = _n('text');
    _rz(z, oZ9, 'class', 8, e, s, gg);
    var f19 = _oz(z, 9, e, s, gg);
    _(oZ9, f19);
    _(xY9, oZ9);
    var c29 = _mz(z, 'view', ['class', 10, 'style', 1], [], e, s, gg);
    var h39 = _oz(z, 12, e, s, gg);
    _(c29, h39);
    _(xY9, c29);
    _(oX9, xY9);
    var o49 = _n('text');
    _rz(z, o49, 'class', 13, e, s, gg);
    var c59 = _oz(z, 14, e, s, gg);
    _(o49, c59);
    _(oX9, o49);
    _(eV9, oX9);
    _(r, eV9);
    return r;
  };
  e_[x[95]] = { f: m95, j: [], i: [], ti: [], ic: [] };
  d_[x[96]] = {};
  var m96 = function (e, s, r, gg) {
    var z = gz$gwx_97();
    var l79 = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var a89 = _n('view');
    _rz(z, a89, 'class', 2, e, s, gg);
    var t99 = _n('text');
    _rz(z, t99, 'class', 3, e, s, gg);
    var e09 = _oz(z, 4, e, s, gg);
    _(t99, e09);
    _(a89, t99);
    var bA0 = _n('text');
    _rz(z, bA0, 'class', 5, e, s, gg);
    var oB0 = _oz(z, 6, e, s, gg);
    _(bA0, oB0);
    _(a89, bA0);
    _(l79, a89);
    var xC0 = _mz(z, 'view', ['class', 7, 'id', 1], [], e, s, gg);
    var fE0 = _n('view');
    _rz(z, fE0, 'class', 9, e, s, gg);
    var cF0 = _mz(z, 'view', ['class', 10, 'style', 1], [], e, s, gg);
    var hG0 = _n('view');
    _rz(z, hG0, 'class', 12, e, s, gg);
    var oH0 = _n('view');
    _rz(z, oH0, 'class', 13, e, s, gg);
    _(hG0, oH0);
    _(cF0, hG0);
    _(fE0, cF0);
    _(xC0, fE0);
    var cI0 = _n('view');
    _rz(z, cI0, 'class', 14, e, s, gg);
    var oJ0 = _v();
    _(cI0, oJ0);
    var lK0 = function (tM0, aL0, eN0, gg) {
      var oP0 = _n('view');
      _rz(z, oP0, 'class', 17, tM0, aL0, gg);
      var xQ0 = _mz(z, 'view', ['bind:tap', 18, 'class', 1, 'data-index', 2], [], tM0, aL0, gg);
      var oR0 = _oz(z, 21, tM0, aL0, gg);
      _(xQ0, oR0);
      _(oP0, xQ0);
      _(eN0, oP0);
      return eN0;
    };
    oJ0.wxXCkey = 2;
    _2z(z, 15, lK0, e, s, gg, oJ0, 'item', 'index', 'titles');
    _(xC0, cI0);
    var fS0 = _n('view');
    _rz(z, fS0, 'class', 22, e, s, gg);
    var cT0 = _mz(
      z,
      'slider',
      [
        'bindchange',
        23,
        'bindchanging',
        1,
        'blockSize',
        2,
        'disabled',
        3,
        'max',
        4,
        'min',
        5,
        'value',
        6,
      ],
      [],
      e,
      s,
      gg
    );
    _(fS0, cT0);
    _(xC0, fS0);
    var oD0 = _v();
    _(xC0, oD0);
    if (_oz(z, 30, e, s, gg)) {
      oD0.wxVkey = 1;
      var hU0 = _mz(z, 'view', ['bind:tap', 31, 'class', 1], [], e, s, gg);
      _(oD0, hU0);
    }
    oD0.wxXCkey = 1;
    _(l79, xC0);
    _(r, l79);
    return r;
  };
  e_[x[96]] = { f: m96, j: [], i: [], ti: [], ic: [] };
  d_[x[97]] = {};
  var m97 = function (e, s, r, gg) {
    var z = gz$gwx_98();
    var cW0 = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var oX0 = _n('view');
    _rz(z, oX0, 'class', 2, e, s, gg);
    var aZ0 = _n('view');
    _rz(z, aZ0, 'class', 3, e, s, gg);
    var t10 = _oz(z, 4, e, s, gg);
    _(aZ0, t10);
    _(oX0, aZ0);
    var lY0 = _v();
    _(oX0, lY0);
    if (_oz(z, 5, e, s, gg)) {
      lY0.wxVkey = 1;
      var e20 = _n('view');
      _rz(z, e20, 'class', 6, e, s, gg);
      var b30 = _oz(z, 7, e, s, gg);
      _(e20, b30);
      _(lY0, e20);
    }
    lY0.wxXCkey = 1;
    _(cW0, oX0);
    var o40 = _n('view');
    _rz(z, o40, 'class', 8, e, s, gg);
    var x50 = _mz(z, 'view', ['catch:tap', 9, 'class', 1], [], e, s, gg);
    var c80 = _n('view');
    _rz(z, c80, 'class', 11, e, s, gg);
    _(x50, c80);
    var o60 = _v();
    _(x50, o60);
    if (_oz(z, 12, e, s, gg)) {
      o60.wxVkey = 1;
      var h90 = _mz(z, 'view', ['class', 13, 'style', 1], [], e, s, gg);
      _(o60, h90);
    }
    var f70 = _v();
    _(x50, f70);
    if (_oz(z, 15, e, s, gg)) {
      f70.wxVkey = 1;
      var o00 = _mz(
        z,
        'view',
        ['catch:touchend', 16, 'catch:touchmove', 1, 'catch:touchstart', 2, 'class', 3, 'style', 4],
        [],
        e,
        s,
        gg
      );
      var cAAB = _n('view');
      _rz(z, cAAB, 'class', 21, e, s, gg);
      _(o00, cAAB);
      _(f70, o00);
    }
    o60.wxXCkey = 1;
    f70.wxXCkey = 1;
    _(o40, x50);
    var oBAB = _n('view');
    _rz(z, oBAB, 'class', 22, e, s, gg);
    var lCAB = _v();
    _(oBAB, lCAB);
    var aDAB = function (eFAB, tEAB, bGAB, gg) {
      var xIAB = _n('view');
      _rz(z, xIAB, 'class', 25, eFAB, tEAB, gg);
      var oJAB = _mz(z, 'view', ['bind:tap', 26, 'class', 1, 'data-index', 2], [], eFAB, tEAB, gg);
      var fKAB = _oz(z, 29, eFAB, tEAB, gg);
      _(oJAB, fKAB);
      _(xIAB, oJAB);
      _(bGAB, xIAB);
      return bGAB;
    };
    lCAB.wxXCkey = 2;
    _2z(z, 23, aDAB, e, s, gg, lCAB, 'item', 'index', 'titles');
    _(o40, oBAB);
    _(cW0, o40);
    _(r, cW0);
    return r;
  };
  e_[x[97]] = { f: m97, j: [], i: [], ti: [], ic: [] };
  d_[x[98]] = {};
  var m98 = function (e, s, r, gg) {
    var z = gz$gwx_99();
    var hMAB = _n('view');
    _rz(z, hMAB, 'class', 0, e, s, gg);
    var oNAB = _n('view');
    _rz(z, oNAB, 'class', 1, e, s, gg);
    var oPAB = _n('view');
    _rz(z, oPAB, 'class', 2, e, s, gg);
    var lQAB = _oz(z, 3, e, s, gg);
    _(oPAB, lQAB);
    _(oNAB, oPAB);
    var cOAB = _v();
    _(oNAB, cOAB);
    if (_oz(z, 4, e, s, gg)) {
      cOAB.wxVkey = 1;
      var aRAB = _n('view');
      _rz(z, aRAB, 'class', 5, e, s, gg);
      var tSAB = _oz(z, 6, e, s, gg);
      _(aRAB, tSAB);
      _(cOAB, aRAB);
    }
    cOAB.wxXCkey = 1;
    _(hMAB, oNAB);
    var eTAB = _n('view');
    _rz(z, eTAB, 'class', 7, e, s, gg);
    var bUAB = _mz(z, 'view', ['catch:tap', 8, 'class', 1], [], e, s, gg);
    var oXAB = _n('view');
    _rz(z, oXAB, 'class', 10, e, s, gg);
    _(bUAB, oXAB);
    var oVAB = _v();
    _(bUAB, oVAB);
    if (_oz(z, 11, e, s, gg)) {
      oVAB.wxVkey = 1;
      var fYAB = _mz(z, 'view', ['class', 12, 'style', 1], [], e, s, gg);
      _(oVAB, fYAB);
    }
    var xWAB = _v();
    _(bUAB, xWAB);
    if (_oz(z, 14, e, s, gg)) {
      xWAB.wxVkey = 1;
      var cZAB = _mz(
        z,
        'view',
        ['catch:touchend', 15, 'catch:touchmove', 1, 'catch:touchstart', 2, 'class', 3, 'style', 4],
        [],
        e,
        s,
        gg
      );
      var h1AB = _n('view');
      _rz(z, h1AB, 'class', 20, e, s, gg);
      _(cZAB, h1AB);
      _(xWAB, cZAB);
    }
    oVAB.wxXCkey = 1;
    xWAB.wxXCkey = 1;
    _(eTAB, bUAB);
    var o2AB = _n('view');
    _rz(z, o2AB, 'class', 21, e, s, gg);
    var c3AB = _v();
    _(o2AB, c3AB);
    var o4AB = function (a6AB, l5AB, t7AB, gg) {
      var b9AB = _n('view');
      _rz(z, b9AB, 'class', 24, a6AB, l5AB, gg);
      var o0AB = _mz(z, 'view', ['bind:tap', 25, 'class', 1, 'data-index', 2], [], a6AB, l5AB, gg);
      var xABB = _oz(z, 28, a6AB, l5AB, gg);
      _(o0AB, xABB);
      _(b9AB, o0AB);
      _(t7AB, b9AB);
      return t7AB;
    };
    c3AB.wxXCkey = 2;
    _2z(z, 22, o4AB, e, s, gg, c3AB, 'item', 'index', 'titles');
    _(eTAB, o2AB);
    _(hMAB, eTAB);
    _(r, hMAB);
    return r;
  };
  e_[x[98]] = { f: m98, j: [], i: [], ti: [], ic: [] };
  d_[x[99]] = {};
  var m99 = function (e, s, r, gg) {
    var z = gz$gwx_100();
    var fCBB = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
    var cDBB = _n('view');
    _rz(z, cDBB, 'class', 2, e, s, gg);
    var oFBB = _n('view');
    _rz(z, oFBB, 'class', 3, e, s, gg);
    var cGBB = _oz(z, 4, e, s, gg);
    _(oFBB, cGBB);
    _(cDBB, oFBB);
    var hEBB = _v();
    _(cDBB, hEBB);
    if (_oz(z, 5, e, s, gg)) {
      hEBB.wxVkey = 1;
      var oHBB = _n('view');
      _rz(z, oHBB, 'class', 6, e, s, gg);
      var lIBB = _oz(z, 7, e, s, gg);
      _(oHBB, lIBB);
      _(hEBB, oHBB);
    }
    hEBB.wxXCkey = 1;
    _(fCBB, cDBB);
    var aJBB = _n('view');
    _rz(z, aJBB, 'class', 8, e, s, gg);
    var tKBB = _mz(z, 'view', ['catch:tap', 9, 'class', 1], [], e, s, gg);
    var oNBB = _n('view');
    _rz(z, oNBB, 'class', 11, e, s, gg);
    _(tKBB, oNBB);
    var eLBB = _v();
    _(tKBB, eLBB);
    if (_oz(z, 12, e, s, gg)) {
      eLBB.wxVkey = 1;
      var xOBB = _mz(z, 'view', ['class', 13, 'style', 1], [], e, s, gg);
      _(eLBB, xOBB);
    }
    var bMBB = _v();
    _(tKBB, bMBB);
    if (_oz(z, 15, e, s, gg)) {
      bMBB.wxVkey = 1;
      var oPBB = _mz(
        z,
        'view',
        ['catch:touchend', 16, 'catch:touchmove', 1, 'catch:touchstart', 2, 'class', 3, 'style', 4],
        [],
        e,
        s,
        gg
      );
      var fQBB = _n('view');
      _rz(z, fQBB, 'class', 21, e, s, gg);
      _(oPBB, fQBB);
      _(bMBB, oPBB);
    }
    eLBB.wxXCkey = 1;
    bMBB.wxXCkey = 1;
    _(aJBB, tKBB);
    var cRBB = _n('view');
    _rz(z, cRBB, 'class', 22, e, s, gg);
    var hSBB = _v();
    _(cRBB, hSBB);
    var oTBB = function (oVBB, cUBB, lWBB, gg) {
      var tYBB = _n('view');
      _rz(z, tYBB, 'class', 25, oVBB, cUBB, gg);
      var eZBB = _mz(z, 'view', ['bind:tap', 26, 'class', 1, 'data-index', 2], [], oVBB, cUBB, gg);
      var b1BB = _oz(z, 29, oVBB, cUBB, gg);
      _(eZBB, b1BB);
      _(tYBB, eZBB);
      _(lWBB, tYBB);
      return lWBB;
    };
    hSBB.wxXCkey = 2;
    _2z(z, 23, oTBB, e, s, gg, hSBB, 'item', 'index', 'titles');
    _(aJBB, cRBB);
    _(fCBB, aJBB);
    _(r, fCBB);
    return r;
  };
  e_[x[99]] = { f: m99, j: [], i: [], ti: [], ic: [] };
  d_[x[100]] = {};
  var m100 = function (e, s, r, gg) {
    var z = gz$gwx_101();
    var x3BB = _n('view');
    _rz(z, x3BB, 'class', 0, e, s, gg);
    var c6BB = _n('view');
    _rz(z, c6BB, 'class', 1, e, s, gg);
    var o8BB = _n('view');
    _rz(z, o8BB, 'class', 2, e, s, gg);
    var c9BB = _n('text');
    _rz(z, c9BB, 'class', 3, e, s, gg);
    var o0BB = _oz(z, 4, e, s, gg);
    _(c9BB, o0BB);
    _(o8BB, c9BB);
    var lACB = _n('text');
    _rz(z, lACB, 'class', 5, e, s, gg);
    var aBCB = _oz(z, 6, e, s, gg);
    _(lACB, aBCB);
    _(o8BB, lACB);
    _(c6BB, o8BB);
    var h7BB = _v();
    _(c6BB, h7BB);
    if (_oz(z, 7, e, s, gg)) {
      h7BB.wxVkey = 1;
      var tCCB = _mz(z, 'JSwitch', ['bind:onchecked', 8, 'isChecked', 1], [], e, s, gg);
      _(h7BB, tCCB);
    }
    h7BB.wxXCkey = 1;
    h7BB.wxXCkey = 3;
    _(x3BB, c6BB);
    var eDCB = _n('view');
    _rz(z, eDCB, 'class', 10, e, s, gg);
    var bECB = _mz(z, 'div', ['bind:tap', 11, 'class', 1], [], e, s, gg);
    var oFCB = _oz(z, 13, e, s, gg);
    _(bECB, oFCB);
    _(eDCB, bECB);
    var xGCB = _mz(z, 'div', ['bind:tap', 14, 'class', 1], [], e, s, gg);
    var oHCB = _oz(z, 16, e, s, gg);
    _(xGCB, oHCB);
    _(eDCB, xGCB);
    _(x3BB, eDCB);
    var o4BB = _v();
    _(x3BB, o4BB);
    if (_oz(z, 17, e, s, gg)) {
      o4BB.wxVkey = 1;
      var fICB = _mz(
        z,
        'JTimePicker',
        [
          'bind:onChange',
          18,
          'defaultHour',
          1,
          'defaultMinute',
          2,
          'showButton',
          3,
          'showTitile',
          4,
        ],
        [],
        e,
        s,
        gg
      );
      _(o4BB, fICB);
    }
    var f5BB = _v();
    _(x3BB, f5BB);
    if (_oz(z, 23, e, s, gg)) {
      f5BB.wxVkey = 1;
      var cJCB = _mz(
        z,
        'JTimePicker',
        [
          'bind:onChange',
          24,
          'defaultHour',
          1,
          'defaultMinute',
          2,
          'showButton',
          3,
          'showTitile',
          4,
        ],
        [],
        e,
        s,
        gg
      );
      _(f5BB, cJCB);
    }
    var hKCB = _n('view');
    _rz(z, hKCB, 'class', 29, e, s, gg);
    var oLCB = _mz(z, 'button', ['bindtap', 30, 'class', 1], [], e, s, gg);
    var cMCB = _oz(z, 32, e, s, gg);
    _(oLCB, cMCB);
    _(hKCB, oLCB);
    var oNCB = _n('view');
    _rz(z, oNCB, 'style', 33, e, s, gg);
    _(hKCB, oNCB);
    var lOCB = _mz(z, 'button', ['bindtap', 34, 'class', 1], [], e, s, gg);
    var aPCB = _oz(z, 36, e, s, gg);
    _(lOCB, aPCB);
    _(hKCB, lOCB);
    _(x3BB, hKCB);
    o4BB.wxXCkey = 1;
    o4BB.wxXCkey = 3;
    f5BB.wxXCkey = 1;
    f5BB.wxXCkey = 3;
    _(r, x3BB);
    return r;
  };
  e_[x[100]] = { f: m100, j: [], i: [], ti: [], ic: [] };
  d_[x[101]] = {};
  var m101 = function (e, s, r, gg) {
    var z = gz$gwx_102();
    var eRCB = _mz(z, 'view', ['bindtap', 0, 'class', 1, 'id', 1, 'style', 2], [], e, s, gg);
    _(r, eRCB);
    return r;
  };
  e_[x[101]] = { f: m101, j: [], i: [], ti: [], ic: [] };
  d_[x[102]] = {};
  var m102 = function (e, s, r, gg) {
    var z = gz$gwx_103();
    var oTCB = _n('view');
    _rz(z, oTCB, 'class', 0, e, s, gg);
    var xUCB = _v();
    _(oTCB, xUCB);
    var oVCB = function (cXCB, fWCB, hYCB, gg) {
      var c1CB = _mz(z, 'view', ['catchtap', 3, 'class', 1, 'data-index', 2], [], cXCB, fWCB, gg);
      var o2CB = _oz(z, 6, cXCB, fWCB, gg);
      _(c1CB, o2CB);
      _(hYCB, c1CB);
      return hYCB;
    };
    xUCB.wxXCkey = 2;
    _2z(z, 1, oVCB, e, s, gg, xUCB, 'item', 'index', 'navList');
    _(r, oTCB);
    return r;
  };
  e_[x[102]] = { f: m102, j: [], i: [], ti: [], ic: [] };
  d_[x[103]] = {};
  var m103 = function (e, s, r, gg) {
    var z = gz$gwx_104();
    var a4CB = _n('view');
    _rz(z, a4CB, 'class', 0, e, s, gg);
    var t5CB = _v();
    _(a4CB, t5CB);
    if (_oz(z, 1, e, s, gg)) {
      t5CB.wxVkey = 1;
      var b7CB = _n('text');
      _rz(z, b7CB, 'class', 2, e, s, gg);
      var o8CB = _oz(z, 3, e, s, gg);
      _(b7CB, o8CB);
      _(t5CB, b7CB);
    }
    var x9CB = _mz(
      z,
      'picker-view',
      ['bindchange', 4, 'class', 1, 'immediateChange', 2, 'indicatorClass', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    var o0CB = _n('picker-view-column');
    var fADB = _v();
    _(o0CB, fADB);
    var cBDB = function (oDDB, hCDB, cEDB, gg) {
      var lGDB = _n('view');
      _rz(z, lGDB, 'class', 11, oDDB, hCDB, gg);
      var aHDB = _n('text');
      _rz(z, aHDB, 'class', 12, oDDB, hCDB, gg);
      var tIDB = _oz(z, 13, oDDB, hCDB, gg);
      _(aHDB, tIDB);
      _(lGDB, aHDB);
      _(cEDB, lGDB);
      return cEDB;
    };
    fADB.wxXCkey = 2;
    _2z(z, 9, cBDB, e, s, gg, fADB, 'item', 'index', '*this');
    _(x9CB, o0CB);
    var eJDB = _n('picker-view-column');
    var bKDB = _v();
    _(eJDB, bKDB);
    var oLDB = function (oNDB, xMDB, fODB, gg) {
      var hQDB = _n('view');
      _rz(z, hQDB, 'class', 16, oNDB, xMDB, gg);
      var oRDB = _n('text');
      _rz(z, oRDB, 'class', 17, oNDB, xMDB, gg);
      var cSDB = _oz(z, 18, oNDB, xMDB, gg);
      _(oRDB, cSDB);
      _(hQDB, oRDB);
      _(fODB, hQDB);
      return fODB;
    };
    bKDB.wxXCkey = 2;
    _2z(z, 14, oLDB, e, s, gg, bKDB, 'item', 'index', '*this');
    _(x9CB, eJDB);
    _(a4CB, x9CB);
    var e6CB = _v();
    _(a4CB, e6CB);
    if (_oz(z, 19, e, s, gg)) {
      e6CB.wxVkey = 1;
      var oTDB = _n('view');
      _rz(z, oTDB, 'class', 20, e, s, gg);
      var lUDB = _mz(z, 'button', ['bindtap', 21, 'class', 1], [], e, s, gg);
      var aVDB = _oz(z, 23, e, s, gg);
      _(lUDB, aVDB);
      _(oTDB, lUDB);
      var tWDB = _n('view');
      _rz(z, tWDB, 'style', 24, e, s, gg);
      _(oTDB, tWDB);
      var eXDB = _mz(z, 'button', ['bindtap', 25, 'class', 1], [], e, s, gg);
      var bYDB = _oz(z, 27, e, s, gg);
      _(eXDB, bYDB);
      _(oTDB, eXDB);
      _(e6CB, oTDB);
    }
    t5CB.wxXCkey = 1;
    e6CB.wxXCkey = 1;
    _(r, a4CB);
    return r;
  };
  e_[x[103]] = { f: m103, j: [], i: [], ti: [], ic: [] };
  d_[x[104]] = {};
  var m104 = function (e, s, r, gg) {
    var z = gz$gwx_105();
    var x1DB = _n('view');
    _rz(z, x1DB, 'class', 0, e, s, gg);
    var o2DB = _n('text');
    _rz(z, o2DB, 'class', 1, e, s, gg);
    var f3DB = _oz(z, 2, e, s, gg);
    _(o2DB, f3DB);
    _(x1DB, o2DB);
    var c4DB = _mz(
      z,
      'picker-view',
      ['bindchange', 3, 'class', 1, 'immediateChange', 2, 'indicatorClass', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    var h5DB = _n('picker-view-column');
    var o6DB = _v();
    _(h5DB, o6DB);
    var c7DB = function (l9DB, o8DB, a0DB, gg) {
      var eBEB = _n('view');
      _rz(z, eBEB, 'class', 10, l9DB, o8DB, gg);
      var bCEB = _n('text');
      _rz(z, bCEB, 'class', 11, l9DB, o8DB, gg);
      var oDEB = _oz(z, 12, l9DB, o8DB, gg);
      _(bCEB, oDEB);
      _(eBEB, bCEB);
      _(a0DB, eBEB);
      return a0DB;
    };
    o6DB.wxXCkey = 2;
    _2z(z, 8, c7DB, e, s, gg, o6DB, 'item', 'index', '*this');
    _(c4DB, h5DB);
    _(x1DB, c4DB);
    var xEEB = _n('view');
    _rz(z, xEEB, 'class', 13, e, s, gg);
    var oFEB = _mz(z, 'button', ['bindtap', 14, 'class', 1], [], e, s, gg);
    var fGEB = _oz(z, 16, e, s, gg);
    _(oFEB, fGEB);
    _(xEEB, oFEB);
    var cHEB = _n('view');
    _rz(z, cHEB, 'style', 17, e, s, gg);
    _(xEEB, cHEB);
    var hIEB = _mz(z, 'button', ['bindtap', 18, 'class', 1], [], e, s, gg);
    var oJEB = _oz(z, 20, e, s, gg);
    _(hIEB, oJEB);
    _(xEEB, hIEB);
    _(x1DB, xEEB);
    _(r, x1DB);
    return r;
  };
  e_[x[104]] = { f: m104, j: [], i: [], ti: [], ic: [] };
  d_[x[105]] = {};
  var m105 = function (e, s, r, gg) {
    var z = gz$gwx_106();
    var oLEB = _n('view');
    _rz(z, oLEB, 'class', 0, e, s, gg);
    var lMEB = _n('view');
    _rz(z, lMEB, 'class', 1, e, s, gg);
    var aNEB = _mz(z, 'image', ['class', 2, 'mode', 1, 'src', 2], [], e, s, gg);
    _(lMEB, aNEB);
    _(oLEB, lMEB);
    var tOEB = _n('view');
    _rz(z, tOEB, 'class', 5, e, s, gg);
    var ePEB = _n('view');
    _rz(z, ePEB, 'class', 6, e, s, gg);
    var bQEB = _oz(z, 7, e, s, gg);
    _(ePEB, bQEB);
    _(tOEB, ePEB);
    var oREB = _n('view');
    _rz(z, oREB, 'class', 8, e, s, gg);
    var xSEB = _mz(z, 'image', ['class', 9, 'src', 1], [], e, s, gg);
    _(oREB, xSEB);
    var oTEB = _n('view');
    _rz(z, oTEB, 'class', 11, e, s, gg);
    var fUEB = _oz(z, 12, e, s, gg);
    _(oTEB, fUEB);
    _(oREB, oTEB);
    _(tOEB, oREB);
    _(oLEB, tOEB);
    var cVEB = _n('view');
    _rz(z, cVEB, 'class', 13, e, s, gg);
    var hWEB = _v();
    _(cVEB, hWEB);
    if (_oz(z, 14, e, s, gg)) {
      hWEB.wxVkey = 1;
      var oXEB = _mz(
        z,
        'Ranging',
        [
          'class',
          15,
          'hasHuman',
          1,
          'isQuickMode',
          2,
          'rangingAngle',
          3,
          'rangingDistance',
          4,
          'settingDistance',
          5,
        ],
        [],
        e,
        s,
        gg
      );
      _(hWEB, oXEB);
    }
    hWEB.wxXCkey = 1;
    hWEB.wxXCkey = 3;
    _(oLEB, cVEB);
    var cYEB = _n('view');
    _rz(z, cYEB, 'class', 21, e, s, gg);
    var oZEB = _mz(z, 'view', ['class', 22, 'style', 1], [], e, s, gg);
    var l1EB = _n('view');
    _rz(z, l1EB, 'class', 24, e, s, gg);
    var a2EB = _oz(z, 25, e, s, gg);
    _(l1EB, a2EB);
    _(oZEB, l1EB);
    var t3EB = _n('view');
    _rz(z, t3EB, 'class', 26, e, s, gg);
    var e4EB = _oz(z, 27, e, s, gg);
    _(t3EB, e4EB);
    _(oZEB, t3EB);
    _(cYEB, oZEB);
    var b5EB = _mz(z, 'view', ['class', 28, 'style', 1], [], e, s, gg);
    var o6EB = _n('view');
    _rz(z, o6EB, 'class', 30, e, s, gg);
    var x7EB = _oz(z, 31, e, s, gg);
    _(o6EB, x7EB);
    _(b5EB, o6EB);
    var o8EB = _n('view');
    _rz(z, o8EB, 'class', 32, e, s, gg);
    var f9EB = _oz(z, 33, e, s, gg);
    _(o8EB, f9EB);
    _(b5EB, o8EB);
    _(cYEB, b5EB);
    _(oLEB, cYEB);
    var c0EB = _n('view');
    _rz(z, c0EB, 'class', 34, e, s, gg);
    var hAFB = _n('view');
    _rz(z, hAFB, 'class', 35, e, s, gg);
    var oBFB = _mz(z, 'image', ['class', 36, 'src', 1, 'style', 2], [], e, s, gg);
    _(hAFB, oBFB);
    _(c0EB, hAFB);
    var cCFB = _mz(z, 'view', ['class', 39, 'style', 1], [], e, s, gg);
    var oDFB = _oz(z, 41, e, s, gg);
    _(cCFB, oDFB);
    _(c0EB, cCFB);
    _(oLEB, c0EB);
    _(r, oLEB);
    return r;
  };
  e_[x[105]] = { f: m105, j: [], i: [], ti: [], ic: [] };
  d_[x[106]] = {};
  var m106 = function (e, s, r, gg) {
    var z = gz$gwx_107();
    var aFFB = _mz(
      z,
      'bottomdialog',
      ['bind:onClickHide', 0, 'catchtouchmove', 1, 'clickOutHide', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var tGFB = _n('view');
    _rz(z, tGFB, 'class', 4, e, s, gg);
    var oJFB = _n('view');
    _rz(z, oJFB, 'class', 5, e, s, gg);
    var xKFB = _mz(z, 'image', ['bind:tap', 6, 'class', 1, 'src', 2], [], e, s, gg);
    _(oJFB, xKFB);
    var oLFB = _n('view');
    _rz(z, oLFB, 'class', 9, e, s, gg);
    var fMFB = _oz(z, 10, e, s, gg);
    _(oLFB, fMFB);
    _(oJFB, oLFB);
    _(tGFB, oJFB);
    var cNFB = _n('view');
    _rz(z, cNFB, 'style', 11, e, s, gg);
    _(tGFB, cNFB);
    var eHFB = _v();
    _(tGFB, eHFB);
    if (_oz(z, 12, e, s, gg)) {
      eHFB.wxVkey = 1;
      var hOFB = _n('view');
      var oPFB = _n('view');
      _rz(z, oPFB, 'class', 13, e, s, gg);
      var cQFB = _oz(z, 14, e, s, gg);
      _(oPFB, cQFB);
      _(hOFB, oPFB);
      var oRFB = _n('view');
      _rz(z, oRFB, 'class', 15, e, s, gg);
      var lSFB = _oz(z, 16, e, s, gg);
      _(oRFB, lSFB);
      _(hOFB, oRFB);
      var aTFB = _n('view');
      _rz(z, aTFB, 'style', 17, e, s, gg);
      _(hOFB, aTFB);
      var tUFB = _n('view');
      _rz(z, tUFB, 'class', 18, e, s, gg);
      var eVFB = _oz(z, 19, e, s, gg);
      _(tUFB, eVFB);
      _(hOFB, tUFB);
      var bWFB = _n('view');
      _rz(z, bWFB, 'style', 20, e, s, gg);
      _(hOFB, bWFB);
      var oXFB = _n('view');
      _rz(z, oXFB, 'class', 21, e, s, gg);
      var xYFB = _v();
      _(oXFB, xYFB);
      var oZFB = function (c2FB, f1FB, h3FB, gg) {
        var c5FB = _n('view');
        _rz(z, c5FB, 'class', 24, c2FB, f1FB, gg);
        var o6FB = _oz(z, 25, c2FB, f1FB, gg);
        _(c5FB, o6FB);
        _(h3FB, c5FB);
        return h3FB;
      };
      xYFB.wxXCkey = 2;
      _2z(z, 22, oZFB, e, s, gg, xYFB, 'item', 'index', 'index');
      _(hOFB, oXFB);
      _(eHFB, hOFB);
    }
    var l7FB = _n('view');
    _rz(z, l7FB, 'style', 26, e, s, gg);
    _(tGFB, l7FB);
    var bIFB = _v();
    _(tGFB, bIFB);
    if (_oz(z, 27, e, s, gg)) {
      bIFB.wxVkey = 1;
      var a8FB = _n('view');
      var t9FB = _n('view');
      _rz(z, t9FB, 'class', 28, e, s, gg);
      var e0FB = _oz(z, 29, e, s, gg);
      _(t9FB, e0FB);
      _(a8FB, t9FB);
      var bAGB = _n('view');
      _rz(z, bAGB, 'class', 30, e, s, gg);
      var oBGB = _oz(z, 31, e, s, gg);
      _(bAGB, oBGB);
      _(a8FB, bAGB);
      var xCGB = _n('view');
      _rz(z, xCGB, 'style', 32, e, s, gg);
      _(a8FB, xCGB);
      var oDGB = _n('view');
      _rz(z, oDGB, 'class', 33, e, s, gg);
      var fEGB = _oz(z, 34, e, s, gg);
      _(oDGB, fEGB);
      _(a8FB, oDGB);
      var cFGB = _n('view');
      _rz(z, cFGB, 'style', 35, e, s, gg);
      _(a8FB, cFGB);
      var hGGB = _n('view');
      _rz(z, hGGB, 'class', 36, e, s, gg);
      var oHGB = _v();
      _(hGGB, oHGB);
      var cIGB = function (lKGB, oJGB, aLGB, gg) {
        var eNGB = _n('view');
        _rz(z, eNGB, 'class', 39, lKGB, oJGB, gg);
        var bOGB = _oz(z, 40, lKGB, oJGB, gg);
        _(eNGB, bOGB);
        _(aLGB, eNGB);
        return aLGB;
      };
      oHGB.wxXCkey = 2;
      _2z(z, 37, cIGB, e, s, gg, oHGB, 'item', 'index', 'index');
      _(a8FB, hGGB);
      _(bIFB, a8FB);
    }
    var oPGB = _n('view');
    _rz(z, oPGB, 'style', 41, e, s, gg);
    _(tGFB, oPGB);
    eHFB.wxXCkey = 1;
    bIFB.wxXCkey = 1;
    _(aFFB, tGFB);
    _(r, aFFB);
    return r;
  };
  e_[x[106]] = { f: m106, j: [], i: [], ti: [], ic: [] };
  d_[x[107]] = {};
  var m107 = function (e, s, r, gg) {
    var z = gz$gwx_108();
    var oRGB = _v();
    _(r, oRGB);
    if (_oz(z, 0, e, s, gg)) {
      oRGB.wxVkey = 1;
      var fSGB = _mz(z, 'view', ['class', 1, 'style', 1], [], e, s, gg);
      _(oRGB, fSGB);
    }
    oRGB.wxXCkey = 1;
    return r;
  };
  e_[x[107]] = { f: m107, j: [], i: [], ti: [], ic: [] };
  d_[x[108]] = {};
  var m108 = function (e, s, r, gg) {
    var z = gz$gwx_109();
    var hUGB = _n('view');
    _rz(z, hUGB, 'class', 0, e, s, gg);
    var cWGB = _mz(z, 'navbar', ['bind:onClickBack', 1, 'title', 1, 'withback', 2], [], e, s, gg);
    _(hUGB, cWGB);
    var oXGB = _n('jmplacehold');
    _(hUGB, oXGB);
    var oVGB = _v();
    _(hUGB, oVGB);
    if (_oz(z, 4, e, s, gg)) {
      oVGB.wxVkey = 1;
      var lYGB = _n('view');
      var aZGB = _n('view');
      _rz(z, aZGB, 'class', 5, e, s, gg);
      var t1GB = _n('view');
      _rz(z, t1GB, 'style', 6, e, s, gg);
      _(aZGB, t1GB);
      var e2GB = _n('scan');
      _rz(z, e2GB, 'hasDevice', 7, e, s, gg);
      _(aZGB, e2GB);
      _(lYGB, aZGB);
      _(oVGB, lYGB);
    } else {
      oVGB.wxVkey = 2;
      var b3GB = _n('view');
      _rz(z, b3GB, 'style', 8, e, s, gg);
      var o4GB = _mz(z, 'view', ['class', 9, 'id', 1, 'ref', 2, 'style', 3], [], e, s, gg);
      var x5GB = _n('scan');
      _rz(z, x5GB, 'hasDevice', 13, e, s, gg);
      _(o4GB, x5GB);
      _(b3GB, o4GB);
      var o6GB = _mz(z, 'scroll-view', ['scrollY', 14, 'style', 1], [], e, s, gg);
      var f7GB = _v();
      _(o6GB, f7GB);
      var c8GB = function (o0GB, h9GB, cAHB, gg) {
        var lCHB = _n('view');
        var aDHB = _mz(
          z,
          'jmitem',
          [
            'bindtap',
            17,
            'content',
            1,
            'data-deviceId',
            2,
            'data-item',
            3,
            'data-jmztmxm',
            4,
            'data-mac',
            5,
            'model',
            6,
            'rssi',
            7,
            'title',
            8,
          ],
          [],
          o0GB,
          h9GB,
          gg
        );
        _(lCHB, aDHB);
        _(cAHB, lCHB);
        return cAHB;
      };
      f7GB.wxXCkey = 4;
      _2z(z, 16, c8GB, e, s, gg, f7GB, 'item', 'index', '');
      _(b3GB, o6GB);
      _(oVGB, b3GB);
    }
    var tEHB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 26, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var eFHB = _mz(
      z,
      'jmdialog',
      ['bind:onclickreconnect', 29, 'confirmText', 1, 'content', 2],
      [],
      e,
      s,
      gg
    );
    _(tEHB, eFHB);
    _(hUGB, tEHB);
    oVGB.wxXCkey = 1;
    oVGB.wxXCkey = 3;
    oVGB.wxXCkey = 3;
    _(r, hUGB);
    return r;
  };
  e_[x[108]] = { f: m108, j: [], i: [], ti: [], ic: [] };
  d_[x[109]] = {};
  var m109 = function (e, s, r, gg) {
    var z = gz$gwx_110();
    var oHHB = _n('view');
    _rz(z, oHHB, 'class', 0, e, s, gg);
    var xIHB = _v();
    _(oHHB, xIHB);
    if (_oz(z, 1, e, s, gg)) {
      xIHB.wxVkey = 1;
      var oNHB = _n('text');
      _rz(z, oNHB, 'style', 2, e, s, gg);
      var cOHB = _oz(z, 3, e, s, gg);
      _(oNHB, cOHB);
      _(xIHB, oNHB);
    }
    var oPHB = _n('text');
    _rz(z, oPHB, 'class', 4, e, s, gg);
    var lQHB = _oz(z, 5, e, s, gg);
    _(oPHB, lQHB);
    _(oHHB, oPHB);
    var aRHB = _mz(z, 'view', ['class', 6, 'style', 1], [], e, s, gg);
    var bUHB = _mz(
      z,
      'jmdetailbar',
      ['content', 8, 'title', 1, 'witharrow', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(aRHB, bUHB);
    var tSHB = _v();
    _(aRHB, tSHB);
    if (_oz(z, 12, e, s, gg)) {
      tSHB.wxVkey = 1;
      var oVHB = _mz(
        z,
        'jmdetailbar',
        ['content', 13, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(tSHB, oVHB);
    }
    var eTHB = _v();
    _(aRHB, eTHB);
    if (_oz(z, 17, e, s, gg)) {
      eTHB.wxVkey = 1;
      var xWHB = _mz(
        z,
        'jmdetailbar',
        ['content', 18, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(eTHB, xWHB);
    }
    tSHB.wxXCkey = 1;
    tSHB.wxXCkey = 3;
    eTHB.wxXCkey = 1;
    eTHB.wxXCkey = 3;
    _(oHHB, aRHB);
    var oJHB = _v();
    _(oHHB, oJHB);
    if (_oz(z, 22, e, s, gg)) {
      oJHB.wxVkey = 1;
      var oXHB = _n('text');
      _rz(z, oXHB, 'class', 23, e, s, gg);
      var fYHB = _oz(z, 24, e, s, gg);
      _(oXHB, fYHB);
      _(oJHB, oXHB);
    }
    var fKHB = _v();
    _(oHHB, fKHB);
    if (_oz(z, 25, e, s, gg)) {
      fKHB.wxVkey = 1;
      var cZHB = _mz(z, 'view', ['class', 26, 'style', 1], [], e, s, gg);
      var l5HB = _mz(
        z,
        'jmdetailbar',
        ['bind:onclick', 28, 'content', 1, 'title', 2, 'witharrow', 3, 'withdivider', 4],
        [],
        e,
        s,
        gg
      );
      _(cZHB, l5HB);
      var h1HB = _v();
      _(cZHB, h1HB);
      if (_oz(z, 33, e, s, gg)) {
        h1HB.wxVkey = 1;
        var a6HB = _mz(
          z,
          'jmdetailbar',
          ['bind:onclick', 34, 'content', 1, 'title', 2, 'witharrow', 3, 'withdivider', 4],
          [],
          e,
          s,
          gg
        );
        _(h1HB, a6HB);
      }
      var o2HB = _v();
      _(cZHB, o2HB);
      if (_oz(z, 39, e, s, gg)) {
        o2HB.wxVkey = 1;
        var t7HB = _mz(
          z,
          'jmdetailbar',
          ['content', 40, 'title', 1, 'witharrow', 2, 'withdivider', 3],
          [],
          e,
          s,
          gg
        );
        _(o2HB, t7HB);
      }
      var c3HB = _v();
      _(cZHB, c3HB);
      if (_oz(z, 44, e, s, gg)) {
        c3HB.wxVkey = 1;
        var e8HB = _mz(
          z,
          'jmdetailbar',
          ['bind:onclick', 45, 'content', 1, 'title', 2, 'witharrow', 3, 'withdivider', 4],
          [],
          e,
          s,
          gg
        );
        _(c3HB, e8HB);
      }
      var o4HB = _v();
      _(cZHB, o4HB);
      if (_oz(z, 50, e, s, gg)) {
        o4HB.wxVkey = 1;
        var b9HB = _mz(
          z,
          'jmdetailbar',
          ['bind:onclick', 51, 'content', 1, 'title', 2, 'witharrow', 3, 'withdivider', 4],
          [],
          e,
          s,
          gg
        );
        _(o4HB, b9HB);
      }
      h1HB.wxXCkey = 1;
      h1HB.wxXCkey = 3;
      o2HB.wxXCkey = 1;
      o2HB.wxXCkey = 3;
      c3HB.wxXCkey = 1;
      c3HB.wxXCkey = 3;
      o4HB.wxXCkey = 1;
      o4HB.wxXCkey = 3;
      _(fKHB, cZHB);
    }
    var cLHB = _v();
    _(oHHB, cLHB);
    if (_oz(z, 56, e, s, gg)) {
      cLHB.wxVkey = 1;
      var o0HB = _n('text');
      _rz(z, o0HB, 'class', 57, e, s, gg);
      var xAIB = _oz(z, 58, e, s, gg);
      _(o0HB, xAIB);
      _(cLHB, o0HB);
    }
    var hMHB = _v();
    _(oHHB, hMHB);
    if (_oz(z, 59, e, s, gg)) {
      hMHB.wxVkey = 1;
      var oBIB = _mz(z, 'view', ['class', 60, 'style', 1], [], e, s, gg);
      var fCIB = _mz(
        z,
        'jmdetailbar',
        ['content', 62, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(oBIB, fCIB);
      var cDIB = _mz(
        z,
        'jmdetailbar',
        ['content', 66, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(oBIB, cDIB);
      _(hMHB, oBIB);
    }
    var hEIB = _n('view');
    _rz(z, hEIB, 'style', 70, e, s, gg);
    _(oHHB, hEIB);
    var oFIB = _n('view');
    _rz(z, oFIB, 'class', 71, e, s, gg);
    var cGIB = _v();
    _(oFIB, cGIB);
    if (_oz(z, 72, e, s, gg)) {
      cGIB.wxVkey = 1;
      var oHIB = _mz(z, 'view', ['bindtap', 73, 'class', 1, 'style', 2], [], e, s, gg);
      var lIIB = _oz(z, 76, e, s, gg);
      _(oHIB, lIIB);
      _(cGIB, oHIB);
    }
    cGIB.wxXCkey = 1;
    _(oHHB, oFIB);
    var aJIB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 77, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var tKIB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 80, 'bind:onclickreconnect', 1, 'state', 2],
      [],
      e,
      s,
      gg
    );
    _(aJIB, tKIB);
    _(oHHB, aJIB);
    var eLIB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 83, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var bMIB = _mz(
      z,
      'jmmodelconfirm',
      ['bind:onclickcancel', 86, 'bind:onclickconfirm', 1, 'model', 2, 'name', 3],
      [],
      e,
      s,
      gg
    );
    _(eLIB, bMIB);
    _(oHHB, eLIB);
    var oNIB = _mz(
      z,
      'bottomdialog',
      [
        'autoClose',
        90,
        'bind:customEventHandler',
        1,
        'catchtouchmove',
        2,
        'clickOutHide',
        3,
        'id',
        4,
        'zIndexMaskValue',
        5,
      ],
      [],
      e,
      s,
      gg
    );
    var xOIB = _mz(
      z,
      'JConfirmDialog',
      ['bind:onclickconfirm', 96, 'confirmText', 1, 'hasBack', 2, 'hasCancel', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    var oPIB = _n('view');
    _rz(z, oPIB, 'class', 101, e, s, gg);
    var fQIB = _oz(z, 102, e, s, gg);
    _(oPIB, fQIB);
    _(xOIB, oPIB);
    _(oNIB, xOIB);
    _(oHHB, oNIB);
    xIHB.wxXCkey = 1;
    oJHB.wxXCkey = 1;
    fKHB.wxXCkey = 1;
    fKHB.wxXCkey = 3;
    cLHB.wxXCkey = 1;
    hMHB.wxXCkey = 1;
    hMHB.wxXCkey = 3;
    _(r, oHHB);
    return r;
  };
  e_[x[109]] = { f: m109, j: [], i: [], ti: [], ic: [] };
  d_[x[110]] = {};
  var m110 = function (e, s, r, gg) {
    var z = gz$gwx_111();
    var hSIB = _n('view');
    var oTIB = _mz(z, 'navbar', ['scrolltop', 0, 'title', 1, 'withback', 1], [], e, s, gg);
    _(hSIB, oTIB);
    var cUIB = _n('jmplacehold');
    _(hSIB, cUIB);
    var oVIB = _n('view');
    _rz(z, oVIB, 'class', 3, e, s, gg);
    var lWIB = _n('view');
    _rz(z, lWIB, 'style', 4, e, s, gg);
    var aXIB = _mz(z, 'image', ['class', 5, 'src', 1], [], e, s, gg);
    _(lWIB, aXIB);
    var tYIB = _mz(z, 'image', ['class', 7, 'src', 1], [], e, s, gg);
    _(lWIB, tYIB);
    _(oVIB, lWIB);
    var eZIB = _n('text');
    _rz(z, eZIB, 'class', 9, e, s, gg);
    var b1IB = _oz(z, 10, e, s, gg);
    _(eZIB, b1IB);
    _(oVIB, eZIB);
    var o2IB = _n('view');
    _rz(z, o2IB, 'class', 11, e, s, gg);
    var x3IB = _n('text');
    _rz(z, x3IB, 'class', 12, e, s, gg);
    var o4IB = _oz(z, 13, e, s, gg);
    _(x3IB, o4IB);
    _(o2IB, x3IB);
    var f5IB = _n('text');
    _rz(z, f5IB, 'class', 14, e, s, gg);
    var c6IB = _oz(z, 15, e, s, gg);
    _(f5IB, c6IB);
    _(o2IB, f5IB);
    var h7IB = _mz(z, 'text', ['class', 16, 'style', 1], [], e, s, gg);
    var o8IB = _oz(z, 18, e, s, gg);
    _(h7IB, o8IB);
    _(o2IB, h7IB);
    var c9IB = _v();
    _(o2IB, c9IB);
    var o0IB = function (aBJB, lAJB, tCJB, gg) {
      var bEJB = _n('view');
      var oFJB = _n('text');
      _rz(z, oFJB, 'class', 20, aBJB, lAJB, gg);
      var xGJB = _oz(z, 21, aBJB, lAJB, gg);
      _(oFJB, xGJB);
      _(bEJB, oFJB);
      _(tCJB, bEJB);
      return tCJB;
    };
    c9IB.wxXCkey = 2;
    _2z(z, 19, o0IB, e, s, gg, c9IB, 'item', 'index', '');
    _(oVIB, o2IB);
    _(hSIB, oVIB);
    _(r, hSIB);
    return r;
  };
  e_[x[110]] = { f: m110, j: [], i: [], ti: [], ic: [] };
  d_[x[111]] = {};
  var m111 = function (e, s, r, gg) {
    var z = gz$gwx_112();
    var fIJB = _n('view');
    _rz(z, fIJB, 'class', 0, e, s, gg);
    var cJJB = _mz(z, 'image', ['class', 1, 'src', 1], [], e, s, gg);
    _(fIJB, cJJB);
    var hKJB = _mz(z, 'jmtab', ['bind:onTabSelected', 3, 'nav_type', 1, 'type', 2], [], e, s, gg);
    _(fIJB, hKJB);
    var oLJB = _mz(
      z,
      'swiper',
      ['autoplay', 6, 'bindchange', 1, 'class', 2, 'current', 3, 'indicatorDots', 4],
      [],
      e,
      s,
      gg
    );
    var cMJB = _n('swiper-item');
    var oNJB = _n('jmscene');
    _rz(z, oNJB, 'bind:onModeChange', 11, e, s, gg);
    _(cMJB, oNJB);
    _(oLJB, cMJB);
    var lOJB = _n('swiper-item');
    var aPJB = _mz(z, 'image', ['class', 12, 'src', 1], [], e, s, gg);
    _(lOJB, aPJB);
    _(oLJB, lOJB);
    _(fIJB, oLJB);
    var tQJB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 14, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var eRJB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 17, 'bind:onclickreconnect', 1, 'errMsg', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(tQJB, eRJB);
    _(fIJB, tQJB);
    _(r, fIJB);
    return r;
  };
  e_[x[111]] = { f: m111, j: [], i: [], ti: [], ic: [] };
  d_[x[112]] = {};
  var m112 = function (e, s, r, gg) {
    var z = gz$gwx_113();
    var oTJB = _n('view');
    _rz(z, oTJB, 'class', 0, e, s, gg);
    var xUJB = _mz(
      z,
      'navbar',
      ['backscan', 1, 'scrolltop', 1, 'title', 2, 'withback', 3],
      [],
      e,
      s,
      gg
    );
    _(oTJB, xUJB);
    var oVJB = _n('view');
    _rz(z, oVJB, 'class', 5, e, s, gg);
    var fWJB = _mz(z, 'jmimage', ['class', 6, 'url', 1], [], e, s, gg);
    _(oVJB, fWJB);
    var cXJB = _mz(z, 'jmimage', ['class', 8, 'url', 1], [], e, s, gg);
    _(oVJB, cXJB);
    var hYJB = _n('div');
    _rz(z, hYJB, 'class', 10, e, s, gg);
    var oZJB = _mz(z, 'jminfoitem', ['style', 11, 'title', 1, 'unit', 2, 'value', 3], [], e, s, gg);
    _(hYJB, oZJB);
    var c1JB = _n('div');
    _rz(z, c1JB, 'class', 15, e, s, gg);
    _(hYJB, c1JB);
    var o2JB = _mz(z, 'jminfoitem', ['style', 16, 'title', 1, 'value', 2], [], e, s, gg);
    _(hYJB, o2JB);
    var l3JB = _n('div');
    _rz(z, l3JB, 'class', 19, e, s, gg);
    _(hYJB, l3JB);
    var a4JB = _mz(z, 'jminfoitem', ['style', 20, 'title', 1, 'value', 2], [], e, s, gg);
    _(hYJB, a4JB);
    _(oVJB, hYJB);
    var t5JB = _n('div');
    _rz(z, t5JB, 'class', 23, e, s, gg);
    var e6JB = _mz(
      z,
      'jmbuttonbar',
      ['bind:onclick', 24, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(t5JB, e6JB);
    var b7JB = _mz(
      z,
      'jmbuttonbar',
      ['bind:onclick', 29, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(t5JB, b7JB);
    _(oVJB, t5JB);
    var o8JB = _n('div');
    _rz(z, o8JB, 'class', 34, e, s, gg);
    var x9JB = _mz(
      z,
      'jmactionitem',
      ['bind:onclick', 35, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(o8JB, x9JB);
    var o0JB = _mz(
      z,
      'jmactionitem',
      ['bind:onclick', 40, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(o8JB, o0JB);
    var fAKB = _mz(
      z,
      'jmactionitem',
      ['bind:onclick', 45, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(o8JB, fAKB);
    var cBKB = _mz(
      z,
      'jmactionitem',
      ['bind:onclick', 50, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(o8JB, cBKB);
    _(oVJB, o8JB);
    var hCKB = _mz(
      z,
      'jmbuttonbig',
      ['bind:onclick', 55, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(oVJB, hCKB);
    _(oTJB, oVJB);
    var oDKB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 60, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var cEKB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 63, 'bind:onclickreconnect', 1, 'errMsg', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(oDKB, cEKB);
    _(oTJB, oDKB);
    _(r, oTJB);
    return r;
  };
  e_[x[112]] = { f: m112, j: [], i: [], ti: [], ic: [] };
  d_[x[113]] = {};
  var m113 = function (e, s, r, gg) {
    var z = gz$gwx_114();
    var lGKB = _n('view');
    _rz(z, lGKB, 'class', 0, e, s, gg);
    var aHKB = _mz(
      z,
      'JWheelPicker',
      [
        'bind:cancel',
        1,
        'bind:confirm',
        1,
        'defaultValue',
        2,
        'max',
        3,
        'min',
        4,
        'title',
        5,
        'unit',
        6,
      ],
      [],
      e,
      s,
      gg
    );
    _(lGKB, aHKB);
    _(r, lGKB);
    return r;
  };
  e_[x[113]] = { f: m113, j: [], i: [], ti: [], ic: [] };
  d_[x[114]] = {};
  var m114 = function (e, s, r, gg) {
    var z = gz$gwx_115();
    var eJKB = _n('view');
    _rz(z, eJKB, 'class', 0, e, s, gg);
    var bKKB = _mz(
      z,
      'navbar',
      ['backscan', 1, 'color', 1, 'scrolltop', 2, 'title', 3, 'withback', 4],
      [],
      e,
      s,
      gg
    );
    var oLKB = _n('view');
    _rz(z, oLKB, 'style', 6, e, s, gg);
    _(bKKB, oLKB);
    var xMKB = _n('jmtab');
    _rz(z, xMKB, 'bind:onTabSelected', 7, e, s, gg);
    _(bKKB, xMKB);
    _(eJKB, bKKB);
    var oNKB = _n('jmplacehold');
    _rz(z, oNKB, 'height', 8, e, s, gg);
    _(eJKB, oNKB);
    var fOKB = _mz(z, 'view', ['scrollY', -1, 'class', 9], [], e, s, gg);
    var cSKB = _n('view');
    _rz(z, cSKB, 'style', 10, e, s, gg);
    _(fOKB, cSKB);
    var cPKB = _v();
    _(fOKB, cPKB);
    if (_oz(z, 11, e, s, gg)) {
      cPKB.wxVkey = 1;
      var oTKB = _mz(
        z,
        'lightcolor',
        ['bind:onBrightnessChange', 12, 'bind:onColorChange', 1, 'brightness', 2],
        [],
        e,
        s,
        gg
      );
      _(cPKB, oTKB);
    }
    var hQKB = _v();
    _(fOKB, hQKB);
    if (_oz(z, 15, e, s, gg)) {
      hQKB.wxVkey = 1;
      var lUKB = _mz(
        z,
        'musicmode',
        [
          'bind:onBrightnessChange',
          16,
          'bind:onModeChange',
          1,
          'brightness',
          2,
          'mode',
          3,
          'speed',
          4,
        ],
        [],
        e,
        s,
        gg
      );
      _(hQKB, lUKB);
    }
    var oRKB = _v();
    _(fOKB, oRKB);
    if (_oz(z, 21, e, s, gg)) {
      oRKB.wxVkey = 1;
      var aVKB = _mz(
        z,
        'lightscene',
        [
          'bind:onBrightnessChange',
          22,
          'bind:onModeChange',
          1,
          'brightness',
          2,
          'mode',
          3,
          'speed',
          4,
        ],
        [],
        e,
        s,
        gg
      );
      _(oRKB, aVKB);
    }
    var tWKB = _n('view');
    _rz(z, tWKB, 'style', 27, e, s, gg);
    _(fOKB, tWKB);
    cPKB.wxXCkey = 1;
    cPKB.wxXCkey = 3;
    hQKB.wxXCkey = 1;
    hQKB.wxXCkey = 3;
    oRKB.wxXCkey = 1;
    oRKB.wxXCkey = 3;
    _(eJKB, fOKB);
    var eXKB = _mz(z, 'jmmenu', ['bind:onPowerBtnClick', 28, 'on', 1, 'style', 2], [], e, s, gg);
    _(eJKB, eXKB);
    var bYKB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 31, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var oZKB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 34, 'bind:onclickreconnect', 1, 'errMsg', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(bYKB, oZKB);
    _(eJKB, bYKB);
    _(r, eJKB);
    return r;
  };
  e_[x[114]] = { f: m114, j: [], i: [], ti: [], ic: [] };
  d_[x[115]] = {};
  var m115 = function (e, s, r, gg) {
    var z = gz$gwx_116();
    var o2KB = _n('view');
    _rz(z, o2KB, 'class', 0, e, s, gg);
    var c4KB = _mz(z, 'image', ['class', 1, 'src', 1], [], e, s, gg);
    _(o2KB, c4KB);
    var h5KB = _mz(z, 'navbar', ['scrolltop', 3, 'title', 1, 'withback', 2], [], e, s, gg);
    _(o2KB, h5KB);
    var o6KB = _mz(z, 'image', ['class', 6, 'src', 1], [], e, s, gg);
    _(o2KB, o6KB);
    var f3KB = _v();
    _(o2KB, f3KB);
    if (_oz(z, 8, e, s, gg)) {
      f3KB.wxVkey = 1;
      var c7KB = _mz(z, 'image', ['class', 9, 'src', 1], [], e, s, gg);
      _(f3KB, c7KB);
    }
    var o8KB = _n('view');
    _rz(z, o8KB, 'class', 11, e, s, gg);
    var l9KB = _n('view');
    _rz(z, l9KB, 'class', 12, e, s, gg);
    var a0KB = _n('text');
    _rz(z, a0KB, 'class', 13, e, s, gg);
    var tALB = _oz(z, 14, e, s, gg);
    _(a0KB, tALB);
    _(l9KB, a0KB);
    var eBLB = _mz(z, 'image', ['class', 15, 'src', 1], [], e, s, gg);
    _(l9KB, eBLB);
    _(o8KB, l9KB);
    var bCLB = _n('text');
    _rz(z, bCLB, 'class', 17, e, s, gg);
    var oDLB = _oz(z, 18, e, s, gg);
    _(bCLB, oDLB);
    _(o8KB, bCLB);
    _(o2KB, o8KB);
    var xELB = _mz(z, 'image', ['bind:tap', 19, 'class', 1, 'src', 2], [], e, s, gg);
    _(o2KB, xELB);
    var oFLB = _n('view');
    _rz(z, oFLB, 'class', 22, e, s, gg);
    var fGLB = _mz(z, 'image', ['class', 23, 'src', 1], [], e, s, gg);
    _(oFLB, fGLB);
    var cHLB = _n('view');
    _rz(z, cHLB, 'class', 25, e, s, gg);
    var hILB = _mz(z, 'view', ['bind:tap', 26, 'class', 1], [], e, s, gg);
    var oJLB = _mz(z, 'image', ['class', 28, 'src', 1], [], e, s, gg);
    _(hILB, oJLB);
    var cKLB = _n('text');
    _rz(z, cKLB, 'class', 30, e, s, gg);
    var oLLB = _oz(z, 31, e, s, gg);
    _(cKLB, oLLB);
    _(hILB, cKLB);
    _(cHLB, hILB);
    var lMLB = _n('text');
    _rz(z, lMLB, 'class', 32, e, s, gg);
    var aNLB = _oz(z, 33, e, s, gg);
    _(lMLB, aNLB);
    _(cHLB, lMLB);
    var tOLB = _mz(z, 'view', ['bind:tap', 34, 'class', 1], [], e, s, gg);
    var ePLB = _mz(z, 'image', ['class', 36, 'src', 1], [], e, s, gg);
    _(tOLB, ePLB);
    var bQLB = _n('text');
    _rz(z, bQLB, 'class', 38, e, s, gg);
    var oRLB = _oz(z, 39, e, s, gg);
    _(bQLB, oRLB);
    _(tOLB, bQLB);
    _(cHLB, tOLB);
    _(oFLB, cHLB);
    _(o2KB, oFLB);
    var xSLB = _n('bottomdialog');
    _rz(z, xSLB, 'id', 40, e, s, gg);
    var oTLB = _mz(
      z,
      'radiopicker',
      ['bind:onclickcancel', 41, 'bind:onclickconfirm', 1, 'default', 2, 'selected', 3, 'style', 4],
      [],
      e,
      s,
      gg
    );
    _(xSLB, oTLB);
    _(o2KB, xSLB);
    var fULB = _n('bottomdialog');
    _rz(z, fULB, 'id', 46, e, s, gg);
    var cVLB = _mz(
      z,
      'singlepicker',
      ['bind:onclickcancel', 47, 'bind:onclickconfirm', 1, 'default', 2, 'style', 3],
      [],
      e,
      s,
      gg
    );
    _(fULB, cVLB);
    _(o2KB, fULB);
    var hWLB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 51, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var oXLB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 54, 'bind:onclickreconnect', 1, 'errMsg', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(hWLB, oXLB);
    _(o2KB, hWLB);
    f3KB.wxXCkey = 1;
    _(r, o2KB);
    return r;
  };
  e_[x[115]] = { f: m115, j: [], i: [], ti: [], ic: [] };
  d_[x[116]] = {};
  var m116 = function (e, s, r, gg) {
    var z = gz$gwx_117();
    var oZLB = _n('view');
    _rz(z, oZLB, 'class', 0, e, s, gg);
    var l1LB = _mz(
      z,
      'navbar',
      ['backscan', 1, 'bind:onClickBack', 1, 'scrolltop', 2, 'title', 3, 'withback', 4],
      [],
      e,
      s,
      gg
    );
    _(oZLB, l1LB);
    var a2LB = _n('view');
    _rz(z, a2LB, 'class', 6, e, s, gg);
    var t3LB = _v();
    _(a2LB, t3LB);
    if (_oz(z, 7, e, s, gg)) {
      t3LB.wxVkey = 1;
      var e4LB = _mz(
        z,
        'topview',
        [
          'allTemp',
          8,
          'bind:onclickerrorbar',
          1,
          'bind:onstep',
          2,
          'enable',
          3,
          'errorCode',
          4,
          'errorMsg',
          5,
          'model',
          6,
          'seatTempLevel',
          7,
        ],
        [],
        e,
        s,
        gg
      );
      _(t3LB, e4LB);
    } else {
      t3LB.wxVkey = 2;
      var b5LB = _n('jmstate');
      _rz(z, b5LB, 'title', 16, e, s, gg);
      _(t3LB, b5LB);
    }
    var o6LB = _n('view');
    _rz(z, o6LB, 'class', 17, e, s, gg);
    var x7LB = _v();
    _(o6LB, x7LB);
    if (_oz(z, 18, e, s, gg)) {
      x7LB.wxVkey = 1;
      var o8LB = _n('view');
      _rz(z, o8LB, 'class', 19, e, s, gg);
      var f9LB = _mz(
        z,
        'jmbuttonbar',
        ['bind:onclick', 20, 'enable', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
        [],
        e,
        s,
        gg
      );
      _(o8LB, f9LB);
      var c0LB = _mz(
        z,
        'jmbuttonbar',
        ['bind:onclick', 26, 'enable', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
        [],
        e,
        s,
        gg
      );
      _(o8LB, c0LB);
      _(x7LB, o8LB);
    }
    var hAMB = _mz(z, 'view', ['class', 32, 'style', 1], [], e, s, gg);
    var oBMB = _mz(
      z,
      'jmbutton',
      ['bind:onclick', 34, 'enable', 1, 'icon', 2, 'on', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(hAMB, oBMB);
    var cCMB = _mz(
      z,
      'jmbutton',
      ['bind:onclick', 39, 'enable', 1, 'icon', 2, 'on', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(hAMB, cCMB);
    var oDMB = _mz(
      z,
      'jmbutton',
      ['bind:onclick', 44, 'enable', 1, 'icon', 2, 'on', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(hAMB, oDMB);
    _(o6LB, hAMB);
    var lEMB = _n('view');
    _rz(z, lEMB, 'class', 49, e, s, gg);
    var aFMB = _mz(z, 'jmbar', ['bind:onclick', 50, 'icon', 1, 'title', 2], [], e, s, gg);
    _(lEMB, aFMB);
    _(o6LB, lEMB);
    var tGMB = _n('view');
    _rz(z, tGMB, 'class', 53, e, s, gg);
    var eHMB = _mz(z, 'jmbar', ['bind:onclick', 54, 'icon', 1, 'title', 2], [], e, s, gg);
    _(tGMB, eHMB);
    _(o6LB, tGMB);
    var bIMB = _n('view');
    _rz(z, bIMB, 'style', 57, e, s, gg);
    _(o6LB, bIMB);
    x7LB.wxXCkey = 1;
    x7LB.wxXCkey = 3;
    _(a2LB, o6LB);
    t3LB.wxXCkey = 1;
    t3LB.wxXCkey = 3;
    t3LB.wxXCkey = 3;
    _(oZLB, a2LB);
    var oJMB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 58, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var xKMB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 61, 'bind:onclickreconnect', 1, 'errMsg', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(oJMB, xKMB);
    _(oZLB, oJMB);
    var oLMB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 65, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var fMMB = _mz(
      z,
      'jmphone',
      ['bind:onclickcancel', 68, 'bind:onclickreconnect', 1],
      [],
      e,
      s,
      gg
    );
    _(oLMB, fMMB);
    _(oZLB, oLMB);
    _(r, oZLB);
    return r;
  };
  e_[x[116]] = { f: m116, j: [], i: [], ti: [], ic: [] };
  d_[x[117]] = {};
  var m117 = function (e, s, r, gg) {
    var z = gz$gwx_118();
    var hOMB = _n('view');
    var oPMB = _mz(z, 'navbar', ['scrolltop', 0, 'title', 1, 'withback', 1], [], e, s, gg);
    _(hOMB, oPMB);
    var cQMB = _n('jmplacehold');
    _(hOMB, cQMB);
    var oRMB = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg);
    var aTMB = _mz(z, 'jmswitchbar', ['bind:onSwitch', 5, 'checked', 1, 'title', 2], [], e, s, gg);
    _(oRMB, aTMB);
    var tUMB = _mz(z, 'jmswitchbar', ['bind:onSwitch', 8, 'checked', 1, 'title', 2], [], e, s, gg);
    _(oRMB, tUMB);
    var eVMB = _mz(z, 'jmswitchbar', ['bind:onSwitch', 11, 'checked', 1, 'title', 2], [], e, s, gg);
    _(oRMB, eVMB);
    var bWMB = _mz(
      z,
      'jmswitchbar',
      ['bind:onSwitch', 14, 'checked', 1, 'title', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(oRMB, bWMB);
    var lSMB = _v();
    _(oRMB, lSMB);
    if (_oz(z, 18, e, s, gg)) {
      lSMB.wxVkey = 1;
      var oXMB = _mz(
        z,
        'jmswitchbar',
        ['bind:onSwitch', 19, 'checked', 1, 'title', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(lSMB, oXMB);
    }
    lSMB.wxXCkey = 1;
    lSMB.wxXCkey = 3;
    _(hOMB, oRMB);
    var xYMB = _mz(z, 'view', ['class', 23, 'style', 1], [], e, s, gg);
    var oZMB = _mz(
      z,
      'jmdetailbar',
      ['bind:onclick', 25, 'content', 1, 'title', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(xYMB, oZMB);
    _(hOMB, xYMB);
    var f1MB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 29, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var c2MB = _mz(
      z,
      'jminputdialog',
      ['bind:onclickcancel', 32, 'bind:onclickconfirm', 1, 'content', 2],
      [],
      e,
      s,
      gg
    );
    _(f1MB, c2MB);
    _(hOMB, f1MB);
    _(r, hOMB);
    return r;
  };
  e_[x[117]] = { f: m117, j: [], i: [], ti: [], ic: [] };
  d_[x[118]] = {};
  var m118 = function (e, s, r, gg) {
    var z = gz$gwx_119();
    var o4MB = _n('view');
    _rz(z, o4MB, 'class', 0, e, s, gg);
    var c5MB = _mz(z, 'navbar', ['scrolltop', 1, 'title', 1, 'withback', 2], [], e, s, gg);
    _(o4MB, c5MB);
    var o6MB = _n('jmplacehold');
    _(o4MB, o6MB);
    var l7MB = _n('view');
    _rz(z, l7MB, 'style', 4, e, s, gg);
    _(o4MB, l7MB);
    var a8MB = _n('view');
    _rz(z, a8MB, 'class', 5, e, s, gg);
    var t9MB = _n('view');
    _rz(z, t9MB, 'style', 6, e, s, gg);
    _(a8MB, t9MB);
    var e0MB = _mz(z, 'jmimage', ['class', 7, 'url', 1], [], e, s, gg);
    _(a8MB, e0MB);
    var bANB = _n('text');
    _rz(z, bANB, 'class', 9, e, s, gg);
    var oBNB = _oz(z, 10, e, s, gg);
    _(bANB, oBNB);
    _(a8MB, bANB);
    var xCNB = _n('view');
    _rz(z, xCNB, 'class', 11, e, s, gg);
    _(a8MB, xCNB);
    var oDNB = _n('text');
    _rz(z, oDNB, 'class', 12, e, s, gg);
    var fENB = _oz(z, 13, e, s, gg);
    _(oDNB, fENB);
    _(a8MB, oDNB);
    var cFNB = _n('view');
    _rz(z, cFNB, 'class', 14, e, s, gg);
    var hGNB = _v();
    _(cFNB, hGNB);
    var oHNB = function (oJNB, cINB, lKNB, gg) {
      var tMNB = _n('view');
      var bONB = _mz(z, 'view', ['bind:tap', 17, 'class', 1], [], oJNB, cINB, gg);
      var oPNB = _mz(z, 'jmimage', ['class', 19, 'url', 1], [], oJNB, cINB, gg);
      _(bONB, oPNB);
      var xQNB = _n('text');
      _rz(z, xQNB, 'class', 21, oJNB, cINB, gg);
      var oRNB = _oz(z, 22, oJNB, cINB, gg);
      _(xQNB, oRNB);
      _(bONB, xQNB);
      var fSNB = _n('div');
      _rz(z, fSNB, 'style', 23, oJNB, cINB, gg);
      _(bONB, fSNB);
      var cTNB = _n('text');
      _rz(z, cTNB, 'class', 24, oJNB, cINB, gg);
      var hUNB = _oz(z, 25, oJNB, cINB, gg);
      _(cTNB, hUNB);
      _(bONB, cTNB);
      var oVNB = _mz(z, 'image', ['class', 26, 'src', 1], [], oJNB, cINB, gg);
      _(bONB, oVNB);
      _(tMNB, bONB);
      var eNNB = _v();
      _(tMNB, eNNB);
      if (_oz(z, 28, oJNB, cINB, gg)) {
        eNNB.wxVkey = 1;
        var cWNB = _n('view');
        _rz(z, cWNB, 'class', 29, oJNB, cINB, gg);
        _(eNNB, cWNB);
      }
      eNNB.wxXCkey = 1;
      _(lKNB, tMNB);
      return lKNB;
    };
    hGNB.wxXCkey = 4;
    _2z(z, 16, oHNB, e, s, gg, hGNB, 'item', 'key', '');
    _(a8MB, cFNB);
    var oXNB = _mz(z, 'text', ['class', 30, 'style', 1], [], e, s, gg);
    var lYNB = _oz(z, 32, e, s, gg);
    _(oXNB, lYNB);
    _(a8MB, oXNB);
    var aZNB = _n('view');
    _rz(z, aZNB, 'class', 33, e, s, gg);
    var t1NB = _v();
    _(aZNB, t1NB);
    var e2NB = function (o4NB, b3NB, x5NB, gg) {
      var f7NB = _n('view');
      var h9NB = _mz(z, 'view', ['bind:tap', 36, 'class', 1], [], o4NB, b3NB, gg);
      var o0NB = _mz(z, 'jmimage', ['class', 38, 'url', 1], [], o4NB, b3NB, gg);
      _(h9NB, o0NB);
      var cAOB = _n('text');
      _rz(z, cAOB, 'class', 40, o4NB, b3NB, gg);
      var oBOB = _oz(z, 41, o4NB, b3NB, gg);
      _(cAOB, oBOB);
      _(h9NB, cAOB);
      var lCOB = _n('div');
      _rz(z, lCOB, 'style', 42, o4NB, b3NB, gg);
      _(h9NB, lCOB);
      var aDOB = _n('text');
      _rz(z, aDOB, 'class', 43, o4NB, b3NB, gg);
      var tEOB = _oz(z, 44, o4NB, b3NB, gg);
      _(aDOB, tEOB);
      _(h9NB, aDOB);
      var eFOB = _mz(z, 'image', ['class', 45, 'src', 1], [], o4NB, b3NB, gg);
      _(h9NB, eFOB);
      _(f7NB, h9NB);
      var c8NB = _v();
      _(f7NB, c8NB);
      if (_oz(z, 47, o4NB, b3NB, gg)) {
        c8NB.wxVkey = 1;
        var bGOB = _n('view');
        _rz(z, bGOB, 'class', 48, o4NB, b3NB, gg);
        _(c8NB, bGOB);
      }
      c8NB.wxXCkey = 1;
      _(x5NB, f7NB);
      return x5NB;
    };
    t1NB.wxXCkey = 4;
    _2z(z, 35, e2NB, e, s, gg, t1NB, 'item', 'key', '');
    _(a8MB, aZNB);
    var oHOB = _n('view');
    _rz(z, oHOB, 'style', 49, e, s, gg);
    _(a8MB, oHOB);
    _(o4MB, a8MB);
    var xIOB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 50, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var oJOB = _mz(
      z,
      'jminputdialog',
      ['bind:onclickcancel', 53, 'bind:onclickconfirm', 1, 'content', 2],
      [],
      e,
      s,
      gg
    );
    _(xIOB, oJOB);
    _(o4MB, xIOB);
    _(r, o4MB);
    return r;
  };
  e_[x[118]] = { f: m118, j: [], i: [], ti: [], ic: [] };
  d_[x[119]] = {};
  var m119 = function (e, s, r, gg) {
    var z = gz$gwx_120();
    var cLOB = _n('view');
    _rz(z, cLOB, 'class', 0, e, s, gg);
    var hMOB = _mz(z, 'navbar', ['scrolltop', 1, 'title', 1, 'withback', 2], [], e, s, gg);
    _(cLOB, hMOB);
    var oNOB = _n('jmplacehold');
    _(cLOB, oNOB);
    var cOOB = _n('view');
    _rz(z, cOOB, 'style', 4, e, s, gg);
    _(cLOB, cOOB);
    var oPOB = _n('text');
    _rz(z, oPOB, 'class', 5, e, s, gg);
    var lQOB = _oz(z, 6, e, s, gg);
    _(oPOB, lQOB);
    _(cLOB, oPOB);
    var aROB = _v();
    _(cLOB, aROB);
    var tSOB = function (bUOB, eTOB, oVOB, gg) {
      var oXOB = _n('view');
      var fYOB = _mz(
        z,
        'jmcustom',
        [
          'bind:onclick',
          9,
          'bind:onclickitem',
          1,
          'checked',
          2,
          'data-index',
          3,
          'data-item',
          4,
          'icon',
          5,
          'title',
          6,
        ],
        [],
        bUOB,
        eTOB,
        gg
      );
      _(oXOB, fYOB);
      _(oVOB, oXOB);
      return oVOB;
    };
    aROB.wxXCkey = 4;
    _2z(z, 7, tSOB, e, s, gg, aROB, 'item', 'index', '');
    _(r, cLOB);
    return r;
  };
  e_[x[119]] = { f: m119, j: [], i: [], ti: [], ic: [] };
  d_[x[120]] = {};
  var m120 = function (e, s, r, gg) {
    var z = gz$gwx_121();
    var h1OB = _n('view');
    _rz(z, h1OB, 'class', 0, e, s, gg);
    var o2OB = _n('view');
    _rz(z, o2OB, 'class', 1, e, s, gg);
    var c3OB = _mz(
      z,
      'topview',
      [
        'allTemp',
        2,
        'bind:onclickcustomsetting',
        1,
        'bind:onclickerrorbar',
        2,
        'bind:onstep',
        3,
        'enable',
        4,
        'errorCode',
        5,
        'errorMsg',
        6,
        'isOnWorking',
        7,
        'model',
        8,
        'seatTempLevel',
        9,
        'workState',
        10,
      ],
      [],
      e,
      s,
      gg
    );
    _(o2OB, c3OB);
    var o4OB = _n('view');
    _rz(z, o4OB, 'class', 13, e, s, gg);
    var l5OB = _v();
    _(o4OB, l5OB);
    if (_oz(z, 14, e, s, gg)) {
      l5OB.wxVkey = 1;
      var a6OB = _n('view');
      _rz(z, a6OB, 'class', 15, e, s, gg);
      var t7OB = _v();
      _(a6OB, t7OB);
      if (_oz(z, 16, e, s, gg)) {
        t7OB.wxVkey = 1;
        var oBPB = _n('div');
        _rz(z, oBPB, 'class', 17, e, s, gg);
        var fCPB = _v();
        _(oBPB, fCPB);
        var cDPB = function (oFPB, hEPB, cGPB, gg) {
          var lIPB = _mz(
            z,
            'jmbuttonbar',
            [
              'bind:onclick',
              20,
              'data-item',
              1,
              'icon',
              2,
              'on',
              3,
              'showContent',
              4,
              'style',
              5,
              'title',
              6,
            ],
            [],
            oFPB,
            hEPB,
            gg
          );
          _(cGPB, lIPB);
          return cGPB;
        };
        fCPB.wxXCkey = 4;
        _2z(z, 18, cDPB, e, s, gg, fCPB, 'item', 'index', '{{index}}');
        _(t7OB, oBPB);
      }
      var e8OB = _v();
      _(a6OB, e8OB);
      if (_oz(z, 27, e, s, gg)) {
        e8OB.wxVkey = 1;
        var aJPB = _n('div');
        _rz(z, aJPB, 'class', 28, e, s, gg);
        var tKPB = _v();
        _(aJPB, tKPB);
        var eLPB = function (oNPB, bMPB, xOPB, gg) {
          var fQPB = _v();
          _(xOPB, fQPB);
          if (_oz(z, 31, oNPB, bMPB, gg)) {
            fQPB.wxVkey = 1;
            var cRPB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 32, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              oNPB,
              bMPB,
              gg
            );
            _(fQPB, cRPB);
          }
          fQPB.wxXCkey = 1;
          fQPB.wxXCkey = 3;
          return xOPB;
        };
        tKPB.wxXCkey = 4;
        _2z(z, 29, eLPB, e, s, gg, tKPB, 'item', 'index', '{{index}}');
        _(e8OB, aJPB);
      }
      var b9OB = _v();
      _(a6OB, b9OB);
      if (_oz(z, 38, e, s, gg)) {
        b9OB.wxVkey = 1;
        var hSPB = _n('div');
        _rz(z, hSPB, 'class', 39, e, s, gg);
        var oTPB = _v();
        _(hSPB, oTPB);
        var cUPB = function (lWPB, oVPB, aXPB, gg) {
          var eZPB = _v();
          _(aXPB, eZPB);
          if (_oz(z, 42, lWPB, oVPB, gg)) {
            eZPB.wxVkey = 1;
            var b1PB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 43, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              lWPB,
              oVPB,
              gg
            );
            _(eZPB, b1PB);
          }
          eZPB.wxXCkey = 1;
          eZPB.wxXCkey = 3;
          return aXPB;
        };
        oTPB.wxXCkey = 4;
        _2z(z, 40, cUPB, e, s, gg, oTPB, 'item', 'index', '{{index}}');
        _(b9OB, hSPB);
      }
      var o0OB = _v();
      _(a6OB, o0OB);
      if (_oz(z, 49, e, s, gg)) {
        o0OB.wxVkey = 1;
        var o2PB = _n('div');
        _rz(z, o2PB, 'class', 50, e, s, gg);
        var x3PB = _v();
        _(o2PB, x3PB);
        var o4PB = function (c6PB, f5PB, h7PB, gg) {
          var c9PB = _v();
          _(h7PB, c9PB);
          if (_oz(z, 53, c6PB, f5PB, gg)) {
            c9PB.wxVkey = 1;
            var o0PB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 54, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              c6PB,
              f5PB,
              gg
            );
            _(c9PB, o0PB);
          }
          c9PB.wxXCkey = 1;
          c9PB.wxXCkey = 3;
          return h7PB;
        };
        x3PB.wxXCkey = 4;
        _2z(z, 51, o4PB, e, s, gg, x3PB, 'item', 'index', '{{index}}');
        _(o0OB, o2PB);
      }
      var xAPB = _v();
      _(a6OB, xAPB);
      if (_oz(z, 60, e, s, gg)) {
        xAPB.wxVkey = 1;
        var lAQB = _n('div');
        _rz(z, lAQB, 'class', 61, e, s, gg);
        var aBQB = _v();
        _(lAQB, aBQB);
        var tCQB = function (bEQB, eDQB, oFQB, gg) {
          var oHQB = _v();
          _(oFQB, oHQB);
          if (_oz(z, 64, bEQB, eDQB, gg)) {
            oHQB.wxVkey = 1;
            var fIQB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 65, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              bEQB,
              eDQB,
              gg
            );
            _(oHQB, fIQB);
          }
          oHQB.wxXCkey = 1;
          oHQB.wxXCkey = 3;
          return oFQB;
        };
        aBQB.wxXCkey = 4;
        _2z(z, 62, tCQB, e, s, gg, aBQB, 'item', 'index', '{{index}}');
        _(xAPB, lAQB);
      }
      t7OB.wxXCkey = 1;
      t7OB.wxXCkey = 3;
      e8OB.wxXCkey = 1;
      e8OB.wxXCkey = 3;
      b9OB.wxXCkey = 1;
      b9OB.wxXCkey = 3;
      o0OB.wxXCkey = 1;
      o0OB.wxXCkey = 3;
      xAPB.wxXCkey = 1;
      xAPB.wxXCkey = 3;
      _(l5OB, a6OB);
    }
    var cJQB = _n('div');
    _rz(z, cJQB, 'class', 71, e, s, gg);
    var hKQB = _mz(
      z,
      'jmactionitem',
      ['bind:onclick', 72, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(cJQB, hKQB);
    var oLQB = _mz(
      z,
      'jmactionitem',
      ['bind:onclick', 77, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(cJQB, oLQB);
    var cMQB = _mz(
      z,
      'jmactionitem',
      ['bind:onclick', 82, 'icon', 1, 'on', 2, 'style', 3, 'title', 4],
      [],
      e,
      s,
      gg
    );
    _(cJQB, cMQB);
    _(o4OB, cJQB);
    var oNQB = _n('div');
    _rz(z, oNQB, 'class', 87, e, s, gg);
    var lOQB = _mz(
      z,
      'jmslider',
      ['bind:onchange', 88, 'maxvalue', 1, 'minvalue', 2, 'title', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    _(oNQB, lOQB);
    _(o4OB, oNQB);
    var aPQB = _n('div');
    _rz(z, aPQB, 'class', 93, e, s, gg);
    var tQQB = _mz(
      z,
      'jmbuttonbar',
      ['bind:onclick', 94, 'icon', 1, 'on', 2, 'showContent', 3, 'style', 4, 'title', 5],
      [],
      e,
      s,
      gg
    );
    _(aPQB, tQQB);
    var eRQB = _mz(
      z,
      'jmbuttonbar',
      ['bind:onclick', 100, 'icon', 1, 'on', 2, 'showContent', 3, 'style', 4, 'title', 5],
      [],
      e,
      s,
      gg
    );
    _(aPQB, eRQB);
    _(o4OB, aPQB);
    var bSQB = _n('view');
    _rz(z, bSQB, 'style', 106, e, s, gg);
    _(o4OB, bSQB);
    l5OB.wxXCkey = 1;
    l5OB.wxXCkey = 3;
    _(o2OB, o4OB);
    _(h1OB, o2OB);
    var oTQB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 107, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var xUQB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 110, 'bind:onclickreconnect', 1, 'errMsg', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(oTQB, xUQB);
    _(h1OB, oTQB);
    var oVQB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 114, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var fWQB = _mz(
      z,
      'jmphone',
      ['bind:onclickcancel', 117, 'bind:onclickreconnect', 1],
      [],
      e,
      s,
      gg
    );
    _(oVQB, fWQB);
    _(h1OB, oVQB);
    _(r, h1OB);
    return r;
  };
  e_[x[120]] = { f: m120, j: [], i: [], ti: [], ic: [] };
  d_[x[121]] = {};
  var m121 = function (e, s, r, gg) {
    var z = gz$gwx_122();
    var hYQB = _n('view');
    _rz(z, hYQB, 'class', 0, e, s, gg);
    var oZQB = _n('view');
    _rz(z, oZQB, 'class', 1, e, s, gg);
    var c1QB = _mz(
      z,
      'topview',
      [
        'allTemp',
        2,
        'bind:onclickcustomsetting',
        1,
        'bind:onclickerrorbar',
        2,
        'bind:onstep',
        3,
        'enable',
        4,
        'errorCode',
        5,
        'errorMsg',
        6,
        'isOnWorking',
        7,
        'model',
        8,
        'seatTempLevel',
        9,
        'version2',
        10,
        'workState',
        11,
      ],
      [],
      e,
      s,
      gg
    );
    _(oZQB, c1QB);
    var o2QB = _n('view');
    _rz(z, o2QB, 'class', 14, e, s, gg);
    var l3QB = _v();
    _(o2QB, l3QB);
    if (_oz(z, 15, e, s, gg)) {
      l3QB.wxVkey = 1;
      var a4QB = _n('view');
      _rz(z, a4QB, 'class', 16, e, s, gg);
      var t5QB = _v();
      _(a4QB, t5QB);
      if (_oz(z, 17, e, s, gg)) {
        t5QB.wxVkey = 1;
        var o0QB = _n('div');
        _rz(z, o0QB, 'class', 18, e, s, gg);
        var fARB = _v();
        _(o0QB, fARB);
        var cBRB = function (oDRB, hCRB, cERB, gg) {
          var lGRB = _mz(
            z,
            'jmbuttonbar',
            [
              'bind:onclick',
              21,
              'data-item',
              1,
              'icon',
              2,
              'on',
              3,
              'showContent',
              4,
              'style',
              5,
              'title',
              6,
            ],
            [],
            oDRB,
            hCRB,
            gg
          );
          _(cERB, lGRB);
          return cERB;
        };
        fARB.wxXCkey = 4;
        _2z(z, 19, cBRB, e, s, gg, fARB, 'item', 'index', '{{index}}');
        _(t5QB, o0QB);
      }
      var e6QB = _v();
      _(a4QB, e6QB);
      if (_oz(z, 28, e, s, gg)) {
        e6QB.wxVkey = 1;
        var aHRB = _n('div');
        _rz(z, aHRB, 'class', 29, e, s, gg);
        var tIRB = _v();
        _(aHRB, tIRB);
        var eJRB = function (oLRB, bKRB, xMRB, gg) {
          var fORB = _v();
          _(xMRB, fORB);
          if (_oz(z, 32, oLRB, bKRB, gg)) {
            fORB.wxVkey = 1;
            var cPRB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 33, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              oLRB,
              bKRB,
              gg
            );
            _(fORB, cPRB);
          }
          fORB.wxXCkey = 1;
          fORB.wxXCkey = 3;
          return xMRB;
        };
        tIRB.wxXCkey = 4;
        _2z(z, 30, eJRB, e, s, gg, tIRB, 'item', 'index', '{{index}}');
        _(e6QB, aHRB);
      }
      var b7QB = _v();
      _(a4QB, b7QB);
      if (_oz(z, 39, e, s, gg)) {
        b7QB.wxVkey = 1;
        var hQRB = _n('div');
        _rz(z, hQRB, 'class', 40, e, s, gg);
        var oRRB = _v();
        _(hQRB, oRRB);
        var cSRB = function (lURB, oTRB, aVRB, gg) {
          var eXRB = _v();
          _(aVRB, eXRB);
          if (_oz(z, 43, lURB, oTRB, gg)) {
            eXRB.wxVkey = 1;
            var bYRB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 44, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              lURB,
              oTRB,
              gg
            );
            _(eXRB, bYRB);
          }
          eXRB.wxXCkey = 1;
          eXRB.wxXCkey = 3;
          return aVRB;
        };
        oRRB.wxXCkey = 4;
        _2z(z, 41, cSRB, e, s, gg, oRRB, 'item', 'index', '{{index}}');
        _(b7QB, hQRB);
      }
      var o8QB = _v();
      _(a4QB, o8QB);
      if (_oz(z, 50, e, s, gg)) {
        o8QB.wxVkey = 1;
        var oZRB = _n('div');
        _rz(z, oZRB, 'class', 51, e, s, gg);
        var x1RB = _v();
        _(oZRB, x1RB);
        var o2RB = function (c4RB, f3RB, h5RB, gg) {
          var c7RB = _v();
          _(h5RB, c7RB);
          if (_oz(z, 54, c4RB, f3RB, gg)) {
            c7RB.wxVkey = 1;
            var o8RB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 55, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              c4RB,
              f3RB,
              gg
            );
            _(c7RB, o8RB);
          }
          c7RB.wxXCkey = 1;
          c7RB.wxXCkey = 3;
          return h5RB;
        };
        x1RB.wxXCkey = 4;
        _2z(z, 52, o2RB, e, s, gg, x1RB, 'item', 'index', '{{index}}');
        _(o8QB, oZRB);
      }
      var x9QB = _v();
      _(a4QB, x9QB);
      if (_oz(z, 61, e, s, gg)) {
        x9QB.wxVkey = 1;
        var l9RB = _n('div');
        _rz(z, l9RB, 'class', 62, e, s, gg);
        var a0RB = _v();
        _(l9RB, a0RB);
        var tASB = function (bCSB, eBSB, oDSB, gg) {
          var oFSB = _v();
          _(oDSB, oFSB);
          if (_oz(z, 65, bCSB, eBSB, gg)) {
            oFSB.wxVkey = 1;
            var fGSB = _mz(
              z,
              'jmactionitem',
              ['bind:onclick', 66, 'data-item', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
              [],
              bCSB,
              eBSB,
              gg
            );
            _(oFSB, fGSB);
          }
          oFSB.wxXCkey = 1;
          oFSB.wxXCkey = 3;
          return oDSB;
        };
        a0RB.wxXCkey = 4;
        _2z(z, 63, tASB, e, s, gg, a0RB, 'item', 'index', '{{index}}');
        _(x9QB, l9RB);
      }
      t5QB.wxXCkey = 1;
      t5QB.wxXCkey = 3;
      e6QB.wxXCkey = 1;
      e6QB.wxXCkey = 3;
      b7QB.wxXCkey = 1;
      b7QB.wxXCkey = 3;
      o8QB.wxXCkey = 1;
      o8QB.wxXCkey = 3;
      x9QB.wxXCkey = 1;
      x9QB.wxXCkey = 3;
      _(l3QB, a4QB);
    }
    var cHSB = _n('div');
    _rz(z, cHSB, 'class', 72, e, s, gg);
    var hISB = _mz(
      z,
      'jmactionitem',
      ['anim', 73, 'bind:onclick', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
      [],
      e,
      s,
      gg
    );
    _(cHSB, hISB);
    var oJSB = _mz(
      z,
      'jmactionitem',
      ['anim', 79, 'bind:onclick', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
      [],
      e,
      s,
      gg
    );
    _(cHSB, oJSB);
    var cKSB = _mz(
      z,
      'jmactionitem',
      ['anim', 85, 'bind:onclick', 1, 'icon', 2, 'on', 3, 'style', 4, 'title', 5],
      [],
      e,
      s,
      gg
    );
    _(cHSB, cKSB);
    _(o2QB, cHSB);
    var oLSB = _n('div');
    _rz(z, oLSB, 'class', 91, e, s, gg);
    var lMSB = _mz(
      z,
      'jmslider',
      ['bind:onchange', 92, 'maxvalue', 1, 'minvalue', 2, 'title', 3, 'value', 4],
      [],
      e,
      s,
      gg
    );
    _(oLSB, lMSB);
    _(o2QB, oLSB);
    var aNSB = _n('div');
    _rz(z, aNSB, 'class', 97, e, s, gg);
    var tOSB = _mz(
      z,
      'jmbuttonbarLarge',
      ['bind:onclick', 98, 'icon', 1, 'on', 2, 'showContent', 3, 'style', 4, 'title', 5],
      [],
      e,
      s,
      gg
    );
    _(aNSB, tOSB);
    var ePSB = _mz(
      z,
      'jmbuttonbarLarge',
      ['bind:onclick', 104, 'icon', 1, 'on', 2, 'showContent', 3, 'style', 4, 'title', 5],
      [],
      e,
      s,
      gg
    );
    _(aNSB, ePSB);
    _(o2QB, aNSB);
    var bQSB = _n('view');
    _rz(z, bQSB, 'style', 110, e, s, gg);
    _(o2QB, bQSB);
    l3QB.wxXCkey = 1;
    l3QB.wxXCkey = 3;
    _(oZQB, o2QB);
    _(hYQB, oZQB);
    var oRSB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 111, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var xSSB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 114, 'bind:onclickreconnect', 1, 'errMsg', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(oRSB, xSSB);
    _(hYQB, oRSB);
    var oTSB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 118, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var fUSB = _mz(
      z,
      'jmphone',
      ['bind:onclickcancel', 121, 'bind:onclickreconnect', 1],
      [],
      e,
      s,
      gg
    );
    _(oTSB, fUSB);
    _(hYQB, oTSB);
    _(r, hYQB);
    return r;
  };
  e_[x[121]] = { f: m121, j: [], i: [], ti: [], ic: [] };
  d_[x[122]] = {};
  var m122 = function (e, s, r, gg) {
    var z = gz$gwx_123();
    var hWSB = _n('view');
    _rz(z, hWSB, 'class', 0, e, s, gg);
    var oXSB = _n('topview');
    _(hWSB, oXSB);
    _(r, hWSB);
    return r;
  };
  e_[x[122]] = { f: m122, j: [], i: [], ti: [], ic: [] };
  d_[x[123]] = {};
  var m123 = function (e, s, r, gg) {
    var z = gz$gwx_124();
    var oZSB = _n('view');
    var l1SB = _mz(z, 'navbar', ['scrolltop', 0, 'title', 1, 'withback', 1], [], e, s, gg);
    _(oZSB, l1SB);
    var a2SB = _n('jmplacehold');
    _(oZSB, a2SB);
    var t3SB = _mz(z, 'view', ['class', 3, 'style', 1], [], e, s, gg);
    var b5SB = _mz(z, 'jmswitchbar', ['bind:onSwitch', 5, 'checked', 1, 'title', 2], [], e, s, gg);
    _(t3SB, b5SB);
    var o6SB = _mz(z, 'jmswitchbar', ['bind:onSwitch', 8, 'checked', 1, 'title', 2], [], e, s, gg);
    _(t3SB, o6SB);
    var x7SB = _mz(z, 'jmswitchbar', ['bind:onSwitch', 11, 'checked', 1, 'title', 2], [], e, s, gg);
    _(t3SB, x7SB);
    var o8SB = _mz(
      z,
      'jmswitchbar',
      ['bind:onSwitch', 14, 'checked', 1, 'title', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(t3SB, o8SB);
    var e4SB = _v();
    _(t3SB, e4SB);
    if (_oz(z, 18, e, s, gg)) {
      e4SB.wxVkey = 1;
      var f9SB = _mz(
        z,
        'jmswitchbar',
        ['bind:onSwitch', 19, 'checked', 1, 'title', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(e4SB, f9SB);
    }
    e4SB.wxXCkey = 1;
    e4SB.wxXCkey = 3;
    _(oZSB, t3SB);
    var c0SB = _mz(z, 'view', ['class', 23, 'style', 1], [], e, s, gg);
    var hATB = _mz(
      z,
      'jmdetailbar',
      ['bind:onclick', 25, 'content', 1, 'title', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(c0SB, hATB);
    _(oZSB, c0SB);
    var oBTB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 29, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var cCTB = _mz(
      z,
      'jminputdialog',
      ['bind:onclickcancel', 32, 'bind:onclickconfirm', 1, 'content', 2],
      [],
      e,
      s,
      gg
    );
    _(oBTB, cCTB);
    _(oZSB, oBTB);
    _(r, oZSB);
    return r;
  };
  e_[x[123]] = { f: m123, j: [], i: [], ti: [], ic: [] };
  d_[x[124]] = {};
  var m124 = function (e, s, r, gg) {
    var z = gz$gwx_125();
    var lETB = _n('view');
    _rz(z, lETB, 'class', 0, e, s, gg);
    var tGTB = _mz(z, 'navbar', ['bind:onClickBack', 1, 'title', 1, 'withback', 2], [], e, s, gg);
    _(lETB, tGTB);
    var eHTB = _n('jmplacehold');
    _(lETB, eHTB);
    var aFTB = _v();
    _(lETB, aFTB);
    if (_oz(z, 4, e, s, gg)) {
      aFTB.wxVkey = 1;
      var bITB = _n('view');
      var oJTB = _n('view');
      _rz(z, oJTB, 'class', 5, e, s, gg);
      var xKTB = _n('view');
      _rz(z, xKTB, 'style', 6, e, s, gg);
      _(oJTB, xKTB);
      var oLTB = _n('scan');
      _rz(z, oLTB, 'hasDevice', 7, e, s, gg);
      _(oJTB, oLTB);
      _(bITB, oJTB);
      _(aFTB, bITB);
    } else {
      aFTB.wxVkey = 2;
      var fMTB = _n('view');
      _rz(z, fMTB, 'style', 8, e, s, gg);
      var cNTB = _mz(z, 'view', ['class', 9, 'id', 1, 'ref', 2, 'style', 3], [], e, s, gg);
      var hOTB = _n('scan');
      _rz(z, hOTB, 'hasDevice', 13, e, s, gg);
      _(cNTB, hOTB);
      _(fMTB, cNTB);
      var oPTB = _mz(z, 'scroll-view', ['scrollY', 14, 'style', 1], [], e, s, gg);
      var cQTB = _v();
      _(oPTB, cQTB);
      var oRTB = function (aTTB, lSTB, tUTB, gg) {
        var bWTB = _n('view');
        var oXTB = _mz(
          z,
          'jmitem',
          [
            'bindtap',
            17,
            'content',
            1,
            'data-deviceId',
            2,
            'data-item',
            3,
            'data-jmztmxm',
            4,
            'data-mac',
            5,
            'model',
            6,
            'rssi',
            7,
            'title',
            8,
          ],
          [],
          aTTB,
          lSTB,
          gg
        );
        _(bWTB, oXTB);
        _(tUTB, bWTB);
        return tUTB;
      };
      cQTB.wxXCkey = 4;
      _2z(z, 16, oRTB, e, s, gg, cQTB, 'item', 'index', '');
      _(fMTB, oPTB);
      _(aFTB, fMTB);
    }
    var xYTB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 26, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var oZTB = _mz(
      z,
      'jmdialog',
      ['bind:onclickreconnect', 29, 'confirmText', 1, 'content', 2],
      [],
      e,
      s,
      gg
    );
    _(xYTB, oZTB);
    _(lETB, xYTB);
    aFTB.wxXCkey = 1;
    aFTB.wxXCkey = 3;
    aFTB.wxXCkey = 3;
    _(r, lETB);
    return r;
  };
  e_[x[124]] = { f: m124, j: [], i: [], ti: [], ic: [] };
  d_[x[125]] = {};
  var m125 = function (e, s, r, gg) {
    var z = gz$gwx_126();
    var c2TB = _n('view');
    _rz(z, c2TB, 'class', 0, e, s, gg);
    var h3TB = _v();
    _(c2TB, h3TB);
    var o4TB = function (o6TB, c5TB, l7TB, gg) {
      var t9TB = _n('view');
      var e0TB = _mz(
        z,
        'jmdetailbar',
        ['bind:onclick', 3, 'content', 1, 'data-item', 2, 'title', 3, 'withdivider', 4],
        [],
        o6TB,
        c5TB,
        gg
      );
      _(t9TB, e0TB);
      _(l7TB, t9TB);
      return l7TB;
    };
    h3TB.wxXCkey = 4;
    _2z(z, 1, o4TB, e, s, gg, h3TB, 'item', 'index', 'categorys');
    _(r, c2TB);
    return r;
  };
  e_[x[125]] = { f: m125, j: [], i: [], ti: [], ic: [] };
  d_[x[126]] = {};
  var m126 = function (e, s, r, gg) {
    var z = gz$gwx_127();
    var xCUB = _n('button');
    _rz(z, xCUB, 'bindtap', 0, e, s, gg);
    var oDUB = _oz(z, 1, e, s, gg);
    _(xCUB, oDUB);
    _(r, xCUB);
    var fEUB = _n('button');
    _rz(z, fEUB, 'bindtap', 2, e, s, gg);
    var cFUB = _oz(z, 3, e, s, gg);
    _(fEUB, cFUB);
    _(r, fEUB);
    var hGUB = _n('button');
    _rz(z, hGUB, 'bindtap', 4, e, s, gg);
    var oHUB = _oz(z, 5, e, s, gg);
    _(hGUB, oHUB);
    _(r, hGUB);
    var cIUB = _n('view');
    _rz(z, cIUB, 'class', 6, e, s, gg);
    var oJUB = _oz(z, 7, e, s, gg);
    _(cIUB, oJUB);
    _(r, cIUB);
    var lKUB = _mz(
      z,
      'scroll-view',
      ['scrollWithAnimation', -1, 'scrollY', -1, 'class', 8],
      [],
      e,
      s,
      gg
    );
    var aLUB = _v();
    _(lKUB, aLUB);
    var tMUB = function (bOUB, eNUB, oPUB, gg) {
      var oRUB = _mz(
        z,
        'view',
        ['bindtap', 11, 'class', 1, 'data-device-id', 2, 'data-name', 3, 'hoverClass', 4],
        [],
        bOUB,
        eNUB,
        gg
      );
      var fSUB = _n('view');
      _rz(z, fSUB, 'style', 16, bOUB, eNUB, gg);
      var cTUB = _oz(z, 17, bOUB, eNUB, gg);
      _(fSUB, cTUB);
      _(oRUB, fSUB);
      var hUUB = _n('view');
      _rz(z, hUUB, 'style', 18, bOUB, eNUB, gg);
      var oVUB = _oz(z, 19, bOUB, eNUB, gg);
      _(hUUB, oVUB);
      _(oRUB, hUUB);
      var cWUB = _n('view');
      _rz(z, cWUB, 'style', 20, bOUB, eNUB, gg);
      var oXUB = _oz(z, 21, bOUB, eNUB, gg);
      _(cWUB, oXUB);
      _(oRUB, cWUB);
      var lYUB = _n('view');
      _rz(z, lYUB, 'style', 22, bOUB, eNUB, gg);
      var aZUB = _oz(z, 23, bOUB, eNUB, gg);
      _(lYUB, aZUB);
      _(oRUB, lYUB);
      _(oPUB, oRUB);
      return oPUB;
    };
    aLUB.wxXCkey = 2;
    _2z(z, 9, tMUB, e, s, gg, aLUB, 'item', 'index', 'index');
    _(r, lKUB);
    var oBUB = _v();
    _(r, oBUB);
    if (_oz(z, 24, e, s, gg)) {
      oBUB.wxVkey = 1;
      var t1UB = _n('view');
      _rz(z, t1UB, 'class', 25, e, s, gg);
      var e2UB = _n('view');
      var b3UB = _n('text');
      var o4UB = _oz(z, 26, e, s, gg);
      _(b3UB, o4UB);
      _(e2UB, b3UB);
      var x5UB = _n('view');
      _rz(z, x5UB, 'class', 27, e, s, gg);
      var o6UB = _v();
      _(x5UB, o6UB);
      if (_oz(z, 28, e, s, gg)) {
        o6UB.wxVkey = 1;
        var f7UB = _mz(z, 'button', ['bindtap', 29, 'size', 1], [], e, s, gg);
        var c8UB = _oz(z, 31, e, s, gg);
        _(f7UB, c8UB);
        _(o6UB, f7UB);
      }
      var h9UB = _mz(z, 'button', ['bindtap', 32, 'size', 1], [], e, s, gg);
      var o0UB = _oz(z, 34, e, s, gg);
      _(h9UB, o0UB);
      _(x5UB, h9UB);
      var cAVB = _mz(z, 'button', ['bindtap', 35, 'size', 1], [], e, s, gg);
      var oBVB = _oz(z, 37, e, s, gg);
      _(cAVB, oBVB);
      _(x5UB, cAVB);
      var lCVB = _mz(z, 'button', ['bindtap', 38, 'size', 1], [], e, s, gg);
      var aDVB = _oz(z, 40, e, s, gg);
      _(lCVB, aDVB);
      _(x5UB, lCVB);
      o6UB.wxXCkey = 1;
      _(e2UB, x5UB);
      _(t1UB, e2UB);
      var tEVB = _v();
      _(t1UB, tEVB);
      var eFVB = function (oHVB, bGVB, xIVB, gg) {
        var fKVB = _n('view');
        _rz(z, fKVB, 'style', 43, oHVB, bGVB, gg);
        var cLVB = _n('view');
        var hMVB = _oz(z, 44, oHVB, bGVB, gg);
        _(cLVB, hMVB);
        _(fKVB, cLVB);
        var oNVB = _n('view');
        var cOVB = _oz(z, 45, oHVB, bGVB, gg);
        _(oNVB, cOVB);
        _(fKVB, oNVB);
        _(xIVB, fKVB);
        return xIVB;
      };
      tEVB.wxXCkey = 2;
      _2z(z, 41, eFVB, e, s, gg, tEVB, 'item', 'index', 'index');
      _(oBUB, t1UB);
    }
    oBUB.wxXCkey = 1;
    return r;
  };
  e_[x[126]] = { f: m126, j: [], i: [], ti: [], ic: [] };
  d_[x[127]] = {};
  var m127 = function (e, s, r, gg) {
    var z = gz$gwx_128();
    var lQVB = _n('view');
    _rz(z, lQVB, 'class', 0, e, s, gg);
    var aRVB = _v();
    _(lQVB, aRVB);
    if (_oz(z, 1, e, s, gg)) {
      aRVB.wxVkey = 1;
      var xWVB = _n('text');
      _rz(z, xWVB, 'style', 2, e, s, gg);
      var oXVB = _oz(z, 3, e, s, gg);
      _(xWVB, oXVB);
      _(aRVB, xWVB);
    }
    var fYVB = _n('text');
    _rz(z, fYVB, 'class', 4, e, s, gg);
    var cZVB = _oz(z, 5, e, s, gg);
    _(fYVB, cZVB);
    _(lQVB, fYVB);
    var h1VB = _mz(z, 'view', ['class', 6, 'style', 1], [], e, s, gg);
    var o4VB = _mz(
      z,
      'jmdetailbar',
      ['content', 8, 'title', 1, 'witharrow', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(h1VB, o4VB);
    var o2VB = _v();
    _(h1VB, o2VB);
    if (_oz(z, 12, e, s, gg)) {
      o2VB.wxVkey = 1;
      var l5VB = _mz(
        z,
        'jmdetailbar',
        ['content', 13, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(o2VB, l5VB);
    }
    var c3VB = _v();
    _(h1VB, c3VB);
    if (_oz(z, 17, e, s, gg)) {
      c3VB.wxVkey = 1;
      var a6VB = _mz(
        z,
        'jmdetailbar',
        ['content', 18, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(c3VB, a6VB);
    }
    o2VB.wxXCkey = 1;
    o2VB.wxXCkey = 3;
    c3VB.wxXCkey = 1;
    c3VB.wxXCkey = 3;
    _(lQVB, h1VB);
    var tSVB = _v();
    _(lQVB, tSVB);
    if (_oz(z, 22, e, s, gg)) {
      tSVB.wxVkey = 1;
      var t7VB = _n('text');
      _rz(z, t7VB, 'class', 23, e, s, gg);
      var e8VB = _oz(z, 24, e, s, gg);
      _(t7VB, e8VB);
      _(tSVB, t7VB);
    }
    var eTVB = _v();
    _(lQVB, eTVB);
    if (_oz(z, 25, e, s, gg)) {
      eTVB.wxVkey = 1;
      var b9VB = _mz(z, 'view', ['class', 26, 'style', 1], [], e, s, gg);
      var oBWB = _mz(
        z,
        'jmdetailbar',
        ['bind:onclick', 28, 'content', 1, 'title', 2, 'witharrow', 3, 'withdivider', 4],
        [],
        e,
        s,
        gg
      );
      _(b9VB, oBWB);
      var fCWB = _mz(
        z,
        'jmdetailbar',
        ['content', 33, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(b9VB, fCWB);
      var o0VB = _v();
      _(b9VB, o0VB);
      if (_oz(z, 37, e, s, gg)) {
        o0VB.wxVkey = 1;
        var cDWB = _mz(
          z,
          'jmdetailbar',
          ['bind:onclick', 38, 'content', 1, 'title', 2, 'witharrow', 3, 'withdivider', 4],
          [],
          e,
          s,
          gg
        );
        _(o0VB, cDWB);
      }
      var xAWB = _v();
      _(b9VB, xAWB);
      if (_oz(z, 43, e, s, gg)) {
        xAWB.wxVkey = 1;
        var hEWB = _mz(
          z,
          'jmdetailbar',
          ['bind:onclick', 44, 'content', 1, 'title', 2, 'witharrow', 3, 'withdivider', 4],
          [],
          e,
          s,
          gg
        );
        _(xAWB, hEWB);
      }
      o0VB.wxXCkey = 1;
      o0VB.wxXCkey = 3;
      xAWB.wxXCkey = 1;
      xAWB.wxXCkey = 3;
      _(eTVB, b9VB);
    }
    var bUVB = _v();
    _(lQVB, bUVB);
    if (_oz(z, 49, e, s, gg)) {
      bUVB.wxVkey = 1;
      var oFWB = _n('text');
      _rz(z, oFWB, 'class', 50, e, s, gg);
      var cGWB = _oz(z, 51, e, s, gg);
      _(oFWB, cGWB);
      _(bUVB, oFWB);
    }
    var oVVB = _v();
    _(lQVB, oVVB);
    if (_oz(z, 52, e, s, gg)) {
      oVVB.wxVkey = 1;
      var oHWB = _mz(z, 'view', ['class', 53, 'style', 1], [], e, s, gg);
      var lIWB = _mz(
        z,
        'jmdetailbar',
        ['content', 55, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(oHWB, lIWB);
      var aJWB = _mz(
        z,
        'jmdetailbar',
        ['content', 59, 'title', 1, 'witharrow', 2, 'withdivider', 3],
        [],
        e,
        s,
        gg
      );
      _(oHWB, aJWB);
      _(oVVB, oHWB);
    }
    var tKWB = _n('view');
    _rz(z, tKWB, 'style', 63, e, s, gg);
    _(lQVB, tKWB);
    var eLWB = _n('view');
    _rz(z, eLWB, 'class', 64, e, s, gg);
    var bMWB = _v();
    _(eLWB, bMWB);
    if (_oz(z, 65, e, s, gg)) {
      bMWB.wxVkey = 1;
      var oNWB = _mz(z, 'view', ['bindtap', 66, 'class', 1, 'style', 2], [], e, s, gg);
      var xOWB = _oz(z, 69, e, s, gg);
      _(oNWB, xOWB);
      _(bMWB, oNWB);
    }
    bMWB.wxXCkey = 1;
    _(lQVB, eLWB);
    var oPWB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 70, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var fQWB = _mz(
      z,
      'jmconnect',
      ['bind:onclickcancel', 73, 'bind:onclickreconnect', 1, 'showOld', 2, 'state', 3],
      [],
      e,
      s,
      gg
    );
    _(oPWB, fQWB);
    _(lQVB, oPWB);
    var cRWB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 77, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var hSWB = _mz(
      z,
      'jmmodelconfirm',
      ['bind:onclickcancel', 80, 'bind:onclickconfirm', 1, 'model', 2, 'name', 3],
      [],
      e,
      s,
      gg
    );
    _(cRWB, hSWB);
    _(lQVB, cRWB);
    aRVB.wxXCkey = 1;
    tSVB.wxXCkey = 1;
    eTVB.wxXCkey = 1;
    eTVB.wxXCkey = 3;
    bUVB.wxXCkey = 1;
    oVVB.wxXCkey = 1;
    oVVB.wxXCkey = 3;
    _(r, lQVB);
    return r;
  };
  e_[x[127]] = { f: m127, j: [], i: [], ti: [], ic: [] };
  d_[x[128]] = {};
  var m128 = function (e, s, r, gg) {
    var z = gz$gwx_129();
    var cUWB = _n('view');
    _rz(z, cUWB, 'class', 0, e, s, gg);
    var oVWB = _mz(z, 'view', ['class', 1, 'style', 1], [], e, s, gg);
    var lWWB = _mz(
      z,
      'jmdetailbar',
      ['content', 3, 'title', 1, 'witharrow', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(oVWB, lWWB);
    var aXWB = _mz(
      z,
      'jmdetailbar',
      ['content', 7, 'title', 1, 'witharrow', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(oVWB, aXWB);
    var tYWB = _mz(
      z,
      'jmdetailbar',
      ['content', 11, 'title', 1, 'witharrow', 2, 'withdivider', 3],
      [],
      e,
      s,
      gg
    );
    _(oVWB, tYWB);
    _(cUWB, oVWB);
    var eZWB = _n('view');
    _rz(z, eZWB, 'style', 15, e, s, gg);
    _(cUWB, eZWB);
    var b1WB = _mz(z, 'view', ['bindtap', 16, 'class', 1, 'style', 2], [], e, s, gg);
    var o2WB = _oz(z, 19, e, s, gg);
    _(b1WB, o2WB);
    _(cUWB, b1WB);
    _(r, cUWB);
    return r;
  };
  e_[x[128]] = { f: m128, j: [], i: [], ti: [], ic: [] };
  d_[x[129]] = {};
  var m129 = function (e, s, r, gg) {
    var z = gz$gwx_130();
    var o4WB = _n('view');
    _rz(z, o4WB, 'class', 0, e, s, gg);
    var f5WB = _v();
    _(o4WB, f5WB);
    if (_oz(z, 1, e, s, gg)) {
      f5WB.wxVkey = 1;
      var c6WB = _n('text');
      _rz(z, c6WB, 'style', 2, e, s, gg);
      var h7WB = _oz(z, 3, e, s, gg);
      _(c6WB, h7WB);
      _(f5WB, c6WB);
    }
    var o8WB = _n('text');
    _rz(z, o8WB, 'class', 4, e, s, gg);
    var c9WB = _oz(z, 5, e, s, gg);
    _(o8WB, c9WB);
    _(o4WB, o8WB);
    var o0WB = _n('view');
    _rz(z, o0WB, 'class', 6, e, s, gg);
    var lAXB = _mz(z, 'image', ['class', 7, 'mode', 1, 'src', 2], [], e, s, gg);
    _(o0WB, lAXB);
    _(o4WB, o0WB);
    var aBXB = _n('view');
    _rz(z, aBXB, 'style', 10, e, s, gg);
    _(o4WB, aBXB);
    var tCXB = _n('view');
    _rz(z, tCXB, 'class', 11, e, s, gg);
    var eDXB = _v();
    _(tCXB, eDXB);
    if (_oz(z, 12, e, s, gg)) {
      eDXB.wxVkey = 1;
      var bEXB = _mz(z, 'view', ['bindtap', 13, 'class', 1, 'style', 2], [], e, s, gg);
      var oFXB = _oz(z, 16, e, s, gg);
      _(bEXB, oFXB);
      _(eDXB, bEXB);
    }
    eDXB.wxXCkey = 1;
    _(o4WB, tCXB);
    f5WB.wxXCkey = 1;
    _(r, o4WB);
    return r;
  };
  e_[x[129]] = { f: m129, j: [], i: [], ti: [], ic: [] };
  d_[x[130]] = {};
  var m130 = function (e, s, r, gg) {
    var z = gz$gwx_131();
    var oHXB = _n('view');
    _rz(z, oHXB, 'class', 0, e, s, gg);
    var fIXB = _v();
    _(oHXB, fIXB);
    var cJXB = function (oLXB, hKXB, cMXB, gg) {
      var lOXB = _n('view');
      _rz(z, lOXB, 'style', 3, oLXB, hKXB, gg);
      var aPXB = _mz(
        z,
        'jmdetailbar',
        ['bind:onclick', 4, 'content', 1, 'data-item', 2, 'title', 3, 'withdivider', 4],
        [],
        oLXB,
        hKXB,
        gg
      );
      _(lOXB, aPXB);
      _(cMXB, lOXB);
      return cMXB;
    };
    fIXB.wxXCkey = 4;
    _2z(z, 1, cJXB, e, s, gg, fIXB, 'item', 'index', 'items');
    _(r, oHXB);
    return r;
  };
  e_[x[130]] = { f: m130, j: [], i: [], ti: [], ic: [] };
  d_[x[131]] = {};
  var m131 = function (e, s, r, gg) {
    var z = gz$gwx_132();
    var eRXB = _n('view');
    _rz(z, eRXB, 'class', 0, e, s, gg);
    var oTXB = _mz(z, 'navbar', ['title', 1, 'withback', 1], [], e, s, gg);
    _(eRXB, oTXB);
    var xUXB = _n('jmplacehold');
    _(eRXB, xUXB);
    var bSXB = _v();
    _(eRXB, bSXB);
    if (_oz(z, 3, e, s, gg)) {
      bSXB.wxVkey = 1;
      var oVXB = _n('view');
      var fWXB = _n('view');
      _rz(z, fWXB, 'class', 4, e, s, gg);
      var cXXB = _n('view');
      _rz(z, cXXB, 'style', 5, e, s, gg);
      _(fWXB, cXXB);
      var hYXB = _n('scan');
      _rz(z, hYXB, 'hasDevice', 6, e, s, gg);
      _(fWXB, hYXB);
      _(oVXB, fWXB);
      _(bSXB, oVXB);
    } else {
      bSXB.wxVkey = 2;
      var oZXB = _n('view');
      _rz(z, oZXB, 'style', 7, e, s, gg);
      var c1XB = _mz(z, 'view', ['class', 8, 'id', 1, 'ref', 2, 'style', 3], [], e, s, gg);
      var o2XB = _n('scan');
      _rz(z, o2XB, 'hasDevice', 12, e, s, gg);
      _(c1XB, o2XB);
      _(oZXB, c1XB);
      var l3XB = _mz(z, 'scroll-view', ['scrollY', 13, 'style', 1], [], e, s, gg);
      var a4XB = _v();
      _(l3XB, a4XB);
      var t5XB = function (b7XB, e6XB, o8XB, gg) {
        var o0XB = _n('view');
        var fAYB = _mz(
          z,
          'jmitem',
          [
            'bindtap',
            16,
            'data-deviceId',
            1,
            'data-jmztmxm',
            2,
            'data-mac',
            3,
            'model',
            4,
            'rssi',
            5,
            'title',
            6,
          ],
          [],
          b7XB,
          e6XB,
          gg
        );
        _(o0XB, fAYB);
        _(o8XB, o0XB);
        return o8XB;
      };
      a4XB.wxXCkey = 4;
      _2z(z, 15, t5XB, e, s, gg, a4XB, 'item', 'index', '');
      _(oZXB, l3XB);
      _(bSXB, oZXB);
    }
    var cBYB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 23, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var hCYB = _mz(
      z,
      'jmdialog',
      ['bind:onclickreconnect', 26, 'confirmText', 1, 'content', 2],
      [],
      e,
      s,
      gg
    );
    _(cBYB, hCYB);
    _(eRXB, cBYB);
    bSXB.wxXCkey = 1;
    bSXB.wxXCkey = 3;
    bSXB.wxXCkey = 3;
    _(r, eRXB);
    return r;
  };
  e_[x[131]] = { f: m131, j: [], i: [], ti: [], ic: [] };
  d_[x[132]] = {};
  var m132 = function (e, s, r, gg) {
    var z = gz$gwx_133();
    var cEYB = _n('view');
    _rz(z, cEYB, 'class', 0, e, s, gg);
    var lGYB = _mz(z, 'navbar', ['title', 1, 'withback', 1], [], e, s, gg);
    _(cEYB, lGYB);
    var aHYB = _n('jmplacehold');
    _(cEYB, aHYB);
    var oFYB = _v();
    _(cEYB, oFYB);
    if (_oz(z, 3, e, s, gg)) {
      oFYB.wxVkey = 1;
      var tIYB = _n('view');
      var eJYB = _n('view');
      _rz(z, eJYB, 'class', 4, e, s, gg);
      var bKYB = _n('view');
      _rz(z, bKYB, 'style', 5, e, s, gg);
      _(eJYB, bKYB);
      var oLYB = _n('scan');
      _rz(z, oLYB, 'hasDevice', 6, e, s, gg);
      _(eJYB, oLYB);
      _(tIYB, eJYB);
      _(oFYB, tIYB);
    } else {
      oFYB.wxVkey = 2;
      var xMYB = _n('view');
      _rz(z, xMYB, 'style', 7, e, s, gg);
      var oNYB = _mz(z, 'view', ['class', 8, 'id', 1, 'ref', 2, 'style', 3], [], e, s, gg);
      var fOYB = _n('scan');
      _rz(z, fOYB, 'hasDevice', 12, e, s, gg);
      _(oNYB, fOYB);
      _(xMYB, oNYB);
      var cPYB = _mz(z, 'scroll-view', ['scrollY', 13, 'style', 1], [], e, s, gg);
      var hQYB = _v();
      _(cPYB, hQYB);
      var oRYB = function (oTYB, cSYB, lUYB, gg) {
        var tWYB = _n('view');
        var eXYB = _mz(
          z,
          'jmitem',
          [
            'bindtap',
            17,
            'content',
            1,
            'data-deviceId',
            2,
            'data-jmztmxm',
            3,
            'data-mac',
            4,
            'data-rssi',
            5,
            'model',
            6,
            'rssi',
            7,
            'secondPlan',
            8,
            'title',
            9,
          ],
          [],
          oTYB,
          cSYB,
          gg
        );
        _(tWYB, eXYB);
        _(lUYB, tWYB);
        return lUYB;
      };
      hQYB.wxXCkey = 4;
      _2z(z, 15, oRYB, e, s, gg, hQYB, 'item', 'index', 'index');
      _(xMYB, cPYB);
      _(oFYB, xMYB);
    }
    var bYYB = _mz(
      z,
      'bottomdialog',
      ['bind:customEventHandler', 27, 'catchtouchmove', 1, 'id', 2],
      [],
      e,
      s,
      gg
    );
    var oZYB = _mz(
      z,
      'jmdialog',
      ['bind:onclickreconnect', 30, 'confirmText', 1, 'content', 2],
      [],
      e,
      s,
      gg
    );
    _(bYYB, oZYB);
    _(cEYB, bYYB);
    oFYB.wxXCkey = 1;
    oFYB.wxXCkey = 3;
    oFYB.wxXCkey = 3;
    _(r, cEYB);
    return r;
  };
  e_[x[132]] = { f: m132, j: [], i: [], ti: [], ic: [] };
  d_[x[133]] = {};
  var m133 = function (e, s, r, gg) {
    var z = gz$gwx_134();
    var o2YB = _v();
    _(r, o2YB);
    if (_oz(z, 0, e, s, gg)) {
      o2YB.wxVkey = 1;
      var f3YB = _v();
      _(o2YB, f3YB);
      if (_oz(z, 1, e, s, gg)) {
        f3YB.wxVkey = 1;
        var h5YB = _mz(
          z,
          'view',
          ['bindtap', 2, 'bindtouchmove', 1, 'bindtouchstart', 2, 'class', 3, 'style', 4],
          [],
          e,
          s,
          gg
        );
        var o6YB = _n('text');
        _rz(z, o6YB, 'class', 7, e, s, gg);
        var c7YB = _oz(z, 8, e, s, gg);
        _(o6YB, c7YB);
        _(h5YB, o6YB);
        _(f3YB, h5YB);
      }
      var c4YB = _v();
      _(o2YB, c4YB);
      if (_oz(z, 9, e, s, gg)) {
        c4YB.wxVkey = 1;
        var o8YB = _mz(z, 'view', ['bindtap', 10, 'catchtouchmove', 1, 'class', 2], [], e, s, gg);
        var l9YB = _mz(z, 'view', ['catchtap', 13, 'class', 1], [], e, s, gg);
        var a0YB = _n('view');
        _rz(z, a0YB, 'class', 15, e, s, gg);
        var tAZB = _n('text');
        _rz(z, tAZB, 'class', 16, e, s, gg);
        var eBZB = _oz(z, 17, e, s, gg);
        _(tAZB, eBZB);
        _(a0YB, tAZB);
        var bCZB = _n('text');
        _rz(z, bCZB, 'class', 18, e, s, gg);
        var oDZB = _oz(z, 19, e, s, gg);
        _(bCZB, oDZB);
        _(a0YB, bCZB);
        var xEZB = _mz(z, 'text', ['bindtap', 20, 'class', 1], [], e, s, gg);
        var oFZB = _oz(z, 22, e, s, gg);
        _(xEZB, oFZB);
        _(a0YB, xEZB);
        _(l9YB, a0YB);
        var fGZB = _mz(
          z,
          'scroll-view',
          ['scrollY', -1, 'class', 23, 'showScrollbar', 1],
          [],
          e,
          s,
          gg
        );
        var cHZB = _v();
        _(fGZB, cHZB);
        if (_oz(z, 25, e, s, gg)) {
          cHZB.wxVkey = 1;
          var cKZB = _n('view');
          _rz(z, cKZB, 'class', 26, e, s, gg);
          var oLZB = _n('view');
          _rz(z, oLZB, 'class', 27, e, s, gg);
          var lMZB = _oz(z, 28, e, s, gg);
          _(oLZB, lMZB);
          _(cKZB, oLZB);
          var aNZB = _n('text');
          _rz(z, aNZB, 'class', 29, e, s, gg);
          var tOZB = _oz(z, 30, e, s, gg);
          _(aNZB, tOZB);
          _(cKZB, aNZB);
          _(cHZB, cKZB);
        }
        var hIZB = _v();
        _(fGZB, hIZB);
        if (_oz(z, 31, e, s, gg)) {
          hIZB.wxVkey = 1;
          var oTZB = _n('view');
          _rz(z, oTZB, 'class', 32, e, s, gg);
          var fUZB = _n('view');
          _rz(z, fUZB, 'class', 33, e, s, gg);
          var cVZB = _oz(z, 34, e, s, gg);
          _(fUZB, cVZB);
          _(oTZB, fUZB);
          var hWZB = _n('view');
          _rz(z, hWZB, 'class', 35, e, s, gg);
          var oXZB = _oz(z, 36, e, s, gg);
          _(hWZB, oXZB);
          _(oTZB, hWZB);
          var cYZB = _n('view');
          _rz(z, cYZB, 'class', 37, e, s, gg);
          var oZZB = _mz(z, 'view', ['bindtap', 38, 'class', 1], [], e, s, gg);
          var l1ZB = _oz(z, 40, e, s, gg);
          _(oZZB, l1ZB);
          _(cYZB, oZZB);
          var a2ZB = _mz(z, 'view', ['bindtap', 41, 'class', 1], [], e, s, gg);
          var t3ZB = _oz(z, 43, e, s, gg);
          _(a2ZB, t3ZB);
          _(cYZB, a2ZB);
          var e4ZB = _mz(z, 'view', ['bindtap', 44, 'class', 1], [], e, s, gg);
          var b5ZB = _oz(z, 46, e, s, gg);
          _(e4ZB, b5ZB);
          _(cYZB, e4ZB);
          var o6ZB = _mz(z, 'view', ['bindtap', 47, 'class', 1], [], e, s, gg);
          var x7ZB = _oz(z, 49, e, s, gg);
          _(o6ZB, x7ZB);
          _(cYZB, o6ZB);
          _(oTZB, cYZB);
          _(hIZB, oTZB);
          var ePZB = _v();
          _(hIZB, ePZB);
          if (_oz(z, 50, e, s, gg)) {
            ePZB.wxVkey = 1;
            var o8ZB = _n('view');
            _rz(z, o8ZB, 'class', 51, e, s, gg);
            var f9ZB = _n('view');
            _rz(z, f9ZB, 'class', 52, e, s, gg);
            var c0ZB = _oz(z, 53, e, s, gg);
            _(f9ZB, c0ZB);
            _(o8ZB, f9ZB);
            var hA1B = _n('view');
            _rz(z, hA1B, 'class', 54, e, s, gg);
            var oB1B = _mz(z, 'view', ['bindtap', 55, 'class', 1], [], e, s, gg);
            var cC1B = _oz(z, 57, e, s, gg);
            _(oB1B, cC1B);
            _(hA1B, oB1B);
            var oD1B = _mz(z, 'view', ['bindtap', 58, 'class', 1], [], e, s, gg);
            var lE1B = _oz(z, 60, e, s, gg);
            _(oD1B, lE1B);
            _(hA1B, oD1B);
            _(o8ZB, hA1B);
            var aF1B = _n('text');
            _rz(z, aF1B, 'class', 61, e, s, gg);
            var tG1B = _oz(z, 62, e, s, gg);
            _(aF1B, tG1B);
            _(o8ZB, aF1B);
            _(ePZB, o8ZB);
          }
          var eH1B = _n('view');
          _rz(z, eH1B, 'class', 63, e, s, gg);
          var bI1B = _n('view');
          _rz(z, bI1B, 'class', 64, e, s, gg);
          var oJ1B = _oz(z, 65, e, s, gg);
          _(bI1B, oJ1B);
          _(eH1B, bI1B);
          var xK1B = _n('view');
          _rz(z, xK1B, 'class', 66, e, s, gg);
          var oL1B = _v();
          _(xK1B, oL1B);
          var fM1B = function (hO1B, cN1B, oP1B, gg) {
            var oR1B = _mz(
              z,
              'view',
              ['bindtap', 69, 'class', 1, 'data-index', 2],
              [],
              hO1B,
              cN1B,
              gg
            );
            var lS1B = _oz(z, 72, hO1B, cN1B, gg);
            _(oR1B, lS1B);
            _(oP1B, oR1B);
            return oP1B;
          };
          oL1B.wxXCkey = 2;
          _2z(z, 67, fM1B, e, s, gg, oL1B, 'item', 'index', 'name');
          _(eH1B, xK1B);
          _(hIZB, eH1B);
          var bQZB = _v();
          _(hIZB, bQZB);
          if (_oz(z, 73, e, s, gg)) {
            bQZB.wxVkey = 1;
            var aT1B = _n('view');
            _rz(z, aT1B, 'class', 74, e, s, gg);
            var tU1B = _n('view');
            _rz(z, tU1B, 'class', 75, e, s, gg);
            var eV1B = _oz(z, 76, e, s, gg);
            _(tU1B, eV1B);
            var bW1B = _n('text');
            _rz(z, bW1B, 'class', 77, e, s, gg);
            var oX1B = _oz(z, 78, e, s, gg);
            _(bW1B, oX1B);
            _(tU1B, bW1B);
            _(aT1B, tU1B);
            var xY1B = _n('view');
            _rz(z, xY1B, 'class', 79, e, s, gg);
            var oZ1B = _n('text');
            _rz(z, oZ1B, 'class', 80, e, s, gg);
            var f11B = _oz(z, 81, e, s, gg);
            _(oZ1B, f11B);
            _(xY1B, oZ1B);
            var c21B = _n('view');
            _rz(z, c21B, 'class', 82, e, s, gg);
            var h31B = _mz(z, 'view', ['bindtap', 83, 'class', 1, 'data-value', 2], [], e, s, gg);
            var o41B = _oz(z, 86, e, s, gg);
            _(h31B, o41B);
            _(c21B, h31B);
            var c51B = _mz(z, 'view', ['bindtap', 87, 'class', 1, 'data-value', 2], [], e, s, gg);
            var o61B = _oz(z, 90, e, s, gg);
            _(c51B, o61B);
            _(c21B, c51B);
            var l71B = _mz(z, 'view', ['bindtap', 91, 'class', 1, 'data-value', 2], [], e, s, gg);
            var a81B = _oz(z, 94, e, s, gg);
            _(l71B, a81B);
            _(c21B, l71B);
            var t91B = _mz(z, 'view', ['bindtap', 95, 'class', 1, 'data-value', 2], [], e, s, gg);
            var e01B = _oz(z, 98, e, s, gg);
            _(t91B, e01B);
            _(c21B, t91B);
            _(xY1B, c21B);
            var bA2B = _n('text');
            _rz(z, bA2B, 'class', 99, e, s, gg);
            var oB2B = _oz(z, 100, e, s, gg);
            _(bA2B, oB2B);
            _(xY1B, bA2B);
            _(aT1B, xY1B);
            var xC2B = _n('view');
            _rz(z, xC2B, 'class', 101, e, s, gg);
            var oD2B = _n('text');
            _rz(z, oD2B, 'class', 102, e, s, gg);
            var fE2B = _oz(z, 103, e, s, gg);
            _(oD2B, fE2B);
            _(xC2B, oD2B);
            var cF2B = _mz(
              z,
              'slider',
              [
                'activeColor',
                104,
                'bindchange',
                1,
                'bindchanging',
                2,
                'blockSize',
                3,
                'max',
                4,
                'min',
                5,
                'showValue',
                6,
                'value',
                7,
              ],
              [],
              e,
              s,
              gg
            );
            _(xC2B, cF2B);
            _(aT1B, xC2B);
            var hG2B = _n('view');
            _rz(z, hG2B, 'class', 112, e, s, gg);
            var oH2B = _n('text');
            _rz(z, oH2B, 'class', 113, e, s, gg);
            var cI2B = _oz(z, 114, e, s, gg);
            _(oH2B, cI2B);
            _(hG2B, oH2B);
            var oJ2B = _n('view');
            _rz(z, oJ2B, 'class', 115, e, s, gg);
            var lK2B = _mz(z, 'view', ['bindtap', 116, 'class', 1, 'data-value', 2], [], e, s, gg);
            var aL2B = _oz(z, 119, e, s, gg);
            _(lK2B, aL2B);
            _(oJ2B, lK2B);
            var tM2B = _mz(z, 'view', ['bindtap', 120, 'class', 1, 'data-value', 2], [], e, s, gg);
            var eN2B = _oz(z, 123, e, s, gg);
            _(tM2B, eN2B);
            _(oJ2B, tM2B);
            var bO2B = _mz(z, 'view', ['bindtap', 124, 'class', 1, 'data-value', 2], [], e, s, gg);
            var oP2B = _oz(z, 127, e, s, gg);
            _(bO2B, oP2B);
            _(oJ2B, bO2B);
            _(hG2B, oJ2B);
            _(aT1B, hG2B);
            var xQ2B = _n('view');
            _rz(z, xQ2B, 'class', 128, e, s, gg);
            var oR2B = _n('view');
            _rz(z, oR2B, 'class', 129, e, s, gg);
            var fS2B = _v();
            _(oR2B, fS2B);
            var cT2B = function (oV2B, hU2B, cW2B, gg) {
              var lY2B = _mz(
                z,
                'view',
                ['bindtap', 132, 'class', 1, 'data-key', 2],
                [],
                oV2B,
                hU2B,
                gg
              );
              var aZ2B = _oz(z, 135, oV2B, hU2B, gg);
              _(lY2B, aZ2B);
              _(cW2B, lY2B);
              return cW2B;
            };
            fS2B.wxXCkey = 2;
            _2z(z, 130, cT2B, e, s, gg, fS2B, 'item', 'index', 'key');
            _(xQ2B, oR2B);
            _(aT1B, xQ2B);
            var t12B = _n('view');
            _rz(z, t12B, 'class', 136, e, s, gg);
            var e22B = _mz(z, 'view', ['bindtap', 137, 'class', 1], [], e, s, gg);
            var b32B = _oz(z, 139, e, s, gg);
            _(e22B, b32B);
            _(t12B, e22B);
            _(aT1B, t12B);
            _(bQZB, aT1B);
          }
          var oRZB = _v();
          _(hIZB, oRZB);
          if (_oz(z, 140, e, s, gg)) {
            oRZB.wxVkey = 1;
            var o42B = _n('view');
            _rz(z, o42B, 'class', 141, e, s, gg);
            var x52B = _n('view');
            _rz(z, x52B, 'class', 142, e, s, gg);
            var o62B = _oz(z, 143, e, s, gg);
            _(x52B, o62B);
            var f72B = _n('text');
            _rz(z, f72B, 'class', 144, e, s, gg);
            var c82B = _oz(z, 145, e, s, gg);
            _(f72B, c82B);
            _(x52B, f72B);
            _(o42B, x52B);
            var h92B = _n('view');
            _rz(z, h92B, 'class', 146, e, s, gg);
            var o02B = _n('text');
            _rz(z, o02B, 'class', 147, e, s, gg);
            var cA3B = _oz(z, 148, e, s, gg);
            _(o02B, cA3B);
            _(h92B, o02B);
            var oB3B = _mz(
              z,
              'slider',
              [
                'activeColor',
                149,
                'bindchange',
                1,
                'bindchanging',
                2,
                'blockSize',
                3,
                'data-field',
                4,
                'max',
                5,
                'min',
                6,
                'showValue',
                7,
                'value',
                8,
              ],
              [],
              e,
              s,
              gg
            );
            _(h92B, oB3B);
            _(o42B, h92B);
            var lC3B = _n('view');
            _rz(z, lC3B, 'class', 158, e, s, gg);
            var aD3B = _n('text');
            _rz(z, aD3B, 'class', 159, e, s, gg);
            var tE3B = _oz(z, 160, e, s, gg);
            _(aD3B, tE3B);
            _(lC3B, aD3B);
            var eF3B = _mz(
              z,
              'slider',
              [
                'activeColor',
                161,
                'bindchange',
                1,
                'bindchanging',
                2,
                'blockSize',
                3,
                'data-field',
                4,
                'max',
                5,
                'min',
                6,
                'showValue',
                7,
                'value',
                8,
              ],
              [],
              e,
              s,
              gg
            );
            _(lC3B, eF3B);
            _(o42B, lC3B);
            var bG3B = _n('view');
            _rz(z, bG3B, 'class', 170, e, s, gg);
            var oH3B = _n('text');
            _rz(z, oH3B, 'class', 171, e, s, gg);
            var xI3B = _oz(z, 172, e, s, gg);
            _(oH3B, xI3B);
            _(bG3B, oH3B);
            var oJ3B = _mz(
              z,
              'slider',
              [
                'activeColor',
                173,
                'bindchange',
                1,
                'bindchanging',
                2,
                'blockSize',
                3,
                'data-field',
                4,
                'max',
                5,
                'min',
                6,
                'showValue',
                7,
                'value',
                8,
              ],
              [],
              e,
              s,
              gg
            );
            _(bG3B, oJ3B);
            _(o42B, bG3B);
            var fK3B = _n('view');
            _rz(z, fK3B, 'class', 182, e, s, gg);
            var cL3B = _n('text');
            _rz(z, cL3B, 'class', 183, e, s, gg);
            var hM3B = _oz(z, 184, e, s, gg);
            _(cL3B, hM3B);
            _(fK3B, cL3B);
            var oN3B = _n('view');
            _rz(z, oN3B, 'class', 185, e, s, gg);
            var cO3B = _mz(z, 'view', ['bindtap', 186, 'class', 1, 'data-value', 2], [], e, s, gg);
            var oP3B = _oz(z, 189, e, s, gg);
            _(cO3B, oP3B);
            _(oN3B, cO3B);
            var lQ3B = _mz(z, 'view', ['bindtap', 190, 'class', 1, 'data-value', 2], [], e, s, gg);
            var aR3B = _oz(z, 193, e, s, gg);
            _(lQ3B, aR3B);
            _(oN3B, lQ3B);
            var tS3B = _mz(z, 'view', ['bindtap', 194, 'class', 1, 'data-value', 2], [], e, s, gg);
            var eT3B = _oz(z, 197, e, s, gg);
            _(tS3B, eT3B);
            _(oN3B, tS3B);
            _(fK3B, oN3B);
            _(o42B, fK3B);
            var bU3B = _n('view');
            _rz(z, bU3B, 'class', 198, e, s, gg);
            var oV3B = _n('view');
            _rz(z, oV3B, 'class', 199, e, s, gg);
            var xW3B = _v();
            _(oV3B, xW3B);
            var oX3B = function (cZ3B, fY3B, h13B, gg) {
              var c33B = _mz(
                z,
                'view',
                ['bindtap', 202, 'class', 1, 'data-key', 2],
                [],
                cZ3B,
                fY3B,
                gg
              );
              var o43B = _oz(z, 205, cZ3B, fY3B, gg);
              _(c33B, o43B);
              _(h13B, c33B);
              return h13B;
            };
            xW3B.wxXCkey = 2;
            _2z(z, 200, oX3B, e, s, gg, xW3B, 'item', 'index', 'key');
            _(bU3B, oV3B);
            _(o42B, bU3B);
            var l53B = _n('view');
            _rz(z, l53B, 'class', 206, e, s, gg);
            var a63B = _mz(z, 'view', ['bindtap', 207, 'class', 1], [], e, s, gg);
            var t73B = _oz(z, 209, e, s, gg);
            _(a63B, t73B);
            _(l53B, a63B);
            _(o42B, l53B);
            _(oRZB, o42B);
          }
          var xSZB = _v();
          _(hIZB, xSZB);
          if (_oz(z, 210, e, s, gg)) {
            xSZB.wxVkey = 1;
            var e83B = _n('view');
            _rz(z, e83B, 'class', 211, e, s, gg);
            var b93B = _n('view');
            _rz(z, b93B, 'class', 212, e, s, gg);
            var o03B = _oz(z, 213, e, s, gg);
            _(b93B, o03B);
            _(e83B, b93B);
            var xA4B = _n('view');
            _rz(z, xA4B, 'class', 214, e, s, gg);
            var oB4B = _mz(z, 'view', ['bindtap', 215, 'class', 1], [], e, s, gg);
            var fC4B = _oz(z, 217, e, s, gg);
            _(oB4B, fC4B);
            _(xA4B, oB4B);
            _(e83B, xA4B);
            var cD4B = _n('text');
            _rz(z, cD4B, 'class', 218, e, s, gg);
            var hE4B = _oz(z, 219, e, s, gg);
            _(cD4B, hE4B);
            _(e83B, cD4B);
            _(xSZB, e83B);
          }
          var oF4B = _n('view');
          _rz(z, oF4B, 'class', 220, e, s, gg);
          var cG4B = _n('view');
          _rz(z, cG4B, 'class', 221, e, s, gg);
          var oH4B = _oz(z, 222, e, s, gg);
          _(cG4B, oH4B);
          _(oF4B, cG4B);
          var lI4B = _n('view');
          _rz(z, lI4B, 'class', 223, e, s, gg);
          var aJ4B = _mz(z, 'view', ['bindtap', 224, 'class', 1], [], e, s, gg);
          var tK4B = _oz(z, 226, e, s, gg);
          _(aJ4B, tK4B);
          _(lI4B, aJ4B);
          _(oF4B, lI4B);
          var eL4B = _n('text');
          _rz(z, eL4B, 'class', 227, e, s, gg);
          var bM4B = _oz(z, 228, e, s, gg);
          _(eL4B, bM4B);
          _(oF4B, eL4B);
          _(hIZB, oF4B);
          var oN4B = _n('view');
          _rz(z, oN4B, 'class', 229, e, s, gg);
          var xO4B = _n('view');
          _rz(z, xO4B, 'class', 230, e, s, gg);
          var oP4B = _oz(z, 231, e, s, gg);
          _(xO4B, oP4B);
          _(oN4B, xO4B);
          var fQ4B = _n('text');
          _rz(z, fQ4B, 'class', 232, e, s, gg);
          var cR4B = _oz(z, 233, e, s, gg);
          _(fQ4B, cR4B);
          _(oN4B, fQ4B);
          _(hIZB, oN4B);
          ePZB.wxXCkey = 1;
          bQZB.wxXCkey = 1;
          bQZB.wxXCkey = 3;
          oRZB.wxXCkey = 1;
          oRZB.wxXCkey = 3;
          xSZB.wxXCkey = 1;
        }
        var oJZB = _v();
        _(fGZB, oJZB);
        if (_oz(z, 234, e, s, gg)) {
          oJZB.wxVkey = 1;
          var hS4B = _n('view');
          _rz(z, hS4B, 'class', 235, e, s, gg);
          var oT4B = _n('view');
          _rz(z, oT4B, 'class', 236, e, s, gg);
          var cU4B = _oz(z, 237, e, s, gg);
          _(oT4B, cU4B);
          _(hS4B, oT4B);
          var oV4B = _n('view');
          _rz(z, oV4B, 'class', 238, e, s, gg);
          var lW4B = _mz(z, 'view', ['bindtap', 239, 'class', 1], [], e, s, gg);
          var aX4B = _oz(z, 241, e, s, gg);
          _(lW4B, aX4B);
          _(oV4B, lW4B);
          var tY4B = _mz(z, 'view', ['bindtap', 242, 'class', 1], [], e, s, gg);
          var eZ4B = _oz(z, 244, e, s, gg);
          _(tY4B, eZ4B);
          _(oV4B, tY4B);
          var b14B = _mz(z, 'view', ['bindtap', 245, 'class', 1], [], e, s, gg);
          var o24B = _oz(z, 247, e, s, gg);
          _(b14B, o24B);
          _(oV4B, b14B);
          _(hS4B, oV4B);
          var x34B = _n('text');
          _rz(z, x34B, 'class', 248, e, s, gg);
          var o44B = _oz(z, 249, e, s, gg);
          _(x34B, o44B);
          _(hS4B, x34B);
          _(oJZB, hS4B);
        }
        var f54B = _n('view');
        _rz(z, f54B, 'class', 250, e, s, gg);
        var c64B = _n('view');
        _rz(z, c64B, 'class', 251, e, s, gg);
        var h74B = _mz(z, 'view', ['bindtap', 252, 'class', 1], [], e, s, gg);
        var o84B = _oz(z, 254, e, s, gg);
        _(h74B, o84B);
        _(c64B, h74B);
        var c94B = _mz(z, 'view', ['bindtap', 255, 'class', 1], [], e, s, gg);
        var o04B = _oz(z, 257, e, s, gg);
        _(c94B, o04B);
        _(c64B, c94B);
        _(f54B, c64B);
        var lA5B = _n('text');
        _rz(z, lA5B, 'class', 258, e, s, gg);
        var aB5B = _oz(z, 259, e, s, gg);
        _(lA5B, aB5B);
        _(f54B, lA5B);
        _(fGZB, f54B);
        var tC5B = _n('view');
        _rz(z, tC5B, 'style', 260, e, s, gg);
        _(fGZB, tC5B);
        cHZB.wxXCkey = 1;
        hIZB.wxXCkey = 1;
        hIZB.wxXCkey = 3;
        oJZB.wxXCkey = 1;
        _(l9YB, fGZB);
        _(o8YB, l9YB);
        _(c4YB, o8YB);
      }
      f3YB.wxXCkey = 1;
      c4YB.wxXCkey = 1;
      c4YB.wxXCkey = 3;
    }
    o2YB.wxXCkey = 1;
    o2YB.wxXCkey = 3;
    return r;
  };
  e_[x[133]] = { f: m133, j: [], i: [], ti: [], ic: [] };
  if (path && e_[path]) {
    window.__wxml_comp_version__ = 0.02;
    return function (env, dd, global) {
      $gwxc = 0;
      var root = { tag: 'wx-page' };
      root.children = [];
      var main = e_[path].f;
      if (typeof global === 'undefined') global = {};
      global.f = $gdc(f_[path], '', 1);
      if (
        typeof window.__webview_engine_version__ != 'undefined' &&
        window.__webview_engine_version__ + 1e-6 >= 0.02 + 1e-6 &&
        window.__mergeData__
      ) {
        env = window.__mergeData__(env, dd);
      }
      try {
        main(env, {}, root, global);
        _tsd(root);
        if (
          typeof window.__webview_engine_version__ == 'undefined' ||
          window.__webview_engine_version__ + 1e-6 < 0.01 + 1e-6
        ) {
          return _ev(root);
        }
      } catch (err) {
        console.log(err);
      }
      return root;
    };
  }
};

var BASE_DEVICE_WIDTH = 750;
var isIOS = navigator.userAgent.match('iPhone');
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth =
  window.__checkDeviceWidth__ ||
  function () {
    var newDeviceWidth = window.screen.width || 375;
    var newDeviceDPR = window.devicePixelRatio || 2;
    var newDeviceHeight = window.screen.height || 375;
    if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || ''))
      newDeviceWidth = newDeviceHeight;
    if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
      deviceWidth = newDeviceWidth;
      deviceDPR = newDeviceDPR;
    }
  };
checkDeviceWidth();
var eps = 1e-4;
var transformRPX =
  window.__transformRpx__ ||
  function (number, newDeviceWidth) {
    if (number === 0) return 0;
    number = (number / BASE_DEVICE_WIDTH) * (newDeviceWidth || deviceWidth);
    number = Math.floor(number + eps);
    if (number === 0) {
      if (deviceDPR === 1 || !isIOS) {
        return 1;
      } else {
        return 0.5;
      }
    }
    return number;
  };
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__ || {};

var setCssToHead = function (file, _xcInvalid, info) {
  var Ca = {};
  var css_id;
  var info = info || {};
  var _C = __COMMON_STYLESHEETS__;
  function makeup(file, opt) {
    var _n = typeof file === 'string';
    if (_n && Ca.hasOwnProperty(file)) return '';
    if (_n) Ca[file] = 1;
    var ex = _n ? _C[file] : file;
    var res = '';
    for (var i = ex.length - 1; i >= 0; i--) {
      var content = ex[i];
      if (typeof content === 'object') {
        var op = content[0];
        if (op == 0)
          res =
            transformRPX(content[1], opt.deviceWidth) +
            (window.__convertRpxToVw__ ? 'vw' : 'px') +
            res;
        else if (op == 1) res = opt.suffix + res;
        else if (op == 2) res = makeup(content[1], opt) + res;
      } else res = content + res;
    }
    return res;
  }
  var styleSheetManager = window.__styleSheetManager2__;
  var rewritor = function (suffix, opt, style) {
    opt = opt || {};
    suffix = suffix || '';
    opt.suffix = suffix;
    if (opt.allowIllegalSelector != undefined && _xcInvalid != undefined) {
      if (opt.allowIllegalSelector) console.warn('For developer:' + _xcInvalid);
      else {
        console.error(_xcInvalid);
      }
    }
    Ca = {};
    css = makeup(file, opt);
    if (styleSheetManager) {
      var key = (info.path || Math.random()) + ':' + suffix;
      if (!style) {
        styleSheetManager.addItem(key, info.path);
        window.__rpxRecalculatingFuncs__.push(function (size) {
          opt.deviceWidth = size.width;
          rewritor(suffix, opt, true);
        });
      }
      styleSheetManager.setCss(key, css);
      return;
    }
    if (!style) {
      var head = document.head || document.getElementsByTagName('head')[0];
      style = document.createElement('style');
      style.type = 'text/css';
      style.setAttribute('wxss:path', info.path);
      head.appendChild(style);
      window.__rpxRecalculatingFuncs__.push(function (size) {
        opt.deviceWidth = size.width;
        rewritor(suffix, opt, style);
      });
    }
    if (style.styleSheet) {
      style.styleSheet.cssText = css;
    } else {
      if (style.childNodes.length == 0) style.appendChild(document.createTextNode(css));
      else style.childNodes[0].nodeValue = css;
    }
  };
  return rewritor;
};
setCssToHead([])();
setCssToHead(
  [
    'body{--primary-color:#724ffd;--themeColor:#eef0f8;background-color:#eef0f8}\n.',
    [1],
    'container{background-color:var(--themeColor);box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'container,.',
    [1],
    'wxss_main_title{display:-webkit-flex;display:flex}\n.',
    [1],
    'wxss_main_title{-webkit-align-items:center;align-items:center;color:#000;-webkit-flex-direction:row;flex-direction:row;font-size:',
    [0, 32],
    ';font-weight:500;height:',
    [0, 80],
    ';margin-top:',
    [0, 16],
    ';opacity:.9;padding-left:',
    [0, 80],
    ';width:100%}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./app.wxss:1:1)',
  { path: './app.wxss' }
)();
__wxAppCode__['components/JMBottomDialog/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'dialog-mask{background-color:rgba(0,0,0,.2);height:100%;left:0;opacity:0;position:fixed;top:0;transition:opacity .3s ease-in-out;width:100%}\n.',
    [1],
    'dialog-mask.',
    [1],
    'dialog-show{opacity:1}\n.',
    [1],
    'dialog-container{background-color:#fff;border-radius:',
    [0, 24],
    ' ',
    [0, 24],
    ' ',
    [0, 0],
    ' ',
    [0, 0],
    ';bottom:0;left:0;overflow:hidden;position:fixed;transition:-webkit-transform .3s ease-in-out;transition:transform .3s ease-in-out;transition:transform .3s ease-in-out,-webkit-transform .3s ease-in-out;width:100%}\n.',
    [1],
    'dialog-body{max-height:90vh}\n.',
    [1],
    'dialog-show{-webkit-transform:translateY(0);transform:translateY(0)}\n.',
    [1],
    'dialog-hide{-webkit-transform:translateY(100%);transform:translateY(100%)}\n',
  ],
  undefined,
  { path: './components/JMBottomDialog/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/JMBottomDialog/index.wxml'] = [
    $gwx,
    './components/JMBottomDialog/index.wxml',
  ];
else
  __wxAppCode__['components/JMBottomDialog/index.wxml'] = $gwx(
    './components/JMBottomDialog/index.wxml'
  );
__wxAppCode__['components/JMGuideView/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'dialog-mask{background-color:rgba(0,0,0,.7);height:100%;left:0;position:fixed;top:0;width:100%}\n.',
    [1],
    'dialog-mask.',
    [1],
    'dialog-show{opacity:1}\n.',
    [1],
    'dialog-container{height:100%;left:0;overflow:hidden;position:fixed;top:0;width:100%}\n.',
    [1],
    'dialog-body{max-height:90vh}\n.',
    [1],
    'dialog-show{-webkit-transform:translateY(0);transform:translateY(0)}\n.',
    [1],
    'dialog-hide{-webkit-transform:translateY(100%);transform:translateY(100%)}\n',
  ],
  undefined,
  { path: './components/JMGuideView/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/JMGuideView/index.wxml'] = [
    $gwx,
    './components/JMGuideView/index.wxml',
  ];
else
  __wxAppCode__['components/JMGuideView/index.wxml'] = $gwx('./components/JMGuideView/index.wxml');
__wxAppCode__['components/JOMOOWidget/jmItem/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 134],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 120],
    '}\n.',
    [1],
    'icon{background-color:#f1f1f1}\n.',
    [1],
    'icon,.',
    [1],
    'icon-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 88],
    '}\n.',
    [1],
    'icon-on{background-color:var(--primary-color)}\n.',
    [1],
    'image{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'text{color:#000;opacity:.6}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 24],
    ';margin-top:',
    [0, 16],
    '}\n.',
    [1],
    'text-on{color:#724ffd}\n',
  ],
  undefined,
  { path: './components/JOMOOWidget/jmItem/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/JOMOOWidget/jmItem/index.wxml'] = [
    $gwx,
    './components/JOMOOWidget/jmItem/index.wxml',
  ];
else
  __wxAppCode__['components/JOMOOWidget/jmItem/index.wxml'] = $gwx(
    './components/JOMOOWidget/jmItem/index.wxml'
  );
__wxAppCode__['components/JOMOOWidget/jmItembar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 168],
    ';padding-left:',
    [0, 32],
    '}\n.',
    [1],
    'image{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'div-info{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'div-title-with-point{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'red-point{background-color:red;border-radius:',
    [0, 16],
    ';height:',
    [0, 8],
    ';margin-bottom:',
    [0, 18],
    ';margin-left:',
    [0, 6],
    ';width:',
    [0, 8],
    '}\n.',
    [1],
    'text-on{color:var(--primary-color);font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'text-state,.',
    [1],
    'text-state-on{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'text-state-on{font-weight:600}\n.',
    [1],
    'icon{background-color:#f1f1f1}\n.',
    [1],
    'icon,.',
    [1],
    'icon-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 88],
    '}\n.',
    [1],
    'icon-on{background-color:var(--primary-color)}\n',
  ],
  undefined,
  { path: './components/JOMOOWidget/jmItembar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/JOMOOWidget/jmItembar/index.wxml'] = [
    $gwx,
    './components/JOMOOWidget/jmItembar/index.wxml',
  ];
else
  __wxAppCode__['components/JOMOOWidget/jmItembar/index.wxml'] = $gwx(
    './components/JOMOOWidget/jmItembar/index.wxml'
  );
__wxAppCode__['components/JOMOOWidget/singlepicker/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'div-title,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'intro{margin:30px;text-align:center}\n.',
    [1],
    'main-container{margin-top:80px;width:100%}\n.',
    [1],
    'picker-view{box-sizing:border-box;height:',
    [0, 400],
    ';padding-left:',
    [0, 88],
    ';padding-right:',
    [0, 88],
    ';width:100%}\n.',
    [1],
    'picker-view-item{color:#724ffd;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'bottom,.',
    [1],
    'picker-view-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n',
  ],
  undefined,
  { path: './components/JOMOOWidget/singlepicker/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/JOMOOWidget/singlepicker/index.wxml'] = [
    $gwx,
    './components/JOMOOWidget/singlepicker/index.wxml',
  ];
else
  __wxAppCode__['components/JOMOOWidget/singlepicker/index.wxml'] = $gwx(
    './components/JOMOOWidget/singlepicker/index.wxml'
  );
__wxAppCode__['components/JOMOOWidget/statusBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-main{height:',
    [0, 92],
    ';position:relative}\n.',
    [1],
    'div-canvas{height:100%;left:',
    [0, 32],
    ';position:absolute;width:100% - ',
    [0, 32],
    '}\n.',
    [1],
    'photo{box-sizing:border-box;height:',
    [0, 80],
    ';left:',
    [0, 38],
    ';padding:',
    [0, 16],
    ';position:absolute;top:',
    [0, 6],
    ';width:',
    [0, 80],
    ';z-index:10000}\n',
  ],
  undefined,
  { path: './components/JOMOOWidget/statusBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/JOMOOWidget/statusBar/index.wxml'] = [
    $gwx,
    './components/JOMOOWidget/statusBar/index.wxml',
  ];
else
  __wxAppCode__['components/JOMOOWidget/statusBar/index.wxml'] = $gwx(
    './components/JOMOOWidget/statusBar/index.wxml'
  );
__wxAppCode__['components/Ranging1/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{height:',
    [0, 400],
    ';position:relative;width:100%}\n.',
    [1],
    'ranging-canvas-container,.',
    [1],
    'ranging-canvas-container-1{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 400],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;width:100%}\n.',
    [1],
    'ranging-canvas-container-1{z-index:100}\n.',
    [1],
    'ranging-canvas{height:',
    [0, 400],
    ';width:',
    [0, 600],
    '}\n.',
    [1],
    'container{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 400],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;width:100%;z-index:99}\n.',
    [1],
    'photo-container{height:',
    [0, 400],
    ';width:',
    [0, 600],
    '}\n.',
    [1],
    'photo{height:',
    [0, 120],
    ';width:',
    [0, 120],
    '}\n.',
    [1],
    'photo1{height:',
    [0, 231],
    ';width:',
    [0, 219],
    '}\n',
  ],
  undefined,
  { path: './components/Ranging1/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/Ranging1/index.wxml'] = [$gwx, './components/Ranging1/index.wxml'];
else __wxAppCode__['components/Ranging1/index.wxml'] = $gwx('./components/Ranging1/index.wxml');
__wxAppCode__['components/RangingGear/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{height:',
    [0, 400],
    ';position:relative;width:100%}\n.',
    [1],
    'ranging-canvas-container,.',
    [1],
    'ranging-canvas-container-1{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 400],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;width:100%}\n.',
    [1],
    'ranging-canvas-container-1{z-index:100}\n.',
    [1],
    'ranging-canvas{height:',
    [0, 400],
    ';width:',
    [0, 600],
    '}\n.',
    [1],
    'container{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 400],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;width:100%;z-index:99}\n.',
    [1],
    'photo-container{height:',
    [0, 400],
    ';width:',
    [0, 600],
    '}\n.',
    [1],
    'photo{height:',
    [0, 120],
    ';width:',
    [0, 120],
    '}\n.',
    [1],
    'photo1{height:',
    [0, 231],
    ';width:',
    [0, 219],
    '}\n',
  ],
  undefined,
  { path: './components/RangingGear/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/RangingGear/index.wxml'] = [
    $gwx,
    './components/RangingGear/index.wxml',
  ];
else
  __wxAppCode__['components/RangingGear/index.wxml'] = $gwx('./components/RangingGear/index.wxml');
__wxAppCode__['components/RangingShow1/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{height:',
    [0, 400],
    ';position:relative;width:100%}\n.',
    [1],
    'ranging-canvas-container,.',
    [1],
    'ranging-canvas-container-1{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 400],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;width:100%}\n.',
    [1],
    'ranging-canvas-container-1{z-index:100}\n.',
    [1],
    'ranging-canvas{height:',
    [0, 400],
    ';width:',
    [0, 600],
    '}\n.',
    [1],
    'container{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 400],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;width:100%;z-index:99}\n.',
    [1],
    'photo-container{height:',
    [0, 400],
    ';width:',
    [0, 600],
    '}\n.',
    [1],
    'photo{height:',
    [0, 120],
    ';width:',
    [0, 120],
    '}\n.',
    [1],
    'photo1{height:',
    [0, 231],
    ';width:',
    [0, 219],
    '}\n',
  ],
  undefined,
  { path: './components/RangingShow1/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/RangingShow1/index.wxml'] = [
    $gwx,
    './components/RangingShow1/index.wxml',
  ];
else
  __wxAppCode__['components/RangingShow1/index.wxml'] = $gwx(
    './components/RangingShow1/index.wxml'
  );
__wxAppCode__['components/alertDialog/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;border-radius:',
    [0, 32],
    ' ',
    [0, 32],
    ' ',
    [0, 0],
    ' ',
    [0, 0],
    ';box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding-bottom:',
    [0, 80],
    ';padding-left:',
    [0, 60],
    ';padding-right:',
    [0, 60],
    '}\n.',
    [1],
    'container{margin-bottom:',
    [0, 98],
    ';margin-top:',
    [0, 128],
    ';width:100%}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 32],
    ';opacity:.9}\n.',
    [1],
    'bottom{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;width:100%}\n.',
    [1],
    'bottom-btn{background-color:#724ffd;border-radius:',
    [0, 26],
    ';color:#fff;font-size:',
    [0, 34],
    ';height:',
    [0, 96],
    ';line-height:',
    [0, 96],
    ';text-align:center;width:',
    [0, 316],
    '}\n.',
    [1],
    'divider{background-color:#000;height:',
    [0, 1],
    ';opacity:.1;width:100%}\n',
  ],
  undefined,
  { path: './components/alertDialog/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/alertDialog/index.wxml'] = [
    $gwx,
    './components/alertDialog/index.wxml',
  ];
else
  __wxAppCode__['components/alertDialog/index.wxml'] = $gwx('./components/alertDialog/index.wxml');
__wxAppCode__['components/bathVoiceNoWakeSettingsDialog/bathVoiceSettingsDialog.wxss'] =
  setCssToHead(
    [
      '.',
      [1],
      'bath_voice_dlg_container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding-left:',
      [0, 30],
      ';padding-right:',
      [0, 30],
      ';width:calc(100%',
      [0, -60],
      ')}\n.',
      [1],
      'bath_voice_dlg_title_container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
      [0, 72],
      ';margin-top:',
      [0, 20],
      ';width:100%}\n.',
      [1],
      'bath_voice_dlg_title{font-size:',
      [0, 40],
      ';font-weight:500;margin-left:',
      [0, 24],
      '}\n.',
      [1],
      'bath_voice_dlg_title_2{color:#000;font-size:',
      [0, 32],
      ';font-weight:500}\n.',
      [1],
      'bath_voice_dlg_content_line{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
      [1],
      'bath_voice_dlg_dot{color:#000;font-size:',
      [0, 28],
      ';margin-right:',
      [0, 8],
      '}\n.',
      [1],
      'bath_voice_dlg_label{color:#000;font-size:',
      [0, 28],
      ';font-weight:400;margin-right:',
      [0, 12],
      '}\n.',
      [1],
      'bath_voice_dlg_content_1{color:#000;font-size:',
      [0, 28],
      ';font-weight:400;opacity:.6}\n.',
      [1],
      'bath_voice_dlg_desc_container,.',
      [1],
      'bath_voice_dlg_desc_container_1{-webkit-align-self:flex-start;align-self:flex-start;background-color:#eaeafb;border-radius:',
      [0, 23],
      ';color:#724ffd;font-size:',
      [0, 24],
      ';height:',
      [0, 46],
      ';line-height:',
      [0, 46],
      ';padding-left:',
      [0, 20],
      ';padding-right:',
      [0, 20],
      '}\n.',
      [1],
      'bath-voice-setting-container{background-color:#eef0f8;border:',
      [0, 1],
      ' solid #000;border-radius:',
      [0, 16],
      ';display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;position:relative;width:100%}\n.',
      [1],
      'bath-voice-setting-container::after{background-color:#000;content:\x22\x22;height:100%;left:50%;position:absolute;top:0;width:',
      [0, 1],
      '}\n.',
      [1],
      'bath-voice-setting-item{border-top:',
      [0, 1],
      ' solid #000;box-sizing:border-box;color:#000;font-size:',
      [0, 28],
      ';height:',
      [0, 80],
      ';line-height:',
      [0, 80],
      ';padding-left:',
      [0, 40],
      ';width:50%}\n.',
      [1],
      'bath-voice-setting-item:nth-child(-n+2){border-top:none}\n.',
      [1],
      'photo-back{display:-webkit-flex;display:flex;height:',
      [0, 72],
      ';width:',
      [0, 72],
      '}\n',
    ],
    undefined,
    { path: './components/bathVoiceNoWakeSettingsDialog/bathVoiceSettingsDialog.wxss' }
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/bathVoiceNoWakeSettingsDialog/bathVoiceSettingsDialog.wxml'] = [
    $gwx,
    './components/bathVoiceNoWakeSettingsDialog/bathVoiceSettingsDialog.wxml',
  ];
else
  __wxAppCode__['components/bathVoiceNoWakeSettingsDialog/bathVoiceSettingsDialog.wxml'] = $gwx(
    './components/bathVoiceNoWakeSettingsDialog/bathVoiceSettingsDialog.wxml'
  );
__wxAppCode__['components/bottomdialog/bottomdialog.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'background_screen{background:#000;color:#fff;height:100%;opacity:.2;top:0;z-index:1000}\n.',
    [1],
    'attr_box,.',
    [1],
    'background_screen{left:0;overflow:hidden;position:fixed;width:100%}\n.',
    [1],
    'attr_box{background:#fff;border-radius:',
    [0, 32],
    ' ',
    [0, 32],
    ' ',
    [0, 0],
    ' ',
    [0, 0],
    ';bottom:0;box-sizing:border-box;height:auto;opacity:1;z-index:2000}\n.',
    [1],
    'dialog-box{height:100%;min-height:',
    [0, 144],
    ';width:100%}\n.',
    [1],
    'dialog-head{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 60],
    ';-webkit-justify-content:flex-end;justify-content:flex-end}\n.',
    [1],
    'dialog-title{color:rgba(0,0,0,.9);font-family:PingFang SC;font-size:',
    [0, 32],
    ';font-weight:700;-webkit-justify-content:center;justify-content:center;width:80%}\n.',
    [1],
    'close2ImgBox,.',
    [1],
    'dialog-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%}\n.',
    [1],
    'close2ImgBox{width:10%}\n.',
    [1],
    'close2Img{height:',
    [0, 44],
    ';width:',
    [0, 44],
    '}\n.',
    [1],
    'dialog-content{box-sizing:border-box;height:calc(100% - ',
    [0, 60],
    ');padding:',
    [0, 40],
    ' 0}\n.',
    [1],
    'select-box{-webkit-flex-direction:column;flex-direction:column;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:start;justify-content:start;padding:0 0 ',
    [0, 30],
    ' ',
    [0, 0],
    '}\n.',
    [1],
    'select-box,.',
    [1],
    'select-item{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'select-item{background:#f6f5f8;border-radius:',
    [0, 40],
    ';color:#151521;font-family:PingFang SC;font-size:',
    [0, 32],
    ';font-weight:400;height:',
    [0, 88],
    ';line-height:',
    [0, 68],
    ';margin-bottom:',
    [0, 32],
    ';opacity:1;text-align:center;width:80%}\n.',
    [1],
    'selectedItem{background:#ff5050;border:1px solid #ff5050;color:#fff}\n.',
    [1],
    'btnBox{width:100%}\n.',
    [1],
    'btn,.',
    [1],
    'btnBox{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'btn{background:#ff3b3b;border:none;border-radius:',
    [0, 48],
    ';bottom:',
    [0, 50],
    ';color:#fff;font-family:PingFang SC;font-size:',
    [0, 32],
    ';font-weight:500;height:',
    [0, 88],
    ';left:50%;opacity:1;outline:none;position:absolute;-webkit-transform:translate(-50%,0);transform:translate(-50%,0);width:90%!important}\n',
  ],
  undefined,
  { path: './components/bottomdialog/bottomdialog.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/bottomdialog/bottomdialog.wxml'] = [
    $gwx,
    './components/bottomdialog/bottomdialog.wxml',
  ];
else
  __wxAppCode__['components/bottomdialog/bottomdialog.wxml'] = $gwx(
    './components/bottomdialog/bottomdialog.wxml'
  );
__wxAppCode__['components/centerdialog/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'dialog-mask{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.6);bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;opacity:0;position:fixed;right:0;top:0;transition:all .3s;visibility:hidden}\n.',
    [1],
    'dialog-mask.',
    [1],
    'show{opacity:1;visibility:visible}\n.',
    [1],
    'dialog-container{background:#fff;border-radius:',
    [0, 24],
    ';max-width:',
    [0, 600],
    ';opacity:0;overflow:hidden;transition:opacity .3s;width:80%}\n.',
    [1],
    'dialog-mask.',
    [1],
    'show .',
    [1],
    'dialog-container{opacity:1}\n.',
    [1],
    'dialog-header{border-bottom:',
    [0, 1],
    ' solid #eee;padding:',
    [0, 32],
    ';text-align:center}\n.',
    [1],
    'dialog-title{color:#333;font-size:',
    [0, 32],
    ';font-weight:500}\n.',
    [1],
    'dialog-content{max-height:60vh;overflow-y:auto}\n.',
    [1],
    'dialog-footer{border-top:',
    [0, 1],
    ' solid #eee;gap:',
    [0, 24],
    ';padding:',
    [0, 32],
    '}\n.',
    [1],
    'dialog-btn,.',
    [1],
    'dialog-footer{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'dialog-btn{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 44],
    ';-webkit-flex:1;flex:1;font-size:',
    [0, 32],
    ';font-weight:500;height:',
    [0, 88],
    ';margin:0}\n.',
    [1],
    'dialog-btn.',
    [1],
    'cancel{background:#f5f5f5;color:#666}\n.',
    [1],
    'dialog-btn.',
    [1],
    'confirm{background:#724ffd;color:#fff}\n',
  ],
  undefined,
  { path: './components/centerdialog/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/centerdialog/index.wxml'] = [
    $gwx,
    './components/centerdialog/index.wxml',
  ];
else
  __wxAppCode__['components/centerdialog/index.wxml'] = $gwx(
    './components/centerdialog/index.wxml'
  );
__wxAppCode__['components/color-picker/color-picker.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{position:relative}\n.',
    [1],
    'image,.',
    [1],
    'main{border-radius:100%;height:',
    [0, 620],
    ';width:',
    [0, 620],
    '}\n.',
    [1],
    'circle,.',
    [1],
    'image{position:absolute}\n.',
    [1],
    'circle{background-color:#639;border:2px solid #fff;border-radius:100%;height:',
    [0, 60],
    ';width:',
    [0, 60],
    '}\n',
  ],
  undefined,
  { path: './components/color-picker/color-picker.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/color-picker/color-picker.wxml'] = [
    $gwx,
    './components/color-picker/color-picker.wxml',
  ];
else
  __wxAppCode__['components/color-picker/color-picker.wxml'] = $gwx(
    './components/color-picker/color-picker.wxml'
  );
__wxAppCode__['components/confirmDialog/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;border-radius:',
    [0, 32],
    ' ',
    [0, 32],
    ' ',
    [0, 0],
    ' ',
    [0, 0],
    ';box-sizing:border-box;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'main,.',
    [1],
    'title{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'div-main-product{height:',
    [0, 300],
    ';width:',
    [0, 300],
    '}\n.',
    [1],
    'div-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'input{background-color:#eef0f8;border-radius:',
    [0, 26],
    ';box-sizing:border-box;color:#000;font-size:',
    [0, 32],
    ';height:',
    [0, 100],
    ';margin-top:',
    [0, 16],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'bottom,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff}\n.',
    [1],
    'button,.',
    [1],
    'button-high{border-radius:',
    [0, 24],
    ';-webkit-flex:1;flex:1;font-size:',
    [0, 34],
    ';height:',
    [0, 96],
    ';margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{-webkit-align-items:center;align-items:center;background-color:#fff;border:1px solid #724ffd;color:#724ffd;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n',
  ],
  undefined,
  { path: './components/confirmDialog/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/confirmDialog/index.wxml'] = [
    $gwx,
    './components/confirmDialog/index.wxml',
  ];
else
  __wxAppCode__['components/confirmDialog/index.wxml'] = $gwx(
    './components/confirmDialog/index.wxml'
  );
__wxAppCode__['components/customButtonBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-main{background-color:#fff;border-radius:',
    [0, 32],
    ';margin-bottom:',
    [0, 24],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    '}\n.',
    [1],
    'div-private-custom-2{grid-template-columns:auto auto;padding:',
    [0, 40],
    ' ',
    [0, 106],
    '}\n.',
    [1],
    'div-private-custom-2,.',
    [1],
    'div-private-custom-3{grid-row-gap:',
    [0, 40],
    ';box-sizing:border-box;display:grid;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.',
    [1],
    'div-private-custom-3{grid-template-columns:auto auto auto;padding:',
    [0, 40],
    ' ',
    [0, 56],
    '}\n.',
    [1],
    'div-private-custom-4{grid-row-gap:',
    [0, 40],
    ';box-sizing:border-box;display:grid;grid-template-columns:auto auto auto auto;-webkit-justify-content:space-between;justify-content:space-between;padding:',
    [0, 40],
    ' ',
    [0, 28],
    ';width:100%}\n.',
    [1],
    'div-expand{height:',
    [0, 80],
    '}\n.',
    [1],
    'div-expand,.',
    [1],
    'div-view-expand{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'div-view-expand{height:100%;padding-left:',
    [0, 20],
    ';padding-right:',
    [0, 20],
    '}\n.',
    [1],
    'div-expand .',
    [1],
    'arrow,.',
    [1],
    'div-expand .',
    [1],
    'arrow-rotated{height:',
    [0, 16],
    ';margin-right:',
    [0, 4],
    ';width:',
    [0, 22],
    '}\n.',
    [1],
    'div-expand .',
    [1],
    'arrow-rotated{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n.',
    [1],
    'div-expand .',
    [1],
    'title{color:#000;font-size:',
    [0, 24],
    ';font-weight:600;opacity:.6}\n.',
    [1],
    'div-slot{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-main-custom-setting{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 80],
    ';-webkit-justify-content:space-between;justify-content:space-between;padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'div-main-custom-setting-title{color:#000;font-size:',
    [0, 28],
    ';opacity:.6}\n.',
    [1],
    'div-main-custom-setting-right-block{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-end;justify-content:flex-end}\n.',
    [1],
    'div-main-custom-setting-right-title{color:#000;font-size:',
    [0, 28],
    ';opacity:.6}\n.',
    [1],
    'div-main-custom-setting-divider{background-color:#eaeafb;box-sizing:border-box;height:',
    [0, 1],
    ';margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';width:calc(100%',
    [0, -80],
    ')}\n.',
    [1],
    'custom-button-wrapper{display:block;position:relative}\n.',
    [1],
    'period-badge,.',
    [1],
    'period-badge-large{-webkit-align-items:center;align-items:center;background-color:#ff6085;border-radius:0 ',
    [0, 24],
    ' 0 ',
    [0, 24],
    ';display:-webkit-flex;display:flex;height:',
    [0, 30],
    ';-webkit-justify-content:center;justify-content:center;padding:0 ',
    [0, 10],
    ';pointer-events:none;position:absolute;z-index:10}\n.',
    [1],
    'period-badge{right:',
    [0, 13],
    ';top:0}\n.',
    [1],
    'period-badge-large{left:',
    [0, 60],
    ';top:',
    [0, 41],
    '}\n.',
    [1],
    'period-badge-text{color:#fff;font-size:',
    [0, 14],
    ';font-weight:400;white-space:nowrap}\n',
  ],
  undefined,
  { path: './components/customButtonBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/customButtonBar/index.wxml'] = [
    $gwx,
    './components/customButtonBar/index.wxml',
  ];
else
  __wxAppCode__['components/customButtonBar/index.wxml'] = $gwx(
    './components/customButtonBar/index.wxml'
  );
__wxAppCode__['components/jmConsumeBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 178],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'image{height:',
    [0, 112],
    ';width:',
    [0, 112],
    '}\n.',
    [1],
    'div-info{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 20],
    ';width:',
    [0, 0],
    '}\n.',
    [1],
    'div-info,.',
    [1],
    'div-title{display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'state{background-color:#fb7f4a}\n.',
    [1],
    'state,.',
    [1],
    'state_sufficient{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 40],
    ';color:#fff;display:-webkit-flex;display:flex;font-size:',
    [0, 28],
    ';font-weight:600;height:',
    [0, 40],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 8],
    ';width:',
    [0, 96],
    '}\n.',
    [1],
    'state_sufficient{background-color:#0ce5a4}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 28],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';width:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './components/jmConsumeBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmConsumeBar/index.wxml'] = [
    $gwx,
    './components/jmConsumeBar/index.wxml',
  ];
else
  __wxAppCode__['components/jmConsumeBar/index.wxml'] = $gwx(
    './components/jmConsumeBar/index.wxml'
  );
__wxAppCode__['components/jmSliderV4/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{height:',
    [0, 96],
    ';position:relative}\n.',
    [1],
    'main-container-rect{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 176],
    ';margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';position:relative}\n.',
    [1],
    'component-left,.',
    [1],
    'main-container-rect{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'component-left{-webkit-flex-direction:column;flex-direction:column;left:',
    [0, 28],
    ';position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:',
    [0, 96],
    '}\n.',
    [1],
    'text-title{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'text-content{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.4}\n.',
    [1],
    'component-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;left:',
    [0, 118],
    ';overflow:visible;position:absolute;right:',
    [0, 28],
    '}\n.',
    [1],
    'div-canvas{height:',
    [0, 48],
    ';position:absolute;top:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'component-text{bottom:',
    [0, 0],
    ';left:',
    [0, 0],
    ';position:absolute;right:',
    [0, 0],
    ';top:',
    [0, 0],
    '}\n.',
    [1],
    'component-text,.',
    [1],
    'div-slider-title-item{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.',
    [1],
    'div-slider-title-item{position:relative}\n.',
    [1],
    'div-slider-title-item-text{color:#000;font-size:',
    [0, 20],
    ';-webkit-justify-content:flex-end;justify-content:flex-end;line-height:',
    [0, 28],
    ';opacity:.4}\n.',
    [1],
    'div-slider-title-item-text,.',
    [1],
    'rawSlider{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'rawSlider{height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;left:',
    [0, -30],
    ';opacity:0;position:absolute;right:',
    [0, -30],
    ';top:',
    [0, -15],
    '}\n.',
    [1],
    'div-canvas-custom{background-color:#eef0f8;top:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'div-canvas-custom,.',
    [1],
    'div-canvas-custom .',
    [1],
    'front{border-radius:',
    [0, 24],
    ';height:',
    [0, 48],
    ';position:absolute}\n.',
    [1],
    'div-canvas-custom .',
    [1],
    'front{background-color:#724ffd;box-sizing:border-box;width:',
    [0, 48],
    '}\n.',
    [1],
    'div-canvas-custom .',
    [1],
    'ball{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:',
    [0, 48],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;right:',
    [0, 0],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'ball .',
    [1],
    'smallball{background-color:#fff;border-radius:',
    [0, 20],
    ';height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n',
  ],
  undefined,
  { path: './components/jmSliderV4/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmSliderV4/index.wxml'] = [$gwx, './components/jmSliderV4/index.wxml'];
else __wxAppCode__['components/jmSliderV4/index.wxml'] = $gwx('./components/jmSliderV4/index.wxml');
__wxAppCode__['components/jmSliderV41/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{height:',
    [0, 96],
    ';position:relative}\n.',
    [1],
    'main-container-rect{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 176],
    ';margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';position:relative}\n.',
    [1],
    'component-left,.',
    [1],
    'main-container-rect{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'component-left{-webkit-flex-direction:column;flex-direction:column;left:',
    [0, 28],
    ';position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:',
    [0, 96],
    '}\n.',
    [1],
    'text-title{color:#000;font-size:',
    [0, 32],
    ';font-weight:600;opacity:.9}\n.',
    [1],
    'text-content{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.4}\n.',
    [1],
    'component-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;left:',
    [0, 118],
    ';overflow:visible;position:absolute;right:',
    [0, 28],
    '}\n.',
    [1],
    'div-canvas{height:',
    [0, 48],
    ';position:absolute;top:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'component-text{bottom:',
    [0, 0],
    ';left:',
    [0, 0],
    ';position:absolute;right:',
    [0, 0],
    ';top:',
    [0, 0],
    '}\n.',
    [1],
    'component-text,.',
    [1],
    'div-slider-title-item{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.',
    [1],
    'div-slider-title-item{position:relative}\n.',
    [1],
    'div-slider-title-item-text{color:#000;font-size:',
    [0, 20],
    ';-webkit-justify-content:flex-end;justify-content:flex-end;line-height:',
    [0, 28],
    ';opacity:.4}\n.',
    [1],
    'div-slider-title-item-text,.',
    [1],
    'rawSlider{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'rawSlider{height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;left:',
    [0, -30],
    ';opacity:0;position:absolute;right:',
    [0, -30],
    ';top:',
    [0, -15],
    '}\n.',
    [1],
    'div-canvas-custom{background-color:#eef0f8;top:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'div-canvas-custom,.',
    [1],
    'div-canvas-custom .',
    [1],
    'front{border-radius:',
    [0, 24],
    ';height:',
    [0, 48],
    ';position:absolute}\n.',
    [1],
    'div-canvas-custom .',
    [1],
    'front{background-color:#724ffd;box-sizing:border-box;width:',
    [0, 48],
    '}\n.',
    [1],
    'div-canvas-custom .',
    [1],
    'ball{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:',
    [0, 48],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;right:',
    [0, 0],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'ball .',
    [1],
    'smallball{background-color:#fff;border-radius:',
    [0, 20],
    ';height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n',
  ],
  undefined,
  { path: './components/jmSliderV41/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmSliderV41/index.wxml'] = [
    $gwx,
    './components/jmSliderV41/index.wxml',
  ];
else
  __wxAppCode__['components/jmSliderV41/index.wxml'] = $gwx('./components/jmSliderV41/index.wxml');
__wxAppCode__['components/jmactionitem/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 240],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'image{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'text{color:#000;opacity:.6}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 24],
    ';margin-top:',
    [0, 16],
    '}\n.',
    [1],
    'text-on{color:#724ffd}\n',
  ],
  undefined,
  { path: './components/jmactionitem/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmactionitem/index.wxml'] = [
    $gwx,
    './components/jmactionitem/index.wxml',
  ];
else
  __wxAppCode__['components/jmactionitem/index.wxml'] = $gwx(
    './components/jmactionitem/index.wxml'
  );
__wxAppCode__['components/jmactionitem2/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'image{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'text{color:#000;opacity:.6}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 24],
    ';margin-top:',
    [0, 16],
    '}\n.',
    [1],
    'text-on{color:#724ffd}\n',
  ],
  undefined,
  { path: './components/jmactionitem2/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmactionitem2/index.wxml'] = [
    $gwx,
    './components/jmactionitem2/index.wxml',
  ];
else
  __wxAppCode__['components/jmactionitem2/index.wxml'] = $gwx(
    './components/jmactionitem2/index.wxml'
  );
__wxAppCode__['components/jmbar/jmbar.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 128],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    ';width:100%}\n.',
    [1],
    'image{height:',
    [0, 64],
    ';width:',
    [0, 64],
    '}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 32],
    ';margin-left:',
    [0, 24],
    ';opacity:.9}\n',
  ],
  undefined,
  { path: './components/jmbar/jmbar.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmbar/jmbar.wxml'] = [$gwx, './components/jmbar/jmbar.wxml'];
else __wxAppCode__['components/jmbar/jmbar.wxml'] = $gwx('./components/jmbar/jmbar.wxml');
__wxAppCode__['components/jmbutton/jmbutton.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff}\n.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 240],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 206],
    '}\n.',
    [1],
    'rect-on{background-color:#724ffd}\n.',
    [1],
    'image{height:',
    [0, 64],
    ';width:',
    [0, 64],
    '}\n.',
    [1],
    'text{color:#000}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 32],
    ';margin-top:',
    [0, 24],
    ';opacity:.9}\n.',
    [1],
    'text-on{color:#fff}\n',
  ],
  undefined,
  { path: './components/jmbutton/jmbutton.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmbutton/jmbutton.wxml'] = [
    $gwx,
    './components/jmbutton/jmbutton.wxml',
  ];
else
  __wxAppCode__['components/jmbutton/jmbutton.wxml'] = $gwx('./components/jmbutton/jmbutton.wxml');
__wxAppCode__['components/jmbuttonbar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff}\n.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 168],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    '}\n.',
    [1],
    'rect-on{background-color:#724ffd}\n.',
    [1],
    'image{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'div-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'text{color:#000}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 32],
    ';font-weight:400;opacity:.9}\n.',
    [1],
    'text-on{color:#fff}\n.',
    [1],
    'text-state{color:#000;font-size:',
    [0, 24],
    ';opacity:.4}\n.',
    [1],
    'text-state-on{color:#fff;font-size:',
    [0, 24],
    ';opacity:.8}\n',
  ],
  undefined,
  { path: './components/jmbuttonbar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmbuttonbar/index.wxml'] = [
    $gwx,
    './components/jmbuttonbar/index.wxml',
  ];
else
  __wxAppCode__['components/jmbuttonbar/index.wxml'] = $gwx('./components/jmbuttonbar/index.wxml');
__wxAppCode__['components/jmbuttonbar2/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff}\n.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 168],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    '}\n.',
    [1],
    'rect-on{background-color:#724ffd}\n.',
    [1],
    'icon{background-color:#f1f1f1}\n.',
    [1],
    'icon,.',
    [1],
    'icon-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 88],
    '}\n.',
    [1],
    'icon-on{background-color:#ac947c}\n.',
    [1],
    'image{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'div-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'text{color:#000}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 32],
    ';opacity:.9}\n.',
    [1],
    'text-on{color:#fff}\n.',
    [1],
    'text-state{color:#000;font-size:',
    [0, 24],
    ';opacity:.4}\n.',
    [1],
    'text-state-on{color:#fff;font-size:',
    [0, 24],
    ';opacity:.8}\n',
  ],
  undefined,
  { path: './components/jmbuttonbar2/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmbuttonbar2/index.wxml'] = [
    $gwx,
    './components/jmbuttonbar2/index.wxml',
  ];
else
  __wxAppCode__['components/jmbuttonbar2/index.wxml'] = $gwx(
    './components/jmbuttonbar2/index.wxml'
  );
__wxAppCode__['components/jmbuttonbig/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff}\n.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 168],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    '}\n.',
    [1],
    'rect-on{background-color:#724ffd}\n.',
    [1],
    'image{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'div-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'text{color:#000}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 32],
    ';opacity:.9}\n.',
    [1],
    'text-on{color:#fff}\n.',
    [1],
    'text-state{color:#000;font-size:',
    [0, 24],
    ';opacity:.4}\n.',
    [1],
    'text-state-on{color:#fff;font-size:',
    [0, 24],
    ';opacity:.8}\n',
  ],
  undefined,
  { path: './components/jmbuttonbig/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmbuttonbig/index.wxml'] = [
    $gwx,
    './components/jmbuttonbig/index.wxml',
  ];
else
  __wxAppCode__['components/jmbuttonbig/index.wxml'] = $gwx('./components/jmbuttonbig/index.wxml');
__wxAppCode__['components/jmconnect/jmconnect.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding-bottom:',
    [0, 50],
    ';padding-top:',
    [0, 40],
    '}\n.',
    [1],
    'state-connect,.',
    [1],
    'top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'state-connect{box-sizing:border-box;margin-top:',
    [0, 160],
    ';padding-left:',
    [0, 48],
    ';padding-right:',
    [0, 48],
    ';width:100%}\n.',
    [1],
    'state-connect-old{box-sizing:border-box;-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 20],
    ';padding-left:',
    [0, 48],
    ';padding-right:',
    [0, 48],
    '}\n.',
    [1],
    'bottom,.',
    [1],
    'state-connect-old{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;width:100%}\n.',
    [1],
    'bottom{padding-top:',
    [0, 32],
    '}\n.',
    [1],
    'bottom,.',
    [1],
    'bottom1{-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'bottom1{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding-top:',
    [0, 50],
    ';width:100%}\n.',
    [1],
    'detail{color:#000;font-size:',
    [0, 32],
    ';padding-left:',
    [0, 80],
    ';padding-right:',
    [0, 80],
    '}\n.',
    [1],
    'icon,.',
    [1],
    'icon-connect{height:',
    [0, 64],
    ';width:',
    [0, 64],
    '}\n.',
    [1],
    'icon-connect{-webkit-animation:rotate 1s linear infinite;animation:rotate 1s linear infinite;-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n.',
    [1],
    'icon-close{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 36],
    ';margin-left:',
    [0, 24],
    '}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;font-size:',
    [0, 36],
    ';height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd;margin-bottom:',
    [0, 32],
    ';margin-top:',
    [0, 32],
    '}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/jmconnect/jmconnect.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmconnect/jmconnect.wxml'] = [
    $gwx,
    './components/jmconnect/jmconnect.wxml',
  ];
else
  __wxAppCode__['components/jmconnect/jmconnect.wxml'] = $gwx(
    './components/jmconnect/jmconnect.wxml'
  );
__wxAppCode__['components/jmcustom/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';height:',
    [0, 152],
    ';margin-bottom:',
    [0, 32],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    ';width:100%}\n.',
    [1],
    'left,.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'left{-webkit-flex:1;flex:1}\n.',
    [1],
    'photo{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 36],
    ';font-weight:600;opacity:.9}\n.',
    [1],
    'line,.',
    [1],
    'text{margin-left:',
    [0, 24],
    '}\n.',
    [1],
    'line{height:',
    [0, 32],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n.',
    [1],
    'switch{color:#724ffd;height:',
    [0, 44],
    ';width:',
    [0, 72],
    '}\n',
  ],
  undefined,
  { path: './components/jmcustom/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmcustom/index.wxml'] = [$gwx, './components/jmcustom/index.wxml'];
else __wxAppCode__['components/jmcustom/index.wxml'] = $gwx('./components/jmcustom/index.wxml');
__wxAppCode__['components/jmdetailbar/jmdetailbar.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    ';width:100%}\n.',
    [1],
    'text-style{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'red-point{background-color:red;border-radius:',
    [0, 16],
    ';height:',
    [0, 8],
    ';margin-bottom:',
    [0, 18],
    ';margin-left:',
    [0, 6],
    ';width:',
    [0, 8],
    '}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 24],
    ';font-weight:400;opacity:.6}\n.',
    [1],
    'line{background-color:#eaeafb;height:',
    [0, 1],
    ';margin-left:',
    [0, 24],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './components/jmdetailbar/jmdetailbar.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmdetailbar/jmdetailbar.wxml'] = [
    $gwx,
    './components/jmdetailbar/jmdetailbar.wxml',
  ];
else
  __wxAppCode__['components/jmdetailbar/jmdetailbar.wxml'] = $gwx(
    './components/jmdetailbar/jmdetailbar.wxml'
  );
__wxAppCode__['components/jmdialog/jmdialog.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{padding-bottom:',
    [0, 50],
    ';padding-top:',
    [0, 40],
    '}\n.',
    [1],
    'bottom,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'bottom{padding-top:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 36],
    ';font-weight:500}\n.',
    [1],
    'content{box-sizing:border-box;color:#724ffd;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 5],
    ';padding-left:',
    [0, 60],
    ';padding-right:',
    [0, 60],
    ';text-align:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd;margin-bottom:',
    [0, 32],
    ';margin-top:',
    [0, 32],
    '}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/jmdialog/jmdialog.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmdialog/jmdialog.wxml'] = [
    $gwx,
    './components/jmdialog/jmdialog.wxml',
  ];
else
  __wxAppCode__['components/jmdialog/jmdialog.wxml'] = $gwx('./components/jmdialog/jmdialog.wxml');
__wxAppCode__['components/jmimage/index.wxss'] = setCssToHead(
  ['.', [1], 'image{height:100%;width:100%}\n'],
  undefined,
  { path: './components/jmimage/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmimage/index.wxml'] = [$gwx, './components/jmimage/index.wxml'];
else __wxAppCode__['components/jmimage/index.wxml'] = $gwx('./components/jmimage/index.wxml');
__wxAppCode__['components/jminfoitem/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'div-value,.',
    [1],
    'main{display:-webkit-flex;display:flex}\n.',
    [1],
    'div-value{-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'text-value{font-size:',
    [0, 48],
    ';font-weight:500}\n.',
    [1],
    'text-unit{margin-left:',
    [0, 8],
    '}\n.',
    [1],
    'text-title,.',
    [1],
    'text-unit{font-size:',
    [0, 24],
    ';opacity:.6}\n.',
    [1],
    'text-title{margin-top:',
    [0, 8],
    '}\n',
  ],
  undefined,
  { path: './components/jminfoitem/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jminfoitem/index.wxml'] = [$gwx, './components/jminfoitem/index.wxml'];
else __wxAppCode__['components/jminfoitem/index.wxml'] = $gwx('./components/jminfoitem/index.wxml');
__wxAppCode__['components/jminputdialog/jminputdialog.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'div-title,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'input{background-color:#eef0f8;border-radius:',
    [0, 26],
    ';box-sizing:border-box;color:#000;font-size:',
    [0, 32],
    ';height:',
    [0, 100],
    ';margin-top:',
    [0, 16],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'bottom{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n',
  ],
  undefined,
  { path: './components/jminputdialog/jminputdialog.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jminputdialog/jminputdialog.wxml'] = [
    $gwx,
    './components/jminputdialog/jminputdialog.wxml',
  ];
else
  __wxAppCode__['components/jminputdialog/jminputdialog.wxml'] = $gwx(
    './components/jminputdialog/jminputdialog.wxml'
  );
__wxAppCode__['components/jmitem/jmitem.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 240],
    ';-webkit-justify-content:left;justify-content:left;margin-bottom:',
    [0, 36],
    ';margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding-left:',
    [0, 32],
    ';width:100% - ',
    [0, 80],
    '}\n.',
    [1],
    'image{height:',
    [0, 160],
    ';width:',
    [0, 160],
    '}\n.',
    [1],
    'imglevel{height:',
    [0, 30],
    ';margin-left:',
    [0, 10],
    ';width:',
    [0, 30],
    '}\n.',
    [1],
    'div-detail{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 200],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';width:',
    [0, 380],
    '}\n.',
    [1],
    'ssi{color:#000;font-size:',
    [0, 20],
    '}\n.',
    [1],
    'title{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'content,.',
    [1],
    'title{color:#000;overflow:hidden;text-overflow:ellipsis}\n.',
    [1],
    'content{font-size:',
    [0, 32],
    ';opacity:.6;white-space:nowrap}\n',
  ],
  undefined,
  { path: './components/jmitem/jmitem.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmitem/jmitem.wxml'] = [$gwx, './components/jmitem/jmitem.wxml'];
else __wxAppCode__['components/jmitem/jmitem.wxml'] = $gwx('./components/jmitem/jmitem.wxml');
__wxAppCode__['components/jmitembar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';padding-left:',
    [0, 28],
    ';padding-right:',
    [0, 28],
    ';width:100%}\n.',
    [1],
    'icon{height:',
    [0, 48],
    ';margin-right:',
    [0, 16],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'div-title{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'detail{color:#000;font-size:',
    [0, 28],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 32],
    ';font-weight:600;opacity:.9}\n.',
    [1],
    'line{background-color:#eaeafb;height:',
    [0, 1],
    ';margin-left:',
    [0, 24],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 28],
    ';font-weight:400;opacity:.6}\n',
  ],
  undefined,
  { path: './components/jmitembar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmitembar/index.wxml'] = [$gwx, './components/jmitembar/index.wxml'];
else __wxAppCode__['components/jmitembar/index.wxml'] = $gwx('./components/jmitembar/index.wxml');
__wxAppCode__['components/jmitembarSwitch/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';padding-left:',
    [0, 28],
    ';padding-right:',
    [0, 28],
    ';width:100%}\n.',
    [1],
    'icon{height:',
    [0, 48],
    ';margin-right:',
    [0, 16],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'div-title{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'detail{color:#000;font-size:',
    [0, 28],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 32],
    ';font-weight:600;opacity:.9}\n.',
    [1],
    'line{background-color:#eaeafb;height:',
    [0, 1],
    ';margin-left:',
    [0, 24],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 28],
    ';font-weight:400;opacity:.6}\n',
  ],
  undefined,
  { path: './components/jmitembarSwitch/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmitembarSwitch/index.wxml'] = [
    $gwx,
    './components/jmitembarSwitch/index.wxml',
  ];
else
  __wxAppCode__['components/jmitembarSwitch/index.wxml'] = $gwx(
    './components/jmitembarSwitch/index.wxml'
  );
__wxAppCode__['components/jmmenu/jmmenu.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 154],
    ';-webkit-justify-content:space-around;justify-content:space-around;width:100%}\n.',
    [1],
    'div-small-btn,.',
    [1],
    'main{display:-webkit-flex;display:flex}\n.',
    [1],
    'div-small-btn{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;margin-top:',
    [0, 42],
    '}\n.',
    [1],
    'small-btn-text{color:#000;font-size:',
    [0, 20],
    ';margin-top:',
    [0, 4],
    ';opacity:.4}\n.',
    [1],
    'smallBtn{height:',
    [0, 64],
    ';width:',
    [0, 64],
    '}\n.',
    [1],
    'btn{height:',
    [0, 144],
    ';width:',
    [0, 144],
    '}\n.',
    [1],
    'bg{height:100%;height:',
    [0, 154],
    ';position:absolute;width:100%;z-index:-1}\n',
  ],
  undefined,
  { path: './components/jmmenu/jmmenu.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmmenu/jmmenu.wxml'] = [$gwx, './components/jmmenu/jmmenu.wxml'];
else __wxAppCode__['components/jmmenu/jmmenu.wxml'] = $gwx('./components/jmmenu/jmmenu.wxml');
__wxAppCode__['components/jmmodelconfirm/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;background-color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'div-main-product{height:',
    [0, 300],
    ';width:',
    [0, 300],
    '}\n.',
    [1],
    'div-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'input{background-color:#eef0f8;border-radius:',
    [0, 26],
    ';box-sizing:border-box;color:#000;font-size:',
    [0, 32],
    ';height:',
    [0, 100],
    ';margin-top:',
    [0, 16],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'bottom{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n',
  ],
  undefined,
  { path: './components/jmmodelconfirm/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmmodelconfirm/index.wxml'] = [
    $gwx,
    './components/jmmodelconfirm/index.wxml',
  ];
else
  __wxAppCode__['components/jmmodelconfirm/index.wxml'] = $gwx(
    './components/jmmodelconfirm/index.wxml'
  );
__wxAppCode__['components/jmphone/jmphone.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{padding-bottom:',
    [0, 50],
    ';padding-top:',
    [0, 40],
    '}\n.',
    [1],
    'bottom,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'bottom{padding-top:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'content{color:#724ffd;font-size:',
    [0, 48],
    '}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd;margin-bottom:',
    [0, 32],
    ';margin-top:',
    [0, 32],
    '}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/jmphone/jmphone.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmphone/jmphone.wxml'] = [$gwx, './components/jmphone/jmphone.wxml'];
else __wxAppCode__['components/jmphone/jmphone.wxml'] = $gwx('./components/jmphone/jmphone.wxml');
__wxAppCode__['components/jmplacehold/jmplacehold.wxss'] = setCssToHead([], undefined, {
  path: './components/jmplacehold/jmplacehold.wxss',
});
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmplacehold/jmplacehold.wxml'] = [
    $gwx,
    './components/jmplacehold/jmplacehold.wxml',
  ];
else
  __wxAppCode__['components/jmplacehold/jmplacehold.wxml'] = $gwx(
    './components/jmplacehold/jmplacehold.wxml'
  );
__wxAppCode__['components/jmprogressstate/jmstate.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 480],
    ';-webkit-justify-content:center;justify-content:center;position:relative;width:100vw}\n.',
    [1],
    'bg-disk-canvas{height:',
    [0, 480],
    ';margin-top:',
    [0, 40],
    ';position:absolute;width:',
    [0, 480],
    '}\n.',
    [1],
    'body{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:absolute;top:0;width:100%}\n.',
    [1],
    'title{color:#724ffd;font-size:',
    [0, 32],
    ';font-weight:500;margin-top:',
    [0, 80],
    '}\n.',
    [1],
    'center_value{color:rgba(0,0,0,.9);font-size:',
    [0, 90],
    ';font-weight:500}\n.',
    [1],
    'bottom_txt{color:rgba(0,0,0,.6);font-size:',
    [0, 32],
    ';font-weight:400;margin-top:',
    [0, 64],
    '}\n',
  ],
  undefined,
  { path: './components/jmprogressstate/jmstate.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmprogressstate/jmstate.wxml'] = [
    $gwx,
    './components/jmprogressstate/jmstate.wxml',
  ];
else
  __wxAppCode__['components/jmprogressstate/jmstate.wxml'] = $gwx(
    './components/jmprogressstate/jmstate.wxml'
  );
__wxAppCode__['components/jmremotecustom/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 584],
    ';margin-bottom:',
    [0, 32],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'rect,.',
    [1],
    'top-container{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;width:100%}\n.',
    [1],
    'top-container{-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 160],
    ';-webkit-justify-content:flex-start;justify-content:flex-start}\n.',
    [1],
    'photo{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'top-head-title-container{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 32],
    ';font-weight:400;opacity:1}\n.',
    [1],
    'title2{background-color:#724ffd;border-radius:',
    [0, 18],
    ';color:#fff;font-size:',
    [0, 24],
    ';height:',
    [0, 36],
    ';line-height:',
    [0, 36],
    ';margin-left:',
    [0, 5],
    ';margin-top:',
    [0, 8],
    ';padding-left:',
    [0, 10],
    ';padding-right:',
    [0, 10],
    ';text-align:center}\n.',
    [1],
    'subtitle1{color:#000;font-size:',
    [0, 28],
    ';font-weight:400;opacity:.6}\n.',
    [1],
    'subtitle2{color:#724ffd;font-size:',
    [0, 28],
    ';font-weight:500;margin-left:',
    [0, 4],
    '}\n.',
    [1],
    'top-head{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'line{background-color:#000;height:',
    [0, 2],
    ';opacity:.1;width:100%}\n.',
    [1],
    'custom-desc-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 80],
    ';margin-top:',
    [0, 16],
    ';width:100%}\n.',
    [1],
    'custom-desc{color:#000;font-size:',
    [0, 28],
    ';opacity:.9}\n.',
    [1],
    'switch{color:#724ffd;height:',
    [0, 44],
    ';width:',
    [0, 72],
    '}\n.',
    [1],
    'page-body{box-sizing:border-box;width:100%}\n.',
    [1],
    'button-group{-webkit-column-gap:',
    [0, 30],
    ';column-gap:',
    [0, 30],
    ';-webkit-flex-wrap:wrap;flex-wrap:wrap;row-gap:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'btn-card,.',
    [1],
    'button-group{display:-webkit-flex;display:flex}\n.',
    [1],
    'btn-card{-webkit-align-items:center;align-items:center;box-sizing:border-box;-webkit-flex:none;flex:none;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 136],
    ';-webkit-justify-content:center;justify-content:center;overflow:hidden;width:',
    [0, 132],
    '}\n.',
    [1],
    'logo-container{height:',
    [0, 88],
    ';margin-bottom:',
    [0, 12],
    ';position:relative;width:',
    [0, 88],
    '}\n.',
    [1],
    'btn-logo{display:block;height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'new-badge{bottom:0;height:',
    [0, 36],
    ';position:absolute;right:0;width:',
    [0, 36],
    '}\n.',
    [1],
    'btn-title{-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#000;display:-webkit-box;font-size:',
    [0, 24],
    ';line-height:1.2;max-width:100%;opacity:.9;overflow:hidden;padding:0 ',
    [0, 8],
    ';text-align:center;word-break:break-all}\n',
  ],
  undefined,
  { path: './components/jmremotecustom/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmremotecustom/index.wxml'] = [
    $gwx,
    './components/jmremotecustom/index.wxml',
  ];
else
  __wxAppCode__['components/jmremotecustom/index.wxml'] = $gwx(
    './components/jmremotecustom/index.wxml'
  );
__wxAppCode__['components/jmscene/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'list{background-color:#fff;width:100%}\n.',
    [1],
    'item{margin-top:',
    [0, 32],
    '}\n.',
    [1],
    'image{height:',
    [0, 338],
    ';margin-bottom:',
    [0, 16],
    ';margin-left:',
    [0, 42],
    ';width:',
    [0, 670],
    '}\n.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';margin-top:',
    [0, 48],
    ';padding:',
    [0, 40],
    ' ',
    [0, 32],
    '}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/jmscene/index.wxss:1:417)',
  { path: './components/jmscene/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmscene/index.wxml'] = [$gwx, './components/jmscene/index.wxml'];
else __wxAppCode__['components/jmscene/index.wxml'] = $gwx('./components/jmscene/index.wxml');
__wxAppCode__['components/jmslider/jmslider.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    '}\n.',
    [1],
    'div-left,.',
    [1],
    'main{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'div-left{-webkit-flex-direction:column;flex-direction:column;height:100%;width:',
    [0, 96],
    '}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 32],
    ';opacity:.9}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.4}\n.',
    [1],
    'process_wrap{position:relative;width:',
    [0, 510],
    '}\n.',
    [1],
    'process_wrap .',
    [1],
    'line{background:#eef0f8;border-radius:',
    [0, 24],
    ';height:',
    [0, 48],
    ';width:',
    [0, 510],
    '}\n.',
    [1],
    'process_wrap .',
    [1],
    'active_line{background:#724ffd;border-radius:',
    [0, 24],
    ';height:',
    [0, 48],
    ';left:0;max-width:',
    [0, 510],
    ';position:absolute;top:',
    [0, 0],
    '}\n.',
    [1],
    'process_wrap .',
    [1],
    'spot{background:#fff;border:3px solid #724ffd;border-radius:100%;height:',
    [0, 36],
    ';position:absolute;top:',
    [0, 0],
    ';width:',
    [0, 36],
    '}\n',
  ],
  undefined,
  { path: './components/jmslider/jmslider.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmslider/jmslider.wxml'] = [
    $gwx,
    './components/jmslider/jmslider.wxml',
  ];
else
  __wxAppCode__['components/jmslider/jmslider.wxml'] = $gwx('./components/jmslider/jmslider.wxml');
__wxAppCode__['components/jmslider2/jmslider.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 158],
    ';-webkit-justify-content:center;justify-content:center;padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'div-left{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;width:',
    [0, 96],
    '}\n.',
    [1],
    'div-slider-title{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 4],
    ';width:100%}\n.',
    [1],
    'div-slider-title-item{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'div-slider-title-item-text{color:#000;-webkit-flex:1;flex:1;font-size:',
    [0, 20],
    ';opacity:.4;text-align:center;width:100%}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 32],
    ';opacity:.9}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.4}\n.',
    [1],
    'process_wrap{position:relative;width:',
    [0, 510],
    '}\n.',
    [1],
    'process_wrap .',
    [1],
    'line{background:#eef0f8;border-radius:',
    [0, 24],
    ';height:',
    [0, 48],
    ';width:',
    [0, 510],
    '}\n.',
    [1],
    'process_wrap .',
    [1],
    'active_line{background:#724ffd;border-radius:',
    [0, 24],
    ';height:',
    [0, 48],
    ';left:0;max-width:',
    [0, 510],
    ';position:absolute;top:',
    [0, 0],
    '}\n.',
    [1],
    'process_wrap .',
    [1],
    'spot{background:#fff;border:3px solid #724ffd;border-radius:100%;height:',
    [0, 36],
    ';position:absolute;top:',
    [0, 0],
    ';width:',
    [0, 36],
    '}\n',
  ],
  undefined,
  { path: './components/jmslider2/jmslider.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmslider2/jmslider.wxml'] = [
    $gwx,
    './components/jmslider2/jmslider.wxml',
  ];
else
  __wxAppCode__['components/jmslider2/jmslider.wxml'] = $gwx(
    './components/jmslider2/jmslider.wxml'
  );
__wxAppCode__['components/jmstate/jmstate.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 744],
    ';-webkit-justify-content:center;justify-content:center;position:relative;width:100vw}\n.',
    [1],
    'circle,.',
    [1],
    'circle_normal{height:',
    [0, 500],
    ';position:absolute;width:',
    [0, 500],
    '}\n.',
    [1],
    'circle{-webkit-animation:rotate 1s linear infinite;animation:rotate 1s linear infinite;-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n.',
    [1],
    'shadow{height:',
    [0, 22],
    ';margin-top:',
    [0, 500],
    ';width:',
    [0, 338],
    '}\n.',
    [1],
    'shadow,.',
    [1],
    'title{position:absolute}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 72],
    ';font-weight:500}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/jmstate/jmstate.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmstate/jmstate.wxml'] = [$gwx, './components/jmstate/jmstate.wxml'];
else __wxAppCode__['components/jmstate/jmstate.wxml'] = $gwx('./components/jmstate/jmstate.wxml');
__wxAppCode__['components/jmswiper/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'swiper-block{height:',
    [0, 500],
    ';width:100%}\n.',
    [1],
    'swiper-item{-webkit-align-items:flex-start;align-items:flex-start;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:start;justify-content:start;overflow:unset;padding-bottom:',
    [0, 20],
    ';padding-top:',
    [0, 70],
    ';width:',
    [0, 550],
    '}\n.',
    [1],
    'slide-image{border-radius:',
    [0, 10],
    ';box-shadow:',
    [0, 10],
    ' 5px ',
    [0, 40],
    ' rgba(0,0,0,.5);height:',
    [0, 300],
    ';margin:',
    [0, 0],
    ' ',
    [0, 50],
    ';width:',
    [0, 450],
    ';z-index:1}\n.',
    [1],
    'active{-webkit-transform:scale(1.3);transform:scale(1.3);z-index:20}\n.',
    [1],
    'active,.',
    [1],
    'common{transition:all .5s ease-in 0s}\n.',
    [1],
    'common{-webkit-transform:scale(1);transform:scale(1);z-index:0}\n',
  ],
  undefined,
  { path: './components/jmswiper/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmswiper/index.wxml'] = [$gwx, './components/jmswiper/index.wxml'];
else __wxAppCode__['components/jmswiper/index.wxml'] = $gwx('./components/jmswiper/index.wxml');
__wxAppCode__['components/jmswitch/jmswitch.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'switch{border-radius:',
    [0, 22],
    ';height:',
    [0, 44],
    ';overflow:hidden;position:relative;width:',
    [0, 72],
    '}\n.',
    [1],
    'switch::before{border-radius:',
    [0, 20],
    ';transition:all .3s ease-out;-webkit-transition:all .3s}\n.',
    [1],
    'switch::after,.',
    [1],
    'switch::before{background-color:#fff;content:\x22\x22;position:absolute}\n.',
    [1],
    'switch::after{border-radius:50%;display:inline-block;height:',
    [0, 36],
    ';margin-top:',
    [0, 5],
    ';transition:left .2s ease-out;-webkit-transition:left .2s ease-out;width:',
    [0, 36],
    '}\n.',
    [1],
    'toggle-off{background-color:#e5e5e5}\n.',
    [1],
    'toggle-off::before{height:',
    [0, 40],
    ';left:',
    [0, 1],
    ';top:',
    [0, 1],
    ';width:',
    [0, 70],
    '}\n.',
    [1],
    'toggle-off::after{box-shadow:',
    [0, 1],
    ' ',
    [0, 2],
    ' ',
    [0, 4],
    ' #aaa;left:',
    [0, 1],
    '}\n.',
    [1],
    'toggle-on::before{height:',
    [0, 0],
    ';left:',
    [0, 30],
    ';top:',
    [0, 15],
    ';width:',
    [0, 0],
    '}\n.',
    [1],
    'toggle-on:after{left:',
    [0, 31],
    '}\n',
  ],
  undefined,
  { path: './components/jmswitch/jmswitch.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmswitch/jmswitch.wxml'] = [
    $gwx,
    './components/jmswitch/jmswitch.wxml',
  ];
else
  __wxAppCode__['components/jmswitch/jmswitch.wxml'] = $gwx('./components/jmswitch/jmswitch.wxml');
__wxAppCode__['components/jmswitchbar/jmswitchbar.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'xmswitchbar-main{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'rect{height:',
    [0, 96],
    ';padding-left:',
    [0, 28],
    ';padding-right:',
    [0, 28],
    '}\n.',
    [1],
    'rect,.',
    [1],
    'rect-round{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;width:100%}\n.',
    [1],
    'rect-round{background-color:#fff;border-radius:',
    [0, 32],
    ';height:',
    [0, 112],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'left{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'photo{border-radius:',
    [0, 24],
    ';height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'title-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'title-container1{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;width:100%}\n.',
    [1],
    'title-tip{height:',
    [0, 40],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 40],
    '}\n.',
    [1],
    'state-change-container{height:',
    [0, 40],
    ';margin-left:',
    [0, 10],
    ';margin-top:',
    [0, 8],
    ';position:relative;width:',
    [0, 36],
    '}\n.',
    [1],
    'state-change-icon{height:',
    [0, 40],
    ';position:absolute;width:',
    [0, 36],
    '}\n.',
    [1],
    'state-change-text{color:#724ffd;font-size:',
    [0, 24],
    ';line-height:',
    [0, 40],
    ';position:absolute;text-align:center;width:100%}\n.',
    [1],
    'detail{color:#000;font-size:',
    [0, 28],
    ';opacity:.6}\n.',
    [1],
    'line{height:',
    [0, 32],
    ';margin-left:',
    [0, 24],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n.',
    [1],
    'switch{color:#724ffd;height:',
    [0, 44],
    ';width:',
    [0, 72],
    '}\n.',
    [1],
    'divider{background:#eaeafb;height:',
    [0, 1],
    ';margin-left:',
    [0, 22],
    ';margin-right:',
    [0, 22],
    '}\n.',
    [1],
    'content{color:rgba(0,0,0,.6);font-size:',
    [0, 28],
    '}\n.',
    [1],
    'content_checked{color:#724ffd;font-size:',
    [0, 28],
    '}\n.',
    [1],
    'state-change-container1{background-color:#e3dcff;border-radius:',
    [0, 8],
    ';color:#724ffd;font-size:',
    [0, 20],
    ';height:',
    [0, 30],
    ';line-height:',
    [0, 30],
    ';margin-left:',
    [0, 10],
    ';text-align:center;width:',
    [0, 76],
    '}\n',
  ],
  undefined,
  { path: './components/jmswitchbar/jmswitchbar.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmswitchbar/jmswitchbar.wxml'] = [
    $gwx,
    './components/jmswitchbar/jmswitchbar.wxml',
  ];
else
  __wxAppCode__['components/jmswitchbar/jmswitchbar.wxml'] = $gwx(
    './components/jmswitchbar/jmswitchbar.wxml'
  );
__wxAppCode__['components/jmtab/jmtab.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'hd{background:#fff;display:-webkit-flex;display:flex;height:',
    [0, 60],
    ';left:0;top:0;width:100%}\n.',
    [1],
    'hd_flex{color:#999;-webkit-flex:1;flex:1;font-family:PingFang SC;font-size:',
    [0, 32],
    ';font-weight:400;text-align:center}\n.',
    [1],
    'hd_flex_on{color:#724ffd;font-size:',
    [0, 32],
    ';font-weight:500;position:relative}\n.',
    [1],
    'hd_flex_on::after{background:#724ffd;bottom:0;content:\x22\x22;height:',
    [0, 4],
    ';left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:50%}\n',
  ],
  undefined,
  { path: './components/jmtab/jmtab.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmtab/jmtab.wxml'] = [$gwx, './components/jmtab/jmtab.wxml'];
else __wxAppCode__['components/jmtab/jmtab.wxml'] = $gwx('./components/jmtab/jmtab.wxml');
__wxAppCode__['components/jmtemp/jmtemp.wxss'] = setCssToHead([], undefined, {
  path: './components/jmtemp/jmtemp.wxss',
});
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/jmtemp/jmtemp.wxml'] = [$gwx, './components/jmtemp/jmtemp.wxml'];
else __wxAppCode__['components/jmtemp/jmtemp.wxml'] = $gwx('./components/jmtemp/jmtemp.wxml');
__wxAppCode__['components/lightcolor/lightcolor.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'list{height:',
    [0, 672],
    ';overflow-x:hidden;white-space:nowrap;width:100%}\n.',
    [1],
    'item{display:inline-block;margin-left:',
    [0, 32],
    '}\n.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';margin-top:',
    [0, 40],
    ';padding:',
    [0, 40],
    ' ',
    [0, 32],
    '}\n',
  ],
  undefined,
  { path: './components/lightcolor/lightcolor.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/lightcolor/lightcolor.wxml'] = [
    $gwx,
    './components/lightcolor/lightcolor.wxml',
  ];
else
  __wxAppCode__['components/lightcolor/lightcolor.wxml'] = $gwx(
    './components/lightcolor/lightcolor.wxml'
  );
__wxAppCode__['components/lightmodeitem/lightmodeitem.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{position:relative}\n.',
    [1],
    'bg-photo,.',
    [1],
    'main{height:',
    [0, 672],
    ';width:',
    [0, 500],
    '}\n.',
    [1],
    'bg-photo{border-radius:',
    [0, 32],
    '}\n.',
    [1],
    'div-blur{-webkit-align-items:center;align-items:center;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);background-color:rgba(0,0,0,.2);border-radius:',
    [0, 0],
    ' ',
    [0, 0],
    ' ',
    [0, 32],
    ' ',
    [0, 32],
    ';bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 180],
    ';padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    ';position:absolute;width:',
    [0, 500],
    '}\n.',
    [1],
    'title{color:#fff;-webkit-flex:1;flex:1;font-size:',
    [0, 40],
    ';font-weight:600}\n.',
    [1],
    'btn{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n',
  ],
  undefined,
  { path: './components/lightmodeitem/lightmodeitem.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/lightmodeitem/lightmodeitem.wxml'] = [
    $gwx,
    './components/lightmodeitem/lightmodeitem.wxml',
  ];
else
  __wxAppCode__['components/lightmodeitem/lightmodeitem.wxml'] = $gwx(
    './components/lightmodeitem/lightmodeitem.wxml'
  );
__wxAppCode__['components/lightscene/lightscene.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'list{height:',
    [0, 672],
    ';overflow-x:hidden;white-space:nowrap;width:100%}\n.',
    [1],
    'item{display:inline-block;margin-left:',
    [0, 32],
    '}\n.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';margin-top:',
    [0, 48],
    ';padding:',
    [0, 40],
    ' ',
    [0, 32],
    '}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/lightscene/lightscene.wxss:1:396)',
  { path: './components/lightscene/lightscene.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/lightscene/lightscene.wxml'] = [
    $gwx,
    './components/lightscene/lightscene.wxml',
  ];
else
  __wxAppCode__['components/lightscene/lightscene.wxml'] = $gwx(
    './components/lightscene/lightscene.wxml'
  );
__wxAppCode__['components/musicmode/musicmode.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'list{height:',
    [0, 672],
    ';overflow-x:hidden;white-space:nowrap;width:100%}\n.',
    [1],
    'item{display:inline-block;margin-left:',
    [0, 32],
    '}\n.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';margin-top:',
    [0, 48],
    ';padding:',
    [0, 40],
    ' ',
    [0, 32],
    '}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/musicmode/musicmode.wxss:1:396)',
  { path: './components/musicmode/musicmode.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/musicmode/musicmode.wxml'] = [
    $gwx,
    './components/musicmode/musicmode.wxml',
  ];
else
  __wxAppCode__['components/musicmode/musicmode.wxml'] = $gwx(
    './components/musicmode/musicmode.wxml'
  );
__wxAppCode__['components/mySlider/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'n-slider{padding:7px 0;position:relative;width:100%;z-index:0}\n.',
    [1],
    'n-slider__disabled{opacity:.5}\n.',
    [1],
    'n-slider .',
    [1],
    'n-slider-rail{background-color:#eef0f8;border-radius:',
    [0, 12],
    ';height:',
    [0, 12],
    ';position:relative;width:100%}\n.',
    [1],
    'n-slider .',
    [1],
    'n-slider-rail .',
    [1],
    'n-slider-rail__fill{background-color:#724ffd;border-radius:inherit;bottom:0;left:0;position:absolute;top:0;width:0}\n.',
    [1],
    'n-slider .',
    [1],
    'n-slider-handles{bottom:0;left:',
    [0, 0],
    ';position:absolute;right:',
    [0, 0],
    ';top:0}\n.',
    [1],
    'n-slider .',
    [1],
    'n-slider-handles .',
    [1],
    'n-slider-handle-wrapper{display:-webkit-flex;display:flex;left:0;outline:none;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);z-index:0}\n.',
    [1],
    'n-slider .',
    [1],
    'n-slider-handles .',
    [1],
    'n-slider-handle-wrapper .',
    [1],
    'n-slider-handle{background-color:#fff;border-radius:',
    [0, 21],
    ';box-shadow:0 1px 4px 0 rgba(0,0,0,.3),inset 0 0 1px 0 rgba(0,0,0,.05);box-sizing:border-box;font-size:',
    [0, 26],
    ';height:',
    [0, 36],
    ';line-height:',
    [0, 36],
    ';overflow:hidden;text-align:center;width:',
    [0, 36],
    '}\n',
  ],
  undefined,
  { path: './components/mySlider/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/mySlider/index.wxml'] = [$gwx, './components/mySlider/index.wxml'];
else __wxAppCode__['components/mySlider/index.wxml'] = $gwx('./components/mySlider/index.wxml');
__wxAppCode__['components/navbar/navbar.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'navigation-container{left:0;position:fixed;top:0;width:100%;z-index:9999}\n.',
    [1],
    'navigation-bar{-webkit-flex-direction:row;flex-direction:row;position:relative}\n.',
    [1],
    'navigation-bar,.',
    [1],
    'navigation-buttons{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'navigation-buttons{background-color:initial;border:1px solid rgba(0,0,0,.05);border-radius:15px;box-sizing:border-box;margin-left:10px}\n.',
    [1],
    'nav-img{height:',
    [0, 72],
    ';margin-left:',
    [0, 32],
    ';width:',
    [0, 72],
    '}\n.',
    [1],
    'navigation-title{color:#000;font-size:',
    [0, 40],
    ';font-weight:500;font-weight:700;left:104px;opacity:.9;overflow:hidden;position:absolute;right:104px;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n',
  ],
  undefined,
  { path: './components/navbar/navbar.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/navbar/navbar.wxml'] = [$gwx, './components/navbar/navbar.wxml'];
else __wxAppCode__['components/navbar/navbar.wxml'] = $gwx('./components/navbar/navbar.wxml');
__wxAppCode__['components/radiopicker/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'div-title,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'intro{margin:30px;text-align:center}\n.',
    [1],
    'main-container{margin-top:80px;width:100%}\n.',
    [1],
    'picker-view{box-sizing:border-box;height:',
    [0, 400],
    ';padding-left:',
    [0, 88],
    ';padding-right:',
    [0, 88],
    ';width:100%}\n.',
    [1],
    'div-radio,.',
    [1],
    'picker-view-item{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'div-radio{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;position:relative}\n.',
    [1],
    'text-item{color:#333;-webkit-flex:1;flex:1;font-size:',
    [0, 32],
    ';font-weight:500}\n.',
    [1],
    'img-item{height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n.',
    [1],
    'img-line{background-color:#eaeafb;bottom:',
    [0, 0],
    ';height:',
    [0, 1],
    ';position:absolute;width:100%}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'bottom,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{border-radius:',
    [0, 26],
    ';-webkit-flex:1;flex:1;font-weight:500;height:',
    [0, 96],
    ';margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{-webkit-align-items:center;align-items:center;background-color:#fff;border:1px solid #724ffd;color:#724ffd;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n',
  ],
  undefined,
  { path: './components/radiopicker/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/radiopicker/index.wxml'] = [
    $gwx,
    './components/radiopicker/index.wxml',
  ];
else
  __wxAppCode__['components/radiopicker/index.wxml'] = $gwx('./components/radiopicker/index.wxml');
__wxAppCode__['components/radiopicker1/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'div-title,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'intro{margin:30px;text-align:center}\n.',
    [1],
    'main-container{margin-top:80px;width:100%}\n.',
    [1],
    'picker-view{box-sizing:border-box;height:',
    [0, 400],
    ';padding-left:',
    [0, 88],
    ';padding-right:',
    [0, 88],
    ';width:100%}\n.',
    [1],
    'div-radio,.',
    [1],
    'picker-view-item{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'div-radio{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;position:relative}\n.',
    [1],
    'text-item{color:#333;-webkit-flex:1;flex:1;font-size:',
    [0, 32],
    ';font-weight:500}\n.',
    [1],
    'img-item{height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n.',
    [1],
    'img-line{background-color:#eaeafb;bottom:',
    [0, 0],
    ';height:',
    [0, 1],
    ';position:absolute;width:100%}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'bottom,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{border-radius:',
    [0, 26],
    ';-webkit-flex:1;flex:1;font-weight:500;height:',
    [0, 96],
    ';margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{-webkit-align-items:center;align-items:center;background-color:#fff;border:1px solid #724ffd;color:#724ffd;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n',
  ],
  undefined,
  { path: './components/radiopicker1/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/radiopicker1/index.wxml'] = [
    $gwx,
    './components/radiopicker1/index.wxml',
  ];
else
  __wxAppCode__['components/radiopicker1/index.wxml'] = $gwx(
    './components/radiopicker1/index.wxml'
  );
__wxAppCode__['components/scan/scan.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main_hasdevice{-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'main_hasdevice,.',
    [1],
    'main_nodevice{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'main_nodevice{-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'img-scan{height:',
    [0, 400],
    ';width:',
    [0, 400],
    '}\n.',
    [1],
    'img-scan,.',
    [1],
    'img-scan-small{-webkit-animation:rotate 1s linear infinite;animation:rotate 1s linear infinite;-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n.',
    [1],
    'img-scan-small{height:',
    [0, 96],
    ';width:',
    [0, 96],
    '}\n.',
    [1],
    'title-hasdevice{margin-left:',
    [0, 32],
    '}\n.',
    [1],
    'title,.',
    [1],
    'title-hasdevice{color:#000;font-size:',
    [0, 40],
    '}\n.',
    [1],
    'title{margin-bottom:',
    [0, 16],
    ';margin-top:',
    [0, 64],
    ';text-align:center;width:',
    [0, 400],
    '}\n.',
    [1],
    'div-detail{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;text-align:center;width:',
    [0, 660],
    '}\n.',
    [1],
    'detail{color:#000;font-size:',
    [0, 28],
    ';opacity:.6}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/scan/scan.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/scan/scan.wxml'] = [$gwx, './components/scan/scan.wxml'];
else __wxAppCode__['components/scan/scan.wxml'] = $gwx('./components/scan/scan.wxml');
__wxAppCode__['components/showeranim/index.wxss'] = setCssToHead(
  ['.', [1], 'canvas{height:100%;width:100%}\n'],
  undefined,
  { path: './components/showeranim/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/showeranim/index.wxml'] = [$gwx, './components/showeranim/index.wxml'];
else __wxAppCode__['components/showeranim/index.wxml'] = $gwx('./components/showeranim/index.wxml');
__wxAppCode__['components/singlepicker/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'div-title,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'intro{margin:30px;text-align:center}\n.',
    [1],
    'main-container{margin-top:80px;width:100%}\n.',
    [1],
    'picker-view{box-sizing:border-box;height:',
    [0, 400],
    ';padding-left:',
    [0, 88],
    ';padding-right:',
    [0, 88],
    ';width:100%}\n.',
    [1],
    'picker-view-item{color:#724ffd;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'bottom,.',
    [1],
    'picker-view-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n',
  ],
  undefined,
  { path: './components/singlepicker/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/singlepicker/index.wxml'] = [
    $gwx,
    './components/singlepicker/index.wxml',
  ];
else
  __wxAppCode__['components/singlepicker/index.wxml'] = $gwx(
    './components/singlepicker/index.wxml'
  );
__wxAppCode__['components/smallparadjustbar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'paradjustbar-small{background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;width:100%}\n.',
    [1],
    'div-title{color:#000;font-size:',
    [0, 32],
    ';margin-left:',
    [0, 24],
    ';margin-top:',
    [0, 32],
    ';opacity:.9}\n.',
    [1],
    'div-button{margin-bottom:',
    [0, 44],
    ';margin-top:',
    [0, 32],
    '}\n.',
    [1],
    'div-button,.',
    [1],
    'div-button-small{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around}\n.',
    [1],
    'div-button-small{margin-top:',
    [0, 24],
    '}\n.',
    [1],
    'div-value{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'txt-value{color:#000;font-size:',
    [0, 72],
    ';opacity:.9}\n.',
    [1],
    'txt-value-small{color:#000;font-size:',
    [0, 48],
    ';opacity:.9}\n.',
    [1],
    'txt-unit,.',
    [1],
    'txt-unit-small{color:#000;font-size:',
    [0, 24],
    ';opacity:.4}\n.',
    [1],
    'button{height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'button-small{height:',
    [0, 72],
    ';width:',
    [0, 72],
    '}\n.',
    [1],
    'bottom{height:',
    [0, 44],
    ';width:100%}\n',
  ],
  undefined,
  { path: './components/smallparadjustbar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/smallparadjustbar/index.wxml'] = [
    $gwx,
    './components/smallparadjustbar/index.wxml',
  ];
else
  __wxAppCode__['components/smallparadjustbar/index.wxml'] = $gwx(
    './components/smallparadjustbar/index.wxml'
  );
__wxAppCode__['components/statusDisk/countDownText/index.wxss'] = setCssToHead(
  ['.', [1], 'countdown{color:#000;font-size:', [0, 56], ';font-weight:600}\n'],
  undefined,
  { path: './components/statusDisk/countDownText/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/statusDisk/countDownText/index.wxml'] = [
    $gwx,
    './components/statusDisk/countDownText/index.wxml',
  ];
else
  __wxAppCode__['components/statusDisk/countDownText/index.wxml'] = $gwx(
    './components/statusDisk/countDownText/index.wxml'
  );
__wxAppCode__['components/statusDisk/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'statusDisk{-webkit-flex-direction:column;flex-direction:column;width:100%}\n.',
    [1],
    'main,.',
    [1],
    'statusDisk{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 524],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'main{position:relative;width:',
    [0, 750],
    '}\n.',
    [1],
    'photo-product{height:',
    [0, 430],
    ';position:absolute;width:',
    [0, 430],
    '}\n.',
    [1],
    'div-status{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 510],
    ';-webkit-justify-content:center;justify-content:center;position:relative;width:',
    [0, 700],
    '}\n.',
    [1],
    'div-status-left{font-size:',
    [0, 28],
    ';font-weight:600;left:',
    [0, 60],
    ';position:absolute}\n.',
    [1],
    'div-status-left-bar{left:',
    [0, 140],
    '}\n.',
    [1],
    'div-status-left-bar,.',
    [1],
    'div-status-right-bar{border-radius:',
    [0, 6],
    ';height:',
    [0, 12],
    ';position:absolute;width:',
    [0, 24],
    '}\n.',
    [1],
    'div-status-right-bar{background-color:#eaeafb;right:',
    [0, 140],
    '}\n.',
    [1],
    'status-selected{color:#724ffd;opacity:1}\n.',
    [1],
    'status-unselected{color:#000;opacity:.4}\n.',
    [1],
    'status-bar-selected{background-color:#724ffd;opacity:1}\n.',
    [1],
    'status-bar-unselected{background-color:#eaeafb;opacity:1}\n.',
    [1],
    'div-status-right{font-size:',
    [0, 28],
    ';font-weight:600;position:absolute;right:',
    [0, 60],
    '}\n.',
    [1],
    'bg-circle,.',
    [1],
    'bg-disk{height:',
    [0, 510],
    ';position:absolute;width:',
    [0, 510],
    '}\n.',
    [1],
    'bg-circle{opacity:0}\n.',
    [1],
    'auto-rotate{-webkit-animation:rotate 1s linear infinite;animation:rotate 1s linear infinite;opacity:1}\n.',
    [1],
    'bg-disk-canvas{height:',
    [0, 510],
    ';position:absolute;width:',
    [0, 700],
    '}\n.',
    [1],
    'div-real-status{-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;position:absolute;width:100%}\n.',
    [1],
    'div-real-status,.',
    [1],
    'div-real-status .',
    [1],
    'div-remain-time{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'div-real-status .',
    [1],
    'div-remain-time{-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'div-real-status .',
    [1],
    'div-photo{height:',
    [0, 72],
    ';margin-bottom:',
    [0, 16],
    ';width:',
    [0, 72],
    '}\n.',
    [1],
    'div-real-status .',
    [1],
    'text-unit{color:var(--primary-color);font-size:',
    [0, 28],
    ';margin-left:',
    [0, 4],
    '}\n.',
    [1],
    'div-real-status .',
    [1],
    'text-status{color:#000;font-size:',
    [0, 56],
    ';font-weight:600}\n.',
    [1],
    'div-real-status .',
    [1],
    'text-title{color:#000;font-size:',
    [0, 32],
    ';opacity:.6}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/statusDisk/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/statusDisk/index.wxml'] = [$gwx, './components/statusDisk/index.wxml'];
else __wxAppCode__['components/statusDisk/index.wxml'] = $gwx('./components/statusDisk/index.wxml');
__wxAppCode__['components/theswiper/theSwiper.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{height:',
    [0, 600],
    ';width:100%}\n.',
    [1],
    'swiper-block{height:',
    [0, 528],
    ';width:100%}\n.',
    [1],
    'swiper-item{-webkit-align-items:flex-start;align-items:flex-start;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 450],
    ';-webkit-justify-content:start;justify-content:start;overflow:unset;padding-bottom:',
    [0, 20],
    ';padding-top:',
    [0, 70],
    ';width:',
    [0, 550],
    '}\n.',
    [1],
    'slide-image{height:',
    [0, 300],
    ';margin:',
    [0, 0],
    ' ',
    [0, 50],
    ';width:',
    [0, 300],
    ';z-index:1}\n.',
    [1],
    'active{opacity:1;-webkit-transform:scale(1.78);transform:scale(1.78);z-index:20}\n.',
    [1],
    'active,.',
    [1],
    'common{transition:all .5s ease-in 0s}\n.',
    [1],
    'common{opacity:.4;-webkit-transform:scale(1);transform:scale(1);z-index:0}\n.',
    [1],
    'dots-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'dots{background-color:#aaa;border-radius:',
    [0, 6],
    ';height:',
    [0, 12],
    ';margin:',
    [0, -80],
    ' ',
    [0, 4],
    ' 0;width:',
    [0, 12],
    '}\n.',
    [1],
    'bg-333{background-color:#724ffd;width:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './components/theswiper/theSwiper.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/theswiper/theSwiper.wxml'] = [
    $gwx,
    './components/theswiper/theSwiper.wxml',
  ];
else
  __wxAppCode__['components/theswiper/theSwiper.wxml'] = $gwx(
    './components/theswiper/theSwiper.wxml'
  );
__wxAppCode__['components/timepicker/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{background-color:#fff;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'div-title,.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'intro{margin:30px;text-align:center}\n.',
    [1],
    'main-container{margin-top:80px;width:100%}\n.',
    [1],
    'picker-view{box-sizing:border-box;height:',
    [0, 400],
    ';padding-left:',
    [0, 88],
    ';padding-right:',
    [0, 88],
    ';width:100%}\n.',
    [1],
    'picker-view-item{color:#724ffd;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'bottom,.',
    [1],
    'picker-view-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n.',
    [1],
    'div-repeat{-webkit-align-items:center;align-items:center;background-color:#eef0f8;border-radius:',
    [0, 32],
    ';box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 128],
    ';margin:',
    [0, 40],
    ' ',
    [0, 40],
    ' ',
    [0, 100],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    ';width:100%}\n.',
    [1],
    'title-repeat{-webkit-flex:1;flex:1;font-size:',
    [0, 32],
    ';font-weight:500}\n.',
    [1],
    'content-repeat{font-size:',
    [0, 24],
    ';font-weight:400}\n.',
    [1],
    'arrow-repeat{height:',
    [0, 48],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './components/timepicker/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/timepicker/index.wxml'] = [$gwx, './components/timepicker/index.wxml'];
else __wxAppCode__['components/timepicker/index.wxml'] = $gwx('./components/timepicker/index.wxml');
__wxAppCode__['components/topview/topview.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main,.',
    [1],
    'navigation-container{position:relative;width:100vw}\n.',
    [1],
    'main{box-sizing:border-box;height:',
    [0, 744],
    '}\n.',
    [1],
    'div-toilet{margin-left:',
    [0, 72],
    ';margin-top:',
    [0, 48],
    '}\n.',
    [1],
    'bg-toilet,.',
    [1],
    'div-toilet{height:',
    [0, 624],
    ';position:absolute;width:',
    [0, 356],
    '}\n.',
    [1],
    'bg-toilet-seat{height:',
    [0, 104],
    ';margin-left:',
    [0, 80],
    ';margin-top:',
    [0, 335],
    ';position:absolute;width:',
    [0, 276],
    '}\n.',
    [1],
    'div-jmtemp{height:',
    [0, 612],
    ';position:absolute;right:',
    [0, 18],
    ';top:',
    [0, 48],
    ';width:',
    [0, 216],
    '}\n.',
    [1],
    'div-temp{-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:',
    [0, 344],
    ';top:',
    [0, 190],
    '}\n.',
    [1],
    'div-error,.',
    [1],
    'div-temp{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:absolute}\n.',
    [1],
    'div-error{background-color:#ffefe9;border-radius:',
    [0, 80],
    ';bottom:',
    [0, 32],
    ';box-sizing:border-box;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 80],
    ';left:',
    [0, 88],
    ';right:',
    [0, 88],
    ';width:cal(100% - ',
    [0, 176],
    ');z-index:9999}\n.',
    [1],
    'img-tip{height:',
    [0, 48],
    ';margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 16],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'img-arrow{height:',
    [0, 48],
    ';margin-right:',
    [0, 32],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'tip-text{color:#fb7f4a;-webkit-flex:1;flex:1;font-size:',
    [0, 28],
    '}\n.',
    [1],
    'text-temp-value{font-size:',
    [0, 56],
    ';font-weight:500}\n.',
    [1],
    'text-temp-title{font-size:',
    [0, 32],
    ';font-weight:400;opacity:.4}\n.',
    [1],
    'bg{position:absolute;width:100vw}\n',
  ],
  undefined,
  { path: './components/topview/topview.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/topview/topview.wxml'] = [$gwx, './components/topview/topview.wxml'];
else __wxAppCode__['components/topview/topview.wxml'] = $gwx('./components/topview/topview.wxml');
__wxAppCode__['components/topview2/topview.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main,.',
    [1],
    'navigation-container{position:relative;width:100vw}\n.',
    [1],
    'main{box-sizing:border-box;height:',
    [0, 910],
    '}\n.',
    [1],
    'div-product-info{bottom:',
    [0, 540],
    ';-webkit-flex-direction:column;flex-direction:column;position:absolute;width:100%}\n.',
    [1],
    'div-product-info,.',
    [1],
    'div-state{display:-webkit-flex;display:flex}\n.',
    [1],
    'div-state{-webkit-align-items:center;align-items:center;background:linear-gradient(90deg,#d3d4ff,#ebdfff);border-radius:',
    [0, 50],
    ';-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 92],
    ';margin-left:',
    [0, 32],
    ';margin-top:',
    [0, 37],
    ';min-width:',
    [0, 274],
    ';padding-right:',
    [0, 30],
    ';width:-webkit-max-content;width:max-content}\n.',
    [1],
    'image-state{-webkit-animation:rotate 1s linear infinite;animation:rotate 1s linear infinite;height:',
    [0, 80],
    ';margin-left:',
    [0, 6],
    ';-webkit-transform-origin:50% 50%;transform-origin:50% 50%;width:',
    [0, 80],
    '}\n.',
    [1],
    'text-state{margin-left:',
    [0, 16],
    ';text-align:start}\n.',
    [1],
    'product-name,.',
    [1],
    'text-state{color:#000;font-size:',
    [0, 40],
    '}\n.',
    [1],
    'product-name{margin-left:',
    [0, 42],
    '}\n.',
    [1],
    'div-custom{bottom:',
    [0, 550],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;position:absolute;right:',
    [0, 50],
    '}\n.',
    [1],
    'image-custom{height:',
    [0, 130],
    ';width:',
    [0, 130],
    '}\n.',
    [1],
    'text-custom{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, -15],
    ';opacity:.6;text-align:center}\n.',
    [1],
    'image-logo{height:',
    [0, 50.4],
    ';margin-left:',
    [0, 40],
    ';margin-top:',
    [0, 18],
    ';width:',
    [0, 282],
    '}\n.',
    [1],
    'image-bg{height:',
    [0, 910],
    '}\n.',
    [1],
    'image-bg,.',
    [1],
    'product-list{position:absolute;width:100%}\n.',
    [1],
    'product-list{bottom:',
    [0, 250],
    '}\n.',
    [1],
    'div-toilet{margin-left:',
    [0, 72],
    ';margin-top:',
    [0, 48],
    '}\n.',
    [1],
    'bg-toilet,.',
    [1],
    'div-toilet{height:',
    [0, 624],
    ';position:absolute;width:',
    [0, 356],
    '}\n.',
    [1],
    'bg-toilet-seat{height:',
    [0, 104],
    ';margin-left:',
    [0, 80],
    ';margin-top:',
    [0, 335],
    ';position:absolute;width:',
    [0, 276],
    '}\n.',
    [1],
    'div-jmtemp{height:',
    [0, 612],
    ';position:absolute;right:',
    [0, 18],
    ';top:',
    [0, 48],
    ';width:',
    [0, 216],
    '}\n.',
    [1],
    'div-temp{-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:',
    [0, 344],
    ';top:',
    [0, 190],
    '}\n.',
    [1],
    'div-error,.',
    [1],
    'div-temp{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:absolute}\n.',
    [1],
    'div-error{background-color:#ffefe9;border-radius:',
    [0, 80],
    ';bottom:',
    [0, 32],
    ';box-sizing:border-box;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 80],
    ';left:',
    [0, 88],
    ';right:',
    [0, 88],
    ';width:cal(100% - ',
    [0, 176],
    ');z-index:9999}\n.',
    [1],
    'img-tip{height:',
    [0, 48],
    ';margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 16],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'img-arrow{height:',
    [0, 48],
    ';margin-right:',
    [0, 32],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'tip-text{color:#fb7f4a;-webkit-flex:1;flex:1;font-size:',
    [0, 28],
    '}\n.',
    [1],
    'text-temp-value{font-size:',
    [0, 56],
    ';font-weight:500}\n.',
    [1],
    'text-temp-title{font-size:',
    [0, 32],
    ';font-weight:400;opacity:.4}\n.',
    [1],
    'bg{position:absolute;width:100vw}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/topview2/topview.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/topview2/topview.wxml'] = [$gwx, './components/topview2/topview.wxml'];
else __wxAppCode__['components/topview2/topview.wxml'] = $gwx('./components/topview2/topview.wxml');
__wxAppCode__['components/v2/JActionBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 178],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'image{height:',
    [0, 112],
    ';width:',
    [0, 112],
    '}\n.',
    [1],
    'div-info{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 20],
    ';width:',
    [0, 0],
    '}\n.',
    [1],
    'div-info,.',
    [1],
    'div-title{display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 32],
    ';font-weight:600;opacity:.9}\n.',
    [1],
    'state{background-color:#fb7f4a}\n.',
    [1],
    'state,.',
    [1],
    'state_sufficient{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 40],
    ';color:#fff;display:-webkit-flex;display:flex;font-size:',
    [0, 28],
    ';font-weight:600;height:',
    [0, 40],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 8],
    ';width:',
    [0, 96],
    '}\n.',
    [1],
    'state_sufficient{background-color:#0ce5a4}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.4}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'div-buy{-webkit-align-items:center;align-items:center;background-color:#724ffd;border-radius:',
    [0, 30],
    ';color:#fff;display:-webkit-flex;display:flex;font-size:',
    [0, 28],
    ';height:',
    [0, 60],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 144],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JActionBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JActionBar/index.wxml'] = [
    $gwx,
    './components/v2/JActionBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JActionBar/index.wxml'] = $gwx(
    './components/v2/JActionBar/index.wxml'
  );
__wxAppCode__['components/v2/JAlarmBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-error{-webkit-align-items:center;align-items:center;background-color:#f7debc;border-radius:',
    [0, 32],
    ';bottom:',
    [0, 0],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 90],
    ';left:',
    [0, 36],
    ';padding:0 ',
    [0, 24],
    ';position:absolute;right:',
    [0, 36],
    '}\n.',
    [1],
    'img-tip{height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n.',
    [1],
    'tip-error-text{color:#f9a01e;-webkit-flex:1;flex:1;font-size:',
    [0, 28],
    ';margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'img-arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 16],
    ';width:',
    [0, 48],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JAlarmBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JAlarmBar/index.wxml'] = [
    $gwx,
    './components/v2/JAlarmBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JAlarmBar/index.wxml'] = $gwx(
    './components/v2/JAlarmBar/index.wxml'
  );
__wxAppCode__['components/v2/JAppointmentItem/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'card-wrapper{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 128],
    ';margin-top:',
    [0, 24],
    ';overflow:hidden;padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'card-wrapper.',
    [1],
    'is-editing{-webkit-align-items:stretch;align-items:stretch;background-color:initial;padding-left:0;padding-right:0}\n.',
    [1],
    'card-main{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'card-wrapper.',
    [1],
    'is-editing .',
    [1],
    'card-main{background-color:#fff;padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'card-right,.',
    [1],
    'delete-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'delete-btn{background-color:#ff4d3a;width:',
    [0, 128],
    '}\n.',
    [1],
    'trash{height:',
    [0, 48],
    ';position:relative;width:',
    [0, 40],
    '}\n.',
    [1],
    'trash-handle{top:0;width:',
    [0, 18],
    '}\n.',
    [1],
    'trash-handle,.',
    [1],
    'trash-lid{background-color:#fff;border-radius:',
    [0, 3],
    ';height:',
    [0, 6],
    ';left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.',
    [1],
    'trash-lid{top:',
    [0, 8],
    ';width:',
    [0, 40],
    '}\n.',
    [1],
    'trash-body{border:',
    [0, 4],
    ' solid #fff;border-bottom-left-radius:',
    [0, 6],
    ';border-bottom-right-radius:',
    [0, 6],
    ';border-top:0;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 30],
    ';-webkit-justify-content:space-between;justify-content:space-between;left:50%;padding-left:',
    [0, 5],
    ';padding-right:',
    [0, 5],
    ';padding-top:',
    [0, 6],
    ';position:absolute;top:',
    [0, 16],
    ';-webkit-transform:translateX(-50%);transform:translateX(-50%);width:',
    [0, 34],
    '}\n.',
    [1],
    'trash-line{background-color:#fff;border-radius:',
    [0, 2],
    ';height:',
    [0, 16],
    ';width:',
    [0, 4],
    '}\n.',
    [1],
    'time{color:#000;font-size:',
    [0, 40],
    ';font-weight:500;line-height:',
    [0, 40],
    '}\n.',
    [1],
    'sub-row{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 8],
    '}\n.',
    [1],
    'sub-text{color:rgba(0,0,0,.6);font-size:',
    [0, 28],
    ';font-weight:400;line-height:',
    [0, 32],
    '}\n.',
    [1],
    'arrow{height:',
    [0, 24],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JAppointmentItem/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JAppointmentItem/index.wxml'] = [
    $gwx,
    './components/v2/JAppointmentItem/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JAppointmentItem/index.wxml'] = $gwx(
    './components/v2/JAppointmentItem/index.wxml'
  );
__wxAppCode__['components/v2/JAutoBlePage/index.wxss'] = setCssToHead(
  [
    'body{height:100%}\n.',
    [1],
    'container{-webkit-align-items:center;align-items:center;height:100vh;position:relative}\n.',
    [1],
    'container,.',
    [1],
    'div-main{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:100%}\n.',
    [1],
    'div-main{box-sizing:border-box;height:100%;z-index:100}\n.',
    [1],
    'div-main-top{height:',
    [0, 868],
    ';position:absolute;width:',
    [0, 750],
    ';z-index:0}\n.',
    [1],
    'div-top{height:',
    [0, 100],
    ';min-height:',
    [0, 550],
    ';width:100%}\n.',
    [1],
    'div-main-product,.',
    [1],
    'div-top{margin-top:',
    [0, 160],
    ';position:absolute}\n.',
    [1],
    'div-main-product{height:',
    [0, 430],
    ';left:50%;-webkit-transform:translate(-50%,0);transform:translate(-50%,0);width:',
    [0, 430],
    '}\n.',
    [1],
    'div-content{box-sizing:border-box;-webkit-flex:1;flex:1;height:',
    [0, 0],
    ';margin-top:',
    [0, 760],
    ';width:100vm}\n.',
    [1],
    'div-content .',
    [1],
    'div-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-bottom{bottom:',
    [0, 0],
    ';height:',
    [0, 100],
    ';position:absolute;width:100%;z-index:101}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/v2/JAutoBlePage/index.wxss:1:1)',
  { path: './components/v2/JAutoBlePage/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JAutoBlePage/index.wxml'] = [
    $gwx,
    './components/v2/JAutoBlePage/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JAutoBlePage/index.wxml'] = $gwx(
    './components/v2/JAutoBlePage/index.wxml'
  );
__wxAppCode__['components/v2/JBleConnect/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-flex-direction:column;flex-direction:column;padding-bottom:',
    [0, 50],
    ';padding-top:',
    [0, 40],
    '}\n.',
    [1],
    'main,.',
    [1],
    'top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'top{-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'state-connect{box-sizing:border-box;-webkit-flex-direction:row;flex-direction:row;padding-left:',
    [0, 48],
    ';padding-right:',
    [0, 48],
    '}\n.',
    [1],
    'bottom,.',
    [1],
    'state-connect{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;width:100%}\n.',
    [1],
    'bottom{-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding-top:',
    [0, 32],
    '}\n.',
    [1],
    'detail{color:#000;font-size:',
    [0, 32],
    ';padding-left:',
    [0, 80],
    ';padding-right:',
    [0, 80],
    '}\n.',
    [1],
    'icon,.',
    [1],
    'icon-connect{height:',
    [0, 64],
    ';width:',
    [0, 64],
    '}\n.',
    [1],
    'icon-connect{-webkit-animation:rotate 1s linear infinite;animation:rotate 1s linear infinite;-webkit-transform-origin:50% 50%;transform-origin:50% 50%}\n.',
    [1],
    'icon-close{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 36],
    ';margin-left:',
    [0, 24],
    '}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd;margin-bottom:',
    [0, 32],
    ';margin-top:',
    [0, 32],
    '}\n@-webkit-keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes rotate{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}',
  ],
  undefined,
  { path: './components/v2/JBleConnect/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JBleConnect/index.wxml'] = [
    $gwx,
    './components/v2/JBleConnect/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JBleConnect/index.wxml'] = $gwx(
    './components/v2/JBleConnect/index.wxml'
  );
__wxAppCode__['components/v2/JBottomDialog/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'dialog-mask{background-color:rgba(0,0,0,.2);height:100%;left:0;opacity:0;position:fixed;top:0;transition:opacity .3s ease-in-out;width:100%;z-index:99998}\n.',
    [1],
    'dialog-mask.',
    [1],
    'dialog-show{opacity:1}\n.',
    [1],
    'dialog-container{background-color:#fff;border-radius:',
    [0, 24],
    ' ',
    [0, 24],
    ' ',
    [0, 0],
    ' ',
    [0, 0],
    ';bottom:0;left:0;overflow:hidden;position:fixed;transition:-webkit-transform .3s ease-in-out;transition:transform .3s ease-in-out;transition:transform .3s ease-in-out,-webkit-transform .3s ease-in-out;width:100%;z-index:99999}\n.',
    [1],
    'dialog-body{max-height:90vh}\n.',
    [1],
    'dialog-show{-webkit-transform:translateY(0);transform:translateY(0)}\n.',
    [1],
    'dialog-hide{-webkit-transform:translateY(100%);transform:translateY(100%)}\n',
  ],
  undefined,
  { path: './components/v2/JBottomDialog/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JBottomDialog/index.wxml'] = [
    $gwx,
    './components/v2/JBottomDialog/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JBottomDialog/index.wxml'] = $gwx(
    './components/v2/JBottomDialog/index.wxml'
  );
__wxAppCode__['components/v2/JBottomMenu/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-bottom-menu{bottom:',
    [0, 0],
    ';-webkit-flex-direction:column;flex-direction:column;position:absolute}\n.',
    [1],
    'div-bottom-menu,.',
    [1],
    'div-bottom-menu-container{display:-webkit-flex;display:flex;width:100%}\n.',
    [1],
    'div-bottom-menu-container{-webkit-align-items:center;align-items:center;background-color:#fffffff0;-webkit-flex-direction:row;flex-direction:row;padding-top:',
    [0, 16],
    '}\n.',
    [1],
    'div-bottom-menu .',
    [1],
    'divider{background-color:#eaeafb;height:',
    [0, 0.75],
    ';width:100%}\n.',
    [1],
    'div-bottom-menu .',
    [1],
    'div-center{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 20],
    ';margin-right:',
    [0, 20],
    '}\n.',
    [1],
    'div-bottom-menu .',
    [1],
    'btn-stop{height:',
    [0, 120],
    ';width:',
    [0, 120],
    '}\n.',
    [1],
    'div-bottom-menu .',
    [1],
    'text-stop{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'div-bottom-menu .',
    [1],
    'div-left,.',
    [1],
    'div-bottom-menu .',
    [1],
    'div-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;width:',
    [0, 0],
    '}\n.',
    [1],
    'div-bottom-menu .',
    [1],
    'btn-icon{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'div-bottom-menu .',
    [1],
    'btn-title{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'div-menuButton{background-color:#fff}\n',
  ],
  undefined,
  { path: './components/v2/JBottomMenu/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JBottomMenu/index.wxml'] = [
    $gwx,
    './components/v2/JBottomMenu/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JBottomMenu/index.wxml'] = $gwx(
    './components/v2/JBottomMenu/index.wxml'
  );
__wxAppCode__['components/v2/JButtonBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect,.',
    [1],
    'rect-on{padding-left:',
    [0, 32],
    '}\n.',
    [1],
    'rect,.',
    [1],
    'rect-on,.',
    [1],
    'rect-small{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 168],
    '}\n.',
    [1],
    'rect-small{box-sizing:border-box;padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'image{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'image-small{height:',
    [0, 60],
    ';width:',
    [0, 60],
    '}\n.',
    [1],
    'div-info,.',
    [1],
    'div-info-small{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'div-info-small{-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'text,.',
    [1],
    'text-on{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'text-state{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'text-small{color:rgba(0,0,0,.9);font-size:',
    [0, 32],
    ';font-weight:500;line-height:',
    [0, 40],
    '}\n.',
    [1],
    'text-state-small{color:rgba(0,0,0,.6);font-size:',
    [0, 28],
    ';font-weight:400;line-height:',
    [0, 32],
    ';margin-top:',
    [0, 4],
    '}\n.',
    [1],
    'enter-small{height:',
    [0, 48],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'text-state-on{color:#000;font-size:',
    [0, 24],
    ';font-weight:600;margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'icon{background-color:#f1f1f1}\n.',
    [1],
    'icon,.',
    [1],
    'icon-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 88],
    '}\n.',
    [1],
    'icon-on{background-color:var(--primary-color)}\n',
  ],
  undefined,
  { path: './components/v2/JButtonBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JButtonBar/index.wxml'] = [
    $gwx,
    './components/v2/JButtonBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JButtonBar/index.wxml'] = $gwx(
    './components/v2/JButtonBar/index.wxml'
  );
__wxAppCode__['components/v2/JButtonItem/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 134],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 112],
    '}\n.',
    [1],
    'icon{background-color:#f1f1f1}\n.',
    [1],
    'icon,.',
    [1],
    'icon-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 88],
    '}\n.',
    [1],
    'icon-on{background-color:var(--primary-color)}\n.',
    [1],
    'image{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'rect .',
    [1],
    'text{color:#000;opacity:.6}\n.',
    [1],
    'rect .',
    [1],
    'text,.',
    [1],
    'rect .',
    [1],
    'text-on{font-size:',
    [0, 24],
    ';margin-top:',
    [0, 16],
    '}\n.',
    [1],
    'rect .',
    [1],
    'text-on{color:#724ffd}\n.',
    [1],
    'rect-row{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'rect-row .',
    [1],
    'text,.',
    [1],
    'rect-row .',
    [1],
    'text-on{color:#000;font-size:',
    [0, 32],
    ';margin-left:',
    [0, 16],
    ';opacity:.9}\n',
  ],
  undefined,
  { path: './components/v2/JButtonItem/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JButtonItem/index.wxml'] = [
    $gwx,
    './components/v2/JButtonItem/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JButtonItem/index.wxml'] = $gwx(
    './components/v2/JButtonItem/index.wxml'
  );
__wxAppCode__['components/v2/JButtonsContainer/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'jbuttonsContainer{background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-bottom:',
    [0, 24],
    '}\n.',
    [1],
    'div-action-bar-4{grid-template-columns:auto auto auto auto;padding:',
    [0, 48],
    ' ',
    [0, 28],
    '}\n.',
    [1],
    'div-action-bar-3,.',
    [1],
    'div-action-bar-4{grid-row-gap:',
    [0, 40],
    ';box-sizing:border-box;display:grid;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.',
    [1],
    'div-action-bar-3{grid-template-columns:auto auto auto;padding:',
    [0, 48],
    ' ',
    [0, 55],
    '}\n.',
    [1],
    'div-action-bar-2{grid-template-columns:auto auto;-webkit-justify-content:space-around;justify-content:space-around;padding:',
    [0, 48],
    ' ',
    [0, 55],
    '}\n.',
    [1],
    'div-action-bar-1,.',
    [1],
    'div-action-bar-2{grid-row-gap:',
    [0, 40],
    ';box-sizing:border-box;display:grid;width:100%}\n.',
    [1],
    'div-action-bar-1{grid-template-columns:auto;-webkit-justify-content:left;justify-content:left;padding:',
    [0, 40],
    ' ',
    [0, 32],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JButtonsContainer/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JButtonsContainer/index.wxml'] = [
    $gwx,
    './components/v2/JButtonsContainer/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JButtonsContainer/index.wxml'] = $gwx(
    './components/v2/JButtonsContainer/index.wxml'
  );
__wxAppCode__['components/v2/JCenterdialog/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'dialog-mask{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.6);bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;opacity:0;position:fixed;right:0;top:0;transition:all .3s;visibility:hidden}\n.',
    [1],
    'dialog-mask.',
    [1],
    'show{opacity:1;visibility:visible}\n.',
    [1],
    'dialog-container{background:#fff;border-radius:',
    [0, 24],
    ';max-width:',
    [0, 600],
    ';overflow:hidden;-webkit-transform:scale(.8);transform:scale(.8);transition:-webkit-transform .3s;transition:transform .3s;transition:transform .3s,-webkit-transform .3s;width:80%}\n.',
    [1],
    'dialog-mask.',
    [1],
    'show .',
    [1],
    'dialog-container{-webkit-transform:scale(1);transform:scale(1)}\n.',
    [1],
    'dialog-header{border-bottom:',
    [0, 1],
    ' solid #eee;padding:',
    [0, 32],
    ';text-align:center}\n.',
    [1],
    'dialog-title{color:#333;font-size:',
    [0, 32],
    ';font-weight:500}\n.',
    [1],
    'dialog-content{max-height:60vh;overflow-y:auto}\n.',
    [1],
    'dialog-footer{border-top:',
    [0, 1],
    ' solid #eee;gap:',
    [0, 24],
    ';padding:',
    [0, 32],
    '}\n.',
    [1],
    'dialog-btn,.',
    [1],
    'dialog-footer{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'dialog-btn{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 44],
    ';-webkit-flex:1;flex:1;font-size:',
    [0, 32],
    ';font-weight:500;height:',
    [0, 88],
    ';margin:0}\n.',
    [1],
    'dialog-btn.',
    [1],
    'cancel{background:#f5f5f5;color:#666}\n.',
    [1],
    'dialog-btn.',
    [1],
    'confirm{background:#724ffd;color:#fff}\n',
  ],
  undefined,
  { path: './components/v2/JCenterdialog/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JCenterdialog/index.wxml'] = [
    $gwx,
    './components/v2/JCenterdialog/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JCenterdialog/index.wxml'] = $gwx(
    './components/v2/JCenterdialog/index.wxml'
  );
__wxAppCode__['components/v2/JConfirmDialog/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{border-radius:',
    [0, 32],
    ' ',
    [0, 32],
    ' ',
    [0, 0],
    ' ',
    [0, 0],
    ';box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column;padding:',
    [0, 16],
    ' ',
    [0, 40],
    ' ',
    [0, 72],
    '}\n.',
    [1],
    'header,.',
    [1],
    'main{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'header{-webkit-align-items:center;align-items:center;height:',
    [0, 96],
    ';position:relative;width:100%}\n.',
    [1],
    'title{color:#333;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'back{left:0}\n.',
    [1],
    'back,.',
    [1],
    'right-btn{height:',
    [0, 72],
    ';position:absolute;width:',
    [0, 72],
    '}\n.',
    [1],
    'right-btn{right:0}\n.',
    [1],
    'div-main-product{height:',
    [0, 300],
    ';width:',
    [0, 300],
    '}\n.',
    [1],
    'div-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'input{background-color:#eef0f8;border-radius:',
    [0, 26],
    ';box-sizing:border-box;color:#000;font-size:',
    [0, 32],
    ';height:',
    [0, 100],
    ';margin-top:',
    [0, 16],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'bottom,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff}\n.',
    [1],
    'button,.',
    [1],
    'button-high{border-radius:',
    [0, 24],
    ';-webkit-flex:1;flex:1;font-size:',
    [0, 34],
    ';height:',
    [0, 96],
    ';margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{-webkit-align-items:center;align-items:center;background-color:#fff;border:1px solid #724ffd;color:#724ffd;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n',
  ],
  undefined,
  { path: './components/v2/JConfirmDialog/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JConfirmDialog/index.wxml'] = [
    $gwx,
    './components/v2/JConfirmDialog/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JConfirmDialog/index.wxml'] = $gwx(
    './components/v2/JConfirmDialog/index.wxml'
  );
__wxAppCode__['components/v2/JDataItem/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 134],
    ';-webkit-justify-content:center;justify-content:center;min-width:',
    [0, 112],
    '}\n.',
    [1],
    'rect .',
    [1],
    'text{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 2],
    ';opacity:.6}\n.',
    [1],
    'rect .',
    [1],
    'text-on{color:#724ffd;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 16],
    '}\n.',
    [1],
    'rect .',
    [1],
    'value{color:#000;font-size:',
    [0, 48],
    ';opacity:.9}\n.',
    [1],
    'rect .',
    [1],
    'unit{color:#000;font-size:',
    [0, 24],
    ';margin-left:',
    [0, 4],
    ';opacity:.6}\n',
  ],
  undefined,
  { path: './components/v2/JDataItem/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JDataItem/index.wxml'] = [
    $gwx,
    './components/v2/JDataItem/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JDataItem/index.wxml'] = $gwx(
    './components/v2/JDataItem/index.wxml'
  );
__wxAppCode__['components/v2/JDataItem1/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 134],
    ';-webkit-justify-content:center;justify-content:center;min-width:',
    [0, 112],
    '}\n.',
    [1],
    'rect .',
    [1],
    'text{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 2],
    ';opacity:.6}\n.',
    [1],
    'rect .',
    [1],
    'text-on{color:#724ffd;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 16],
    '}\n.',
    [1],
    'rect .',
    [1],
    'value{color:#000;font-size:',
    [0, 48],
    ';opacity:.9}\n.',
    [1],
    'rect .',
    [1],
    'unit{color:#000;font-size:',
    [0, 24],
    ';margin-left:',
    [0, 4],
    ';opacity:.6}\n',
  ],
  undefined,
  { path: './components/v2/JDataItem1/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JDataItem1/index.wxml'] = [
    $gwx,
    './components/v2/JDataItem1/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JDataItem1/index.wxml'] = $gwx(
    './components/v2/JDataItem1/index.wxml'
  );
__wxAppCode__['components/v2/JDivider/index.wxss'] = setCssToHead(
  ['.', [1], 'line{background-color:#eaeafb;height:', [0, 1], ';width:100%}\n'],
  undefined,
  { path: './components/v2/JDivider/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JDivider/index.wxml'] = [
    $gwx,
    './components/v2/JDivider/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JDivider/index.wxml'] = $gwx('./components/v2/JDivider/index.wxml');
__wxAppCode__['components/v2/JErrorBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-error{-webkit-align-items:center;align-items:center;background-color:#f3e4ed;border-radius:',
    [0, 32],
    ';bottom:',
    [0, 0],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 90],
    ';left:',
    [0, 36],
    ';padding:0 ',
    [0, 24],
    ';position:absolute;right:',
    [0, 36],
    '}\n.',
    [1],
    'img-tip{height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n.',
    [1],
    'tip-error-text{color:#ff4d4f;-webkit-flex:1;flex:1;font-size:',
    [0, 28],
    ';margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'img-arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 16],
    ';width:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JErrorBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JErrorBar/index.wxml'] = [
    $gwx,
    './components/v2/JErrorBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JErrorBar/index.wxml'] = $gwx(
    './components/v2/JErrorBar/index.wxml'
  );
__wxAppCode__['components/v2/JGrid/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'grid-container{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;gap:',
    [0, 24],
    ';padding-bottom:',
    [0, 24],
    '}\n.',
    [1],
    'grid-container \x3e wx-view{width:calc(50% - ',
    [0, 14],
    ')}\n.',
    [1],
    'grid-container \x3e wx-view:last-child:nth-child(odd){width:100%}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/v2/JGrid/index.wxss:1:185)',
  { path: './components/v2/JGrid/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JGrid/index.wxml'] = [$gwx, './components/v2/JGrid/index.wxml'];
else __wxAppCode__['components/v2/JGrid/index.wxml'] = $gwx('./components/v2/JGrid/index.wxml');
__wxAppCode__['components/v2/JImage/index.wxss'] = setCssToHead(
  ['.', [1], 'image{height:100%;width:100%}\n'],
  undefined,
  { path: './components/v2/JImage/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JImage/index.wxml'] = [$gwx, './components/v2/JImage/index.wxml'];
else __wxAppCode__['components/v2/JImage/index.wxml'] = $gwx('./components/v2/JImage/index.wxml');
__wxAppCode__['components/v2/JItemBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect,.',
    [1],
    'rect-on{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 168],
    ';padding-left:',
    [0, 32],
    ';padding-right:',
    [0, 32],
    '}\n.',
    [1],
    'image{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'div-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'text{color:#000}\n.',
    [1],
    'text,.',
    [1],
    'text-on{font-size:',
    [0, 32],
    ';font-weight:400;opacity:.9}\n.',
    [1],
    'text-on{color:var(--primary-color)}\n.',
    [1],
    'text-state,.',
    [1],
    'text-state-on{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.6}\n.',
    [1],
    'text-state-on{font-weight:600}\n.',
    [1],
    'icon{background-color:#f1f1f1}\n.',
    [1],
    'icon,.',
    [1],
    'icon-on{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 88],
    '}\n.',
    [1],
    'icon-on{background-color:var(--primary-color)}\n',
  ],
  undefined,
  { path: './components/v2/JItemBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JItemBar/index.wxml'] = [
    $gwx,
    './components/v2/JItemBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JItemBar/index.wxml'] = $gwx('./components/v2/JItemBar/index.wxml');
__wxAppCode__['components/v2/JItemDeviceBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'device-card{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin:',
    [0, 16],
    ' ',
    [0, 24],
    ';padding:',
    [0, 20],
    '}\n.',
    [1],
    'product-img{height:',
    [0, 128],
    ';margin-right:',
    [0, 20],
    ';width:',
    [0, 120],
    '}\n.',
    [1],
    'product-info{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'product-title{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;line-height:',
    [0, 44],
    ';opacity:.9}\n.',
    [1],
    'product-meta{-webkit-flex-direction:row;flex-direction:row;margin-top:',
    [0, 8],
    '}\n.',
    [1],
    'product-meta,.',
    [1],
    'tag{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'tag{background-color:#fb7f4a;border-radius:',
    [0, 8],
    ';color:#fff;font-size:',
    [0, 20],
    ';height:',
    [0, 32],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 0],
    ';margin-right:',
    [0, 10],
    ';padding:0 ',
    [0, 10],
    '}\n.',
    [1],
    'detail,.',
    [1],
    'tag{font-weight:400}\n.',
    [1],
    'detail{color:rgba(0,0,0,.6);font-size:',
    [0, 28],
    '}\n.',
    [1],
    'buy-btn{-webkit-align-items:center;align-items:center;background-color:#724ffd;border-radius:',
    [0, 16],
    ';color:#fff;display:-webkit-flex;display:flex;font-size:',
    [0, 24],
    ';height:',
    [0, 56],
    ';-webkit-justify-content:center;justify-content:center;width:',
    [0, 144],
    '}\n.',
    [1],
    'buy-btn::after{border:none}\n.',
    [1],
    'btn-primary{background-color:#724ffd;color:#fff}\n.',
    [1],
    'btn-success{background-color:#0ce5a4;color:#fff}\n.',
    [1],
    'btn-warning{background-color:#fb7f4a;color:#fff}\n.',
    [1],
    'btn-danger{background-color:#ff4d4f;color:#fff}\n.',
    [1],
    'btn-info{background-color:#eef0f8;color:#724ffd}\n.',
    [1],
    'btn-text{background-color:initial;color:#724ffd}\n.',
    [1],
    'radio{-webkit-align-items:center;align-items:center;border:',
    [0, 2],
    ' solid #e5e7f2;border-radius:',
    [0, 16],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 56],
    ';-webkit-justify-content:center;justify-content:center;padding:0 ',
    [0, 16],
    ';width:',
    [0, 180],
    '}\n.',
    [1],
    'radio-dot{background-color:initial;border:',
    [0, 2],
    ' solid #c8ccdf;border-radius:',
    [0, 14],
    '}\n.',
    [1],
    'radio-dot,.',
    [1],
    'radio-dot-checked{height:',
    [0, 28],
    ';margin-right:',
    [0, 10],
    ';width:',
    [0, 28],
    '}\n.',
    [1],
    'radio-dot-checked{background-color:#724ffd;border-radius:',
    [0, 14],
    '}\n.',
    [1],
    'radio-label{color:#000;font-size:',
    [0, 24],
    ';opacity:.9}\n.',
    [1],
    'img-item{height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JItemDeviceBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JItemDeviceBar/index.wxml'] = [
    $gwx,
    './components/v2/JItemDeviceBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JItemDeviceBar/index.wxml'] = $gwx(
    './components/v2/JItemDeviceBar/index.wxml'
  );
__wxAppCode__['components/v2/JItemInfoBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 144],
    ';padding-left:',
    [0, 28],
    ';padding-right:',
    [0, 28],
    ';width:100%}\n.',
    [1],
    'icon{height:',
    [0, 48],
    ';margin-right:',
    [0, 16],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'text{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 28],
    ';font-weight:400;margin-top:',
    [0, 2],
    ';opacity:.6}\n.',
    [1],
    'div-title{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'line{background-color:#eaeafb;height:',
    [0, 1],
    ';margin-left:',
    [0, 24],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JItemInfoBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JItemInfoBar/index.wxml'] = [
    $gwx,
    './components/v2/JItemInfoBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JItemInfoBar/index.wxml'] = $gwx(
    './components/v2/JItemInfoBar/index.wxml'
  );
__wxAppCode__['components/v2/JItemPeriodInfoBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 144],
    ';padding-left:',
    [0, 28],
    ';padding-right:',
    [0, 28],
    ';width:100%}\n.',
    [1],
    'icon{height:',
    [0, 48],
    ';margin-right:',
    [0, 16],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'text{font-size:',
    [0, 32],
    ';opacity:.9}\n.',
    [1],
    'content,.',
    [1],
    'text{color:#000;font-weight:400}\n.',
    [1],
    'content{font-size:',
    [0, 28],
    ';margin-top:',
    [0, 2],
    ';opacity:.6}\n.',
    [1],
    'div-title{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'line{background-color:#eaeafb;height:',
    [0, 1],
    ';margin-left:',
    [0, 24],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JItemPeriodInfoBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JItemPeriodInfoBar/index.wxml'] = [
    $gwx,
    './components/v2/JItemPeriodInfoBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JItemPeriodInfoBar/index.wxml'] = $gwx(
    './components/v2/JItemPeriodInfoBar/index.wxml'
  );
__wxAppCode__['components/v2/JItemSwitchBar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'xmswitchbar-main{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'rect_all{min-height:',
    [0, 96],
    ';padding-bottom:',
    [0, 12],
    ';padding-top:',
    [0, 12],
    '}\n.',
    [1],
    'rect_all.',
    [1],
    'has-icon{min-height:',
    [0, 168],
    ';padding-bottom:0;padding-top:0}\n.',
    [1],
    'rect{padding-left:',
    [0, 28],
    ';padding-right:',
    [0, 28],
    '}\n.',
    [1],
    'rect,.',
    [1],
    'rect-round{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;width:100%}\n.',
    [1],
    'rect-round{background-color:#fff;border-radius:',
    [0, 32],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'left-container{-webkit-align-items:center;align-items:center;-webkit-flex:1;flex:1;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'left,.',
    [1],
    'left-container{box-sizing:border-box;display:-webkit-flex;display:flex}\n.',
    [1],
    'left{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'title-container1{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;width:100%}\n.',
    [1],
    'title-tip{height:',
    [0, 40],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 40],
    '}\n.',
    [1],
    'icon{height:',
    [0, 60],
    ';margin-right:',
    [0, 16],
    ';width:',
    [0, 60],
    '}\n.',
    [1],
    'enter{height:',
    [0, 48],
    ';margin-right:',
    [0, 56],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'photo{border-radius:',
    [0, 24],
    ';height:',
    [0, 88],
    ';width:',
    [0, 88],
    '}\n.',
    [1],
    'text{color:rgba(0,0,0,.9);font-size:',
    [0, 32],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'detail{color:rgba(0,0,0,.6);font-size:',
    [0, 28],
    '}\n.',
    [1],
    'line{height:',
    [0, 32],
    ';margin-left:',
    [0, 24],
    ';margin-right:',
    [0, 24],
    ';width:100% - ',
    [0, 48],
    '}\n.',
    [1],
    'switch{color:#724ffd;height:',
    [0, 44],
    ';width:',
    [0, 72],
    '}\n.',
    [1],
    'divider{background:#eaeafb;height:',
    [0, 1],
    ';margin-left:',
    [0, 22],
    ';margin-right:',
    [0, 22],
    '}\n.',
    [1],
    'content{color:rgba(0,0,0,.6);font-size:',
    [0, 24],
    '}\n.',
    [1],
    'content_checked{color:#724ffd;font-size:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JItemSwitchBar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JItemSwitchBar/index.wxml'] = [
    $gwx,
    './components/v2/JItemSwitchBar/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JItemSwitchBar/index.wxml'] = $gwx(
    './components/v2/JItemSwitchBar/index.wxml'
  );
__wxAppCode__['components/v2/JNavbar/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'navigation-container{left:0;position:fixed;top:0;width:100%;z-index:9999}\n.',
    [1],
    'navigation-bar{-webkit-flex-direction:row;flex-direction:row;position:relative}\n.',
    [1],
    'navigation-bar,.',
    [1],
    'navigation-buttons{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'navigation-buttons{background-color:initial;border:1px solid rgba(0,0,0,.05);border-radius:15px;box-sizing:border-box;margin-left:10px}\n.',
    [1],
    'nav-img{height:',
    [0, 72],
    ';margin-left:',
    [0, 32],
    ';width:',
    [0, 72],
    '}\n.',
    [1],
    'navigation-title{left:104px;position:absolute;right:104px}\n.',
    [1],
    'navigation-title,.',
    [1],
    'navigation-title-left{color:#000;font-size:',
    [0, 40],
    ';font-weight:700;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.',
    [1],
    'navigation-title-left{margin-left:',
    [0, 30],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JNavbar/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JNavbar/index.wxml'] = [$gwx, './components/v2/JNavbar/index.wxml'];
else __wxAppCode__['components/v2/JNavbar/index.wxml'] = $gwx('./components/v2/JNavbar/index.wxml');
__wxAppCode__['components/v2/JPlaceHold/index.wxss'] = setCssToHead([], undefined, {
  path: './components/v2/JPlaceHold/index.wxss',
});
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JPlaceHold/index.wxml'] = [
    $gwx,
    './components/v2/JPlaceHold/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JPlaceHold/index.wxml'] = $gwx(
    './components/v2/JPlaceHold/index.wxml'
  );
__wxAppCode__['components/v2/JRect/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 30],
    ';margin-right:',
    [0, 30],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    ';position:relative;width:100% - ',
    [0, 80],
    '}\n.',
    [1],
    'rect_last_item{background-color:#fff;bottom:',
    [0, 8],
    ';height:',
    [0, 4],
    ';margin-left:',
    [0, 10],
    ';position:absolute;width:calc(100% - ',
    [0, 20],
    ')}\n',
  ],
  undefined,
  { path: './components/v2/JRect/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JRect/index.wxml'] = [$gwx, './components/v2/JRect/index.wxml'];
else __wxAppCode__['components/v2/JRect/index.wxml'] = $gwx('./components/v2/JRect/index.wxml');
__wxAppCode__['components/v2/JSceneCard/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'scene-card{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;padding:',
    [0, 24],
    '}\n.',
    [1],
    'scene-img{border-radius:',
    [0, 16],
    ';height:',
    [0, 160],
    ';width:',
    [0, 160],
    '}\n.',
    [1],
    'scene-info{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 26],
    '}\n.',
    [1],
    'row-top,.',
    [1],
    'scene-info{display:-webkit-flex;display:flex}\n.',
    [1],
    'row-top{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;line-height:',
    [0, 46],
    ';opacity:.9}\n.',
    [1],
    'status-pill{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 20],
    ';color:#fff;display:-webkit-flex;display:flex;font-size:',
    [0, 24],
    ';height:',
    [0, 40],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 8],
    ';padding:0 ',
    [0, 16],
    '}\n.',
    [1],
    'desc{color:rgba(0,0,0,.4);font-size:',
    [0, 24],
    ';line-height:',
    [0, 32],
    ';margin-top:',
    [0, 10],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JSceneCard/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JSceneCard/index.wxml'] = [
    $gwx,
    './components/v2/JSceneCard/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JSceneCard/index.wxml'] = $gwx(
    './components/v2/JSceneCard/index.wxml'
  );
__wxAppCode__['components/v2/JSlider/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{height:',
    [0, 96],
    ';position:relative}\n.',
    [1],
    'main-container-rect{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 176],
    ';margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';position:relative}\n.',
    [1],
    'component-left,.',
    [1],
    'main-container-rect{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'component-left{-webkit-flex-direction:column;flex-direction:column;left:',
    [0, 14],
    ';position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.',
    [1],
    'text-title{color:#000;font-size:',
    [0, 26],
    ';font-weight:500;opacity:.9}\n.',
    [1],
    'text-content{color:#000;font-size:',
    [0, 24],
    ';margin-top:',
    [0, 8],
    ';opacity:.5}\n.',
    [1],
    'component-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;left:',
    [0, 128],
    ';overflow:visible;position:absolute;right:',
    [0, 28],
    '}\n.',
    [1],
    'div-canvas{height:',
    [0, 48],
    ';position:absolute;top:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'component-text{bottom:',
    [0, 0],
    ';left:',
    [0, 0],
    ';position:absolute;right:',
    [0, 0],
    ';top:',
    [0, 0],
    '}\n.',
    [1],
    'component-text,.',
    [1],
    'div-slider-title-item{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.',
    [1],
    'div-slider-title-item{position:relative}\n.',
    [1],
    'div-slider-title-item-text{color:#000;font-size:',
    [0, 20],
    ';-webkit-justify-content:flex-end;justify-content:flex-end;line-height:',
    [0, 28],
    ';opacity:.4}\n.',
    [1],
    'div-slider-title-item-text,.',
    [1],
    'rawSlider{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'rawSlider{height:',
    [0, 88],
    ';-webkit-justify-content:center;justify-content:center;left:',
    [0, -30],
    ';opacity:0;position:absolute;right:',
    [0, -30],
    ';top:',
    [0, -15],
    '}\n.',
    [1],
    'div-canvas-custom{background-color:#eef0f8;top:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'div-canvas-custom,.',
    [1],
    'div-canvas-custom .',
    [1],
    'front{border-radius:',
    [0, 24],
    ';height:',
    [0, 48],
    ';position:absolute}\n.',
    [1],
    'div-canvas-custom .',
    [1],
    'front{background-color:#724ffd;box-sizing:border-box;width:',
    [0, 48],
    '}\n.',
    [1],
    'div-canvas-custom .',
    [1],
    'ball{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:',
    [0, 48],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;right:',
    [0, 0],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'ball .',
    [1],
    'smallball{background-color:#fff;border-radius:',
    [0, 20],
    ';height:',
    [0, 40],
    ';width:',
    [0, 40],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JSlider/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JSlider/index.wxml'] = [$gwx, './components/v2/JSlider/index.wxml'];
else __wxAppCode__['components/v2/JSlider/index.wxml'] = $gwx('./components/v2/JSlider/index.wxml');
__wxAppCode__['components/v2/JSlider2/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'slider{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'slider,.',
    [1],
    'slider-left{display:-webkit-flex;display:flex}\n.',
    [1],
    'slider-left{-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;min-width:',
    [0, 104],
    '}\n.',
    [1],
    'slider-title{color:rgba(0,0,0,.9);font-weight:500;line-height:1.5}\n.',
    [1],
    'slider-title-large{font-size:',
    [0, 26],
    '}\n.',
    [1],
    'slider-title-small{font-size:',
    [0, 22],
    '}\n.',
    [1],
    'slider-value{color:rgba(0,0,0,.4);font-size:',
    [0, 24],
    ';line-height:1.3;margin-top:',
    [0, 8],
    '}\n.',
    [1],
    'slider-component{margin-left:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'slider-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-bottom:4px}\n.',
    [1],
    'slider-container{height:24px;position:relative;width:100%}\n.',
    [1],
    'slider-track{background-color:#eef0f8;border-radius:16px;height:24px;position:absolute;width:100%}\n.',
    [1],
    'slider-track-dot{background-color:#d0d0f1;border-radius:50%;height:4px;position:absolute;top:10px;width:4px}\n.',
    [1],
    'slider-progress{background-color:#724ffd;border-radius:16px;height:24px;position:absolute;z-index:1}\n.',
    [1],
    'slider-handle{box-sizing:initial;height:18px;margin:-6px;padding:9px;position:absolute;width:18px;z-index:2}\n.',
    [1],
    'slider-handle .',
    [1],
    'item{background-color:red;background-color:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(0,0,0,.1);height:18px;width:18px}\n.',
    [1],
    'slider-handle-view{height:40px;margin:3px;opacity:0;position:absolute;top:-10px;width:40px;z-index:2}\n.',
    [1],
    'slider-scale{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:2px}\n.',
    [1],
    'slider-scale-max,.',
    [1],
    'slider-scale-min{color:rgba(0,0,0,.4);font-size:',
    [0, 20],
    ';font-weight:400;line-height:1.4}\n.',
    [1],
    'component-text{margin-top:',
    [0, 4],
    '}\n.',
    [1],
    'component-text,.',
    [1],
    'div-slider-title-item{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.',
    [1],
    'div-slider-title-item{position:relative}\n.',
    [1],
    'div-slider-title-item-text{color:#000;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 20],
    ';-webkit-justify-content:flex-end;justify-content:flex-end;line-height:',
    [0, 28],
    ';opacity:.4}\n',
  ],
  undefined,
  { path: './components/v2/JSlider2/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JSlider2/index.wxml'] = [
    $gwx,
    './components/v2/JSlider2/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JSlider2/index.wxml'] = $gwx('./components/v2/JSlider2/index.wxml');
__wxAppCode__['components/v2/JSlider3/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'slider{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'slider,.',
    [1],
    'slider-left{display:-webkit-flex;display:flex}\n.',
    [1],
    'slider-left{-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;min-width:',
    [0, 104],
    '}\n.',
    [1],
    'slider-title{color:rgba(0,0,0,.9);font-weight:500;line-height:1.5}\n.',
    [1],
    'slider-title-large{font-size:',
    [0, 26],
    '}\n.',
    [1],
    'slider-title-small{font-size:',
    [0, 22],
    '}\n.',
    [1],
    'slider-value{color:rgba(0,0,0,.4);font-size:',
    [0, 24],
    ';line-height:1.3;margin-top:',
    [0, 8],
    '}\n.',
    [1],
    'slider-component{margin-left:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'slider-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-bottom:4px}\n.',
    [1],
    'slider-container{height:24px;position:relative;width:100%}\n.',
    [1],
    'slider-track{background-color:#eef0f8;border-radius:16px;height:24px;position:absolute;width:100%}\n.',
    [1],
    'slider-track-dot{background-color:#d0d0f1;border-radius:50%;height:4px;position:absolute;top:10px;width:4px}\n.',
    [1],
    'slider-progress{background-color:#724ffd;border-radius:16px;height:24px;position:absolute;z-index:1}\n.',
    [1],
    'slider-handle{box-sizing:initial;height:18px;margin:-6px;padding:9px;position:absolute;width:18px;z-index:2}\n.',
    [1],
    'slider-handle .',
    [1],
    'item{background-color:red;background-color:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(0,0,0,.1);height:18px;width:18px}\n.',
    [1],
    'slider-handle-view{height:40px;margin:3px;opacity:0;position:absolute;top:-10px;width:40px;z-index:2}\n.',
    [1],
    'slider-scale{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:2px}\n.',
    [1],
    'slider-scale-max,.',
    [1],
    'slider-scale-min{color:rgba(0,0,0,.4);font-size:',
    [0, 20],
    ';font-weight:400;line-height:1.4}\n.',
    [1],
    'component-text{margin-top:',
    [0, 4],
    '}\n.',
    [1],
    'component-text,.',
    [1],
    'div-slider-title-item{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.',
    [1],
    'div-slider-title-item{position:relative}\n.',
    [1],
    'div-slider-title-item-text{color:#000;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 20],
    ';-webkit-justify-content:flex-end;justify-content:flex-end;line-height:',
    [0, 28],
    ';opacity:.4}\n',
  ],
  undefined,
  { path: './components/v2/JSlider3/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JSlider3/index.wxml'] = [
    $gwx,
    './components/v2/JSlider3/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JSlider3/index.wxml'] = $gwx('./components/v2/JSlider3/index.wxml');
__wxAppCode__['components/v2/JSlider4/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'slider{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';padding-left:',
    [0, 24],
    ';padding-right:',
    [0, 24],
    '}\n.',
    [1],
    'slider,.',
    [1],
    'slider-left{display:-webkit-flex;display:flex}\n.',
    [1],
    'slider-left{-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;min-width:',
    [0, 104],
    '}\n.',
    [1],
    'slider-title{color:rgba(0,0,0,.9);font-weight:500;line-height:1.5}\n.',
    [1],
    'slider-title-large{font-size:',
    [0, 26],
    '}\n.',
    [1],
    'slider-title-small{font-size:',
    [0, 22],
    '}\n.',
    [1],
    'slider-value{color:rgba(0,0,0,.4);font-size:',
    [0, 24],
    ';line-height:1.3;margin-top:',
    [0, 8],
    '}\n.',
    [1],
    'slider-component{margin-left:',
    [0, 8],
    ';width:100%}\n.',
    [1],
    'slider-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-bottom:4px}\n.',
    [1],
    'slider-container{height:24px;position:relative;width:100%}\n.',
    [1],
    'slider-track{background-color:#eef0f8;border-radius:16px;height:24px;position:absolute;width:100%}\n.',
    [1],
    'slider-track-dot{background-color:#d0d0f1;border-radius:50%;height:4px;position:absolute;top:10px;width:4px}\n.',
    [1],
    'slider-progress{background-color:#724ffd;border-radius:16px;height:24px;position:absolute;z-index:1}\n.',
    [1],
    'slider-handle{box-sizing:initial;height:18px;margin-left:-15px;padding:18px;position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:18px;z-index:2}\n.',
    [1],
    'slider-handle .',
    [1],
    'item{background-color:red;background-color:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(0,0,0,.1);height:18px;width:18px}\n.',
    [1],
    'slider-handle-view{height:40px;margin:3px;opacity:0;position:absolute;top:-10px;width:40px;z-index:2}\n.',
    [1],
    'slider-scale{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:2px}\n.',
    [1],
    'slider-scale-max,.',
    [1],
    'slider-scale-min{color:rgba(0,0,0,.4);font-size:',
    [0, 20],
    ';font-weight:400;line-height:1.4}\n.',
    [1],
    'component-text{margin-top:',
    [0, 4],
    '}\n.',
    [1],
    'component-text,.',
    [1],
    'div-slider-title-item{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between}\n.',
    [1],
    'div-slider-title-item{position:relative}\n.',
    [1],
    'div-slider-title-item-text{color:#000;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 20],
    ';-webkit-justify-content:flex-end;justify-content:flex-end;line-height:',
    [0, 28],
    ';opacity:.4}\n',
  ],
  undefined,
  { path: './components/v2/JSlider4/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JSlider4/index.wxml'] = [
    $gwx,
    './components/v2/JSlider4/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JSlider4/index.wxml'] = $gwx('./components/v2/JSlider4/index.wxml');
__wxAppCode__['components/v2/JStartEndTimePicker/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{-webkit-flex-direction:column;flex-direction:column;padding:',
    [0, 16],
    ' ',
    [0, 44],
    '}\n.',
    [1],
    'div-title,.',
    [1],
    'main-container{display:-webkit-flex;display:flex}\n.',
    [1],
    'div-title{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 128],
    ';width:100%}\n.',
    [1],
    'div-title-left{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-title-left-value{color:#724ffd;font-size:',
    [0, 28],
    ';font-weight:400}\n.',
    [1],
    'title{color:#333;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 40],
    ';-webkit-justify-content:center;justify-content:center;width:100%}\n.',
    [1],
    'div-nav{background-color:#efebff;border-radius:',
    [0, 16],
    ';-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 80],
    ';margin-left:',
    [0, 36],
    ';width:',
    [0, 610],
    '}\n.',
    [1],
    'div-nav,.',
    [1],
    'div-nav-selected{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'div-nav-selected{color:#724ffd;font-size:16px;font-weight:500;height:100%;text-align:center;width:',
    [0, 288],
    '}\n.',
    [1],
    'div-nav-unSelected{color:#666;font-size:16px;font-weight:500;height:100%;text-align:center;width:',
    [0, 288],
    '}\n.',
    [1],
    'bottom,.',
    [1],
    'div-nav-unSelected{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'bottom{-webkit-flex-direction:row;flex-direction:row;margin-bottom:',
    [0, 40],
    ';margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-size:',
    [0, 34],
    ';height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n',
  ],
  undefined,
  { path: './components/v2/JStartEndTimePicker/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JStartEndTimePicker/index.wxml'] = [
    $gwx,
    './components/v2/JStartEndTimePicker/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JStartEndTimePicker/index.wxml'] = $gwx(
    './components/v2/JStartEndTimePicker/index.wxml'
  );
__wxAppCode__['components/v2/JSwitch/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'switch{border-radius:',
    [0, 22],
    ';height:',
    [0, 44],
    ';overflow:hidden;position:relative;width:',
    [0, 72],
    '}\n.',
    [1],
    'switch::before{border-radius:',
    [0, 20],
    ';transition:all .3s ease-out;-webkit-transition:all .3s}\n.',
    [1],
    'switch::after,.',
    [1],
    'switch::before{background-color:#fff;content:\x22\x22;position:absolute}\n.',
    [1],
    'switch::after{border-radius:50%;display:inline-block;height:',
    [0, 36],
    ';margin-top:',
    [0, 5],
    ';transition:left .2s ease-out;-webkit-transition:left .2s ease-out;width:',
    [0, 36],
    '}\n.',
    [1],
    'toggle-off{background-color:#e5e5e5}\n.',
    [1],
    'toggle-off::before{height:',
    [0, 40],
    ';left:',
    [0, 1],
    ';top:',
    [0, 1],
    ';width:',
    [0, 70],
    '}\n.',
    [1],
    'toggle-off::after{box-shadow:',
    [0, 1],
    ' ',
    [0, 2],
    ' ',
    [0, 4],
    ' #aaa;left:',
    [0, 1],
    '}\n.',
    [1],
    'toggle-on::before{height:',
    [0, 0],
    ';left:',
    [0, 30],
    ';top:',
    [0, 15],
    ';width:',
    [0, 0],
    '}\n.',
    [1],
    'toggle-on:after{left:',
    [0, 31],
    '}\n',
  ],
  undefined,
  { path: './components/v2/JSwitch/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JSwitch/index.wxml'] = [$gwx, './components/v2/JSwitch/index.wxml'];
else __wxAppCode__['components/v2/JSwitch/index.wxml'] = $gwx('./components/v2/JSwitch/index.wxml');
__wxAppCode__['components/v2/JTab/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'hd{background:#fff;display:-webkit-flex;display:flex;height:',
    [0, 60],
    ';left:0;top:0;width:100%}\n.',
    [1],
    'hd_flex{color:#999;-webkit-flex:1;flex:1;font-family:PingFang SC;font-size:',
    [0, 32],
    ';font-weight:400;text-align:center}\n.',
    [1],
    'hd_flex_on{color:#724ffd;font-size:',
    [0, 32],
    ';font-weight:500;position:relative}\n.',
    [1],
    'hd_flex_on::after{background:#724ffd;bottom:0;content:\x22\x22;height:',
    [0, 4],
    ';left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:50%}\n',
  ],
  undefined,
  { path: './components/v2/JTab/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JTab/index.wxml'] = [$gwx, './components/v2/JTab/index.wxml'];
else __wxAppCode__['components/v2/JTab/index.wxml'] = $gwx('./components/v2/JTab/index.wxml');
__wxAppCode__['components/v2/JTimePicker/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:',
    [0, 16],
    ' ',
    [0, 44],
    '}\n.',
    [1],
    'picker-view{height:',
    [0, 400],
    ';width:100%}\n.',
    [1],
    'picker-item{color:#333;font-size:',
    [0, 32],
    ';line-height:',
    [0, 110],
    ';text-align:center}\n.',
    [1],
    'picker-indicator{height:',
    [0, 110],
    '}\n.',
    [1],
    'picker-item wx-text{display:block;transition:color .2s}\n.',
    [1],
    'picker-item wx-text.',
    [1],
    'selected{color:#724ffd;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'picker-item wx-text{color:#333}\n.',
    [1],
    'bottom{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;margin-bottom:',
    [0, 40],
    ';margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-size:',
    [0, 34],
    ';height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n.',
    [1],
    'title{color:#333;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 40],
    ';height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;width:100%}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/v2/JTimePicker/index.wxss:1:409)',
  { path: './components/v2/JTimePicker/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JTimePicker/index.wxml'] = [
    $gwx,
    './components/v2/JTimePicker/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JTimePicker/index.wxml'] = $gwx(
    './components/v2/JTimePicker/index.wxml'
  );
__wxAppCode__['components/v2/JWheelPicker/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main-container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:',
    [0, 16],
    ' ',
    [0, 44],
    '}\n.',
    [1],
    'picker-view{height:',
    [0, 400],
    ';width:100%}\n.',
    [1],
    'picker-item{color:#333;font-size:',
    [0, 32],
    ';line-height:',
    [0, 110],
    ';text-align:center}\n.',
    [1],
    'picker-indicator{height:',
    [0, 110],
    '}\n.',
    [1],
    'picker-item wx-text{display:block;transition:color .2s}\n.',
    [1],
    'picker-item wx-text.',
    [1],
    'selected{color:#724ffd;font-size:',
    [0, 40],
    ';font-weight:500}\n.',
    [1],
    'picker-item wx-text{color:#333}\n.',
    [1],
    'bottom{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;margin-bottom:',
    [0, 40],
    ';margin-top:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 24],
    ';display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-size:',
    [0, 34],
    ';height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;margin-left:',
    [0, 32],
    ';margin-right:',
    [0, 32],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd}\n.',
    [1],
    'title{color:#333;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:',
    [0, 40],
    ';height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;width:100%}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/v2/JWheelPicker/index.wxss:1:409)',
  { path: './components/v2/JWheelPicker/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/v2/JWheelPicker/index.wxml'] = [
    $gwx,
    './components/v2/JWheelPicker/index.wxml',
  ];
else
  __wxAppCode__['components/v2/JWheelPicker/index.wxml'] = $gwx(
    './components/v2/JWheelPicker/index.wxml'
  );
__wxAppCode__['components/visualsense/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'auto-ranging-container{margin-top:',
    [0, 14],
    ';min-height:',
    [0, 600],
    ';position:relative;width:100%}\n.',
    [1],
    'auto-ranging-bg-container{z-index:99999}\n.',
    [1],
    'auto-ranging-bg-container,.',
    [1],
    'ranging-container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;left:',
    [0, 24],
    ';position:absolute;right:',
    [0, 24],
    '}\n.',
    [1],
    'ranging-container{z-index:100001}\n.',
    [1],
    'auto-ranging-bg{width:100%}\n.',
    [1],
    'auto-ranging{position:absolute;top:',
    [0, 180],
    ';width:100%}\n.',
    [1],
    'no-sensing-container{-webkit-align-items:center;align-items:center;height:',
    [0, 345],
    ';left:',
    [0, 24],
    ';right:',
    [0, 24],
    '}\n.',
    [1],
    'auto-ranging-card,.',
    [1],
    'no-sensing-container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:absolute}\n.',
    [1],
    'auto-ranging-card{background-color:hsla(0,0%,100%,.3);border-radius:',
    [0, 16],
    ';height:-webkit-fit-content;height:fit-content;-webkit-justify-content:flex-start;justify-content:flex-start;margin-left:',
    [0, 48],
    ';margin-top:',
    [0, 88],
    ';padding:',
    [0, 10],
    ' ',
    [0, 20],
    ';width:-webkit-fit-content;width:fit-content;z-index:100002}\n.',
    [1],
    'auto-ranging-card .',
    [1],
    'row-container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'auto-ranging-card .',
    [1],
    'row-container .',
    [1],
    'row-title{color:#000;font-size:',
    [0, 24],
    ';opacity:.6}\n.',
    [1],
    'auto-ranging-card .',
    [1],
    'row-container .',
    [1],
    'row-value{color:#724ffd;font-size:',
    [0, 24],
    '}\n.',
    [1],
    'whole-container1{z-index:99999}\n.',
    [1],
    'whole-container,.',
    [1],
    'whole-container1{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;position:absolute;width:100%}\n.',
    [1],
    'whole-container{z-index:100003}\n.',
    [1],
    'whole-container-center{position:relative;width:',
    [0, 600],
    '}\n.',
    [1],
    'tip-for-show{background-color:rgba(0,0,0,.2);border-radius:',
    [0, 20],
    ';color:#fff;font-size:',
    [0, 20],
    ';height:',
    [0, 40],
    ';line-height:',
    [0, 40],
    ';margin-top:',
    [0, 32],
    ';text-align:center;width:',
    [0, 320],
    '}\n.',
    [1],
    'angle-pos{height:',
    [0, 60],
    ';margin-left:',
    [0, 297],
    ';margin-top:',
    [0, 146],
    ';position:absolute;width:',
    [0, 80],
    '}\n.',
    [1],
    'angle-pos-txt{color:#000;font-size:',
    [0, 24],
    ';margin-left:',
    [0, 385],
    ';margin-top:',
    [0, 131],
    ';opacity:.6;position:absolute}\n.',
    [1],
    'human-img{height:',
    [0, 120],
    ';margin-left:',
    [0, 241],
    ';position:absolute;width:',
    [0, 120],
    '}\n.',
    [1],
    'current-distance-desc{color:#724ffd;font-size:',
    [0, 24],
    ';margin-left:',
    [0, 5],
    ';position:absolute}\n',
  ],
  undefined,
  { path: './components/visualsense/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/visualsense/index.wxml'] = [
    $gwx,
    './components/visualsense/index.wxml',
  ];
else
  __wxAppCode__['components/visualsense/index.wxml'] = $gwx('./components/visualsense/index.wxml');
__wxAppCode__['components/voiceSettingsDialog/voiceSettingsDialog.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'ai-voice-setting-row-divider{background-color:#000;height:',
    [0, 1],
    ';width:100%}\n.',
    [1],
    'ai-voice-setting-column-divider{background-color:#000;height:100%;width:',
    [0, 1],
    '}\n.',
    [1],
    'ai-voice-setting-round{-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'ai-voice-setting-container,.',
    [1],
    'ai-voice-setting-round{background-color:#eef0f8;border:',
    [0, 1],
    ' solid #000;border-radius:',
    [0, 16],
    ';display:-webkit-flex;display:flex;width:100%}\n.',
    [1],
    'ai-voice-setting-container{-webkit-flex-wrap:wrap;flex-wrap:wrap;position:relative}\n.',
    [1],
    'ai-voice-setting-container::after{background-color:#000;content:\x22\x22;height:100%;left:50%;position:absolute;top:0;width:',
    [0, 1],
    '}\n.',
    [1],
    'ai-voice-setting-item{border-top:',
    [0, 1],
    ' solid #000;box-sizing:border-box;color:#000;font-size:',
    [0, 28],
    ';height:',
    [0, 80],
    ';line-height:',
    [0, 80],
    ';padding-left:',
    [0, 40],
    ';width:50%}\n.',
    [1],
    'ai-voice-setting-item:nth-child(-n+2){border-top:none}\n.',
    [1],
    'ai-voice-setting-tab-title{color:#000;font-size:',
    [0, 32],
    ';height:',
    [0, 96],
    ';line-height:',
    [0, 96],
    ';text-align:center;width:100%}\n.',
    [1],
    'ai-voice-setting-tab-line{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 80],
    ';width:100%}\n.',
    [1],
    'ai-voice-setting-tab-cell{color:#000;-webkit-flex:1;flex:1;font-size:',
    [0, 28],
    ';height:',
    [0, 80],
    ';line-height:',
    [0, 80],
    ';padding-left:',
    [0, 40],
    '}\n.',
    [1],
    'ia_voice_setting_dlg_container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding-left:',
    [0, 30],
    ';padding-right:',
    [0, 30],
    ';width:calc(100%',
    [0, -60],
    ')}\n.',
    [1],
    'ia_voice_setting_dlg_title_2{color:#000;font-size:',
    [0, 32],
    ';font-weight:500}\n.',
    [1],
    'ia_voice_setting_dlg_content_1{color:#000;font-size:',
    [0, 28],
    ';font-weight:400;opacity:.6}\n.',
    [1],
    'ia_voice_setting_dlg_desc_container{width:',
    [0, 285],
    '}\n.',
    [1],
    'ia_voice_setting_dlg_desc_container,.',
    [1],
    'ia_voice_setting_dlg_desc_container_1{background-color:#eaeafb;border-radius:',
    [0, 23],
    ';color:#724ffd;font-size:',
    [0, 24],
    ';height:',
    [0, 46],
    ';line-height:',
    [0, 46],
    ';padding-left:',
    [0, 20],
    ';padding-right:',
    [0, 20],
    '}\n.',
    [1],
    'ia_voice_setting_dlg_desc_container_1{width:',
    [0, 600],
    '}\n.',
    [1],
    'ia_voice_setting_dlg_title_container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 72],
    ';margin-top:',
    [0, 20],
    ';width:100%}\n.',
    [1],
    'ia_voice_setting_dlg_title{font-size:',
    [0, 40],
    ';font-weight:500;margin-left:',
    [0, 24],
    '}\n.',
    [1],
    'photo-back{display:-webkit-flex;display:flex;height:',
    [0, 72],
    ';width:',
    [0, 72],
    '}\n',
  ],
  undefined,
  { path: './components/voiceSettingsDialog/voiceSettingsDialog.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/voiceSettingsDialog/voiceSettingsDialog.wxml'] = [
    $gwx,
    './components/voiceSettingsDialog/voiceSettingsDialog.wxml',
  ];
else
  __wxAppCode__['components/voiceSettingsDialog/voiceSettingsDialog.wxml'] = $gwx(
    './components/voiceSettingsDialog/voiceSettingsDialog.wxml'
  );
__wxAppCode__['components/watermark/watermark.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'watermark{background-repeat:repeat;height:100vh;left:0;overflow:hidden;pointer-events:none;position:fixed;top:0;width:100vw;z-index:9999}\n',
  ],
  undefined,
  { path: './components/watermark/watermark.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['components/watermark/watermark.wxml'] = [
    $gwx,
    './components/watermark/watermark.wxml',
  ];
else
  __wxAppCode__['components/watermark/watermark.wxml'] = $gwx(
    './components/watermark/watermark.wxml'
  );
__wxAppCode__['factory/pages/blescan/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-scan,.',
    [1],
    'main{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-scan{width:100%}\n',
  ],
  undefined,
  { path: './factory/pages/blescan/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['factory/pages/blescan/index.wxml'] = [$gwx, './factory/pages/blescan/index.wxml'];
else __wxAppCode__['factory/pages/blescan/index.wxml'] = $gwx('./factory/pages/blescan/index.wxml');
__wxAppCode__['factory/pages/main/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'page{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100vh;position:relative}\n.',
    [1],
    'title{margin-left:',
    [0, 50],
    ';margin-top:',
    [0, 20],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;border-radius:',
    [0, 32],
    ';color:#724ffd;margin:',
    [0, 32],
    ' ',
    [0, 50],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button-high,.',
    [1],
    'rect{border-radius:',
    [0, 32],
    '}\n.',
    [1],
    'rect{background-color:#fff;box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    ';width:100% - ',
    [0, 80],
    '}\n.',
    [1],
    'div-bottom{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;padding-left:',
    [0, 20],
    ';padding-right:',
    [0, 20],
    '}\n.',
    [1],
    'btn-back{background-color:#fff;border:1px solid #724ffd;border-radius:',
    [0, 32],
    ';color:#724ffd;-webkit-flex:1;flex:1;margin-right:',
    [0, 20],
    '}\n.',
    [1],
    'btn-back,.',
    [1],
    'btn-next{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'btn-next{background:#724ffd;border-radius:',
    [0, 32],
    ';color:#fff;-webkit-flex:3;flex:3;font-size:',
    [0, 36],
    '}\n',
  ],
  undefined,
  { path: './factory/pages/main/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['factory/pages/main/index.wxml'] = [$gwx, './factory/pages/main/index.wxml'];
else __wxAppCode__['factory/pages/main/index.wxml'] = $gwx('./factory/pages/main/index.wxml');
__wxAppCode__['pages/common/help/help.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:',
    [0, 80],
    ';margin-right:',
    [0, 80],
    ';width:cal(100% - ',
    [0, 160],
    ')}\n.',
    [1],
    'img-product{height:',
    [0, 400],
    ';width:',
    [0, 400],
    '}\n.',
    [1],
    'img-warn{bottom:',
    [0, 0],
    ';height:',
    [0, 121],
    ';position:absolute;right:',
    [0, 8],
    ';width:',
    [0, 138],
    '}\n.',
    [1],
    'error-title{font-size:',
    [0, 32],
    ';font-weight:500;margin-top:',
    [0, 32],
    '}\n.',
    [1],
    'error-detail{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-top:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'title{font-size:',
    [0, 32],
    ';font-weight:500;margin-bottom:',
    [0, 8],
    '}\n.',
    [1],
    'content{color:#000;font-size:',
    [0, 28],
    ';font-weight:400;opacity:.4}\n',
  ],
  undefined,
  { path: './pages/common/help/help.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/common/help/help.wxml'] = [$gwx, './pages/common/help/help.wxml'];
else __wxAppCode__['pages/common/help/help.wxml'] = $gwx('./pages/common/help/help.wxml');
__wxAppCode__['pages/common/logs/logs.wxss'] = setCssToHead(
  [
    'body{background-color:#fff;height:100%;padding-bottom:',
    [0, 20],
    '}\n.',
    [1],
    'div-top{height:',
    [0, 334],
    ';width:100%}\n.',
    [1],
    'swiper{background-color:#fff;height:',
    [0, 1200],
    ';padding-top:',
    [0, 30],
    '}\n.',
    [1],
    'container{background-color:#eef0f8;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-main{background-color:#fff;-webkit-flex:1;flex:1;height:100vh}\n.',
    [1],
    'rect_white{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding:',
    [0, 40],
    ' ',
    [0, 32],
    '}\n.',
    [1],
    'devices{height:',
    [0, 1208],
    ';margin-left:',
    [0, 40],
    ';width:',
    [0, 670],
    '}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/common/logs/logs.wxss:1:1)',
  { path: './pages/common/logs/logs.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/common/logs/logs.wxml'] = [$gwx, './pages/common/logs/logs.wxml'];
else __wxAppCode__['pages/common/logs/logs.wxml'] = $gwx('./pages/common/logs/logs.wxml');
__wxAppCode__['pages/device/bathheater/index.wxss'] = setCssToHead(
  [
    'body{height:100%}\n.',
    [1],
    'container{-webkit-align-items:center;align-items:center;height:100%;position:relative}\n.',
    [1],
    'container,.',
    [1],
    'div-main{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:100%}\n.',
    [1],
    'div-main{box-sizing:border-box;z-index:100}\n.',
    [1],
    'div-main-top{height:',
    [0, 460],
    ';position:absolute;width:100%}\n.',
    [1],
    'div-main-product{height:',
    [0, 410],
    ';margin-top:',
    [0, 160],
    ';width:',
    [0, 729],
    '}\n.',
    [1],
    'div-info{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 184],
    ';margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';margin-top:',
    [0, 40],
    '}\n.',
    [1],
    'div-info-line{background-color:#eff2fa;height:',
    [0, 48],
    ';width:',
    [0, 2],
    '}\n.',
    [1],
    'div-action{margin-top:',
    [0, 24],
    ';padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    '}\n.',
    [1],
    'div-action,.',
    [1],
    'div-action2{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'div-action2{background-color:#fff;border-radius:',
    [0, 32],
    ';margin:',
    [0, 24],
    ' ',
    [0, 40],
    '}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/device/bathheater/index.wxss:1:1)',
  { path: './pages/device/bathheater/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/bathheater/index.wxml'] = [
    $gwx,
    './pages/device/bathheater/index.wxml',
  ];
else
  __wxAppCode__['pages/device/bathheater/index.wxml'] = $gwx(
    './pages/device/bathheater/index.wxml'
  );
__wxAppCode__['pages/device/demo/index.wxss'] = setCssToHead(
  [
    'body{background-color:#fff}\n.',
    [1],
    'main{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative;width:100%}\n.',
    [1],
    'item-slider{margin-bottom:',
    [0, 24],
    ';margin-top:',
    [0, 100],
    ';width:100%}\n.',
    [1],
    'container_1{background-color:red}\n.',
    [1],
    'container_1,.',
    [1],
    'container_2{height:',
    [0, 200],
    ';position:absolute;width:',
    [0, 200],
    '}\n.',
    [1],
    'container_2{background-color:hsla(0,0%,100%,.8);border:1px solid #000;top:',
    [0, 100],
    '}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/device/demo/index.wxss:1:1)',
  { path: './pages/device/demo/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/demo/index.wxml'] = [$gwx, './pages/device/demo/index.wxml'];
else __wxAppCode__['pages/device/demo/index.wxml'] = $gwx('./pages/device/demo/index.wxml');
__wxAppCode__['pages/device/light/index/index.wxss'] = setCssToHead(
  [
    'body{height:100%;padding-bottom:',
    [0, 20],
    '}\n.',
    [1],
    'container{background-color:#eef0f8;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%}\n.',
    [1],
    'div-main{-webkit-flex:1;flex:1;height:100vh}\n.',
    [1],
    'rect_white{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding:',
    [0, 40],
    ' ',
    [0, 32],
    '}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/device/light/index/index.wxss:1:1)',
  { path: './pages/device/light/index/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/light/index/index.wxml'] = [
    $gwx,
    './pages/device/light/index/index.wxml',
  ];
else
  __wxAppCode__['pages/device/light/index/index.wxml'] = $gwx(
    './pages/device/light/index/index.wxml'
  );
__wxAppCode__['pages/device/shower/index/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'container,body{height:100%}\n.',
    [1],
    'container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative;width:100%}\n.',
    [1],
    'shower-photo{top:',
    [0, 240],
    ';width:',
    [0, 440],
    '}\n.',
    [1],
    'shower-anim,.',
    [1],
    'shower-photo{height:100%;position:absolute}\n.',
    [1],
    'shower-anim{top:',
    [0, 220],
    ';width:100%}\n.',
    [1],
    'ic-shower{height:',
    [0, 418],
    ';position:relative;width:',
    [0, 514],
    '}\n.',
    [1],
    'bg-shower{height:100vh;position:absolute;width:100vw}\n.',
    [1],
    'div-temp{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-top:',
    [0, 150],
    ';position:relative}\n.',
    [1],
    'anim{height:100vh;position:absolute;width:100%;z-index:-100}\n.',
    [1],
    'div-temp-top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;position:relative}\n.',
    [1],
    'div-temp-title{color:#1d2a3f;font-size:',
    [0, 48],
    ';font-weight:500;opacity:.6}\n.',
    [1],
    'text-temp{color:#1e2b40;font-family:LESLIE;font-size:',
    [0, 180],
    '}\n.',
    [1],
    'img-centigrade{height:',
    [0, 140],
    ';margin-left:',
    [0, 14],
    ';width:',
    [0, 90],
    '}\n.',
    [1],
    'menu{bottom:',
    [0, 0],
    ';display:-webkit-flex;display:flex;height:',
    [0, 318],
    ';-webkit-justify-content:center;justify-content:center;position:absolute;width:100%}\n.',
    [1],
    'img-button{bottom:',
    [0, 170],
    ';height:',
    [0, 228],
    ';position:absolute;width:',
    [0, 226],
    ';z-index:100}\n.',
    [1],
    'div-menu-main,.',
    [1],
    'img-menu{height:100%;width:100%}\n.',
    [1],
    'div-menu-main{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around;position:absolute}\n.',
    [1],
    'img-menu-btn{height:',
    [0, 122],
    ';width:',
    [0, 120],
    '}\n.',
    [1],
    'text-menu-btn{color:#1d2a3f;font-size:',
    [0, 28],
    ';font-weight:500;opacity:.6}\n.',
    [1],
    'div-menu-btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-top:',
    [0, 74],
    '}\n.',
    [1],
    'text-menu-title{color:#1d2a3f;font-size:',
    [0, 48],
    ';font-weight:500;margin-top:',
    [0, 185],
    ';min-width:',
    [0, 280],
    ';opacity:.9;text-align:center}\n@font-face{font-display:swap;font-family:LESLIE;font-style:normal;font-weight:100;src:url(data:font/woff2;charset\x3dutf-8;base64,d09GMgABAAAAABAcAA8AAAAAhpAAAA+/AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP0ZGVE0cGh4GVgCDEggqCWQKgfkAgctSC4E4AAE2AiQDgmwEIAWEageBWAx3GyBuIwPllGoOmToSMjf1tG5QykGJYIsQpRC//+2XpVG2QWjbUt4dIcksRKRTmj1JtsJ8AWI7jhxAekbsnosKAFvgG143v4SGCrRc3wtmAe4KNcyb0uAexCtm/J5u//uynclkMiw37TdlV814oe4ebJ2pkGD2ZuaIiK8+8v8/15t9SfGlSO73pATCAaAkY35uMvOmr0A8qkj5k5vbM1xYIHaEChAs6q36atkSGpe3mPmqdXV+hTOr3A5jF4CJY2zvvwAWlQZRwglobz/jSQEC8N4DpS7A09NndO8z+T4mGkgFFIKwjGADChCVg4PD/rAjfKrBI46OJ4DWGdYN5gmwbmC2wCRrPSn7gXbFBCHftzbHAOnEY+FSQDm9nMZZ3MOTfMB/EtQZxgCaUioJPvklbb4xX5jPzWfmY/OqWTcVxv7/tS+DkuaJTyQp+qZQWjaybId78/ldIiKjomNi42Jo9Jsp/ueE3DydX6DWvF8yoy2fnZuvXtQb6k1mi9Vmdzhd7q7uHnLZ10f5A8FQOBKNxRPJVDqTzeULxRICixzWWGLALPNhUH+qT+QNkAtZUQNWKQlUyx2yYQzvqhvME+ooGtjhCbYCjmNbiqqTAvoZq9gr3DokvfCQVv9C1V0H3anWr5jX2hKfDUhLG5r6TIDEniHWgeU3kGfCJylDv+Lh9iG6jOKFjmdU8bPxvbbKAofGCvf9Esgg5PwK+Y8CAHV2UZyDVuCg9qQNHvsobuFDATb6OW8LLPwPFiisk21tfDhYL0r7CXtdx8ZijvO02JXOUtD3vejLIYCQSFEqIzniDBBSCYhT6RpwghFupcQEI7lK0D1tSddAJRjJrWKR8WiYhnPHupG9lPIisL+MogTuIecYQXZNiGzDY7BtdYlThyemI+7JuK6BStcAA/PpgsEj8DrIzREHr43wKyYgDpxCQSe7fQqMQHRgYnnrfbFVh/EdchZsFjApYyqmNDnUkk0KSzPZ6dU5ZsY5fzG2GJYJS6IlbShf4HltYfp8YkZ4YaqgQ9fhmQJbQbIOJX9yB2mDtDVRTM9zrZghCBtmUgJRyRu7sj5OmH/0bJUVV0tI0bxfgsjF75m4YIG3zh3LQxD+bMBzaVFKKGdD8oXVq0XBJi7NFCyJpKnlzUsifxKyaJkTlZualimTroETab/WldojLslHaHn5Ac/zWDc3z3Fa7fz8vJlAV1ySETLERmUmleVemAx2GksgOqejqyI3fav64UIEbQrB6U2Ts4HPUYajj1YKVu0Phop+AAAPwoBLQANzBdQhTOfKAhm/LekY5y3OpaIzk4e/j81oMKxVCLnRqsBpr1M/1Mn9RN36TC68L7UwsCVTGjAbG+IH3Z+oui30/Vbl6jV9X94LtBCcVXQ53lcVbAJI06/K+wRqK94rpU+Kigy76HkFLGIrHrkU7fiqO2yln3gJTp0L6jRO7ldnvTDqpC4E9j/BAQA97pTNh2v4PWtLbwmOXybafMv7nKjbI4oNFwUZ/38EvF+Y3DBs8oxJ9yOG6WaTz7b88lJDQTj2X1iYUfI/1G/6suGRCCOsv40kzI16mHDyZQj+wRgMm5u4Hq9PwOvaHfOvxviZKYVqb41mAxD+VwiFupmdaovk1yRtcmzDQijJuz6UrGw/lFqGcNJN9PNK330xaDTsGyMuhnkGBhirq4/jC1d+P0fpjL1rPz2V3FSXr0Ubo7e4DoN7jRo0PDGMXsYm/MHrcYhoQ4VBgpDJz6f5VcM3V5Gy6hFnt4uvKi4ehkBJdKh7CTr9HSrV8LkqHbakncOZOiawJ+hJqUmvksMnTZr8pIlbylZEab/cC2WV/43XjyojXgtj50f6J/8tQp/7qlKhrh7DBX1Jph73PTJI/WZWmOd6/symWEBK2GQrrupO8pSJ9el99Jx76kkMn1Q+KhHZz3+/yuKl3nvsWRgkkOcZkYwjQYWGp0RxEWZ42GTvKn9WQ6SsPr7EuzYsk4qq0gRl4TVoqCfX9veH2LeiSg8R1NYzWXKIPe0eNuahYHCSTpZbHYUwrezLivLqRE25xe33DbyFfUuCCdsoyJRPIQQ6USfnE//GoD0e4TjSzidT7T5HeatmykAzJCX9N/ref5mSm1Jy3DRsSrNEn2PlKDTRhfRoz1Ek6oTopBnDG1LZ/jh+iE1ljzLK0cGnj9yFXT8uDscE91CXtTdlTHNiVX94UfC9sxBBnJ6DFBawUC+A+Fk/MQlKHkMzXJ7H8zR3WnLI/KMvADDSOezw2WPf4nz0s57y4cllF/bIWCeHUp8CONtxx5vjTU3kz4xbzCtlSQ19cS7dgBy+kkESloIYQ0OcpgBJsAzAMQJnSUyBYxEntXYhFujp9Yij5z+/rcpoLPJuqzd8IcFo2+Vl3NbjpvnSikmqglNsDGGx2JjbA2LRaCybAfVGo55Jg/2Dg/39PdjGIVSrGJNsiHU7bWRslDmCYeMIKfCQnjKLm13u7X+4yPyV8//3Yxfkc/avC40zhXPRMQKgc9oDoHMqshg4uvh9bDR8cVhnzi3z5ZiOO8UBMqlUplEDvcGgV6EYCyFJhAbkA8KN+o88iYwyAYAQYCj7tRJ9nuMg7vJpCL1+r4RYBFRqtWpWB6w2m1WnBZFoNMKKAhKxWCKBsUgYOtHQ3C6nfQwla0ycko6AgHmM2NuSWfAuENVI2cqPTCAE2pkZrc0OgoFAcBrSlTKMMB6mWDSCNCYQTrOeudJmwX2YZlY8yQZcHo/rcYNQOBySiOHcLMOFTk1YCSoMITeP4M9JqplEhZOoBmqnogGCEgolAHCMKXzvDEUB1uSEFJJRPBEVyPJci94VK5fDxXhcBhNjg1EiHGzXcCVn9/ERFEWYI4zJZxwVDGyEuTp1tUn5QS6bzfWYqJ7fOXVRp4i1HGUHwZYLi2DJ613yhscXT4AaTde6HbCzu7vTaYOHx8cHSMz9AA5l0fDhHh4M09HhgR8bXqTcPxSMIfEIFQp8ggXEIpFYqwMOu92hRxkTZ2b2sAeIOydK4dsKrxDlMDzuHZocWsBvm8mCdqvV9vW7ODk6hD2dFjodIT2Mg35P6JV4PwHhJ8TRW9pPhOoJ4mL9zO5dgHyLxRIY9PuDu7g8P4PriwtwySvB0Dc31rHgF1s21i/vabZCOnspEtfpFXb8dMIRUC6Vys0G2Njc3FAqoEHPqBsVmGAqSVDnWxs3wDeIhPKEbrumkqBK09VkAkzXNg33drZhQ8VhbjUbPsVQIcn0vap/r71q1okNFkv4ksmD9Htgb39/r9cFw2fPhp7Nnu7iafgIj/wUzOfkGvrJ8RGBj6dAPEN/ujEEpdAr8Lg7urtXLArdXo8bcYbD2FM1TEAJT8Rvjsq7626d+Oiwq/mTqzziSNB+efoZj71gcmpqsrcH7O7t7RqA7Y+2v7sDZ0fS/Nws1hDOhoP1/ZsvNqwcGzhYSxBhsnZ7CzSfykuxtQnGJybGNXByfAy2+9MI7by+wrXOAvPJ5scsYGkSAwSOEzgGCZaBFE0xJKFM2DYH4STHKVxCbmmmQIljOuFM8t5FOwOFYpEQiduOfG6HRgifxc87v0LA+CXSVtyv00KHxpZ2b7vbyS4x96fN/US+fL7bsxyHUEWt72qVMEu01eKLrMPpQq7aeBpGFhegt6QjWvKKltjadql65GjPNVwWPOrCVov9lm/poA+LdFsoEbPLpaIRI07Ghh5fwx8f9dluIYVf9As6jAxYFUpg0OsNPL4fGk2ws729c3wE7u7v744OwYuXL18I4asXz+EwGIA2K/vp2ZApbJE1eYD5KzwzX/ISAcsODjgI1oO6KBHEtYmPT4DYQZCBB1qyLiJRiSW77uQ6LIcL/Xquv+3nSVL4QaIRUCgWC5EwWN/YWFf7Upvra7DSYRg6Xa342lMWWzbWN49gMdd9vTu3C9C1Gk1XYawGDCURjyF4uTZ5Hb+iQI0kop3CBwn4QTqTSfsp0Ov3e65gg5qDXhfIiVAs5HuDSZBq0QdXNJdJ4bX6WfpSEXS63Y4Q9mxWGAwwCv1gYImnfsr18E7mhdItLBBDGRkySxKvlyJ6b9FyeYiVFWtkWiiED8p3xyGuw80f8NTzY0Th+dKuUBe0uI6xGKlOsAN6bcYixkk2CcOPTK0BZpPJ7HKCQDAYcDpApVqtDANhCOhqH/He41JGp2OES4TuRggzNisMBAMM6kIBj4LzDH4m7HUiVYlawZpFTT8Fc5bxEBkRtnJt6c2b5NjPuyx4MzoGPG21An7PrY0rZXB+cXE+inDiAYwgEEts994ZQkiceyYnO0+qUQc3t7c3N9dwx6CHSgV7b3en+0rGHxC/2zg134KrvplEDGfnZh3nrfvEbL8rY5P0bG2MCK8DSg1L6nAb5wdwAOulbPhG/AK+bE/use5iO6HfIqtQKG/X/TSJsGGkJHme1w4gtn9SPQix0yYnifTtzZhgxbJ6NouUiolHX8dplkjX2fCOmU49DS+mGLz4lW+DIkDs4vdhskX9Oc5zK93O4O7mvmUQTyTicyzdQbrbmuMtGZ8wPYzGPQH98aBWAcrvp6gVaLZazAjGao73M8lJCegnP7Hz1/9EDgCM1e6SzcIZABthIBBwhgT7Y87F14fjy81Ii5Rot3UC4vOnxX+sxaReMgN5LeDKJfK5RACBd/wPZW/Edf3m5lk/fhei+zQfmCesFesGwEXBXvQ7B1k37LVDIWvIunk7gPx2MqoqIaTlSu+iEUHzsXa49sHE3GWeHPOyO/ukc5ZmiN/pjGRxaCFPToock21y6ALxklhV8LTDCyXEW55j0wVU4YrHzQoP4AdA4RIgEljjtUVRLE8hWwC59NyYgo/DTYWf80yLUj42bWJFmw5ajr1/HzHyFBZiRwBdsDCFaNZMRSzHmRbjXGbaZIsyHQJS+2HwkSnXEWKCSZaYZogBBplFU0877bRShSbINCE0Y3j0M0QQzRDjhKiBP7sN/G7KC4LT1P/Z7XUcGqcWYRSPGUYZwoNRLxePBBCm2eOAEzmCLY6Dnx36twhBjuAEjudUjkcT5miO4gSO5oDj2OIYDmGP49A0UkMzGl12Uk0Tvu/W9FOP/2UoJx/9S47stnegzTXNWsswWckTQUG8kkbADRuppZ7Wytq9inTdjbX1rfr2Vlk8EIFmKA7Hac6igckr3+7wXwQbh0iiiCaWOOJJIJEkkkkhlTTSySCTLLLJIZc8NPkUUEQxJZRSRjkVVFJFNTXUUkc9DTTSRDMttNJGOx100kU3PfQSIEgfIfrxCDPAIEMMM8IoY4wDTZt6h2eYZY55FlhkiWVWWGWNLZ7g5UBsYmJCgusqBRERnlz5ipgLT/IO8QufF8JUPm+5Z4atDCfC8CnDjxGpykUZ0a4RE2HEYsS5PJ7TeIf4NwE\x3d) format(\x22woff2\x22),url(data:font/woff;charset\x3dutf-8;base64,d09GRgABAAAAABZQAA8AAAAAhpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABGRlRNAAAWNAAAABoAAAAcNEkfg0dERUYAABYYAAAAHAAAAB4AJwBhT1MvMgAAAcwAAAArAAAAVniDZyhjbWFwAAACVAAAANUAAAGSlvHJrWN2dCAAAAPYAAAAKgAAACoP+QlHZnBnbQAAAywAAABYAAAAZKfZXpNnbHlmAAAEvAAAD4IAAHyAZ9UPYGhlYWQAAAFYAAAAMgAAADbBCjyfaGhlYQAAAYwAAAAdAAAAJAbJA1xobXR4AAAB+AAAAFsAAAFsu0USUWxvY2EAAAQEAAAAuAAAALhEFWVAbWF4cAAAAawAAAAgAAAAIADSAaZuYW1lAAAUQAAAATUAAAJqoVNOXnBvc3QAABV4AAAAnQAAANgJAAmWcHJlcAAAA4QAAABRAAAAdy3x6IN42mNgZGBgAOJrnH0i8fw2XxnkmV8ARRjWB9XYwuj/1/+vYY5mngLkcjAwgUQBRVEMIQAAeNpjYGRgYJ7yfw2YvP7/AHM0A1AEBUQDAKr/ByoAAAAAAQAAAFsApAAHAAAAAAACAAgAQAAKAAAAXQDAAAAAAHjaY2BkkmVgBUJMwMiAFzjmlBQzODAoKEgyT/m/hoGBeQpDCEwXAHHaBYcAeNpjnsJgyQAEjF8hmEmNwRkJywGxK4hmcPx/C0hnA+nrUHEgZixAUoOspwFKOzN8Y7BGqAerc0Xi48Fgs/GpdUajccnD2DA3ZuPRQwv7G0DhyqDDwAAAtAMlQAB42mNgYGBmgGAZBkYGEOgB8hjBfBaGAiAtwSAAFOFgUGLQZLBnqGKoY1jAsJbhOsNfRkcFyf//gSoUGNQZtBkc0WX+P/5///+9/3f/3/q/83/cf63/LP8OPHCE2oIVMLIxwKUZmYAEE7oCoFNZWEEsNnYOBk4ubh5ePn4BQSFhEVExcQlJKWkZWQY5eQVFJWUVVTV1DU0tbR1dPX0DQyNjE1MzcwtLK2sbWzt7B0cnZxdXN3cPTy9vH18//4DAoOCQ0LBwoLERDNQDkQhmFPG6AIlnMNsAAAB42nNgZWVhZmLQKXNV2MCs6qqcmCGhnJHgoqsD50O4Cgo7/h+wENrowGhmAeJtcLAQ2sBoBhLU1WHc4Fam4A7U6ZaYoRAB0qhssYFJFaQg1SJSFwAW+BtheNpz4BMSEhTk4GBiYmDg5HRl7N3B+L+1zDXDRWIzI4Mbg/ZmZg4QycIEIlk5QSQbmM0OluUCs7nBJA9YJS9YDR9Ylh8sIgBiA01ERgCXcxl6AAAAAvgC2wHCAAABhQBbAkcDJwARAC0BnAFf//8A1AKU/6wCbgAyAGMArABhAAAAAAAyADIAMgAyARwBggG0AmYDJAO4BBYEWARyBRQGLAaeB5AIgglOCjYLUAvqDTYOUg6CDuQPfA/kEHwRRhJqE1gT8BTqFdIWkhd2GDwYrhlEGjwawhuAHCAc6B3aHtIfQiAqIOYh0iJmIx4kFiUGJfgmqidEKAIolCjWKQgqLCsaK7IsrC2ULlQvOC/+MHAxBjH+MoQzQjPiNKo1nDaUNwQ37DioOZQ6KDrgO9g8yD26Pe497j5AeNrtXVlsW1d6Pueeu3CnzqFW0jFFyTG1U9FGreaVqX2xLEuWtSuylsSWLWtxXFuxE1uWk04bO8XEHswMMBg0yUMHMxikeWuLLigGfcxLG3RSwMWgD/NmFEVfUiBxeu69FEmZl4vISyuYuYJoSwYs3vuv3//937kCDGgBAM2gxwABAXSILoElgOcI5FiMGIHHEDBQQMACQc8Nn78QBNoD7dDX/m279AI537bTz9dqPzcArrIee7CXvlpQScu3Z9Hjb67Qr775T8CBIMCMgfkaWEE1GATzYAs8FMVLQ3VVF07XHSshVjMLTCYz29aOBwcGBs+N4rn5+bnRs3hza2tzc4MsOggpLWEsZsIuXVwEAs8hljWAQAG9FvkaAu3ydbxfw/3G9s3fCDuBj8y/eb/GRr+xhf8GmLTktNM/6CeoqamB9FVDr3x7jqt81Y5KPT7kry9A9CvvSR9Tw3ibAmx9vhvlF+QX8H47Oulja2BjgC/IdzP5bihAf1MAFtg5HxdAnoI6NzwOC2zQzpZ64S94luXY51/ZLQbU/1U3ymGI4XcGM8cyBhOEiHUweYbfcYwNMUbEMmyrmbEZBNaOmBzEFRnzGSbPynGQZVnEHnu+iQws35dvzEcFZp5nGCPrrDJaYQHHcxbEQMhyedBp+pczxTxLv+V5NNQPl+zIZuCNAoM4M4t4+nPtAmLt9D/ziBPKTIyJGtDKsJhl4T+YnQyTT/+B4VgTy/0f5BFBhpG/MxBIBNaIkJ3732YWQU6AHIQGvhC5zBOAAUH4E+rTp+AVUAtaxPzjbHmu1YZfOXbslROl2Fdb6yuBrAkEAiDGEbLtqeVf83GVMJFh/fD3hzUN/PzQNwcgvZefg7+l90JAqWih4Y8xIZiF5gPXD6VrdmCu0hG5wLnYK2D+XuUtAAuOAwx/K+dAKWgCA+C+2Np5wuOTgt9ZhEtKS0sqynFjU1NjeRnuHxjoN5mxy+l0uchgfx9pkWK/rbVFJfblT+kaOdnGSTJAMb50J4Oe6LiHAaSY3w59zEkfbHSlHt/Pn5hYIyfQsDaYjblDHGfgGKbYnUbcDhtZjnoKM7zV+K9nOMFmRywHrXAklZCkNu4O15ky0AOmwYbYMFrdUe2Z7p/crzEFhbjM6y1r8uOe7u6eHDIzNUn6JesODvQnsm6SUkINOmOKNqifF2qgjw3ApgA6Bf1uDjlUQj0AE5u2BDkgL+ShQlOhYDQyDEYCNFgY1sq9kp8wNX6WxNRe3gGRIZ8psnwlGIyIsTEIsgKCZvb5f8PZxDnUGmt62j2Ogyr4Gc2hPNAI+sCQWNzU4OhkT1Q4LWacm5eX296Ge/v6el1OUlnBtEKrUcotqXAnDtN+B024F4PT8ap6mY4qHZ1qMQnXkpTi53+tUlI21aOyKGGRhfVqZQDA7/7ju1/R2FwCXnBaPHbCAgst8AQps1owgB53Ma08Aldovwmh0m5vBAoDcrvd77dQCTtqmTLIVfpgg/8UjaI6ap+8XIGnl8QIAaZJsoMPlfjgCYZDdnOeKd/KIY4602znbTkOzkIDgX5AhgYIb3BbLUYjdbXRasvhrSYbh0gBb7EJBmJBArJYBSmseFon1+AC/Az+M3ADt2g6bstl83KpYcwyKACS3+QaWWyT67qqg36RxAHw/YRWpfb79+++AafAOI04p2hAEAIOMRblCpQ8ZBFX6a0XSk8uGxbGJ/djk9aFL+XYHJNis7XB0RoVm8EuPHbu3JgSmwMpx+b4YWJTBUKkF6MJ4UJ6wZoYEVATAl7qX6HaWkrtPwuugfvg1+LIzlzQ8+ZY0C/1seoafKqj41SonQ0N49mZmdmli3j92rX1i4t49/793VBXO0n2XGRv9x7Zkkrv9e2teKU3xdYWx09RMG8vcbuTymwK9TrDngj/It16vqldN33+NIPanxI4pB8M3AB1cs45QTNoFfPdbofRhJ1FRc6yctzs9zf7IGO8Kdc3dYRIfdZipD5LyS9fpGnXwfRNAehcE50TQbAI3gI/EDuv9J32TPaRt5a365rLIuhu9BxefP31xTCsu3F9myyXl5GWZnmwWV1Zjj/YRGdBbKDHzjQ3kgR76iUqKUKJE+gZFbGk6CVeaGdS5VRhDfVxNKbsA6tgB+yKpzaHe+eGPTuXbvo7ql9AlhMX8OrKymoOefvWTXKpppqc6pAdvHb5UjIHx8OYUd6lzn07Mc40Q+2cmwB+erPq4ITw9DWNvczS3K2TZ1knaAWTYA1cFCumAi3LIwFHuc8dKlt9/XjywoXJhXl8eW3tcrGb1PqYuUgNU0MLMd0o5MErl1Xq2mH8FjUhf5EtF6l0nMGseUVtLFd4I/gsnHszFHM8EjtX+3vHPbF5N3IGT8/MTJ8ZluFGDtlYv0rmI+n3+sJ84vRLnToKeXFjOq08TB1DZJB9anNMVfZyTm3YiYUFMoYM+VPCkPNgEzwAvxRHbi/MeS77yfBYMAZErizjjc3NjeUlvPfgwV4YPb7nIu/t3SfXu4JkfEz27423rify7yFxJIjtqe8dFkBmHgCHB5HZiIv0cKQWASPPbnfl2vy1jCOHwFnRE3T73I6htoGDcHJwgLR1tLeB/YKs+D9eJVYmxeGhVPFlTKP8QlNiZlBTNkZ4YVabB7fBh+AT8E/i1E/vLM15/nR7ST3ZrlzFt99++/b9Xfzoww8f7d7DH3/yycfhnPvURT79+C/JDyM59/ijH2qYcyq5F8o+yVefapV+/pc71nlfOvmfhXQt02Qo5KP2QAqWvgUegk/Ewb03hnu3KJ6OC6avXsE3b926eWUNf/Dw4Qc55NEHf05uR3r7O3dup93b43G64br/6KZmcPtldH7N48l71GEDGNAG/g38I9Mr7yj9YoHAIRpIEDIQEEbgCTUdjxirQgLmhFaB+0sbyYcGxFU66oVS6RW8YnmzkL5g8zLcXlJ+vsRdS7uZPFAOWsWCYgdbXugNcYNlXlLoLCoEMil4sKso3UR5iwo1LtAV0zhUKb9BNRfEY/LgffU+KWEriZtVuIjXxarTHnKAgAgzD13lZaRZypuWZuZA2qisk14oycq9dqVHL2hEHWTMAyg+7w7bqxqcFo9XRe2hHYSUSPYpLVG1T3SpkHmqGlMKK+TDboVT3+cq/pfu55l8P1JtnRLLe1XqaQ7pp2WzQ7o5WjvjOz+2Iso32p8e9aBhedOmMCn72Cq5Fyk7gTfAolg539rgGGhl35hYiVkNrK6QicoK4nKaJy9MhGtBWHeQdHp4M8NVQWqFJBu0WzY2CupcGx/lk1pwFqyDe+AJ+LEY/ODa+RHHzsr5cjbQ3eguxrU+X23IPfMLeP3q1fW3ruO79+7dvb6NHz958riQ/OjxR2Svp5s0NZrfe7D3or9ShARxlgmSO3+k6s7sYNDO7yfkjBcXR48zuRDP8DSKZ/gzsTMpyRCedLZcZCsy5SzB6DoZQZbxSfk4dYDGzZb2JIL/aFiDIyAIdJxzeJyzv6P6MooLoLmwNOdJzAGEc+GOi9yJ5MK2hrlwJ5sT/dHO7Uc6jofq32/De8kJcBk8EbsWu057Rg6mykA/Pj8xcb6/D1+6fPlSOHHWLr1JpiKryZnpqdRWk0ko9Ah7Lrl/Lc3kypSrWXuJFGmRJiQoGzWfStqqWXBVrBlTl1e1teKZ2dmZmWkyqMDV4aHBWLiamkhQ8tJcevKr1DCMZq7QTqKVCE/s86mjYAX8ROyeDXgGVGQv3V347Ojo2a4gXl5ZWQ7X0VUXWV1eIuNSQk2cH9dI7wIOltTVQ4tcskl9Pn/4kthL5o0U9aFSHj2TNYrSfLEELoqVoyOOWZW54sIEvri0dLGQLDc1kp5u5nyUKCx2WR/HHcuZTQlJ1YwaQ7psIPp4OO6PQR+EQtqRL0N65BmxvLraE0+I3CtVho4YfJVAGbJvht40hMca6Yy1URSHamyVrMGIzP5/IjamOvgXkl0lT7dTytP4MsHdLA72/qOf5L8fQ3t4jvtVaEZvopW4SvUwRBiT+qX0KIuTHlx83yqTnD/lww7+tE83pHmQ4SAXWS+fW7gm1ow2OB2BCicbCvfSE7i+rq6+tQV39/R0tzTjqenpKenognRs4cBqIhXUEB3xM/EQXqYM1V9llWbq0ma3pJxbkHhzpe6cET0jDpVyU0hGaYHpphVGMXb80hyOudHMSonmxSIbuR861/QsxMdI/MIN0T/nUecWwmB4wUUWuoJkTMrp8bE45ExS0WvY0guasWpZpw2yzAyE++j+XkPRqzZvjrc2OBYGVM48TE/hldXVlalJfGtn55YkWVXmRkmuepi5UVXrqOhVM119aDxVZpf+Lso+wc2F9Kpfh/Wq74L7YvONJJLV+Tn8zrvvvvPOHbJe6yPFbvPGtfVouVT6XqZOvquZpDVmDv3iqDcdg0e80FD0CZ/JPaoRNIv5DY6oPHY5SUVlRVRbUlMnNB0mB9NLq/QSQuGodZ3vH5LOV8EEn4WwvcQ/Xxeb4pLPYYR/IcI498VZM6QECCSfXciUXPZnkU3OCnEctet5GnVG76HYmeIBvTA423CRDckJiyrDVvI9j/poLaWRtgfw/Edw4u4IDtdFdp7P4IOQX5fFGk98bB1wkYDkPj8mrBrJnDiLZEIpcHgaOWNnZGpbsP+MhcjefxTcFP0JSfqw0c65yDnJaMG0Yv6gqvxcBiS8PzusezYIdp2z+2Pj7Paf4/M0Sr+9K3akKN7OITtRhyETNPiU1dnU9TtZEGf7j1KNfVTC62itiH6e+Q/3PLP+HKLsP4cISfyMjEMkfmYYDIvFbS09UbxMp4iHhoeHlDPEgcRniA9QymeGDsGyaHRKWG2CGdR8Iaw/u+kon92kPMvta/lZbl1gWjzRFvs4t9ISHOzqCgZPk/rGhnogP9sthZ1TJNG7kz3uLSa/f68NU/u5BiTc9+LZRy/hOXW6Bl/X4OsafF2Dr2vwdQ2+rsHXNfi6Bl/X4OsafF2Dr2vwdQ2+rsHXNfj6Pk/X4OsafF2Dr2vwdQ2+rsHXNfi6Bl/X4OsafF2Dr2vwdQ2+rsHXNfi6Bl/X4OsafF2Dr3N2ugZf1+DrGnxdgx/Ld0Jwl3ksawkcwCOaTQ4G06sABNtkMWmUmjRXrqovWOsHajfC/E/sO0E6tq6DK8gLXgW1IjleVGCCFrMJA5pJBTn7v2E0EPr9ogDK7yq97UlI39bbEPnForydsbFCADYEkPekt9TH0Lu3WnLNRUYDNDOMyWCy0TvnrNSJ0mP5OYuJZ/7LanXYBGSy2O2s3cUgh81qNtqhwUGv3GY1sJBjefD/OFiQKwAAeNqVkMtqwlAQhr/jrRRaH6CUMrtuxCBBQqCUhngLeCO6cdGFC1GoGBt14bbLLvsgPlCfpmM9LShtoSecM9/J/DPzc4AiOwyHdcO9ZUOBJ8sZznixnOWWd8s5ikYs5xHzbLnApdmp0uTO9Xb3WbVnwwWPljM6N7Wcpcur5RzXJmM5z4NxLBe4Mm+E9OgzIiaiSYshQgVfP4+ScqCZUGOHOjXVBMqRdg8pQ9jrj+Ko2RpKxfe9kgRxKJ16LQok6oaab2vRQM9II+36oB1pjJkwZcOcsfolnkw387FCoH/WrNjqFhokLPSeqDZV5ZKZ1qWacXVyVaMctZfTvsF8vdqupJEs1sk0HS9nk1TcclXk4EO+5/7Z5VT8f5Mujj6op+f+SX+35ToVz/G9Yz8/uvky8wHdE2FSAAAAeNptztkyggEAQOGvP24wlLIvyahQWbNll5A1oawXvYgncu/x9E/Xzsy5Pkegy9+3Df/xERoRiOrRq0+/AYOGxMQNS0gaMWrMuAmTpkybMStlTtq8BRlZOYuWLMsrKFqxas162NtUsmXbjl17yvYdOHTk2IlTZyrOVV24dKXm2o1bd+49qHvU8OTZi6aWV2/ew9dPX9p+/HYAASAUlgAAAHjaY2BkYGDgAWIxIGZiYATCKCBmAfMYAAd8AIl42mNgYGBkAIKrS9Q5QPT6oBpbGA0AN+kFHgAA) format(\x22woff\x22),url(LESLIERegular.ttf-do-not-use-local-path-./pages/device/shower/index/index.wxss\x261\x261988) format(\x22truetype\x22)}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/device/shower/index/index.wxss:1:12)',
  { path: './pages/device/shower/index/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/shower/index/index.wxml'] = [
    $gwx,
    './pages/device/shower/index/index.wxml',
  ];
else
  __wxAppCode__['pages/device/shower/index/index.wxml'] = $gwx(
    './pages/device/shower/index/index.wxml'
  );
__wxAppCode__['pages/device/toilet/index/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-top{height:',
    [0, 744],
    ';position:relative;width:100vw;z-index:0}\n.',
    [1],
    'bg-image{position:absolute;width:100vw}\n.',
    [1],
    'div-main,.',
    [1],
    'div-main-container{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:100%;z-index:100}\n.',
    [1],
    'div-main-container{padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    '}\n.',
    [1],
    'div-buttons{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.',
    [1],
    'div-bar{box-sizing:border-box;margin-top:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd;margin-bottom:',
    [0, 32],
    ';margin-top:',
    [0, 32],
    '}\n',
  ],
  undefined,
  { path: './pages/device/toilet/index/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/toilet/index/index.wxml'] = [
    $gwx,
    './pages/device/toilet/index/index.wxml',
  ];
else
  __wxAppCode__['pages/device/toilet/index/index.wxml'] = $gwx(
    './pages/device/toilet/index/index.wxml'
  );
__wxAppCode__['pages/device/toilet/setting/setting.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    ';width:100% - ',
    [0, 80],
    '}\n',
  ],
  undefined,
  { path: './pages/device/toilet/setting/setting.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/toilet/setting/setting.wxml'] = [
    $gwx,
    './pages/device/toilet/setting/setting.wxml',
  ];
else
  __wxAppCode__['pages/device/toilet/setting/setting.wxml'] = $gwx(
    './pages/device/toilet/setting/setting.wxml'
  );
__wxAppCode__['pages/device/xmtoilet/customedit/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    '}\n.',
    [1],
    'title{font-size:',
    [0, 32],
    '}\n.',
    [1],
    'list{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding-left:',
    [0, 34],
    ';padding-right:',
    [0, 34],
    '}\n.',
    [1],
    'photo{height:',
    [0, 128],
    ';width:',
    [0, 128],
    '}\n.',
    [1],
    'title{color:#000;font-size:',
    [0, 36],
    ';font-weight:500;margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'line{background-color:#000;height:',
    [0, 2],
    ';margin-bottom:',
    [0, 64],
    ';margin-top:',
    [0, 16],
    ';opacity:.4;width:100%}\n.',
    [1],
    'title-step{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;width:100%}\n.',
    [1],
    'div-step{background-color:#fff;border-radius:',
    [0, 32],
    ';margin-top:',
    [0, 8],
    ';min-height:',
    [0, 100],
    ';padding:',
    [0, 8],
    ' ',
    [0, 24],
    ';width:100%}\n.',
    [1],
    'step-rect{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:',
    [0, 96],
    ';width:100%}\n.',
    [1],
    'step-photo{height:',
    [0, 48],
    ';width:',
    [0, 48],
    '}\n.',
    [1],
    'step-title{color:#000;font-size:',
    [0, 32],
    ';font-weight:500;margin-left:',
    [0, 16],
    ';opacity:.9}\n.',
    [1],
    'step-content{color:#000;font-size:',
    [0, 24],
    ';opacity:.6}\n.',
    [1],
    'step-arrow{height:',
    [0, 48],
    ';margin-left:',
    [0, 8],
    ';width:',
    [0, 24],
    '}\n.',
    [1],
    'step-line{background-color:#eaeafb;height:',
    [0, 2],
    ';width:100%}\n',
  ],
  undefined,
  { path: './pages/device/xmtoilet/customedit/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/xmtoilet/customedit/index.wxml'] = [
    $gwx,
    './pages/device/xmtoilet/customedit/index.wxml',
  ];
else
  __wxAppCode__['pages/device/xmtoilet/customedit/index.wxml'] = $gwx(
    './pages/device/xmtoilet/customedit/index.wxml'
  );
__wxAppCode__['pages/device/xmtoilet/customsetting/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'main{margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    '}\n.',
    [1],
    'title{font-size:',
    [0, 32],
    ';font-weight:500}\n',
  ],
  undefined,
  { path: './pages/device/xmtoilet/customsetting/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/xmtoilet/customsetting/index.wxml'] = [
    $gwx,
    './pages/device/xmtoilet/customsetting/index.wxml',
  ];
else
  __wxAppCode__['pages/device/xmtoilet/customsetting/index.wxml'] = $gwx(
    './pages/device/xmtoilet/customsetting/index.wxml'
  );
__wxAppCode__['pages/device/xmtoilet/demo/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-top{height:',
    [0, 744],
    ';position:relative;width:100vw;z-index:0}\n.',
    [1],
    'bg-image{position:absolute;width:100vw}\n.',
    [1],
    'div-main,.',
    [1],
    'div-main-container{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:100%;z-index:100}\n.',
    [1],
    'div-main-container{padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    '}\n.',
    [1],
    'div-buttons{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.',
    [1],
    'div-bar{box-sizing:border-box;margin-top:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd;margin-bottom:',
    [0, 32],
    ';margin-top:',
    [0, 32],
    '}\n.',
    [1],
    'div-action-top{background-color:#fff;border-radius:',
    [0, 32],
    ';margin-bottom:',
    [0, 30],
    ';padding-bottom:',
    [0, 48],
    ';padding-top:',
    [0, 48],
    '}\n.',
    [1],
    'div-action,.',
    [1],
    'div-action-top{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'div-action-custom{background:linear-gradient(107.43deg,#f0e6ff 4.68%,#c6b3ff 99.87%);border:',
    [0, 2],
    ' solid #fff;border-radius:',
    [0, 32],
    ' ',
    [0, 32],
    ' ',
    [0, 98],
    ' ',
    [0, 32],
    ';margin-bottom:',
    [0, 30],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    '}\n.',
    [1],
    'div-action-custom,.',
    [1],
    'div-title-custom{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-title-custom{box-sizing:border-box;-webkit-justify-content:center;justify-content:center;padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'title-custom{-webkit-align-items:center;align-items:center;color:#000;display:-webkit-flex;display:flex;font-size:',
    [0, 32],
    ';height:',
    [0, 80],
    '}\n.',
    [1],
    'title-line{background-color:#eef0f8;height:',
    [0, 1],
    ';width:100%}\n.',
    [1],
    'div-custom-first{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-bottom:',
    [0, 24],
    ';margin-top:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './pages/device/xmtoilet/demo/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/xmtoilet/demo/index.wxml'] = [
    $gwx,
    './pages/device/xmtoilet/demo/index.wxml',
  ];
else
  __wxAppCode__['pages/device/xmtoilet/demo/index.wxml'] = $gwx(
    './pages/device/xmtoilet/demo/index.wxml'
  );
__wxAppCode__['pages/device/xmtoilet/index/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-top{height:',
    [0, 744],
    ';position:relative;width:100vw;z-index:0}\n.',
    [1],
    'bg-image{position:absolute;width:100vw}\n.',
    [1],
    'div-main,.',
    [1],
    'div-main-container{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:100%;z-index:100}\n.',
    [1],
    'div-main-container{padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    '}\n.',
    [1],
    'div-buttons{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.',
    [1],
    'div-bar{box-sizing:border-box;margin-top:',
    [0, 32],
    ';width:100%}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;border-radius:',
    [0, 32],
    ';display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;color:#724ffd;margin-bottom:',
    [0, 32],
    ';margin-top:',
    [0, 32],
    '}\n.',
    [1],
    'div-action-top{background-color:#fff;border-radius:',
    [0, 32],
    ';margin-bottom:',
    [0, 30],
    ';padding-bottom:',
    [0, 48],
    ';padding-top:',
    [0, 48],
    '}\n.',
    [1],
    'div-action,.',
    [1],
    'div-action-top{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.',
    [1],
    'div-action-custom{background:linear-gradient(107.43deg,#f0e6ff 4.68%,#c6b3ff 99.87%);border:',
    [0, 2],
    ' solid #fff;border-radius:',
    [0, 32],
    ' ',
    [0, 32],
    ' ',
    [0, 98],
    ' ',
    [0, 32],
    ';margin-bottom:',
    [0, 30],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    '}\n.',
    [1],
    'div-action-custom,.',
    [1],
    'div-title-custom{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-title-custom{box-sizing:border-box;-webkit-justify-content:center;justify-content:center;padding-left:',
    [0, 40],
    ';padding-right:',
    [0, 40],
    ';width:100%}\n.',
    [1],
    'title-custom{-webkit-align-items:center;align-items:center;color:#000;display:-webkit-flex;display:flex;font-size:',
    [0, 32],
    ';height:',
    [0, 80],
    '}\n.',
    [1],
    'title-line{background-color:#eef0f8;height:',
    [0, 1],
    ';width:100%}\n.',
    [1],
    'div-custom-first{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin-bottom:',
    [0, 24],
    ';margin-top:',
    [0, 24],
    '}\n',
  ],
  undefined,
  { path: './pages/device/xmtoilet/index/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/xmtoilet/index/index.wxml'] = [
    $gwx,
    './pages/device/xmtoilet/index/index.wxml',
  ];
else
  __wxAppCode__['pages/device/xmtoilet/index/index.wxml'] = $gwx(
    './pages/device/xmtoilet/index/index.wxml'
  );
__wxAppCode__['pages/device/xmtoilet/nouse/index.wxss'] = setCssToHead(
  [
    'body{background-color:#fff}\n.',
    [1],
    'main-container{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;width:100%}\n.',
    [1],
    'swiper-block{background:#fff;height:',
    [0, 500],
    ';width:100%}\n.',
    [1],
    'swiper-item{-webkit-align-items:flex-start;align-items:flex-start;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:start;justify-content:start;overflow:unset;padding-bottom:',
    [0, 20],
    ';padding-top:',
    [0, 70],
    ';width:',
    [0, 550],
    '}\n.',
    [1],
    'slide-image{border-radius:',
    [0, 10],
    ';box-shadow:',
    [0, 10],
    ' 5px ',
    [0, 40],
    ' rgba(0,0,0,.5);height:',
    [0, 300],
    ';margin:',
    [0, 0],
    ' ',
    [0, 50],
    ';width:',
    [0, 450],
    ';z-index:1}\n.',
    [1],
    'active{-webkit-transform:scale(1.3);transform:scale(1.3);z-index:20}\n.',
    [1],
    'active,.',
    [1],
    'common{transition:all .5s ease-in 0s}\n.',
    [1],
    'common{-webkit-transform:scale(1);transform:scale(1);z-index:0}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/device/xmtoilet/nouse/index.wxss:1:1)',
  { path: './pages/device/xmtoilet/nouse/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/xmtoilet/nouse/index.wxml'] = [
    $gwx,
    './pages/device/xmtoilet/nouse/index.wxml',
  ];
else
  __wxAppCode__['pages/device/xmtoilet/nouse/index.wxml'] = $gwx(
    './pages/device/xmtoilet/nouse/index.wxml'
  );
__wxAppCode__['pages/device/xmtoilet/setting/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    ';width:100% - ',
    [0, 80],
    '}\n',
  ],
  undefined,
  { path: './pages/device/xmtoilet/setting/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/device/xmtoilet/setting/index.wxml'] = [
    $gwx,
    './pages/device/xmtoilet/setting/index.wxml',
  ];
else
  __wxAppCode__['pages/device/xmtoilet/setting/index.wxml'] = $gwx(
    './pages/device/xmtoilet/setting/index.wxml'
  );
__wxAppCode__['pages/factory/blescan/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-scan,.',
    [1],
    'main{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-scan{width:100%}\n',
  ],
  undefined,
  { path: './pages/factory/blescan/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/blescan/index.wxml'] = [$gwx, './pages/factory/blescan/index.wxml'];
else __wxAppCode__['pages/factory/blescan/index.wxml'] = $gwx('./pages/factory/blescan/index.wxml');
__wxAppCode__['pages/factory/category/index.wxss'] = setCssToHead(
  ['.', [1], 'page{background-color:#fff}\n'],
  undefined,
  { path: './pages/factory/category/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/category/index.wxml'] = [
    $gwx,
    './pages/factory/category/index.wxml',
  ];
else
  __wxAppCode__['pages/factory/category/index.wxml'] = $gwx('./pages/factory/category/index.wxml');
__wxAppCode__['pages/factory/index/index.wxss'] = setCssToHead(
  [
    'body{color:#333}\n.',
    [1],
    'devices_summary{font-size:16px;margin-top:30px;padding:10px}\n.',
    [1],
    'device_list{border:1px solid #eee;border-radius:5px;height:300px;margin:0 5px 50px;width:auto}\n.',
    [1],
    'device_item{border-bottom:1px solid #eee;color:#666;padding:10px}\n.',
    [1],
    'device_item_hover{background-color:rgba(0,0,0,.1)}\n.',
    [1],
    'connected_info{background-color:#f0f0f0;bottom:0;box-shadow:0 0 3px 0;font-size:14px;margin-bottom:env(safe-area-inset-bottom);min-height:100px;padding:10px 10px 20px;position:fixed;width:100%}\n.',
    [1],
    'connected_info .',
    [1],
    'operation{display:inline-block;position:absolute;right:30px}\n',
  ],
  'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/factory/index/index.wxss:1:1)',
  { path: './pages/factory/index/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/index/index.wxml'] = [$gwx, './pages/factory/index/index.wxml'];
else __wxAppCode__['pages/factory/index/index.wxml'] = $gwx('./pages/factory/index/index.wxml');
__wxAppCode__['pages/factory/main/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'page{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100vh;position:relative}\n.',
    [1],
    'title{margin-left:',
    [0, 50],
    ';margin-top:',
    [0, 20],
    '}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;border-radius:',
    [0, 32],
    ';color:#724ffd;margin:',
    [0, 32],
    ' ',
    [0, 50],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button-high,.',
    [1],
    'rect{border-radius:',
    [0, 32],
    '}\n.',
    [1],
    'rect{background-color:#fff;box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    ';width:100% - ',
    [0, 80],
    '}\n.',
    [1],
    'div-bottom{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;padding-left:',
    [0, 20],
    ';padding-right:',
    [0, 20],
    '}\n.',
    [1],
    'btn-back{background-color:#fff;border:1px solid #724ffd;border-radius:',
    [0, 32],
    ';color:#724ffd;-webkit-flex:1;flex:1;margin-right:',
    [0, 20],
    '}\n.',
    [1],
    'btn-back,.',
    [1],
    'btn-next{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'btn-next{background:#724ffd;border-radius:',
    [0, 32],
    ';color:#fff;-webkit-flex:3;flex:3;font-size:',
    [0, 36],
    '}\n',
  ],
  undefined,
  { path: './pages/factory/main/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/main/index.wxml'] = [$gwx, './pages/factory/main/index.wxml'];
else __wxAppCode__['pages/factory/main/index.wxml'] = $gwx('./pages/factory/main/index.wxml');
__wxAppCode__['pages/factory/nfc/nfc.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'page{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100vh;position:relative}\n.',
    [1],
    'button{background-color:#fff;border:1px solid #724ffd;border-radius:',
    [0, 32],
    ';color:#724ffd;margin:',
    [0, 32],
    ' ',
    [0, 50],
    '}\n.',
    [1],
    'button,.',
    [1],
    'button-high{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n.',
    [1],
    'button-high{background:#724ffd;color:#fff;font-size:',
    [0, 36],
    ';margin-top:',
    [0, 72],
    '}\n.',
    [1],
    'button-high,.',
    [1],
    'rect{border-radius:',
    [0, 32],
    '}\n.',
    [1],
    'rect{background-color:#fff;box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    ';width:100% - ',
    [0, 80],
    '}\n',
  ],
  undefined,
  { path: './pages/factory/nfc/nfc.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/nfc/nfc.wxml'] = [$gwx, './pages/factory/nfc/nfc.wxml'];
else __wxAppCode__['pages/factory/nfc/nfc.wxml'] = $gwx('./pages/factory/nfc/nfc.wxml');
__wxAppCode__['pages/factory/onlynfc/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'page{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100vh;position:relative}\n.',
    [1],
    'title{margin-left:',
    [0, 50],
    ';margin-top:',
    [0, 40],
    '}\n.',
    [1],
    'rect{background-color:#fff;border-radius:',
    [0, 32],
    ';box-sizing:border-box;margin-left:',
    [0, 40],
    ';margin-right:',
    [0, 40],
    ';padding-bottom:',
    [0, 8],
    ';padding-top:',
    [0, 8],
    ';width:100% - ',
    [0, 80],
    '}\n.',
    [1],
    'big-title{display:block;font-size:',
    [0, 40],
    ';font-weight:500;margin-top:',
    [0, 70],
    ';text-align:center;width:100%}\n.',
    [1],
    'img-box{background-color:#fff;border-radius:',
    [0, 18],
    ';margin-top:',
    [0, 130],
    '}\n.',
    [1],
    'write-nfc-img{display:block;height:auto;width:100%}\n.',
    [1],
    'div-bottom{-webkit-flex-direction:row;flex-direction:row;padding-left:',
    [0, 20],
    ';padding-right:',
    [0, 20],
    '}\n.',
    [1],
    'btn-next,.',
    [1],
    'div-bottom{display:-webkit-flex;display:flex}\n.',
    [1],
    'btn-next{-webkit-align-items:center;align-items:center;background:#724ffd;border-radius:',
    [0, 32],
    ';color:#fff;-webkit-flex:3;flex:3;font-size:',
    [0, 36],
    ';height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center}\n',
  ],
  undefined,
  { path: './pages/factory/onlynfc/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/onlynfc/index.wxml'] = [$gwx, './pages/factory/onlynfc/index.wxml'];
else __wxAppCode__['pages/factory/onlynfc/index.wxml'] = $gwx('./pages/factory/onlynfc/index.wxml');
__wxAppCode__['pages/factory/productlist/index.wxss'] = setCssToHead(
  ['.', [1], 'page{background-color:#fff}\n'],
  undefined,
  { path: './pages/factory/productlist/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/productlist/index.wxml'] = [
    $gwx,
    './pages/factory/productlist/index.wxml',
  ];
else
  __wxAppCode__['pages/factory/productlist/index.wxml'] = $gwx(
    './pages/factory/productlist/index.wxml'
  );
__wxAppCode__['pages/factory/scan/scan.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-scan,.',
    [1],
    'main{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-scan{width:100%}\n',
  ],
  undefined,
  { path: './pages/factory/scan/scan.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/factory/scan/scan.wxml'] = [$gwx, './pages/factory/scan/scan.wxml'];
else __wxAppCode__['pages/factory/scan/scan.wxml'] = $gwx('./pages/factory/scan/scan.wxml');
__wxAppCode__['pages/scan/scan.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'div-scan,.',
    [1],
    'main{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.',
    [1],
    'div-scan{width:100%}\n',
  ],
  undefined,
  { path: './pages/scan/scan.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['pages/scan/scan.wxml'] = [$gwx, './pages/scan/scan.wxml'];
else __wxAppCode__['pages/scan/scan.wxml'] = $gwx('./pages/scan/scan.wxml');
__wxAppCode__['utils/mock/panel/index.wxss'] = setCssToHead(
  [
    '.',
    [1],
    'mock-ball{-webkit-align-items:center;align-items:center;background:rgba(114,79,253,.92);border-radius:50%;box-shadow:0 ',
    [0, 4],
    ' ',
    [0, 16],
    ' rgba(0,0,0,.25);display:-webkit-flex;display:flex;height:',
    [0, 96],
    ';-webkit-justify-content:center;justify-content:center;position:fixed;width:',
    [0, 96],
    ';z-index:100001}\n.',
    [1],
    'mock-ball-text{color:#fff;font-size:',
    [0, 20],
    ';font-weight:600;letter-spacing:',
    [0, 1],
    '}\n.',
    [1],
    'mock-mask{-webkit-align-items:flex-end;align-items:flex-end;background:rgba(0,0,0,.45);bottom:0;left:0;position:fixed;right:0;top:0;z-index:100000}\n.',
    [1],
    'mock-mask,.',
    [1],
    'mock-sheet{display:-webkit-flex;display:flex}\n.',
    [1],
    'mock-sheet{background:#fff;border-radius:',
    [0, 24],
    ' ',
    [0, 24],
    ' 0 0;-webkit-flex-direction:column;flex-direction:column;max-height:78vh;width:100%}\n.',
    [1],
    'mock-head{-webkit-align-items:center;align-items:center;border-bottom:',
    [0, 1],
    ' solid #eef0f8;display:-webkit-flex;display:flex;padding:',
    [0, 24],
    ' ',
    [0, 32],
    '}\n.',
    [1],
    'mock-title{color:#1a1a1a;font-size:',
    [0, 30],
    ';font-weight:600}\n.',
    [1],
    'mock-reason{color:#9aa0b4;-webkit-flex:1;flex:1;font-size:',
    [0, 22],
    ';margin-left:',
    [0, 16],
    '}\n.',
    [1],
    'mock-close{color:#724ffd;font-size:',
    [0, 26],
    ';padding:',
    [0, 8],
    ' ',
    [0, 12],
    '}\n.',
    [1],
    'mock-body{-webkit-flex:1;flex:1;min-height:0;padding:0 ',
    [0, 32],
    '}\n.',
    [1],
    'mock-section{border-bottom:',
    [0, 1],
    ' solid #f4f5fa;padding:',
    [0, 24],
    ' 0}\n.',
    [1],
    'mock-section-title{color:#333;font-size:',
    [0, 26],
    ';font-weight:600;margin-bottom:',
    [0, 16],
    '}\n.',
    [1],
    'mock-step-note{color:#724ffd;font-size:',
    [0, 24],
    ';margin-bottom:',
    [0, 16],
    '}\n.',
    [1],
    'mock-row{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.',
    [1],
    'mock-row-wrap{-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.',
    [1],
    'mock-row .',
    [1],
    'mock-btn{margin-right:',
    [0, 12],
    '}\n.',
    [1],
    'mock-row .',
    [1],
    'mock-btn:last-child{margin-right:0}\n.',
    [1],
    'mock-field{margin-bottom:',
    [0, 24],
    '}\n.',
    [1],
    'mock-label{color:#555;display:block;font-size:',
    [0, 24],
    ';margin-bottom:',
    [0, 12],
    '}\n.',
    [1],
    'mock-hint{color:#9aa0b4;display:block;font-size:',
    [0, 20],
    ';line-height:1.5;margin-top:',
    [0, 8],
    '}\n.',
    [1],
    'mock-btn{background:#eef0f8;border-radius:',
    [0, 12],
    ';color:#333;-webkit-flex:1;flex:1;font-size:',
    [0, 24],
    ';padding:',
    [0, 16],
    ' 0;text-align:center}\n.',
    [1],
    'mock-btn-primary{background:#724ffd;color:#fff}\n.',
    [1],
    'mock-btn-danger{background:#fff0f0;color:#e44848}\n.',
    [1],
    'mock-chip{background:#f4f5fa;border-radius:',
    [0, 32],
    ';color:#555;font-size:',
    [0, 22],
    ';margin-bottom:',
    [0, 12],
    ';margin-right:',
    [0, 12],
    ';padding:',
    [0, 10],
    ' ',
    [0, 20],
    '}\n.',
    [1],
    'mock-chip.',
    [1],
    'on{background:#724ffd;color:#fff}\n.',
    [1],
    'mock-hex{background:#f8f9fc;border-radius:',
    [0, 12],
    ';color:#555;display:block;font-family:monospace;font-size:',
    [0, 20],
    ';line-height:1.6;padding:',
    [0, 16],
    ';word-break:break-all}\n',
  ],
  undefined,
  { path: './utils/mock/panel/index.wxss' }
);
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['utils/mock/panel/index.wxml'] = [$gwx, './utils/mock/panel/index.wxml'];
else __wxAppCode__['utils/mock/panel/index.wxml'] = $gwx('./utils/mock/panel/index.wxml');
__mainPageFrameReady__();
var __pageFrameEndTime__ = Date.now();
