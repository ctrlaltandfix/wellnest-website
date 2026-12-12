var ll = { exports: {} }, pn = {}, dl = { exports: {} }, me = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ap;
function Jv() {
  if (Ap) return me;
  Ap = 1;
  var t = Symbol.for("react.element"), a = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), p = Symbol.for("react.provider"), u = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), h = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), w = Symbol.iterator;
  function x(k) {
    return k === null || typeof k != "object" ? null : (k = w && k[w] || k["@@iterator"], typeof k == "function" ? k : null);
  }
  var C = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, z = {};
  function M(k, R, se) {
    this.props = k, this.context = R, this.refs = z, this.updater = se || C;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(k, R) {
    if (typeof k != "object" && typeof k != "function" && k != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, k, R, "setState");
  }, M.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function L() {
  }
  L.prototype = M.prototype;
  function K(k, R, se) {
    this.props = k, this.context = R, this.refs = z, this.updater = se || C;
  }
  var U = K.prototype = new L();
  U.constructor = K, P(U, M.prototype), U.isPureReactComponent = !0;
  var $ = Array.isArray, X = Object.prototype.hasOwnProperty, ne = { current: null }, J = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(k, R, se) {
    var de, fe = {}, ge = null, Se = null;
    if (R != null) for (de in R.ref !== void 0 && (Se = R.ref), R.key !== void 0 && (ge = "" + R.key), R) X.call(R, de) && !J.hasOwnProperty(de) && (fe[de] = R[de]);
    var ye = arguments.length - 2;
    if (ye === 1) fe.children = se;
    else if (1 < ye) {
      for (var je = Array(ye), pr = 0; pr < ye; pr++) je[pr] = arguments[pr + 2];
      fe.children = je;
    }
    if (k && k.defaultProps) for (de in ye = k.defaultProps, ye) fe[de] === void 0 && (fe[de] = ye[de]);
    return { $$typeof: t, type: k, key: ge, ref: Se, props: fe, _owner: ne.current };
  }
  function Y(k, R) {
    return { $$typeof: t, type: k.type, key: R, ref: k.ref, props: k.props, _owner: k._owner };
  }
  function B(k) {
    return typeof k == "object" && k !== null && k.$$typeof === t;
  }
  function ue(k) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(se) {
      return R[se];
    });
  }
  var ie = /\/+/g;
  function pe(k, R) {
    return typeof k == "object" && k !== null && k.key != null ? ue("" + k.key) : R.toString(36);
  }
  function oe(k, R, se, de, fe) {
    var ge = typeof k;
    (ge === "undefined" || ge === "boolean") && (k = null);
    var Se = !1;
    if (k === null) Se = !0;
    else switch (ge) {
      case "string":
      case "number":
        Se = !0;
        break;
      case "object":
        switch (k.$$typeof) {
          case t:
          case a:
            Se = !0;
        }
    }
    if (Se) return Se = k, fe = fe(Se), k = de === "" ? "." + pe(Se, 0) : de, $(fe) ? (se = "", k != null && (se = k.replace(ie, "$&/") + "/"), oe(fe, R, se, "", function(pr) {
      return pr;
    })) : fe != null && (B(fe) && (fe = Y(fe, se + (!fe.key || Se && Se.key === fe.key ? "" : ("" + fe.key).replace(ie, "$&/") + "/") + k)), R.push(fe)), 1;
    if (Se = 0, de = de === "" ? "." : de + ":", $(k)) for (var ye = 0; ye < k.length; ye++) {
      ge = k[ye];
      var je = de + pe(ge, ye);
      Se += oe(ge, R, se, je, fe);
    }
    else if (je = x(k), typeof je == "function") for (k = je.call(k), ye = 0; !(ge = k.next()).done; ) ge = ge.value, je = de + pe(ge, ye++), Se += oe(ge, R, se, je, fe);
    else if (ge === "object") throw R = String(k), Error("Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead.");
    return Se;
  }
  function Pe(k, R, se) {
    if (k == null) return k;
    var de = [], fe = 0;
    return oe(k, de, "", "", function(ge) {
      return R.call(se, ge, fe++);
    }), de;
  }
  function ce(k) {
    if (k._status === -1) {
      var R = k._result;
      R = R(), R.then(function(se) {
        (k._status === 0 || k._status === -1) && (k._status = 1, k._result = se);
      }, function(se) {
        (k._status === 0 || k._status === -1) && (k._status = 2, k._result = se);
      }), k._status === -1 && (k._status = 0, k._result = R);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var be = { current: null }, W = { transition: null }, N = { ReactCurrentDispatcher: be, ReactCurrentBatchConfig: W, ReactCurrentOwner: ne };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return me.Children = { map: Pe, forEach: function(k, R, se) {
    Pe(k, function() {
      R.apply(this, arguments);
    }, se);
  }, count: function(k) {
    var R = 0;
    return Pe(k, function() {
      R++;
    }), R;
  }, toArray: function(k) {
    return Pe(k, function(R) {
      return R;
    }) || [];
  }, only: function(k) {
    if (!B(k)) throw Error("React.Children.only expected to receive a single React element child.");
    return k;
  } }, me.Component = M, me.Fragment = o, me.Profiler = d, me.PureComponent = K, me.StrictMode = i, me.Suspense = g, me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = N, me.act = D, me.cloneElement = function(k, R, se) {
    if (k == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + k + ".");
    var de = P({}, k.props), fe = k.key, ge = k.ref, Se = k._owner;
    if (R != null) {
      if (R.ref !== void 0 && (ge = R.ref, Se = ne.current), R.key !== void 0 && (fe = "" + R.key), k.type && k.type.defaultProps) var ye = k.type.defaultProps;
      for (je in R) X.call(R, je) && !J.hasOwnProperty(je) && (de[je] = R[je] === void 0 && ye !== void 0 ? ye[je] : R[je]);
    }
    var je = arguments.length - 2;
    if (je === 1) de.children = se;
    else if (1 < je) {
      ye = Array(je);
      for (var pr = 0; pr < je; pr++) ye[pr] = arguments[pr + 2];
      de.children = ye;
    }
    return { $$typeof: t, type: k.type, key: fe, ref: ge, props: de, _owner: Se };
  }, me.createContext = function(k) {
    return k = { $$typeof: u, _currentValue: k, _currentValue2: k, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, k.Provider = { $$typeof: p, _context: k }, k.Consumer = k;
  }, me.createElement = V, me.createFactory = function(k) {
    var R = V.bind(null, k);
    return R.type = k, R;
  }, me.createRef = function() {
    return { current: null };
  }, me.forwardRef = function(k) {
    return { $$typeof: f, render: k };
  }, me.isValidElement = B, me.lazy = function(k) {
    return { $$typeof: y, _payload: { _status: -1, _result: k }, _init: ce };
  }, me.memo = function(k, R) {
    return { $$typeof: h, type: k, compare: R === void 0 ? null : R };
  }, me.startTransition = function(k) {
    var R = W.transition;
    W.transition = {};
    try {
      k();
    } finally {
      W.transition = R;
    }
  }, me.unstable_act = D, me.useCallback = function(k, R) {
    return be.current.useCallback(k, R);
  }, me.useContext = function(k) {
    return be.current.useContext(k);
  }, me.useDebugValue = function() {
  }, me.useDeferredValue = function(k) {
    return be.current.useDeferredValue(k);
  }, me.useEffect = function(k, R) {
    return be.current.useEffect(k, R);
  }, me.useId = function() {
    return be.current.useId();
  }, me.useImperativeHandle = function(k, R, se) {
    return be.current.useImperativeHandle(k, R, se);
  }, me.useInsertionEffect = function(k, R) {
    return be.current.useInsertionEffect(k, R);
  }, me.useLayoutEffect = function(k, R) {
    return be.current.useLayoutEffect(k, R);
  }, me.useMemo = function(k, R) {
    return be.current.useMemo(k, R);
  }, me.useReducer = function(k, R, se) {
    return be.current.useReducer(k, R, se);
  }, me.useRef = function(k) {
    return be.current.useRef(k);
  }, me.useState = function(k) {
    return be.current.useState(k);
  }, me.useSyncExternalStore = function(k, R, se) {
    return be.current.useSyncExternalStore(k, R, se);
  }, me.useTransition = function() {
    return be.current.useTransition();
  }, me.version = "18.3.1", me;
}
var Dp;
function sd() {
  return Dp || (Dp = 1, dl.exports = Jv()), dl.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lp;
function ey() {
  if (Lp) return pn;
  Lp = 1;
  var t = sd(), a = Symbol.for("react.element"), o = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, d = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(f, g, h) {
    var y, w = {}, x = null, C = null;
    h !== void 0 && (x = "" + h), g.key !== void 0 && (x = "" + g.key), g.ref !== void 0 && (C = g.ref);
    for (y in g) i.call(g, y) && !p.hasOwnProperty(y) && (w[y] = g[y]);
    if (f && f.defaultProps) for (y in g = f.defaultProps, g) w[y] === void 0 && (w[y] = g[y]);
    return { $$typeof: a, type: f, key: x, ref: C, props: w, _owner: d.current };
  }
  return pn.Fragment = o, pn.jsx = u, pn.jsxs = u, pn;
}
var Vp;
function ry() {
  return Vp || (Vp = 1, ll.exports = ey()), ll.exports;
}
var v = ry(), Fo = {}, cl = { exports: {} }, cr = {}, ul = { exports: {} }, pl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ip;
function ty() {
  return Ip || (Ip = 1, (function(t) {
    function a(W, N) {
      var D = W.length;
      W.push(N);
      e: for (; 0 < D; ) {
        var k = D - 1 >>> 1, R = W[k];
        if (0 < d(R, N)) W[k] = N, W[D] = R, D = k;
        else break e;
      }
    }
    function o(W) {
      return W.length === 0 ? null : W[0];
    }
    function i(W) {
      if (W.length === 0) return null;
      var N = W[0], D = W.pop();
      if (D !== N) {
        W[0] = D;
        e: for (var k = 0, R = W.length, se = R >>> 1; k < se; ) {
          var de = 2 * (k + 1) - 1, fe = W[de], ge = de + 1, Se = W[ge];
          if (0 > d(fe, D)) ge < R && 0 > d(Se, fe) ? (W[k] = Se, W[ge] = D, k = ge) : (W[k] = fe, W[de] = D, k = de);
          else if (ge < R && 0 > d(Se, D)) W[k] = Se, W[ge] = D, k = ge;
          else break e;
        }
      }
      return N;
    }
    function d(W, N) {
      var D = W.sortIndex - N.sortIndex;
      return D !== 0 ? D : W.id - N.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      t.unstable_now = function() {
        return p.now();
      };
    } else {
      var u = Date, f = u.now();
      t.unstable_now = function() {
        return u.now() - f;
      };
    }
    var g = [], h = [], y = 1, w = null, x = 3, C = !1, P = !1, z = !1, M = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, K = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(W) {
      for (var N = o(h); N !== null; ) {
        if (N.callback === null) i(h);
        else if (N.startTime <= W) i(h), N.sortIndex = N.expirationTime, a(g, N);
        else break;
        N = o(h);
      }
    }
    function $(W) {
      if (z = !1, U(W), !P) if (o(g) !== null) P = !0, ce(X);
      else {
        var N = o(h);
        N !== null && be($, N.startTime - W);
      }
    }
    function X(W, N) {
      P = !1, z && (z = !1, L(V), V = -1), C = !0;
      var D = x;
      try {
        for (U(N), w = o(g); w !== null && (!(w.expirationTime > N) || W && !ue()); ) {
          var k = w.callback;
          if (typeof k == "function") {
            w.callback = null, x = w.priorityLevel;
            var R = k(w.expirationTime <= N);
            N = t.unstable_now(), typeof R == "function" ? w.callback = R : w === o(g) && i(g), U(N);
          } else i(g);
          w = o(g);
        }
        if (w !== null) var se = !0;
        else {
          var de = o(h);
          de !== null && be($, de.startTime - N), se = !1;
        }
        return se;
      } finally {
        w = null, x = D, C = !1;
      }
    }
    var ne = !1, J = null, V = -1, Y = 5, B = -1;
    function ue() {
      return !(t.unstable_now() - B < Y);
    }
    function ie() {
      if (J !== null) {
        var W = t.unstable_now();
        B = W;
        var N = !0;
        try {
          N = J(!0, W);
        } finally {
          N ? pe() : (ne = !1, J = null);
        }
      } else ne = !1;
    }
    var pe;
    if (typeof K == "function") pe = function() {
      K(ie);
    };
    else if (typeof MessageChannel < "u") {
      var oe = new MessageChannel(), Pe = oe.port2;
      oe.port1.onmessage = ie, pe = function() {
        Pe.postMessage(null);
      };
    } else pe = function() {
      M(ie, 0);
    };
    function ce(W) {
      J = W, ne || (ne = !0, pe());
    }
    function be(W, N) {
      V = M(function() {
        W(t.unstable_now());
      }, N);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, t.unstable_continueExecution = function() {
      P || C || (P = !0, ce(X));
    }, t.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Y = 0 < W ? Math.floor(1e3 / W) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, t.unstable_getFirstCallbackNode = function() {
      return o(g);
    }, t.unstable_next = function(W) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var N = 3;
          break;
        default:
          N = x;
      }
      var D = x;
      x = N;
      try {
        return W();
      } finally {
        x = D;
      }
    }, t.unstable_pauseExecution = function() {
    }, t.unstable_requestPaint = function() {
    }, t.unstable_runWithPriority = function(W, N) {
      switch (W) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          W = 3;
      }
      var D = x;
      x = W;
      try {
        return N();
      } finally {
        x = D;
      }
    }, t.unstable_scheduleCallback = function(W, N, D) {
      var k = t.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? k + D : k) : D = k, W) {
        case 1:
          var R = -1;
          break;
        case 2:
          R = 250;
          break;
        case 5:
          R = 1073741823;
          break;
        case 4:
          R = 1e4;
          break;
        default:
          R = 5e3;
      }
      return R = D + R, W = { id: y++, callback: N, priorityLevel: W, startTime: D, expirationTime: R, sortIndex: -1 }, D > k ? (W.sortIndex = D, a(h, W), o(g) === null && W === o(h) && (z ? (L(V), V = -1) : z = !0, be($, D - k))) : (W.sortIndex = R, a(g, W), P || C || (P = !0, ce(X))), W;
    }, t.unstable_shouldYield = ue, t.unstable_wrapCallback = function(W) {
      var N = x;
      return function() {
        var D = x;
        x = N;
        try {
          return W.apply(this, arguments);
        } finally {
          x = D;
        }
      };
    };
  })(pl)), pl;
}
var Fp;
function ay() {
  return Fp || (Fp = 1, ul.exports = ty()), ul.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Op;
function ny() {
  if (Op) return cr;
  Op = 1;
  var t = sd(), a = ay();
  function o(e) {
    for (var r = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) r += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var i = /* @__PURE__ */ new Set(), d = {};
  function p(e, r) {
    u(e, r), u(e + "Capture", r);
  }
  function u(e, r) {
    for (d[e] = r, e = 0; e < r.length; e++) i.add(r[e]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, h = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, w = {};
  function x(e) {
    return g.call(w, e) ? !0 : g.call(y, e) ? !1 : h.test(e) ? w[e] = !0 : (y[e] = !0, !1);
  }
  function C(e, r, n, s) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof r) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return s ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function P(e, r, n, s) {
    if (r === null || typeof r > "u" || C(e, r, n, s)) return !0;
    if (s) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !r;
      case 4:
        return r === !1;
      case 5:
        return isNaN(r);
      case 6:
        return isNaN(r) || 1 > r;
    }
    return !1;
  }
  function z(e, r, n, s, l, c, m) {
    this.acceptsBooleans = r === 2 || r === 3 || r === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = r, this.sanitizeURL = c, this.removeEmptyString = m;
  }
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    M[e] = new z(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var r = e[0];
    M[r] = new z(r, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    M[e] = new z(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    M[e] = new z(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    M[e] = new z(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    M[e] = new z(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    M[e] = new z(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    M[e] = new z(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    M[e] = new z(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var L = /[\-:]([a-z])/g;
  function K(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var r = e.replace(
      L,
      K
    );
    M[r] = new z(r, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var r = e.replace(L, K);
    M[r] = new z(r, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var r = e.replace(L, K);
    M[r] = new z(r, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    M[e] = new z(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new z("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    M[e] = new z(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function U(e, r, n, s) {
    var l = M.hasOwnProperty(r) ? M[r] : null;
    (l !== null ? l.type !== 0 : s || !(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N") && (P(r, n, l, s) && (n = null), s || l === null ? x(r) && (n === null ? e.removeAttribute(r) : e.setAttribute(r, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (r = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(r) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, r, n) : e.setAttribute(r, n))));
  }
  var $ = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, X = Symbol.for("react.element"), ne = Symbol.for("react.portal"), J = Symbol.for("react.fragment"), V = Symbol.for("react.strict_mode"), Y = Symbol.for("react.profiler"), B = Symbol.for("react.provider"), ue = Symbol.for("react.context"), ie = Symbol.for("react.forward_ref"), pe = Symbol.for("react.suspense"), oe = Symbol.for("react.suspense_list"), Pe = Symbol.for("react.memo"), ce = Symbol.for("react.lazy"), be = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function N(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var D = Object.assign, k;
  function R(e) {
    if (k === void 0) try {
      throw Error();
    } catch (n) {
      var r = n.stack.trim().match(/\n( *(at )?)/);
      k = r && r[1] || "";
    }
    return `
` + k + e;
  }
  var se = !1;
  function de(e, r) {
    if (!e || se) return "";
    se = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (r) if (r = function() {
        throw Error();
      }, Object.defineProperty(r.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(r, []);
        } catch (j) {
          var s = j;
        }
        Reflect.construct(e, [], r);
      } else {
        try {
          r.call();
        } catch (j) {
          s = j;
        }
        e.call(r.prototype);
      }
      else {
        try {
          throw Error();
        } catch (j) {
          s = j;
        }
        e();
      }
    } catch (j) {
      if (j && s && typeof j.stack == "string") {
        for (var l = j.stack.split(`
`), c = s.stack.split(`
`), m = l.length - 1, b = c.length - 1; 1 <= m && 0 <= b && l[m] !== c[b]; ) b--;
        for (; 1 <= m && 0 <= b; m--, b--) if (l[m] !== c[b]) {
          if (m !== 1 || b !== 1)
            do
              if (m--, b--, 0 > b || l[m] !== c[b]) {
                var _ = `
` + l[m].replace(" at new ", " at ");
                return e.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", e.displayName)), _;
              }
            while (1 <= m && 0 <= b);
          break;
        }
      }
    } finally {
      se = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? R(e) : "";
  }
  function fe(e) {
    switch (e.tag) {
      case 5:
        return R(e.type);
      case 16:
        return R("Lazy");
      case 13:
        return R("Suspense");
      case 19:
        return R("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = de(e.type, !1), e;
      case 11:
        return e = de(e.type.render, !1), e;
      case 1:
        return e = de(e.type, !0), e;
      default:
        return "";
    }
  }
  function ge(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case J:
        return "Fragment";
      case ne:
        return "Portal";
      case Y:
        return "Profiler";
      case V:
        return "StrictMode";
      case pe:
        return "Suspense";
      case oe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ue:
        return (e.displayName || "Context") + ".Consumer";
      case B:
        return (e._context.displayName || "Context") + ".Provider";
      case ie:
        var r = e.render;
        return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Pe:
        return r = e.displayName || null, r !== null ? r : ge(e.type) || "Memo";
      case ce:
        r = e._payload, e = e._init;
        try {
          return ge(e(r));
        } catch {
        }
    }
    return null;
  }
  function Se(e) {
    var r = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (r.displayName || "Context") + ".Consumer";
      case 10:
        return (r._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = r.render, e = e.displayName || e.name || "", r.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return r;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ge(r);
      case 8:
        return r === V ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof r == "function") return r.displayName || r.name || null;
        if (typeof r == "string") return r;
    }
    return null;
  }
  function ye(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function je(e) {
    var r = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function pr(e) {
    var r = je(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, r), s = "" + e[r];
    if (!e.hasOwnProperty(r) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, c = n.set;
      return Object.defineProperty(e, r, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(m) {
        s = "" + m, c.call(this, m);
      } }), Object.defineProperty(e, r, { enumerable: n.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(m) {
        s = "" + m;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[r];
      } };
    }
  }
  function Pn(e) {
    e._valueTracker || (e._valueTracker = pr(e));
  }
  function Od(e) {
    if (!e) return !1;
    var r = e._valueTracker;
    if (!r) return !0;
    var n = r.getValue(), s = "";
    return e && (s = je(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== n ? (r.setValue(e), !0) : !1;
  }
  function jn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function gs(e, r) {
    var n = r.checked;
    return D({}, r, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Bd(e, r) {
    var n = r.defaultValue == null ? "" : r.defaultValue, s = r.checked != null ? r.checked : r.defaultChecked;
    n = ye(r.value != null ? r.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null };
  }
  function $d(e, r) {
    r = r.checked, r != null && U(e, "checked", r, !1);
  }
  function hs(e, r) {
    $d(e, r);
    var n = ye(r.value), s = r.type;
    if (n != null) s === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    r.hasOwnProperty("value") ? vs(e, r.type, n) : r.hasOwnProperty("defaultValue") && vs(e, r.type, ye(r.defaultValue)), r.checked == null && r.defaultChecked != null && (e.defaultChecked = !!r.defaultChecked);
  }
  function Ud(e, r, n) {
    if (r.hasOwnProperty("value") || r.hasOwnProperty("defaultValue")) {
      var s = r.type;
      if (!(s !== "submit" && s !== "reset" || r.value !== void 0 && r.value !== null)) return;
      r = "" + e._wrapperState.initialValue, n || r === e.value || (e.value = r), e.defaultValue = r;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function vs(e, r, n) {
    (r !== "number" || jn(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Ta = Array.isArray;
  function Kt(e, r, n, s) {
    if (e = e.options, r) {
      r = {};
      for (var l = 0; l < n.length; l++) r["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = r.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && s && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ye(n), r = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, s && (e[l].defaultSelected = !0);
          return;
        }
        r !== null || e[l].disabled || (r = e[l]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function ys(e, r) {
    if (r.dangerouslySetInnerHTML != null) throw Error(o(91));
    return D({}, r, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Wd(e, r) {
    var n = r.value;
    if (n == null) {
      if (n = r.children, r = r.defaultValue, n != null) {
        if (r != null) throw Error(o(92));
        if (Ta(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        r = n;
      }
      r == null && (r = ""), n = r;
    }
    e._wrapperState = { initialValue: ye(n) };
  }
  function Hd(e, r) {
    var n = ye(r.value), s = ye(r.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), r.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), s != null && (e.defaultValue = "" + s);
  }
  function Kd(e) {
    var r = e.textContent;
    r === e._wrapperState.initialValue && r !== "" && r !== null && (e.value = r);
  }
  function Yd(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ws(e, r) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Yd(r) : e === "http://www.w3.org/2000/svg" && r === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Mn, Gd = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(r, n, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(r, n, s, l);
      });
    } : e;
  })(function(e, r) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = r;
    else {
      for (Mn = Mn || document.createElement("div"), Mn.innerHTML = "<svg>" + r.valueOf().toString() + "</svg>", r = Mn.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; r.firstChild; ) e.appendChild(r.firstChild);
    }
  });
  function Ea(e, r) {
    if (r) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = r;
        return;
      }
    }
    e.textContent = r;
  }
  var Pa = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, ah = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Pa).forEach(function(e) {
    ah.forEach(function(r) {
      r = r + e.charAt(0).toUpperCase() + e.substring(1), Pa[r] = Pa[e];
    });
  });
  function Xd(e, r, n) {
    return r == null || typeof r == "boolean" || r === "" ? "" : n || typeof r != "number" || r === 0 || Pa.hasOwnProperty(e) && Pa[e] ? ("" + r).trim() : r + "px";
  }
  function Qd(e, r) {
    e = e.style;
    for (var n in r) if (r.hasOwnProperty(n)) {
      var s = n.indexOf("--") === 0, l = Xd(n, r[n], s);
      n === "float" && (n = "cssFloat"), s ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var nh = D({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function xs(e, r) {
    if (r) {
      if (nh[e] && (r.children != null || r.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (r.dangerouslySetInnerHTML != null) {
        if (r.children != null) throw Error(o(60));
        if (typeof r.dangerouslySetInnerHTML != "object" || !("__html" in r.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (r.style != null && typeof r.style != "object") throw Error(o(62));
    }
  }
  function bs(e, r) {
    if (e.indexOf("-") === -1) return typeof r.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var _s = null;
  function ks(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ss = null, Yt = null, Gt = null;
  function qd(e) {
    if (e = Qa(e)) {
      if (typeof Ss != "function") throw Error(o(280));
      var r = e.stateNode;
      r && (r = Jn(r), Ss(e.stateNode, e.type, r));
    }
  }
  function Zd(e) {
    Yt ? Gt ? Gt.push(e) : Gt = [e] : Yt = e;
  }
  function Jd() {
    if (Yt) {
      var e = Yt, r = Gt;
      if (Gt = Yt = null, qd(e), r) for (e = 0; e < r.length; e++) qd(r[e]);
    }
  }
  function ec(e, r) {
    return e(r);
  }
  function rc() {
  }
  var Cs = !1;
  function tc(e, r, n) {
    if (Cs) return e(r, n);
    Cs = !0;
    try {
      return ec(e, r, n);
    } finally {
      Cs = !1, (Yt !== null || Gt !== null) && (rc(), Jd());
    }
  }
  function ja(e, r) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Jn(n);
    if (s === null) return null;
    n = s[r];
    e: switch (r) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (s = !s.disabled) || (e = e.type, s = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !s;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(o(231, r, typeof n));
    return n;
  }
  var Ts = !1;
  if (f) try {
    var Ma = {};
    Object.defineProperty(Ma, "passive", { get: function() {
      Ts = !0;
    } }), window.addEventListener("test", Ma, Ma), window.removeEventListener("test", Ma, Ma);
  } catch {
    Ts = !1;
  }
  function oh(e, r, n, s, l, c, m, b, _) {
    var j = Array.prototype.slice.call(arguments, 3);
    try {
      r.apply(n, j);
    } catch (F) {
      this.onError(F);
    }
  }
  var za = !1, zn = null, Nn = !1, Es = null, sh = { onError: function(e) {
    za = !0, zn = e;
  } };
  function ih(e, r, n, s, l, c, m, b, _) {
    za = !1, zn = null, oh.apply(sh, arguments);
  }
  function lh(e, r, n, s, l, c, m, b, _) {
    if (ih.apply(this, arguments), za) {
      if (za) {
        var j = zn;
        za = !1, zn = null;
      } else throw Error(o(198));
      Nn || (Nn = !0, Es = j);
    }
  }
  function Tt(e) {
    var r = e, n = e;
    if (e.alternate) for (; r.return; ) r = r.return;
    else {
      e = r;
      do
        r = e, (r.flags & 4098) !== 0 && (n = r.return), e = r.return;
      while (e);
    }
    return r.tag === 3 ? n : null;
  }
  function ac(e) {
    if (e.tag === 13) {
      var r = e.memoizedState;
      if (r === null && (e = e.alternate, e !== null && (r = e.memoizedState)), r !== null) return r.dehydrated;
    }
    return null;
  }
  function nc(e) {
    if (Tt(e) !== e) throw Error(o(188));
  }
  function dh(e) {
    var r = e.alternate;
    if (!r) {
      if (r = Tt(e), r === null) throw Error(o(188));
      return r !== e ? null : e;
    }
    for (var n = e, s = r; ; ) {
      var l = n.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (s = l.return, s !== null) {
          n = s;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === n) return nc(l), e;
          if (c === s) return nc(l), r;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = c;
      else {
        for (var m = !1, b = l.child; b; ) {
          if (b === n) {
            m = !0, n = l, s = c;
            break;
          }
          if (b === s) {
            m = !0, s = l, n = c;
            break;
          }
          b = b.sibling;
        }
        if (!m) {
          for (b = c.child; b; ) {
            if (b === n) {
              m = !0, n = c, s = l;
              break;
            }
            if (b === s) {
              m = !0, s = c, n = l;
              break;
            }
            b = b.sibling;
          }
          if (!m) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : r;
  }
  function oc(e) {
    return e = dh(e), e !== null ? sc(e) : null;
  }
  function sc(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var r = sc(e);
      if (r !== null) return r;
      e = e.sibling;
    }
    return null;
  }
  var ic = a.unstable_scheduleCallback, lc = a.unstable_cancelCallback, ch = a.unstable_shouldYield, uh = a.unstable_requestPaint, De = a.unstable_now, ph = a.unstable_getCurrentPriorityLevel, Ps = a.unstable_ImmediatePriority, dc = a.unstable_UserBlockingPriority, Rn = a.unstable_NormalPriority, fh = a.unstable_LowPriority, cc = a.unstable_IdlePriority, An = null, Lr = null;
  function mh(e) {
    if (Lr && typeof Lr.onCommitFiberRoot == "function") try {
      Lr.onCommitFiberRoot(An, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Cr = Math.clz32 ? Math.clz32 : vh, gh = Math.log, hh = Math.LN2;
  function vh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gh(e) / hh | 0) | 0;
  }
  var Dn = 64, Ln = 4194304;
  function Na(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Vn(e, r) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0, l = e.suspendedLanes, c = e.pingedLanes, m = n & 268435455;
    if (m !== 0) {
      var b = m & ~l;
      b !== 0 ? s = Na(b) : (c &= m, c !== 0 && (s = Na(c)));
    } else m = n & ~l, m !== 0 ? s = Na(m) : c !== 0 && (s = Na(c));
    if (s === 0) return 0;
    if (r !== 0 && r !== s && (r & l) === 0 && (l = s & -s, c = r & -r, l >= c || l === 16 && (c & 4194240) !== 0)) return r;
    if ((s & 4) !== 0 && (s |= n & 16), r = e.entangledLanes, r !== 0) for (e = e.entanglements, r &= s; 0 < r; ) n = 31 - Cr(r), l = 1 << n, s |= e[n], r &= ~l;
    return s;
  }
  function yh(e, r) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return r + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return r + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function wh(e, r) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var m = 31 - Cr(c), b = 1 << m, _ = l[m];
      _ === -1 ? ((b & n) === 0 || (b & s) !== 0) && (l[m] = yh(b, r)) : _ <= r && (e.expiredLanes |= b), c &= ~b;
    }
  }
  function js(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function uc() {
    var e = Dn;
    return Dn <<= 1, (Dn & 4194240) === 0 && (Dn = 64), e;
  }
  function Ms(e) {
    for (var r = [], n = 0; 31 > n; n++) r.push(e);
    return r;
  }
  function Ra(e, r, n) {
    e.pendingLanes |= r, r !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, r = 31 - Cr(r), e[r] = n;
  }
  function xh(e, r) {
    var n = e.pendingLanes & ~r;
    e.pendingLanes = r, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= r, e.mutableReadLanes &= r, e.entangledLanes &= r, r = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Cr(n), c = 1 << l;
      r[l] = 0, s[l] = -1, e[l] = -1, n &= ~c;
    }
  }
  function zs(e, r) {
    var n = e.entangledLanes |= r;
    for (e = e.entanglements; n; ) {
      var s = 31 - Cr(n), l = 1 << s;
      l & r | e[s] & r && (e[s] |= r), n &= ~l;
    }
  }
  var we = 0;
  function pc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var fc, Ns, mc, gc, hc, Rs = !1, In = [], rt = null, tt = null, at = null, Aa = /* @__PURE__ */ new Map(), Da = /* @__PURE__ */ new Map(), nt = [], bh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function vc(e, r) {
    switch (e) {
      case "focusin":
      case "focusout":
        rt = null;
        break;
      case "dragenter":
      case "dragleave":
        tt = null;
        break;
      case "mouseover":
      case "mouseout":
        at = null;
        break;
      case "pointerover":
      case "pointerout":
        Aa.delete(r.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Da.delete(r.pointerId);
    }
  }
  function La(e, r, n, s, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: r, domEventName: n, eventSystemFlags: s, nativeEvent: c, targetContainers: [l] }, r !== null && (r = Qa(r), r !== null && Ns(r)), e) : (e.eventSystemFlags |= s, r = e.targetContainers, l !== null && r.indexOf(l) === -1 && r.push(l), e);
  }
  function _h(e, r, n, s, l) {
    switch (r) {
      case "focusin":
        return rt = La(rt, e, r, n, s, l), !0;
      case "dragenter":
        return tt = La(tt, e, r, n, s, l), !0;
      case "mouseover":
        return at = La(at, e, r, n, s, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return Aa.set(c, La(Aa.get(c) || null, e, r, n, s, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, Da.set(c, La(Da.get(c) || null, e, r, n, s, l)), !0;
    }
    return !1;
  }
  function yc(e) {
    var r = Et(e.target);
    if (r !== null) {
      var n = Tt(r);
      if (n !== null) {
        if (r = n.tag, r === 13) {
          if (r = ac(n), r !== null) {
            e.blockedOn = r, hc(e.priority, function() {
              mc(n);
            });
            return;
          }
        } else if (r === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Fn(e) {
    if (e.blockedOn !== null) return !1;
    for (var r = e.targetContainers; 0 < r.length; ) {
      var n = Ds(e.domEventName, e.eventSystemFlags, r[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        _s = s, n.target.dispatchEvent(s), _s = null;
      } else return r = Qa(n), r !== null && Ns(r), e.blockedOn = n, !1;
      r.shift();
    }
    return !0;
  }
  function wc(e, r, n) {
    Fn(e) && n.delete(r);
  }
  function kh() {
    Rs = !1, rt !== null && Fn(rt) && (rt = null), tt !== null && Fn(tt) && (tt = null), at !== null && Fn(at) && (at = null), Aa.forEach(wc), Da.forEach(wc);
  }
  function Va(e, r) {
    e.blockedOn === r && (e.blockedOn = null, Rs || (Rs = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, kh)));
  }
  function Ia(e) {
    function r(l) {
      return Va(l, e);
    }
    if (0 < In.length) {
      Va(In[0], e);
      for (var n = 1; n < In.length; n++) {
        var s = In[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (rt !== null && Va(rt, e), tt !== null && Va(tt, e), at !== null && Va(at, e), Aa.forEach(r), Da.forEach(r), n = 0; n < nt.length; n++) s = nt[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < nt.length && (n = nt[0], n.blockedOn === null); ) yc(n), n.blockedOn === null && nt.shift();
  }
  var Xt = $.ReactCurrentBatchConfig, On = !0;
  function Sh(e, r, n, s) {
    var l = we, c = Xt.transition;
    Xt.transition = null;
    try {
      we = 1, As(e, r, n, s);
    } finally {
      we = l, Xt.transition = c;
    }
  }
  function Ch(e, r, n, s) {
    var l = we, c = Xt.transition;
    Xt.transition = null;
    try {
      we = 4, As(e, r, n, s);
    } finally {
      we = l, Xt.transition = c;
    }
  }
  function As(e, r, n, s) {
    if (On) {
      var l = Ds(e, r, n, s);
      if (l === null) Zs(e, r, s, Bn, n), vc(e, s);
      else if (_h(l, e, r, n, s)) s.stopPropagation();
      else if (vc(e, s), r & 4 && -1 < bh.indexOf(e)) {
        for (; l !== null; ) {
          var c = Qa(l);
          if (c !== null && fc(c), c = Ds(e, r, n, s), c === null && Zs(e, r, s, Bn, n), c === l) break;
          l = c;
        }
        l !== null && s.stopPropagation();
      } else Zs(e, r, s, null, n);
    }
  }
  var Bn = null;
  function Ds(e, r, n, s) {
    if (Bn = null, e = ks(s), e = Et(e), e !== null) if (r = Tt(e), r === null) e = null;
    else if (n = r.tag, n === 13) {
      if (e = ac(r), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (r.stateNode.current.memoizedState.isDehydrated) return r.tag === 3 ? r.stateNode.containerInfo : null;
      e = null;
    } else r !== e && (e = null);
    return Bn = e, null;
  }
  function xc(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (ph()) {
          case Ps:
            return 1;
          case dc:
            return 4;
          case Rn:
          case fh:
            return 16;
          case cc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var ot = null, Ls = null, $n = null;
  function bc() {
    if ($n) return $n;
    var e, r = Ls, n = r.length, s, l = "value" in ot ? ot.value : ot.textContent, c = l.length;
    for (e = 0; e < n && r[e] === l[e]; e++) ;
    var m = n - e;
    for (s = 1; s <= m && r[n - s] === l[c - s]; s++) ;
    return $n = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Un(e) {
    var r = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && r === 13 && (e = 13)) : e = r, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Wn() {
    return !0;
  }
  function _c() {
    return !1;
  }
  function fr(e) {
    function r(n, s, l, c, m) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var b in e) e.hasOwnProperty(b) && (n = e[b], this[b] = n ? n(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Wn : _c, this.isPropagationStopped = _c, this;
    }
    return D(r.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Wn);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Wn);
    }, persist: function() {
    }, isPersistent: Wn }), r;
  }
  var Qt = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Vs = fr(Qt), Fa = D({}, Qt, { view: 0, detail: 0 }), Th = fr(Fa), Is, Fs, Oa, Hn = D({}, Fa, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Bs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Oa && (Oa && e.type === "mousemove" ? (Is = e.screenX - Oa.screenX, Fs = e.screenY - Oa.screenY) : Fs = Is = 0, Oa = e), Is);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Fs;
  } }), kc = fr(Hn), Eh = D({}, Hn, { dataTransfer: 0 }), Ph = fr(Eh), jh = D({}, Fa, { relatedTarget: 0 }), Os = fr(jh), Mh = D({}, Qt, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), zh = fr(Mh), Nh = D({}, Qt, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Rh = fr(Nh), Ah = D({}, Qt, { data: 0 }), Sc = fr(Ah), Dh = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Lh = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Vh = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Ih(e) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(e) : (e = Vh[e]) ? !!r[e] : !1;
  }
  function Bs() {
    return Ih;
  }
  var Fh = D({}, Fa, { key: function(e) {
    if (e.key) {
      var r = Dh[e.key] || e.key;
      if (r !== "Unidentified") return r;
    }
    return e.type === "keypress" ? (e = Un(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Lh[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Bs, charCode: function(e) {
    return e.type === "keypress" ? Un(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Un(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Oh = fr(Fh), Bh = D({}, Hn, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Cc = fr(Bh), $h = D({}, Fa, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Bs }), Uh = fr($h), Wh = D({}, Qt, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Hh = fr(Wh), Kh = D({}, Hn, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Yh = fr(Kh), Gh = [9, 13, 27, 32], $s = f && "CompositionEvent" in window, Ba = null;
  f && "documentMode" in document && (Ba = document.documentMode);
  var Xh = f && "TextEvent" in window && !Ba, Tc = f && (!$s || Ba && 8 < Ba && 11 >= Ba), Ec = " ", Pc = !1;
  function jc(e, r) {
    switch (e) {
      case "keyup":
        return Gh.indexOf(r.keyCode) !== -1;
      case "keydown":
        return r.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Mc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var qt = !1;
  function Qh(e, r) {
    switch (e) {
      case "compositionend":
        return Mc(r);
      case "keypress":
        return r.which !== 32 ? null : (Pc = !0, Ec);
      case "textInput":
        return e = r.data, e === Ec && Pc ? null : e;
      default:
        return null;
    }
  }
  function qh(e, r) {
    if (qt) return e === "compositionend" || !$s && jc(e, r) ? (e = bc(), $n = Ls = ot = null, qt = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(r.ctrlKey || r.altKey || r.metaKey) || r.ctrlKey && r.altKey) {
          if (r.char && 1 < r.char.length) return r.char;
          if (r.which) return String.fromCharCode(r.which);
        }
        return null;
      case "compositionend":
        return Tc && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var Zh = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function zc(e) {
    var r = e && e.nodeName && e.nodeName.toLowerCase();
    return r === "input" ? !!Zh[e.type] : r === "textarea";
  }
  function Nc(e, r, n, s) {
    Zd(s), r = Qn(r, "onChange"), 0 < r.length && (n = new Vs("onChange", "change", null, n, s), e.push({ event: n, listeners: r }));
  }
  var $a = null, Ua = null;
  function Jh(e) {
    Qc(e, 0);
  }
  function Kn(e) {
    var r = ta(e);
    if (Od(r)) return e;
  }
  function ev(e, r) {
    if (e === "change") return r;
  }
  var Rc = !1;
  if (f) {
    var Us;
    if (f) {
      var Ws = "oninput" in document;
      if (!Ws) {
        var Ac = document.createElement("div");
        Ac.setAttribute("oninput", "return;"), Ws = typeof Ac.oninput == "function";
      }
      Us = Ws;
    } else Us = !1;
    Rc = Us && (!document.documentMode || 9 < document.documentMode);
  }
  function Dc() {
    $a && ($a.detachEvent("onpropertychange", Lc), Ua = $a = null);
  }
  function Lc(e) {
    if (e.propertyName === "value" && Kn(Ua)) {
      var r = [];
      Nc(r, Ua, e, ks(e)), tc(Jh, r);
    }
  }
  function rv(e, r, n) {
    e === "focusin" ? (Dc(), $a = r, Ua = n, $a.attachEvent("onpropertychange", Lc)) : e === "focusout" && Dc();
  }
  function tv(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Kn(Ua);
  }
  function av(e, r) {
    if (e === "click") return Kn(r);
  }
  function nv(e, r) {
    if (e === "input" || e === "change") return Kn(r);
  }
  function ov(e, r) {
    return e === r && (e !== 0 || 1 / e === 1 / r) || e !== e && r !== r;
  }
  var Tr = typeof Object.is == "function" ? Object.is : ov;
  function Wa(e, r) {
    if (Tr(e, r)) return !0;
    if (typeof e != "object" || e === null || typeof r != "object" || r === null) return !1;
    var n = Object.keys(e), s = Object.keys(r);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var l = n[s];
      if (!g.call(r, l) || !Tr(e[l], r[l])) return !1;
    }
    return !0;
  }
  function Vc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ic(e, r) {
    var n = Vc(e);
    e = 0;
    for (var s; n; ) {
      if (n.nodeType === 3) {
        if (s = e + n.textContent.length, e <= r && s >= r) return { node: n, offset: r - e };
        e = s;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Vc(n);
    }
  }
  function Fc(e, r) {
    return e && r ? e === r ? !0 : e && e.nodeType === 3 ? !1 : r && r.nodeType === 3 ? Fc(e, r.parentNode) : "contains" in e ? e.contains(r) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(r) & 16) : !1 : !1;
  }
  function Oc() {
    for (var e = window, r = jn(); r instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof r.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = r.contentWindow;
      else break;
      r = jn(e.document);
    }
    return r;
  }
  function Hs(e) {
    var r = e && e.nodeName && e.nodeName.toLowerCase();
    return r && (r === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || r === "textarea" || e.contentEditable === "true");
  }
  function sv(e) {
    var r = Oc(), n = e.focusedElem, s = e.selectionRange;
    if (r !== n && n && n.ownerDocument && Fc(n.ownerDocument.documentElement, n)) {
      if (s !== null && Hs(n)) {
        if (r = s.start, e = s.end, e === void 0 && (e = r), "selectionStart" in n) n.selectionStart = r, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (r = n.ownerDocument || document) && r.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, c = Math.min(s.start, l);
          s = s.end === void 0 ? c : Math.min(s.end, l), !e.extend && c > s && (l = s, s = c, c = l), l = Ic(n, c);
          var m = Ic(
            n,
            s
          );
          l && m && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== m.node || e.focusOffset !== m.offset) && (r = r.createRange(), r.setStart(l.node, l.offset), e.removeAllRanges(), c > s ? (e.addRange(r), e.extend(m.node, m.offset)) : (r.setEnd(m.node, m.offset), e.addRange(r)));
        }
      }
      for (r = [], e = n; e = e.parentNode; ) e.nodeType === 1 && r.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < r.length; n++) e = r[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var iv = f && "documentMode" in document && 11 >= document.documentMode, Zt = null, Ks = null, Ha = null, Ys = !1;
  function Bc(e, r, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ys || Zt == null || Zt !== jn(s) || (s = Zt, "selectionStart" in s && Hs(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Ha && Wa(Ha, s) || (Ha = s, s = Qn(Ks, "onSelect"), 0 < s.length && (r = new Vs("onSelect", "select", null, r, n), e.push({ event: r, listeners: s }), r.target = Zt)));
  }
  function Yn(e, r) {
    var n = {};
    return n[e.toLowerCase()] = r.toLowerCase(), n["Webkit" + e] = "webkit" + r, n["Moz" + e] = "moz" + r, n;
  }
  var Jt = { animationend: Yn("Animation", "AnimationEnd"), animationiteration: Yn("Animation", "AnimationIteration"), animationstart: Yn("Animation", "AnimationStart"), transitionend: Yn("Transition", "TransitionEnd") }, Gs = {}, $c = {};
  f && ($c = document.createElement("div").style, "AnimationEvent" in window || (delete Jt.animationend.animation, delete Jt.animationiteration.animation, delete Jt.animationstart.animation), "TransitionEvent" in window || delete Jt.transitionend.transition);
  function Gn(e) {
    if (Gs[e]) return Gs[e];
    if (!Jt[e]) return e;
    var r = Jt[e], n;
    for (n in r) if (r.hasOwnProperty(n) && n in $c) return Gs[e] = r[n];
    return e;
  }
  var Uc = Gn("animationend"), Wc = Gn("animationiteration"), Hc = Gn("animationstart"), Kc = Gn("transitionend"), Yc = /* @__PURE__ */ new Map(), Gc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function st(e, r) {
    Yc.set(e, r), p(r, [e]);
  }
  for (var Xs = 0; Xs < Gc.length; Xs++) {
    var Qs = Gc[Xs], lv = Qs.toLowerCase(), dv = Qs[0].toUpperCase() + Qs.slice(1);
    st(lv, "on" + dv);
  }
  st(Uc, "onAnimationEnd"), st(Wc, "onAnimationIteration"), st(Hc, "onAnimationStart"), st("dblclick", "onDoubleClick"), st("focusin", "onFocus"), st("focusout", "onBlur"), st(Kc, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), p("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), p("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), p("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), p("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ka = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), cv = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ka));
  function Xc(e, r, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, lh(s, r, void 0, e), e.currentTarget = null;
  }
  function Qc(e, r) {
    r = (r & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (r) for (var m = s.length - 1; 0 <= m; m--) {
          var b = s[m], _ = b.instance, j = b.currentTarget;
          if (b = b.listener, _ !== c && l.isPropagationStopped()) break e;
          Xc(l, b, j), c = _;
        }
        else for (m = 0; m < s.length; m++) {
          if (b = s[m], _ = b.instance, j = b.currentTarget, b = b.listener, _ !== c && l.isPropagationStopped()) break e;
          Xc(l, b, j), c = _;
        }
      }
    }
    if (Nn) throw e = Es, Nn = !1, Es = null, e;
  }
  function Te(e, r) {
    var n = r[ni];
    n === void 0 && (n = r[ni] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (qc(r, e, 2, !1), n.add(s));
  }
  function qs(e, r, n) {
    var s = 0;
    r && (s |= 4), qc(n, e, s, r);
  }
  var Xn = "_reactListening" + Math.random().toString(36).slice(2);
  function Ya(e) {
    if (!e[Xn]) {
      e[Xn] = !0, i.forEach(function(n) {
        n !== "selectionchange" && (cv.has(n) || qs(n, !1, e), qs(n, !0, e));
      });
      var r = e.nodeType === 9 ? e : e.ownerDocument;
      r === null || r[Xn] || (r[Xn] = !0, qs("selectionchange", !1, r));
    }
  }
  function qc(e, r, n, s) {
    switch (xc(r)) {
      case 1:
        var l = Sh;
        break;
      case 4:
        l = Ch;
        break;
      default:
        l = As;
    }
    n = l.bind(null, r, n, e), l = void 0, !Ts || r !== "touchstart" && r !== "touchmove" && r !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(r, n, { capture: !0, passive: l }) : e.addEventListener(r, n, !0) : l !== void 0 ? e.addEventListener(r, n, { passive: l }) : e.addEventListener(r, n, !1);
  }
  function Zs(e, r, n, s, l) {
    var c = s;
    if ((r & 1) === 0 && (r & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var m = s.tag;
      if (m === 3 || m === 4) {
        var b = s.stateNode.containerInfo;
        if (b === l || b.nodeType === 8 && b.parentNode === l) break;
        if (m === 4) for (m = s.return; m !== null; ) {
          var _ = m.tag;
          if ((_ === 3 || _ === 4) && (_ = m.stateNode.containerInfo, _ === l || _.nodeType === 8 && _.parentNode === l)) return;
          m = m.return;
        }
        for (; b !== null; ) {
          if (m = Et(b), m === null) return;
          if (_ = m.tag, _ === 5 || _ === 6) {
            s = c = m;
            continue e;
          }
          b = b.parentNode;
        }
      }
      s = s.return;
    }
    tc(function() {
      var j = c, F = ks(n), O = [];
      e: {
        var I = Yc.get(e);
        if (I !== void 0) {
          var G = Vs, q = e;
          switch (e) {
            case "keypress":
              if (Un(n) === 0) break e;
            case "keydown":
            case "keyup":
              G = Oh;
              break;
            case "focusin":
              q = "focus", G = Os;
              break;
            case "focusout":
              q = "blur", G = Os;
              break;
            case "beforeblur":
            case "afterblur":
              G = Os;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              G = kc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              G = Ph;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              G = Uh;
              break;
            case Uc:
            case Wc:
            case Hc:
              G = zh;
              break;
            case Kc:
              G = Hh;
              break;
            case "scroll":
              G = Th;
              break;
            case "wheel":
              G = Yh;
              break;
            case "copy":
            case "cut":
            case "paste":
              G = Rh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              G = Cc;
          }
          var ee = (r & 4) !== 0, Le = !ee && e === "scroll", T = ee ? I !== null ? I + "Capture" : null : I;
          ee = [];
          for (var S = j, E; S !== null; ) {
            E = S;
            var H = E.stateNode;
            if (E.tag === 5 && H !== null && (E = H, T !== null && (H = ja(S, T), H != null && ee.push(Ga(S, H, E)))), Le) break;
            S = S.return;
          }
          0 < ee.length && (I = new G(I, q, null, n, F), O.push({ event: I, listeners: ee }));
        }
      }
      if ((r & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", G = e === "mouseout" || e === "pointerout", I && n !== _s && (q = n.relatedTarget || n.fromElement) && (Et(q) || q[Hr])) break e;
          if ((G || I) && (I = F.window === F ? F : (I = F.ownerDocument) ? I.defaultView || I.parentWindow : window, G ? (q = n.relatedTarget || n.toElement, G = j, q = q ? Et(q) : null, q !== null && (Le = Tt(q), q !== Le || q.tag !== 5 && q.tag !== 6) && (q = null)) : (G = null, q = j), G !== q)) {
            if (ee = kc, H = "onMouseLeave", T = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (ee = Cc, H = "onPointerLeave", T = "onPointerEnter", S = "pointer"), Le = G == null ? I : ta(G), E = q == null ? I : ta(q), I = new ee(H, S + "leave", G, n, F), I.target = Le, I.relatedTarget = E, H = null, Et(F) === j && (ee = new ee(T, S + "enter", q, n, F), ee.target = E, ee.relatedTarget = Le, H = ee), Le = H, G && q) r: {
              for (ee = G, T = q, S = 0, E = ee; E; E = ea(E)) S++;
              for (E = 0, H = T; H; H = ea(H)) E++;
              for (; 0 < S - E; ) ee = ea(ee), S--;
              for (; 0 < E - S; ) T = ea(T), E--;
              for (; S--; ) {
                if (ee === T || T !== null && ee === T.alternate) break r;
                ee = ea(ee), T = ea(T);
              }
              ee = null;
            }
            else ee = null;
            G !== null && Zc(O, I, G, ee, !1), q !== null && Le !== null && Zc(O, Le, q, ee, !0);
          }
        }
        e: {
          if (I = j ? ta(j) : window, G = I.nodeName && I.nodeName.toLowerCase(), G === "select" || G === "input" && I.type === "file") var re = ev;
          else if (zc(I)) if (Rc) re = nv;
          else {
            re = tv;
            var te = rv;
          }
          else (G = I.nodeName) && G.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (re = av);
          if (re && (re = re(e, j))) {
            Nc(O, re, n, F);
            break e;
          }
          te && te(e, I, j), e === "focusout" && (te = I._wrapperState) && te.controlled && I.type === "number" && vs(I, "number", I.value);
        }
        switch (te = j ? ta(j) : window, e) {
          case "focusin":
            (zc(te) || te.contentEditable === "true") && (Zt = te, Ks = j, Ha = null);
            break;
          case "focusout":
            Ha = Ks = Zt = null;
            break;
          case "mousedown":
            Ys = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ys = !1, Bc(O, n, F);
            break;
          case "selectionchange":
            if (iv) break;
          case "keydown":
          case "keyup":
            Bc(O, n, F);
        }
        var ae;
        if ($s) e: {
          switch (e) {
            case "compositionstart":
              var le = "onCompositionStart";
              break e;
            case "compositionend":
              le = "onCompositionEnd";
              break e;
            case "compositionupdate":
              le = "onCompositionUpdate";
              break e;
          }
          le = void 0;
        }
        else qt ? jc(e, n) && (le = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (le = "onCompositionStart");
        le && (Tc && n.locale !== "ko" && (qt || le !== "onCompositionStart" ? le === "onCompositionEnd" && qt && (ae = bc()) : (ot = F, Ls = "value" in ot ? ot.value : ot.textContent, qt = !0)), te = Qn(j, le), 0 < te.length && (le = new Sc(le, e, null, n, F), O.push({ event: le, listeners: te }), ae ? le.data = ae : (ae = Mc(n), ae !== null && (le.data = ae)))), (ae = Xh ? Qh(e, n) : qh(e, n)) && (j = Qn(j, "onBeforeInput"), 0 < j.length && (F = new Sc("onBeforeInput", "beforeinput", null, n, F), O.push({ event: F, listeners: j }), F.data = ae));
      }
      Qc(O, r);
    });
  }
  function Ga(e, r, n) {
    return { instance: e, listener: r, currentTarget: n };
  }
  function Qn(e, r) {
    for (var n = r + "Capture", s = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = ja(e, n), c != null && s.unshift(Ga(e, c, l)), c = ja(e, r), c != null && s.push(Ga(e, c, l))), e = e.return;
    }
    return s;
  }
  function ea(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Zc(e, r, n, s, l) {
    for (var c = r._reactName, m = []; n !== null && n !== s; ) {
      var b = n, _ = b.alternate, j = b.stateNode;
      if (_ !== null && _ === s) break;
      b.tag === 5 && j !== null && (b = j, l ? (_ = ja(n, c), _ != null && m.unshift(Ga(n, _, b))) : l || (_ = ja(n, c), _ != null && m.push(Ga(n, _, b)))), n = n.return;
    }
    m.length !== 0 && e.push({ event: r, listeners: m });
  }
  var uv = /\r\n?/g, pv = /\u0000|\uFFFD/g;
  function Jc(e) {
    return (typeof e == "string" ? e : "" + e).replace(uv, `
`).replace(pv, "");
  }
  function qn(e, r, n) {
    if (r = Jc(r), Jc(e) !== r && n) throw Error(o(425));
  }
  function Zn() {
  }
  var Js = null, ei = null;
  function ri(e, r) {
    return e === "textarea" || e === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var ti = typeof setTimeout == "function" ? setTimeout : void 0, fv = typeof clearTimeout == "function" ? clearTimeout : void 0, eu = typeof Promise == "function" ? Promise : void 0, mv = typeof queueMicrotask == "function" ? queueMicrotask : typeof eu < "u" ? function(e) {
    return eu.resolve(null).then(e).catch(gv);
  } : ti;
  function gv(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ai(e, r) {
    var n = r, s = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (s === 0) {
          e.removeChild(l), Ia(r);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
      n = l;
    } while (n);
    Ia(r);
  }
  function it(e) {
    for (; e != null; e = e.nextSibling) {
      var r = e.nodeType;
      if (r === 1 || r === 3) break;
      if (r === 8) {
        if (r = e.data, r === "$" || r === "$!" || r === "$?") break;
        if (r === "/$") return null;
      }
    }
    return e;
  }
  function ru(e) {
    e = e.previousSibling;
    for (var r = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (r === 0) return e;
          r--;
        } else n === "/$" && r++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var ra = Math.random().toString(36).slice(2), Vr = "__reactFiber$" + ra, Xa = "__reactProps$" + ra, Hr = "__reactContainer$" + ra, ni = "__reactEvents$" + ra, hv = "__reactListeners$" + ra, vv = "__reactHandles$" + ra;
  function Et(e) {
    var r = e[Vr];
    if (r) return r;
    for (var n = e.parentNode; n; ) {
      if (r = n[Hr] || n[Vr]) {
        if (n = r.alternate, r.child !== null || n !== null && n.child !== null) for (e = ru(e); e !== null; ) {
          if (n = e[Vr]) return n;
          e = ru(e);
        }
        return r;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Qa(e) {
    return e = e[Vr] || e[Hr], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function ta(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Jn(e) {
    return e[Xa] || null;
  }
  var oi = [], aa = -1;
  function lt(e) {
    return { current: e };
  }
  function Ee(e) {
    0 > aa || (e.current = oi[aa], oi[aa] = null, aa--);
  }
  function Ce(e, r) {
    aa++, oi[aa] = e.current, e.current = r;
  }
  var dt = {}, Xe = lt(dt), or = lt(!1), Pt = dt;
  function na(e, r) {
    var n = e.type.contextTypes;
    if (!n) return dt;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === r) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in n) l[c] = r[c];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = r, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function sr(e) {
    return e = e.childContextTypes, e != null;
  }
  function eo() {
    Ee(or), Ee(Xe);
  }
  function tu(e, r, n) {
    if (Xe.current !== dt) throw Error(o(168));
    Ce(Xe, r), Ce(or, n);
  }
  function au(e, r, n) {
    var s = e.stateNode;
    if (r = r.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in r)) throw Error(o(108, Se(e) || "Unknown", l));
    return D({}, n, s);
  }
  function ro(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || dt, Pt = Xe.current, Ce(Xe, e), Ce(or, or.current), !0;
  }
  function nu(e, r, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = au(e, r, Pt), s.__reactInternalMemoizedMergedChildContext = e, Ee(or), Ee(Xe), Ce(Xe, e)) : Ee(or), Ce(or, n);
  }
  var Kr = null, to = !1, si = !1;
  function ou(e) {
    Kr === null ? Kr = [e] : Kr.push(e);
  }
  function yv(e) {
    to = !0, ou(e);
  }
  function ct() {
    if (!si && Kr !== null) {
      si = !0;
      var e = 0, r = we;
      try {
        var n = Kr;
        for (we = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        Kr = null, to = !1;
      } catch (l) {
        throw Kr !== null && (Kr = Kr.slice(e + 1)), ic(Ps, ct), l;
      } finally {
        we = r, si = !1;
      }
    }
    return null;
  }
  var oa = [], sa = 0, ao = null, no = 0, vr = [], yr = 0, jt = null, Yr = 1, Gr = "";
  function Mt(e, r) {
    oa[sa++] = no, oa[sa++] = ao, ao = e, no = r;
  }
  function su(e, r, n) {
    vr[yr++] = Yr, vr[yr++] = Gr, vr[yr++] = jt, jt = e;
    var s = Yr;
    e = Gr;
    var l = 32 - Cr(s) - 1;
    s &= ~(1 << l), n += 1;
    var c = 32 - Cr(r) + l;
    if (30 < c) {
      var m = l - l % 5;
      c = (s & (1 << m) - 1).toString(32), s >>= m, l -= m, Yr = 1 << 32 - Cr(r) + l | n << l | s, Gr = c + e;
    } else Yr = 1 << c | n << l | s, Gr = e;
  }
  function ii(e) {
    e.return !== null && (Mt(e, 1), su(e, 1, 0));
  }
  function li(e) {
    for (; e === ao; ) ao = oa[--sa], oa[sa] = null, no = oa[--sa], oa[sa] = null;
    for (; e === jt; ) jt = vr[--yr], vr[yr] = null, Gr = vr[--yr], vr[yr] = null, Yr = vr[--yr], vr[yr] = null;
  }
  var mr = null, gr = null, Me = !1, Er = null;
  function iu(e, r) {
    var n = _r(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = r, n.return = e, r = e.deletions, r === null ? (e.deletions = [n], e.flags |= 16) : r.push(n);
  }
  function lu(e, r) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return r = r.nodeType !== 1 || n.toLowerCase() !== r.nodeName.toLowerCase() ? null : r, r !== null ? (e.stateNode = r, mr = e, gr = it(r.firstChild), !0) : !1;
      case 6:
        return r = e.pendingProps === "" || r.nodeType !== 3 ? null : r, r !== null ? (e.stateNode = r, mr = e, gr = null, !0) : !1;
      case 13:
        return r = r.nodeType !== 8 ? null : r, r !== null ? (n = jt !== null ? { id: Yr, overflow: Gr } : null, e.memoizedState = { dehydrated: r, treeContext: n, retryLane: 1073741824 }, n = _r(18, null, null, 0), n.stateNode = r, n.return = e, e.child = n, mr = e, gr = null, !0) : !1;
      default:
        return !1;
    }
  }
  function di(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ci(e) {
    if (Me) {
      var r = gr;
      if (r) {
        var n = r;
        if (!lu(e, r)) {
          if (di(e)) throw Error(o(418));
          r = it(n.nextSibling);
          var s = mr;
          r && lu(e, r) ? iu(s, n) : (e.flags = e.flags & -4097 | 2, Me = !1, mr = e);
        }
      } else {
        if (di(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Me = !1, mr = e;
      }
    }
  }
  function du(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    mr = e;
  }
  function oo(e) {
    if (e !== mr) return !1;
    if (!Me) return du(e), Me = !0, !1;
    var r;
    if ((r = e.tag !== 3) && !(r = e.tag !== 5) && (r = e.type, r = r !== "head" && r !== "body" && !ri(e.type, e.memoizedProps)), r && (r = gr)) {
      if (di(e)) throw cu(), Error(o(418));
      for (; r; ) iu(e, r), r = it(r.nextSibling);
    }
    if (du(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, r = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (r === 0) {
                gr = it(e.nextSibling);
                break e;
              }
              r--;
            } else n !== "$" && n !== "$!" && n !== "$?" || r++;
          }
          e = e.nextSibling;
        }
        gr = null;
      }
    } else gr = mr ? it(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cu() {
    for (var e = gr; e; ) e = it(e.nextSibling);
  }
  function ia() {
    gr = mr = null, Me = !1;
  }
  function ui(e) {
    Er === null ? Er = [e] : Er.push(e);
  }
  var wv = $.ReactCurrentBatchConfig;
  function qa(e, r, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, c = "" + e;
        return r !== null && r.ref !== null && typeof r.ref == "function" && r.ref._stringRef === c ? r.ref : (r = function(m) {
          var b = l.refs;
          m === null ? delete b[c] : b[c] = m;
        }, r._stringRef = c, r);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function so(e, r) {
    throw e = Object.prototype.toString.call(r), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : e));
  }
  function uu(e) {
    var r = e._init;
    return r(e._payload);
  }
  function pu(e) {
    function r(T, S) {
      if (e) {
        var E = T.deletions;
        E === null ? (T.deletions = [S], T.flags |= 16) : E.push(S);
      }
    }
    function n(T, S) {
      if (!e) return null;
      for (; S !== null; ) r(T, S), S = S.sibling;
      return null;
    }
    function s(T, S) {
      for (T = /* @__PURE__ */ new Map(); S !== null; ) S.key !== null ? T.set(S.key, S) : T.set(S.index, S), S = S.sibling;
      return T;
    }
    function l(T, S) {
      return T = yt(T, S), T.index = 0, T.sibling = null, T;
    }
    function c(T, S, E) {
      return T.index = E, e ? (E = T.alternate, E !== null ? (E = E.index, E < S ? (T.flags |= 2, S) : E) : (T.flags |= 2, S)) : (T.flags |= 1048576, S);
    }
    function m(T) {
      return e && T.alternate === null && (T.flags |= 2), T;
    }
    function b(T, S, E, H) {
      return S === null || S.tag !== 6 ? (S = tl(E, T.mode, H), S.return = T, S) : (S = l(S, E), S.return = T, S);
    }
    function _(T, S, E, H) {
      var re = E.type;
      return re === J ? F(T, S, E.props.children, H, E.key) : S !== null && (S.elementType === re || typeof re == "object" && re !== null && re.$$typeof === ce && uu(re) === S.type) ? (H = l(S, E.props), H.ref = qa(T, S, E), H.return = T, H) : (H = zo(E.type, E.key, E.props, null, T.mode, H), H.ref = qa(T, S, E), H.return = T, H);
    }
    function j(T, S, E, H) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== E.containerInfo || S.stateNode.implementation !== E.implementation ? (S = al(E, T.mode, H), S.return = T, S) : (S = l(S, E.children || []), S.return = T, S);
    }
    function F(T, S, E, H, re) {
      return S === null || S.tag !== 7 ? (S = It(E, T.mode, H, re), S.return = T, S) : (S = l(S, E), S.return = T, S);
    }
    function O(T, S, E) {
      if (typeof S == "string" && S !== "" || typeof S == "number") return S = tl("" + S, T.mode, E), S.return = T, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case X:
            return E = zo(S.type, S.key, S.props, null, T.mode, E), E.ref = qa(T, null, S), E.return = T, E;
          case ne:
            return S = al(S, T.mode, E), S.return = T, S;
          case ce:
            var H = S._init;
            return O(T, H(S._payload), E);
        }
        if (Ta(S) || N(S)) return S = It(S, T.mode, E, null), S.return = T, S;
        so(T, S);
      }
      return null;
    }
    function I(T, S, E, H) {
      var re = S !== null ? S.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return re !== null ? null : b(T, S, "" + E, H);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case X:
            return E.key === re ? _(T, S, E, H) : null;
          case ne:
            return E.key === re ? j(T, S, E, H) : null;
          case ce:
            return re = E._init, I(
              T,
              S,
              re(E._payload),
              H
            );
        }
        if (Ta(E) || N(E)) return re !== null ? null : F(T, S, E, H, null);
        so(T, E);
      }
      return null;
    }
    function G(T, S, E, H, re) {
      if (typeof H == "string" && H !== "" || typeof H == "number") return T = T.get(E) || null, b(S, T, "" + H, re);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case X:
            return T = T.get(H.key === null ? E : H.key) || null, _(S, T, H, re);
          case ne:
            return T = T.get(H.key === null ? E : H.key) || null, j(S, T, H, re);
          case ce:
            var te = H._init;
            return G(T, S, E, te(H._payload), re);
        }
        if (Ta(H) || N(H)) return T = T.get(E) || null, F(S, T, H, re, null);
        so(S, H);
      }
      return null;
    }
    function q(T, S, E, H) {
      for (var re = null, te = null, ae = S, le = S = 0, We = null; ae !== null && le < E.length; le++) {
        ae.index > le ? (We = ae, ae = null) : We = ae.sibling;
        var ve = I(T, ae, E[le], H);
        if (ve === null) {
          ae === null && (ae = We);
          break;
        }
        e && ae && ve.alternate === null && r(T, ae), S = c(ve, S, le), te === null ? re = ve : te.sibling = ve, te = ve, ae = We;
      }
      if (le === E.length) return n(T, ae), Me && Mt(T, le), re;
      if (ae === null) {
        for (; le < E.length; le++) ae = O(T, E[le], H), ae !== null && (S = c(ae, S, le), te === null ? re = ae : te.sibling = ae, te = ae);
        return Me && Mt(T, le), re;
      }
      for (ae = s(T, ae); le < E.length; le++) We = G(ae, T, le, E[le], H), We !== null && (e && We.alternate !== null && ae.delete(We.key === null ? le : We.key), S = c(We, S, le), te === null ? re = We : te.sibling = We, te = We);
      return e && ae.forEach(function(wt) {
        return r(T, wt);
      }), Me && Mt(T, le), re;
    }
    function ee(T, S, E, H) {
      var re = N(E);
      if (typeof re != "function") throw Error(o(150));
      if (E = re.call(E), E == null) throw Error(o(151));
      for (var te = re = null, ae = S, le = S = 0, We = null, ve = E.next(); ae !== null && !ve.done; le++, ve = E.next()) {
        ae.index > le ? (We = ae, ae = null) : We = ae.sibling;
        var wt = I(T, ae, ve.value, H);
        if (wt === null) {
          ae === null && (ae = We);
          break;
        }
        e && ae && wt.alternate === null && r(T, ae), S = c(wt, S, le), te === null ? re = wt : te.sibling = wt, te = wt, ae = We;
      }
      if (ve.done) return n(
        T,
        ae
      ), Me && Mt(T, le), re;
      if (ae === null) {
        for (; !ve.done; le++, ve = E.next()) ve = O(T, ve.value, H), ve !== null && (S = c(ve, S, le), te === null ? re = ve : te.sibling = ve, te = ve);
        return Me && Mt(T, le), re;
      }
      for (ae = s(T, ae); !ve.done; le++, ve = E.next()) ve = G(ae, T, le, ve.value, H), ve !== null && (e && ve.alternate !== null && ae.delete(ve.key === null ? le : ve.key), S = c(ve, S, le), te === null ? re = ve : te.sibling = ve, te = ve);
      return e && ae.forEach(function(Zv) {
        return r(T, Zv);
      }), Me && Mt(T, le), re;
    }
    function Le(T, S, E, H) {
      if (typeof E == "object" && E !== null && E.type === J && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case X:
            e: {
              for (var re = E.key, te = S; te !== null; ) {
                if (te.key === re) {
                  if (re = E.type, re === J) {
                    if (te.tag === 7) {
                      n(T, te.sibling), S = l(te, E.props.children), S.return = T, T = S;
                      break e;
                    }
                  } else if (te.elementType === re || typeof re == "object" && re !== null && re.$$typeof === ce && uu(re) === te.type) {
                    n(T, te.sibling), S = l(te, E.props), S.ref = qa(T, te, E), S.return = T, T = S;
                    break e;
                  }
                  n(T, te);
                  break;
                } else r(T, te);
                te = te.sibling;
              }
              E.type === J ? (S = It(E.props.children, T.mode, H, E.key), S.return = T, T = S) : (H = zo(E.type, E.key, E.props, null, T.mode, H), H.ref = qa(T, S, E), H.return = T, T = H);
            }
            return m(T);
          case ne:
            e: {
              for (te = E.key; S !== null; ) {
                if (S.key === te) if (S.tag === 4 && S.stateNode.containerInfo === E.containerInfo && S.stateNode.implementation === E.implementation) {
                  n(T, S.sibling), S = l(S, E.children || []), S.return = T, T = S;
                  break e;
                } else {
                  n(T, S);
                  break;
                }
                else r(T, S);
                S = S.sibling;
              }
              S = al(E, T.mode, H), S.return = T, T = S;
            }
            return m(T);
          case ce:
            return te = E._init, Le(T, S, te(E._payload), H);
        }
        if (Ta(E)) return q(T, S, E, H);
        if (N(E)) return ee(T, S, E, H);
        so(T, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, S !== null && S.tag === 6 ? (n(T, S.sibling), S = l(S, E), S.return = T, T = S) : (n(T, S), S = tl(E, T.mode, H), S.return = T, T = S), m(T)) : n(T, S);
    }
    return Le;
  }
  var la = pu(!0), fu = pu(!1), io = lt(null), lo = null, da = null, pi = null;
  function fi() {
    pi = da = lo = null;
  }
  function mi(e) {
    var r = io.current;
    Ee(io), e._currentValue = r;
  }
  function gi(e, r, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & r) !== r ? (e.childLanes |= r, s !== null && (s.childLanes |= r)) : s !== null && (s.childLanes & r) !== r && (s.childLanes |= r), e === n) break;
      e = e.return;
    }
  }
  function ca(e, r) {
    lo = e, pi = da = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & r) !== 0 && (ir = !0), e.firstContext = null);
  }
  function wr(e) {
    var r = e._currentValue;
    if (pi !== e) if (e = { context: e, memoizedValue: r, next: null }, da === null) {
      if (lo === null) throw Error(o(308));
      da = e, lo.dependencies = { lanes: 0, firstContext: e };
    } else da = da.next = e;
    return r;
  }
  var zt = null;
  function hi(e) {
    zt === null ? zt = [e] : zt.push(e);
  }
  function mu(e, r, n, s) {
    var l = r.interleaved;
    return l === null ? (n.next = n, hi(r)) : (n.next = l.next, l.next = n), r.interleaved = n, Xr(e, s);
  }
  function Xr(e, r) {
    e.lanes |= r;
    var n = e.alternate;
    for (n !== null && (n.lanes |= r), n = e, e = e.return; e !== null; ) e.childLanes |= r, n = e.alternate, n !== null && (n.childLanes |= r), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ut = !1;
  function vi(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function gu(e, r) {
    e = e.updateQueue, r.updateQueue === e && (r.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Qr(e, r) {
    return { eventTime: e, lane: r, tag: 0, payload: null, callback: null, next: null };
  }
  function pt(e, r, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (he & 2) !== 0) {
      var l = s.pending;
      return l === null ? r.next = r : (r.next = l.next, l.next = r), s.pending = r, Xr(e, n);
    }
    return l = s.interleaved, l === null ? (r.next = r, hi(s)) : (r.next = l.next, l.next = r), s.interleaved = r, Xr(e, n);
  }
  function co(e, r, n) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (n & 4194240) !== 0)) {
      var s = r.lanes;
      s &= e.pendingLanes, n |= s, r.lanes = n, zs(e, n);
    }
  }
  function hu(e, r) {
    var n = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, n === s)) {
      var l = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var m = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          c === null ? l = c = m : c = c.next = m, n = n.next;
        } while (n !== null);
        c === null ? l = c = r : c = c.next = r;
      } else l = c = r;
      n = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: c, shared: s.shared, effects: s.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = r : e.next = r, n.lastBaseUpdate = r;
  }
  function uo(e, r, n, s) {
    var l = e.updateQueue;
    ut = !1;
    var c = l.firstBaseUpdate, m = l.lastBaseUpdate, b = l.shared.pending;
    if (b !== null) {
      l.shared.pending = null;
      var _ = b, j = _.next;
      _.next = null, m === null ? c = j : m.next = j, m = _;
      var F = e.alternate;
      F !== null && (F = F.updateQueue, b = F.lastBaseUpdate, b !== m && (b === null ? F.firstBaseUpdate = j : b.next = j, F.lastBaseUpdate = _));
    }
    if (c !== null) {
      var O = l.baseState;
      m = 0, F = j = _ = null, b = c;
      do {
        var I = b.lane, G = b.eventTime;
        if ((s & I) === I) {
          F !== null && (F = F.next = {
            eventTime: G,
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          });
          e: {
            var q = e, ee = b;
            switch (I = r, G = n, ee.tag) {
              case 1:
                if (q = ee.payload, typeof q == "function") {
                  O = q.call(G, O, I);
                  break e;
                }
                O = q;
                break e;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = ee.payload, I = typeof q == "function" ? q.call(G, O, I) : q, I == null) break e;
                O = D({}, O, I);
                break e;
              case 2:
                ut = !0;
            }
          }
          b.callback !== null && b.lane !== 0 && (e.flags |= 64, I = l.effects, I === null ? l.effects = [b] : I.push(b));
        } else G = { eventTime: G, lane: I, tag: b.tag, payload: b.payload, callback: b.callback, next: null }, F === null ? (j = F = G, _ = O) : F = F.next = G, m |= I;
        if (b = b.next, b === null) {
          if (b = l.shared.pending, b === null) break;
          I = b, b = I.next, I.next = null, l.lastBaseUpdate = I, l.shared.pending = null;
        }
      } while (!0);
      if (F === null && (_ = O), l.baseState = _, l.firstBaseUpdate = j, l.lastBaseUpdate = F, r = l.shared.interleaved, r !== null) {
        l = r;
        do
          m |= l.lane, l = l.next;
        while (l !== r);
      } else c === null && (l.shared.lanes = 0);
      At |= m, e.lanes = m, e.memoizedState = O;
    }
  }
  function vu(e, r, n) {
    if (e = r.effects, r.effects = null, e !== null) for (r = 0; r < e.length; r++) {
      var s = e[r], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = n, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Za = {}, Ir = lt(Za), Ja = lt(Za), en = lt(Za);
  function Nt(e) {
    if (e === Za) throw Error(o(174));
    return e;
  }
  function yi(e, r) {
    switch (Ce(en, r), Ce(Ja, e), Ce(Ir, Za), e = r.nodeType, e) {
      case 9:
      case 11:
        r = (r = r.documentElement) ? r.namespaceURI : ws(null, "");
        break;
      default:
        e = e === 8 ? r.parentNode : r, r = e.namespaceURI || null, e = e.tagName, r = ws(r, e);
    }
    Ee(Ir), Ce(Ir, r);
  }
  function ua() {
    Ee(Ir), Ee(Ja), Ee(en);
  }
  function yu(e) {
    Nt(en.current);
    var r = Nt(Ir.current), n = ws(r, e.type);
    r !== n && (Ce(Ja, e), Ce(Ir, n));
  }
  function wi(e) {
    Ja.current === e && (Ee(Ir), Ee(Ja));
  }
  var ze = lt(0);
  function po(e) {
    for (var r = e; r !== null; ) {
      if (r.tag === 13) {
        var n = r.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return r;
      } else if (r.tag === 19 && r.memoizedProps.revealOrder !== void 0) {
        if ((r.flags & 128) !== 0) return r;
      } else if (r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === e) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === e) return null;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
    return null;
  }
  var xi = [];
  function bi() {
    for (var e = 0; e < xi.length; e++) xi[e]._workInProgressVersionPrimary = null;
    xi.length = 0;
  }
  var fo = $.ReactCurrentDispatcher, _i = $.ReactCurrentBatchConfig, Rt = 0, Ne = null, Fe = null, $e = null, mo = !1, rn = !1, tn = 0, xv = 0;
  function Qe() {
    throw Error(o(321));
  }
  function ki(e, r) {
    if (r === null) return !1;
    for (var n = 0; n < r.length && n < e.length; n++) if (!Tr(e[n], r[n])) return !1;
    return !0;
  }
  function Si(e, r, n, s, l, c) {
    if (Rt = c, Ne = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, fo.current = e === null || e.memoizedState === null ? Sv : Cv, e = n(s, l), rn) {
      c = 0;
      do {
        if (rn = !1, tn = 0, 25 <= c) throw Error(o(301));
        c += 1, $e = Fe = null, r.updateQueue = null, fo.current = Tv, e = n(s, l);
      } while (rn);
    }
    if (fo.current = vo, r = Fe !== null && Fe.next !== null, Rt = 0, $e = Fe = Ne = null, mo = !1, r) throw Error(o(300));
    return e;
  }
  function Ci() {
    var e = tn !== 0;
    return tn = 0, e;
  }
  function Fr() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return $e === null ? Ne.memoizedState = $e = e : $e = $e.next = e, $e;
  }
  function xr() {
    if (Fe === null) {
      var e = Ne.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Fe.next;
    var r = $e === null ? Ne.memoizedState : $e.next;
    if (r !== null) $e = r, Fe = e;
    else {
      if (e === null) throw Error(o(310));
      Fe = e, e = { memoizedState: Fe.memoizedState, baseState: Fe.baseState, baseQueue: Fe.baseQueue, queue: Fe.queue, next: null }, $e === null ? Ne.memoizedState = $e = e : $e = $e.next = e;
    }
    return $e;
  }
  function an(e, r) {
    return typeof r == "function" ? r(e) : r;
  }
  function Ti(e) {
    var r = xr(), n = r.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = Fe, l = s.baseQueue, c = n.pending;
    if (c !== null) {
      if (l !== null) {
        var m = l.next;
        l.next = c.next, c.next = m;
      }
      s.baseQueue = l = c, n.pending = null;
    }
    if (l !== null) {
      c = l.next, s = s.baseState;
      var b = m = null, _ = null, j = c;
      do {
        var F = j.lane;
        if ((Rt & F) === F) _ !== null && (_ = _.next = { lane: 0, action: j.action, hasEagerState: j.hasEagerState, eagerState: j.eagerState, next: null }), s = j.hasEagerState ? j.eagerState : e(s, j.action);
        else {
          var O = {
            lane: F,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          };
          _ === null ? (b = _ = O, m = s) : _ = _.next = O, Ne.lanes |= F, At |= F;
        }
        j = j.next;
      } while (j !== null && j !== c);
      _ === null ? m = s : _.next = b, Tr(s, r.memoizedState) || (ir = !0), r.memoizedState = s, r.baseState = m, r.baseQueue = _, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, Ne.lanes |= c, At |= c, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [r.memoizedState, n.dispatch];
  }
  function Ei(e) {
    var r = xr(), n = r.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, l = n.pending, c = r.memoizedState;
    if (l !== null) {
      n.pending = null;
      var m = l = l.next;
      do
        c = e(c, m.action), m = m.next;
      while (m !== l);
      Tr(c, r.memoizedState) || (ir = !0), r.memoizedState = c, r.baseQueue === null && (r.baseState = c), n.lastRenderedState = c;
    }
    return [c, s];
  }
  function wu() {
  }
  function xu(e, r) {
    var n = Ne, s = xr(), l = r(), c = !Tr(s.memoizedState, l);
    if (c && (s.memoizedState = l, ir = !0), s = s.queue, Pi(ku.bind(null, n, s, e), [e]), s.getSnapshot !== r || c || $e !== null && $e.memoizedState.tag & 1) {
      if (n.flags |= 2048, nn(9, _u.bind(null, n, s, l, r), void 0, null), Ue === null) throw Error(o(349));
      (Rt & 30) !== 0 || bu(n, r, l);
    }
    return l;
  }
  function bu(e, r, n) {
    e.flags |= 16384, e = { getSnapshot: r, value: n }, r = Ne.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, Ne.updateQueue = r, r.stores = [e]) : (n = r.stores, n === null ? r.stores = [e] : n.push(e));
  }
  function _u(e, r, n, s) {
    r.value = n, r.getSnapshot = s, Su(r) && Cu(e);
  }
  function ku(e, r, n) {
    return n(function() {
      Su(r) && Cu(e);
    });
  }
  function Su(e) {
    var r = e.getSnapshot;
    e = e.value;
    try {
      var n = r();
      return !Tr(e, n);
    } catch {
      return !0;
    }
  }
  function Cu(e) {
    var r = Xr(e, 1);
    r !== null && zr(r, e, 1, -1);
  }
  function Tu(e) {
    var r = Fr();
    return typeof e == "function" && (e = e()), r.memoizedState = r.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: an, lastRenderedState: e }, r.queue = e, e = e.dispatch = kv.bind(null, Ne, e), [r.memoizedState, e];
  }
  function nn(e, r, n, s) {
    return e = { tag: e, create: r, destroy: n, deps: s, next: null }, r = Ne.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, Ne.updateQueue = r, r.lastEffect = e.next = e) : (n = r.lastEffect, n === null ? r.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, r.lastEffect = e)), e;
  }
  function Eu() {
    return xr().memoizedState;
  }
  function go(e, r, n, s) {
    var l = Fr();
    Ne.flags |= e, l.memoizedState = nn(1 | r, n, void 0, s === void 0 ? null : s);
  }
  function ho(e, r, n, s) {
    var l = xr();
    s = s === void 0 ? null : s;
    var c = void 0;
    if (Fe !== null) {
      var m = Fe.memoizedState;
      if (c = m.destroy, s !== null && ki(s, m.deps)) {
        l.memoizedState = nn(r, n, c, s);
        return;
      }
    }
    Ne.flags |= e, l.memoizedState = nn(1 | r, n, c, s);
  }
  function Pu(e, r) {
    return go(8390656, 8, e, r);
  }
  function Pi(e, r) {
    return ho(2048, 8, e, r);
  }
  function ju(e, r) {
    return ho(4, 2, e, r);
  }
  function Mu(e, r) {
    return ho(4, 4, e, r);
  }
  function zu(e, r) {
    if (typeof r == "function") return e = e(), r(e), function() {
      r(null);
    };
    if (r != null) return e = e(), r.current = e, function() {
      r.current = null;
    };
  }
  function Nu(e, r, n) {
    return n = n != null ? n.concat([e]) : null, ho(4, 4, zu.bind(null, r, e), n);
  }
  function ji() {
  }
  function Ru(e, r) {
    var n = xr();
    r = r === void 0 ? null : r;
    var s = n.memoizedState;
    return s !== null && r !== null && ki(r, s[1]) ? s[0] : (n.memoizedState = [e, r], e);
  }
  function Au(e, r) {
    var n = xr();
    r = r === void 0 ? null : r;
    var s = n.memoizedState;
    return s !== null && r !== null && ki(r, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, r], e);
  }
  function Du(e, r, n) {
    return (Rt & 21) === 0 ? (e.baseState && (e.baseState = !1, ir = !0), e.memoizedState = n) : (Tr(n, r) || (n = uc(), Ne.lanes |= n, At |= n, e.baseState = !0), r);
  }
  function bv(e, r) {
    var n = we;
    we = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = _i.transition;
    _i.transition = {};
    try {
      e(!1), r();
    } finally {
      we = n, _i.transition = s;
    }
  }
  function Lu() {
    return xr().memoizedState;
  }
  function _v(e, r, n) {
    var s = ht(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, Vu(e)) Iu(r, n);
    else if (n = mu(e, r, n, s), n !== null) {
      var l = rr();
      zr(n, e, s, l), Fu(n, r, s);
    }
  }
  function kv(e, r, n) {
    var s = ht(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Vu(e)) Iu(r, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = r.lastRenderedReducer, c !== null)) try {
        var m = r.lastRenderedState, b = c(m, n);
        if (l.hasEagerState = !0, l.eagerState = b, Tr(b, m)) {
          var _ = r.interleaved;
          _ === null ? (l.next = l, hi(r)) : (l.next = _.next, _.next = l), r.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = mu(e, r, l, s), n !== null && (l = rr(), zr(n, e, s, l), Fu(n, r, s));
    }
  }
  function Vu(e) {
    var r = e.alternate;
    return e === Ne || r !== null && r === Ne;
  }
  function Iu(e, r) {
    rn = mo = !0;
    var n = e.pending;
    n === null ? r.next = r : (r.next = n.next, n.next = r), e.pending = r;
  }
  function Fu(e, r, n) {
    if ((n & 4194240) !== 0) {
      var s = r.lanes;
      s &= e.pendingLanes, n |= s, r.lanes = n, zs(e, n);
    }
  }
  var vo = { readContext: wr, useCallback: Qe, useContext: Qe, useEffect: Qe, useImperativeHandle: Qe, useInsertionEffect: Qe, useLayoutEffect: Qe, useMemo: Qe, useReducer: Qe, useRef: Qe, useState: Qe, useDebugValue: Qe, useDeferredValue: Qe, useTransition: Qe, useMutableSource: Qe, useSyncExternalStore: Qe, useId: Qe, unstable_isNewReconciler: !1 }, Sv = { readContext: wr, useCallback: function(e, r) {
    return Fr().memoizedState = [e, r === void 0 ? null : r], e;
  }, useContext: wr, useEffect: Pu, useImperativeHandle: function(e, r, n) {
    return n = n != null ? n.concat([e]) : null, go(
      4194308,
      4,
      zu.bind(null, r, e),
      n
    );
  }, useLayoutEffect: function(e, r) {
    return go(4194308, 4, e, r);
  }, useInsertionEffect: function(e, r) {
    return go(4, 2, e, r);
  }, useMemo: function(e, r) {
    var n = Fr();
    return r = r === void 0 ? null : r, e = e(), n.memoizedState = [e, r], e;
  }, useReducer: function(e, r, n) {
    var s = Fr();
    return r = n !== void 0 ? n(r) : r, s.memoizedState = s.baseState = r, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: r }, s.queue = e, e = e.dispatch = _v.bind(null, Ne, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var r = Fr();
    return e = { current: e }, r.memoizedState = e;
  }, useState: Tu, useDebugValue: ji, useDeferredValue: function(e) {
    return Fr().memoizedState = e;
  }, useTransition: function() {
    var e = Tu(!1), r = e[0];
    return e = bv.bind(null, e[1]), Fr().memoizedState = e, [r, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, r, n) {
    var s = Ne, l = Fr();
    if (Me) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = r(), Ue === null) throw Error(o(349));
      (Rt & 30) !== 0 || bu(s, r, n);
    }
    l.memoizedState = n;
    var c = { value: n, getSnapshot: r };
    return l.queue = c, Pu(ku.bind(
      null,
      s,
      c,
      e
    ), [e]), s.flags |= 2048, nn(9, _u.bind(null, s, c, n, r), void 0, null), n;
  }, useId: function() {
    var e = Fr(), r = Ue.identifierPrefix;
    if (Me) {
      var n = Gr, s = Yr;
      n = (s & ~(1 << 32 - Cr(s) - 1)).toString(32) + n, r = ":" + r + "R" + n, n = tn++, 0 < n && (r += "H" + n.toString(32)), r += ":";
    } else n = xv++, r = ":" + r + "r" + n.toString(32) + ":";
    return e.memoizedState = r;
  }, unstable_isNewReconciler: !1 }, Cv = {
    readContext: wr,
    useCallback: Ru,
    useContext: wr,
    useEffect: Pi,
    useImperativeHandle: Nu,
    useInsertionEffect: ju,
    useLayoutEffect: Mu,
    useMemo: Au,
    useReducer: Ti,
    useRef: Eu,
    useState: function() {
      return Ti(an);
    },
    useDebugValue: ji,
    useDeferredValue: function(e) {
      var r = xr();
      return Du(r, Fe.memoizedState, e);
    },
    useTransition: function() {
      var e = Ti(an)[0], r = xr().memoizedState;
      return [e, r];
    },
    useMutableSource: wu,
    useSyncExternalStore: xu,
    useId: Lu,
    unstable_isNewReconciler: !1
  }, Tv = { readContext: wr, useCallback: Ru, useContext: wr, useEffect: Pi, useImperativeHandle: Nu, useInsertionEffect: ju, useLayoutEffect: Mu, useMemo: Au, useReducer: Ei, useRef: Eu, useState: function() {
    return Ei(an);
  }, useDebugValue: ji, useDeferredValue: function(e) {
    var r = xr();
    return Fe === null ? r.memoizedState = e : Du(r, Fe.memoizedState, e);
  }, useTransition: function() {
    var e = Ei(an)[0], r = xr().memoizedState;
    return [e, r];
  }, useMutableSource: wu, useSyncExternalStore: xu, useId: Lu, unstable_isNewReconciler: !1 };
  function Pr(e, r) {
    if (e && e.defaultProps) {
      r = D({}, r), e = e.defaultProps;
      for (var n in e) r[n] === void 0 && (r[n] = e[n]);
      return r;
    }
    return r;
  }
  function Mi(e, r, n, s) {
    r = e.memoizedState, n = n(s, r), n = n == null ? r : D({}, r, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var yo = { isMounted: function(e) {
    return (e = e._reactInternals) ? Tt(e) === e : !1;
  }, enqueueSetState: function(e, r, n) {
    e = e._reactInternals;
    var s = rr(), l = ht(e), c = Qr(s, l);
    c.payload = r, n != null && (c.callback = n), r = pt(e, c, l), r !== null && (zr(r, e, l, s), co(r, e, l));
  }, enqueueReplaceState: function(e, r, n) {
    e = e._reactInternals;
    var s = rr(), l = ht(e), c = Qr(s, l);
    c.tag = 1, c.payload = r, n != null && (c.callback = n), r = pt(e, c, l), r !== null && (zr(r, e, l, s), co(r, e, l));
  }, enqueueForceUpdate: function(e, r) {
    e = e._reactInternals;
    var n = rr(), s = ht(e), l = Qr(n, s);
    l.tag = 2, r != null && (l.callback = r), r = pt(e, l, s), r !== null && (zr(r, e, s, n), co(r, e, s));
  } };
  function Ou(e, r, n, s, l, c, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, m) : r.prototype && r.prototype.isPureReactComponent ? !Wa(n, s) || !Wa(l, c) : !0;
  }
  function Bu(e, r, n) {
    var s = !1, l = dt, c = r.contextType;
    return typeof c == "object" && c !== null ? c = wr(c) : (l = sr(r) ? Pt : Xe.current, s = r.contextTypes, c = (s = s != null) ? na(e, l) : dt), r = new r(n, c), e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = yo, e.stateNode = r, r._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), r;
  }
  function $u(e, r, n, s) {
    e = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(n, s), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(n, s), r.state !== e && yo.enqueueReplaceState(r, r.state, null);
  }
  function zi(e, r, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, vi(e);
    var c = r.contextType;
    typeof c == "object" && c !== null ? l.context = wr(c) : (c = sr(r) ? Pt : Xe.current, l.context = na(e, c)), l.state = e.memoizedState, c = r.getDerivedStateFromProps, typeof c == "function" && (Mi(e, r, c, n), l.state = e.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (r = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), r !== l.state && yo.enqueueReplaceState(l, l.state, null), uo(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function pa(e, r) {
    try {
      var n = "", s = r;
      do
        n += fe(s), s = s.return;
      while (s);
      var l = n;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: r, stack: l, digest: null };
  }
  function Ni(e, r, n) {
    return { value: e, source: null, stack: n ?? null, digest: r ?? null };
  }
  function Ri(e, r) {
    try {
      console.error(r.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Ev = typeof WeakMap == "function" ? WeakMap : Map;
  function Uu(e, r, n) {
    n = Qr(-1, n), n.tag = 3, n.payload = { element: null };
    var s = r.value;
    return n.callback = function() {
      Co || (Co = !0, Gi = s), Ri(e, r);
    }, n;
  }
  function Wu(e, r, n) {
    n = Qr(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = r.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        Ri(e, r);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (n.callback = function() {
      Ri(e, r), typeof s != "function" && (mt === null ? mt = /* @__PURE__ */ new Set([this]) : mt.add(this));
      var m = r.stack;
      this.componentDidCatch(r.value, { componentStack: m !== null ? m : "" });
    }), n;
  }
  function Hu(e, r, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Ev();
      var l = /* @__PURE__ */ new Set();
      s.set(r, l);
    } else l = s.get(r), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(r, l));
    l.has(n) || (l.add(n), e = Bv.bind(null, e, r, n), r.then(e, e));
  }
  function Ku(e) {
    do {
      var r;
      if ((r = e.tag === 13) && (r = e.memoizedState, r = r !== null ? r.dehydrated !== null : !0), r) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Yu(e, r, n, s, l) {
    return (e.mode & 1) === 0 ? (e === r ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (r = Qr(-1, 1), r.tag = 2, pt(n, r, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Pv = $.ReactCurrentOwner, ir = !1;
  function er(e, r, n, s) {
    r.child = e === null ? fu(r, null, n, s) : la(r, e.child, n, s);
  }
  function Gu(e, r, n, s, l) {
    n = n.render;
    var c = r.ref;
    return ca(r, l), s = Si(e, r, n, s, c, l), n = Ci(), e !== null && !ir ? (r.updateQueue = e.updateQueue, r.flags &= -2053, e.lanes &= ~l, qr(e, r, l)) : (Me && n && ii(r), r.flags |= 1, er(e, r, s, l), r.child);
  }
  function Xu(e, r, n, s, l) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !rl(c) && c.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (r.tag = 15, r.type = c, Qu(e, r, c, s, l)) : (e = zo(n.type, null, s, r, r.mode, l), e.ref = r.ref, e.return = r, r.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var m = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Wa, n(m, s) && e.ref === r.ref) return qr(e, r, l);
    }
    return r.flags |= 1, e = yt(c, s), e.ref = r.ref, e.return = r, r.child = e;
  }
  function Qu(e, r, n, s, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Wa(c, s) && e.ref === r.ref) if (ir = !1, r.pendingProps = s = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (ir = !0);
      else return r.lanes = e.lanes, qr(e, r, l);
    }
    return Ai(e, r, n, s, l);
  }
  function qu(e, r, n) {
    var s = r.pendingProps, l = s.children, c = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((r.mode & 1) === 0) r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ce(ma, hr), hr |= n;
    else {
      if ((n & 1073741824) === 0) return e = c !== null ? c.baseLanes | n : n, r.lanes = r.childLanes = 1073741824, r.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, r.updateQueue = null, Ce(ma, hr), hr |= e, null;
      r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = c !== null ? c.baseLanes : n, Ce(ma, hr), hr |= s;
    }
    else c !== null ? (s = c.baseLanes | n, r.memoizedState = null) : s = n, Ce(ma, hr), hr |= s;
    return er(e, r, l, n), r.child;
  }
  function Zu(e, r) {
    var n = r.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (r.flags |= 512, r.flags |= 2097152);
  }
  function Ai(e, r, n, s, l) {
    var c = sr(n) ? Pt : Xe.current;
    return c = na(r, c), ca(r, l), n = Si(e, r, n, s, c, l), s = Ci(), e !== null && !ir ? (r.updateQueue = e.updateQueue, r.flags &= -2053, e.lanes &= ~l, qr(e, r, l)) : (Me && s && ii(r), r.flags |= 1, er(e, r, n, l), r.child);
  }
  function Ju(e, r, n, s, l) {
    if (sr(n)) {
      var c = !0;
      ro(r);
    } else c = !1;
    if (ca(r, l), r.stateNode === null) xo(e, r), Bu(r, n, s), zi(r, n, s, l), s = !0;
    else if (e === null) {
      var m = r.stateNode, b = r.memoizedProps;
      m.props = b;
      var _ = m.context, j = n.contextType;
      typeof j == "object" && j !== null ? j = wr(j) : (j = sr(n) ? Pt : Xe.current, j = na(r, j));
      var F = n.getDerivedStateFromProps, O = typeof F == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      O || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (b !== s || _ !== j) && $u(r, m, s, j), ut = !1;
      var I = r.memoizedState;
      m.state = I, uo(r, s, m, l), _ = r.memoizedState, b !== s || I !== _ || or.current || ut ? (typeof F == "function" && (Mi(r, n, F, s), _ = r.memoizedState), (b = ut || Ou(r, n, b, s, I, _, j)) ? (O || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = s, r.memoizedState = _), m.props = s, m.state = _, m.context = j, s = b) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), s = !1);
    } else {
      m = r.stateNode, gu(e, r), b = r.memoizedProps, j = r.type === r.elementType ? b : Pr(r.type, b), m.props = j, O = r.pendingProps, I = m.context, _ = n.contextType, typeof _ == "object" && _ !== null ? _ = wr(_) : (_ = sr(n) ? Pt : Xe.current, _ = na(r, _));
      var G = n.getDerivedStateFromProps;
      (F = typeof G == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (b !== O || I !== _) && $u(r, m, s, _), ut = !1, I = r.memoizedState, m.state = I, uo(r, s, m, l);
      var q = r.memoizedState;
      b !== O || I !== q || or.current || ut ? (typeof G == "function" && (Mi(r, n, G, s), q = r.memoizedState), (j = ut || Ou(r, n, j, s, I, q, _) || !1) ? (F || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(s, q, _), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(s, q, _)), typeof m.componentDidUpdate == "function" && (r.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (r.flags |= 1024), r.memoizedProps = s, r.memoizedState = q), m.props = s, m.state = q, m.context = _, s = j) : (typeof m.componentDidUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (r.flags |= 1024), s = !1);
    }
    return Di(e, r, n, s, c, l);
  }
  function Di(e, r, n, s, l, c) {
    Zu(e, r);
    var m = (r.flags & 128) !== 0;
    if (!s && !m) return l && nu(r, n, !1), qr(e, r, c);
    s = r.stateNode, Pv.current = r;
    var b = m && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return r.flags |= 1, e !== null && m ? (r.child = la(r, e.child, null, c), r.child = la(r, null, b, c)) : er(e, r, b, c), r.memoizedState = s.state, l && nu(r, n, !0), r.child;
  }
  function ep(e) {
    var r = e.stateNode;
    r.pendingContext ? tu(e, r.pendingContext, r.pendingContext !== r.context) : r.context && tu(e, r.context, !1), yi(e, r.containerInfo);
  }
  function rp(e, r, n, s, l) {
    return ia(), ui(l), r.flags |= 256, er(e, r, n, s), r.child;
  }
  var Li = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Vi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function tp(e, r, n) {
    var s = r.pendingProps, l = ze.current, c = !1, m = (r.flags & 128) !== 0, b;
    if ((b = m) || (b = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), b ? (c = !0, r.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ce(ze, l & 1), e === null)
      return ci(r), e = r.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((r.mode & 1) === 0 ? r.lanes = 1 : e.data === "$!" ? r.lanes = 8 : r.lanes = 1073741824, null) : (m = s.children, e = s.fallback, c ? (s = r.mode, c = r.child, m = { mode: "hidden", children: m }, (s & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = m) : c = No(m, s, 0, null), e = It(e, s, n, null), c.return = r, e.return = r, c.sibling = e, r.child = c, r.child.memoizedState = Vi(n), r.memoizedState = Li, e) : Ii(r, m));
    if (l = e.memoizedState, l !== null && (b = l.dehydrated, b !== null)) return jv(e, r, m, s, b, l, n);
    if (c) {
      c = s.fallback, m = r.mode, l = e.child, b = l.sibling;
      var _ = { mode: "hidden", children: s.children };
      return (m & 1) === 0 && r.child !== l ? (s = r.child, s.childLanes = 0, s.pendingProps = _, r.deletions = null) : (s = yt(l, _), s.subtreeFlags = l.subtreeFlags & 14680064), b !== null ? c = yt(b, c) : (c = It(c, m, n, null), c.flags |= 2), c.return = r, s.return = r, s.sibling = c, r.child = s, s = c, c = r.child, m = e.child.memoizedState, m = m === null ? Vi(n) : { baseLanes: m.baseLanes | n, cachePool: null, transitions: m.transitions }, c.memoizedState = m, c.childLanes = e.childLanes & ~n, r.memoizedState = Li, s;
    }
    return c = e.child, e = c.sibling, s = yt(c, { mode: "visible", children: s.children }), (r.mode & 1) === 0 && (s.lanes = n), s.return = r, s.sibling = null, e !== null && (n = r.deletions, n === null ? (r.deletions = [e], r.flags |= 16) : n.push(e)), r.child = s, r.memoizedState = null, s;
  }
  function Ii(e, r) {
    return r = No({ mode: "visible", children: r }, e.mode, 0, null), r.return = e, e.child = r;
  }
  function wo(e, r, n, s) {
    return s !== null && ui(s), la(r, e.child, null, n), e = Ii(r, r.pendingProps.children), e.flags |= 2, r.memoizedState = null, e;
  }
  function jv(e, r, n, s, l, c, m) {
    if (n)
      return r.flags & 256 ? (r.flags &= -257, s = Ni(Error(o(422))), wo(e, r, m, s)) : r.memoizedState !== null ? (r.child = e.child, r.flags |= 128, null) : (c = s.fallback, l = r.mode, s = No({ mode: "visible", children: s.children }, l, 0, null), c = It(c, l, m, null), c.flags |= 2, s.return = r, c.return = r, s.sibling = c, r.child = s, (r.mode & 1) !== 0 && la(r, e.child, null, m), r.child.memoizedState = Vi(m), r.memoizedState = Li, c);
    if ((r.mode & 1) === 0) return wo(e, r, m, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var b = s.dgst;
      return s = b, c = Error(o(419)), s = Ni(c, s, void 0), wo(e, r, m, s);
    }
    if (b = (m & e.childLanes) !== 0, ir || b) {
      if (s = Ue, s !== null) {
        switch (m & -m) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (s.suspendedLanes | m)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, Xr(e, l), zr(s, e, l, -1));
      }
      return el(), s = Ni(Error(o(421))), wo(e, r, m, s);
    }
    return l.data === "$?" ? (r.flags |= 128, r.child = e.child, r = $v.bind(null, e), l._reactRetry = r, null) : (e = c.treeContext, gr = it(l.nextSibling), mr = r, Me = !0, Er = null, e !== null && (vr[yr++] = Yr, vr[yr++] = Gr, vr[yr++] = jt, Yr = e.id, Gr = e.overflow, jt = r), r = Ii(r, s.children), r.flags |= 4096, r);
  }
  function ap(e, r, n) {
    e.lanes |= r;
    var s = e.alternate;
    s !== null && (s.lanes |= r), gi(e.return, r, n);
  }
  function Fi(e, r, n, s, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: r, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (c.isBackwards = r, c.rendering = null, c.renderingStartTime = 0, c.last = s, c.tail = n, c.tailMode = l);
  }
  function np(e, r, n) {
    var s = r.pendingProps, l = s.revealOrder, c = s.tail;
    if (er(e, r, s.children, n), s = ze.current, (s & 2) !== 0) s = s & 1 | 2, r.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = r.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ap(e, n, r);
        else if (e.tag === 19) ap(e, n, r);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === r) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === r) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      s &= 1;
    }
    if (Ce(ze, s), (r.mode & 1) === 0) r.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = r.child, l = null; n !== null; ) e = n.alternate, e !== null && po(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = r.child, r.child = null) : (l = n.sibling, n.sibling = null), Fi(r, !1, l, n, c);
        break;
      case "backwards":
        for (n = null, l = r.child, r.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && po(e) === null) {
            r.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Fi(r, !0, n, null, c);
        break;
      case "together":
        Fi(r, !1, null, null, void 0);
        break;
      default:
        r.memoizedState = null;
    }
    return r.child;
  }
  function xo(e, r) {
    (r.mode & 1) === 0 && e !== null && (e.alternate = null, r.alternate = null, r.flags |= 2);
  }
  function qr(e, r, n) {
    if (e !== null && (r.dependencies = e.dependencies), At |= r.lanes, (n & r.childLanes) === 0) return null;
    if (e !== null && r.child !== e.child) throw Error(o(153));
    if (r.child !== null) {
      for (e = r.child, n = yt(e, e.pendingProps), r.child = n, n.return = r; e.sibling !== null; ) e = e.sibling, n = n.sibling = yt(e, e.pendingProps), n.return = r;
      n.sibling = null;
    }
    return r.child;
  }
  function Mv(e, r, n) {
    switch (r.tag) {
      case 3:
        ep(r), ia();
        break;
      case 5:
        yu(r);
        break;
      case 1:
        sr(r.type) && ro(r);
        break;
      case 4:
        yi(r, r.stateNode.containerInfo);
        break;
      case 10:
        var s = r.type._context, l = r.memoizedProps.value;
        Ce(io, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = r.memoizedState, s !== null)
          return s.dehydrated !== null ? (Ce(ze, ze.current & 1), r.flags |= 128, null) : (n & r.child.childLanes) !== 0 ? tp(e, r, n) : (Ce(ze, ze.current & 1), e = qr(e, r, n), e !== null ? e.sibling : null);
        Ce(ze, ze.current & 1);
        break;
      case 19:
        if (s = (n & r.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return np(e, r, n);
          r.flags |= 128;
        }
        if (l = r.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ce(ze, ze.current), s) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, qu(e, r, n);
    }
    return qr(e, r, n);
  }
  var op, Oi, sp, ip;
  op = function(e, r) {
    for (var n = r.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === r) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === r) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, Oi = function() {
  }, sp = function(e, r, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = r.stateNode, Nt(Ir.current);
      var c = null;
      switch (n) {
        case "input":
          l = gs(e, l), s = gs(e, s), c = [];
          break;
        case "select":
          l = D({}, l, { value: void 0 }), s = D({}, s, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = ys(e, l), s = ys(e, s), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Zn);
      }
      xs(n, s);
      var m;
      n = null;
      for (j in l) if (!s.hasOwnProperty(j) && l.hasOwnProperty(j) && l[j] != null) if (j === "style") {
        var b = l[j];
        for (m in b) b.hasOwnProperty(m) && (n || (n = {}), n[m] = "");
      } else j !== "dangerouslySetInnerHTML" && j !== "children" && j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && j !== "autoFocus" && (d.hasOwnProperty(j) ? c || (c = []) : (c = c || []).push(j, null));
      for (j in s) {
        var _ = s[j];
        if (b = l != null ? l[j] : void 0, s.hasOwnProperty(j) && _ !== b && (_ != null || b != null)) if (j === "style") if (b) {
          for (m in b) !b.hasOwnProperty(m) || _ && _.hasOwnProperty(m) || (n || (n = {}), n[m] = "");
          for (m in _) _.hasOwnProperty(m) && b[m] !== _[m] && (n || (n = {}), n[m] = _[m]);
        } else n || (c || (c = []), c.push(
          j,
          n
        )), n = _;
        else j === "dangerouslySetInnerHTML" ? (_ = _ ? _.__html : void 0, b = b ? b.__html : void 0, _ != null && b !== _ && (c = c || []).push(j, _)) : j === "children" ? typeof _ != "string" && typeof _ != "number" || (c = c || []).push(j, "" + _) : j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && (d.hasOwnProperty(j) ? (_ != null && j === "onScroll" && Te("scroll", e), c || b === _ || (c = [])) : (c = c || []).push(j, _));
      }
      n && (c = c || []).push("style", n);
      var j = c;
      (r.updateQueue = j) && (r.flags |= 4);
    }
  }, ip = function(e, r, n, s) {
    n !== s && (r.flags |= 4);
  };
  function on(e, r) {
    if (!Me) switch (e.tailMode) {
      case "hidden":
        r = e.tail;
        for (var n = null; r !== null; ) r.alternate !== null && (n = r), r = r.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var s = null; n !== null; ) n.alternate !== null && (s = n), n = n.sibling;
        s === null ? r || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null;
    }
  }
  function qe(e) {
    var r = e.alternate !== null && e.alternate.child === e.child, n = 0, s = 0;
    if (r) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags & 14680064, s |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags, s |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= s, e.childLanes = n, r;
  }
  function zv(e, r, n) {
    var s = r.pendingProps;
    switch (li(r), r.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qe(r), null;
      case 1:
        return sr(r.type) && eo(), qe(r), null;
      case 3:
        return s = r.stateNode, ua(), Ee(or), Ee(Xe), bi(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (oo(r) ? r.flags |= 4 : e === null || e.memoizedState.isDehydrated && (r.flags & 256) === 0 || (r.flags |= 1024, Er !== null && (qi(Er), Er = null))), Oi(e, r), qe(r), null;
      case 5:
        wi(r);
        var l = Nt(en.current);
        if (n = r.type, e !== null && r.stateNode != null) sp(e, r, n, s, l), e.ref !== r.ref && (r.flags |= 512, r.flags |= 2097152);
        else {
          if (!s) {
            if (r.stateNode === null) throw Error(o(166));
            return qe(r), null;
          }
          if (e = Nt(Ir.current), oo(r)) {
            s = r.stateNode, n = r.type;
            var c = r.memoizedProps;
            switch (s[Vr] = r, s[Xa] = c, e = (r.mode & 1) !== 0, n) {
              case "dialog":
                Te("cancel", s), Te("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                Te("load", s);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Ka.length; l++) Te(Ka[l], s);
                break;
              case "source":
                Te("error", s);
                break;
              case "img":
              case "image":
              case "link":
                Te(
                  "error",
                  s
                ), Te("load", s);
                break;
              case "details":
                Te("toggle", s);
                break;
              case "input":
                Bd(s, c), Te("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!c.multiple }, Te("invalid", s);
                break;
              case "textarea":
                Wd(s, c), Te("invalid", s);
            }
            xs(n, c), l = null;
            for (var m in c) if (c.hasOwnProperty(m)) {
              var b = c[m];
              m === "children" ? typeof b == "string" ? s.textContent !== b && (c.suppressHydrationWarning !== !0 && qn(s.textContent, b, e), l = ["children", b]) : typeof b == "number" && s.textContent !== "" + b && (c.suppressHydrationWarning !== !0 && qn(
                s.textContent,
                b,
                e
              ), l = ["children", "" + b]) : d.hasOwnProperty(m) && b != null && m === "onScroll" && Te("scroll", s);
            }
            switch (n) {
              case "input":
                Pn(s), Ud(s, c, !0);
                break;
              case "textarea":
                Pn(s), Kd(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (s.onclick = Zn);
            }
            s = l, r.updateQueue = s, s !== null && (r.flags |= 4);
          } else {
            m = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Yd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = m.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = m.createElement(n, { is: s.is }) : (e = m.createElement(n), n === "select" && (m = e, s.multiple ? m.multiple = !0 : s.size && (m.size = s.size))) : e = m.createElementNS(e, n), e[Vr] = r, e[Xa] = s, op(e, r, !1, !1), r.stateNode = e;
            e: {
              switch (m = bs(n, s), n) {
                case "dialog":
                  Te("cancel", e), Te("close", e), l = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Te("load", e), l = s;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Ka.length; l++) Te(Ka[l], e);
                  l = s;
                  break;
                case "source":
                  Te("error", e), l = s;
                  break;
                case "img":
                case "image":
                case "link":
                  Te(
                    "error",
                    e
                  ), Te("load", e), l = s;
                  break;
                case "details":
                  Te("toggle", e), l = s;
                  break;
                case "input":
                  Bd(e, s), l = gs(e, s), Te("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = D({}, s, { value: void 0 }), Te("invalid", e);
                  break;
                case "textarea":
                  Wd(e, s), l = ys(e, s), Te("invalid", e);
                  break;
                default:
                  l = s;
              }
              xs(n, l), b = l;
              for (c in b) if (b.hasOwnProperty(c)) {
                var _ = b[c];
                c === "style" ? Qd(e, _) : c === "dangerouslySetInnerHTML" ? (_ = _ ? _.__html : void 0, _ != null && Gd(e, _)) : c === "children" ? typeof _ == "string" ? (n !== "textarea" || _ !== "") && Ea(e, _) : typeof _ == "number" && Ea(e, "" + _) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? _ != null && c === "onScroll" && Te("scroll", e) : _ != null && U(e, c, _, m));
              }
              switch (n) {
                case "input":
                  Pn(e), Ud(e, s, !1);
                  break;
                case "textarea":
                  Pn(e), Kd(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + ye(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, c = s.value, c != null ? Kt(e, !!s.multiple, c, !1) : s.defaultValue != null && Kt(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Zn);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s = !!s.autoFocus;
                  break e;
                case "img":
                  s = !0;
                  break e;
                default:
                  s = !1;
              }
            }
            s && (r.flags |= 4);
          }
          r.ref !== null && (r.flags |= 512, r.flags |= 2097152);
        }
        return qe(r), null;
      case 6:
        if (e && r.stateNode != null) ip(e, r, e.memoizedProps, s);
        else {
          if (typeof s != "string" && r.stateNode === null) throw Error(o(166));
          if (n = Nt(en.current), Nt(Ir.current), oo(r)) {
            if (s = r.stateNode, n = r.memoizedProps, s[Vr] = r, (c = s.nodeValue !== n) && (e = mr, e !== null)) switch (e.tag) {
              case 3:
                qn(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && qn(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            c && (r.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[Vr] = r, r.stateNode = s;
        }
        return qe(r), null;
      case 13:
        if (Ee(ze), s = r.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Me && gr !== null && (r.mode & 1) !== 0 && (r.flags & 128) === 0) cu(), ia(), r.flags |= 98560, c = !1;
          else if (c = oo(r), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(o(318));
              if (c = r.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
              c[Vr] = r;
            } else ia(), (r.flags & 128) === 0 && (r.memoizedState = null), r.flags |= 4;
            qe(r), c = !1;
          } else Er !== null && (qi(Er), Er = null), c = !0;
          if (!c) return r.flags & 65536 ? r : null;
        }
        return (r.flags & 128) !== 0 ? (r.lanes = n, r) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (r.child.flags |= 8192, (r.mode & 1) !== 0 && (e === null || (ze.current & 1) !== 0 ? Oe === 0 && (Oe = 3) : el())), r.updateQueue !== null && (r.flags |= 4), qe(r), null);
      case 4:
        return ua(), Oi(e, r), e === null && Ya(r.stateNode.containerInfo), qe(r), null;
      case 10:
        return mi(r.type._context), qe(r), null;
      case 17:
        return sr(r.type) && eo(), qe(r), null;
      case 19:
        if (Ee(ze), c = r.memoizedState, c === null) return qe(r), null;
        if (s = (r.flags & 128) !== 0, m = c.rendering, m === null) if (s) on(c, !1);
        else {
          if (Oe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = r.child; e !== null; ) {
            if (m = po(e), m !== null) {
              for (r.flags |= 128, on(c, !1), s = m.updateQueue, s !== null && (r.updateQueue = s, r.flags |= 4), r.subtreeFlags = 0, s = n, n = r.child; n !== null; ) c = n, e = s, c.flags &= 14680066, m = c.alternate, m === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = m.childLanes, c.lanes = m.lanes, c.child = m.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = m.memoizedProps, c.memoizedState = m.memoizedState, c.updateQueue = m.updateQueue, c.type = m.type, e = m.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ce(ze, ze.current & 1 | 2), r.child;
            }
            e = e.sibling;
          }
          c.tail !== null && De() > ga && (r.flags |= 128, s = !0, on(c, !1), r.lanes = 4194304);
        }
        else {
          if (!s) if (e = po(m), e !== null) {
            if (r.flags |= 128, s = !0, n = e.updateQueue, n !== null && (r.updateQueue = n, r.flags |= 4), on(c, !0), c.tail === null && c.tailMode === "hidden" && !m.alternate && !Me) return qe(r), null;
          } else 2 * De() - c.renderingStartTime > ga && n !== 1073741824 && (r.flags |= 128, s = !0, on(c, !1), r.lanes = 4194304);
          c.isBackwards ? (m.sibling = r.child, r.child = m) : (n = c.last, n !== null ? n.sibling = m : r.child = m, c.last = m);
        }
        return c.tail !== null ? (r = c.tail, c.rendering = r, c.tail = r.sibling, c.renderingStartTime = De(), r.sibling = null, n = ze.current, Ce(ze, s ? n & 1 | 2 : n & 1), r) : (qe(r), null);
      case 22:
      case 23:
        return Ji(), s = r.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (r.flags |= 8192), s && (r.mode & 1) !== 0 ? (hr & 1073741824) !== 0 && (qe(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : qe(r), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, r.tag));
  }
  function Nv(e, r) {
    switch (li(r), r.tag) {
      case 1:
        return sr(r.type) && eo(), e = r.flags, e & 65536 ? (r.flags = e & -65537 | 128, r) : null;
      case 3:
        return ua(), Ee(or), Ee(Xe), bi(), e = r.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (r.flags = e & -65537 | 128, r) : null;
      case 5:
        return wi(r), null;
      case 13:
        if (Ee(ze), e = r.memoizedState, e !== null && e.dehydrated !== null) {
          if (r.alternate === null) throw Error(o(340));
          ia();
        }
        return e = r.flags, e & 65536 ? (r.flags = e & -65537 | 128, r) : null;
      case 19:
        return Ee(ze), null;
      case 4:
        return ua(), null;
      case 10:
        return mi(r.type._context), null;
      case 22:
      case 23:
        return Ji(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var bo = !1, Ze = !1, Rv = typeof WeakSet == "function" ? WeakSet : Set, Q = null;
  function fa(e, r) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      Ae(e, r, s);
    }
    else n.current = null;
  }
  function Bi(e, r, n) {
    try {
      n();
    } catch (s) {
      Ae(e, r, s);
    }
  }
  var lp = !1;
  function Av(e, r) {
    if (Js = On, e = Oc(), Hs(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var l = s.anchorOffset, c = s.focusNode;
          s = s.focusOffset;
          try {
            n.nodeType, c.nodeType;
          } catch {
            n = null;
            break e;
          }
          var m = 0, b = -1, _ = -1, j = 0, F = 0, O = e, I = null;
          r: for (; ; ) {
            for (var G; O !== n || l !== 0 && O.nodeType !== 3 || (b = m + l), O !== c || s !== 0 && O.nodeType !== 3 || (_ = m + s), O.nodeType === 3 && (m += O.nodeValue.length), (G = O.firstChild) !== null; )
              I = O, O = G;
            for (; ; ) {
              if (O === e) break r;
              if (I === n && ++j === l && (b = m), I === c && ++F === s && (_ = m), (G = O.nextSibling) !== null) break;
              O = I, I = O.parentNode;
            }
            O = G;
          }
          n = b === -1 || _ === -1 ? null : { start: b, end: _ };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (ei = { focusedElem: e, selectionRange: n }, On = !1, Q = r; Q !== null; ) if (r = Q, e = r.child, (r.subtreeFlags & 1028) !== 0 && e !== null) e.return = r, Q = e;
    else for (; Q !== null; ) {
      r = Q;
      try {
        var q = r.alternate;
        if ((r.flags & 1024) !== 0) switch (r.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (q !== null) {
              var ee = q.memoizedProps, Le = q.memoizedState, T = r.stateNode, S = T.getSnapshotBeforeUpdate(r.elementType === r.type ? ee : Pr(r.type, ee), Le);
              T.__reactInternalSnapshotBeforeUpdate = S;
            }
            break;
          case 3:
            var E = r.stateNode.containerInfo;
            E.nodeType === 1 ? E.textContent = "" : E.nodeType === 9 && E.documentElement && E.removeChild(E.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (H) {
        Ae(r, r.return, H);
      }
      if (e = r.sibling, e !== null) {
        e.return = r.return, Q = e;
        break;
      }
      Q = r.return;
    }
    return q = lp, lp = !1, q;
  }
  function sn(e, r, n) {
    var s = r.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && Bi(r, n, c);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function _o(e, r) {
    if (r = r.updateQueue, r = r !== null ? r.lastEffect : null, r !== null) {
      var n = r = r.next;
      do {
        if ((n.tag & e) === e) {
          var s = n.create;
          n.destroy = s();
        }
        n = n.next;
      } while (n !== r);
    }
  }
  function $i(e) {
    var r = e.ref;
    if (r !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof r == "function" ? r(e) : r.current = e;
    }
  }
  function dp(e) {
    var r = e.alternate;
    r !== null && (e.alternate = null, dp(r)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (r = e.stateNode, r !== null && (delete r[Vr], delete r[Xa], delete r[ni], delete r[hv], delete r[vv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function cp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function up(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || cp(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ui(e, r, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, r ? n.nodeType === 8 ? n.parentNode.insertBefore(e, r) : n.insertBefore(e, r) : (n.nodeType === 8 ? (r = n.parentNode, r.insertBefore(e, n)) : (r = n, r.appendChild(e)), n = n._reactRootContainer, n != null || r.onclick !== null || (r.onclick = Zn));
    else if (s !== 4 && (e = e.child, e !== null)) for (Ui(e, r, n), e = e.sibling; e !== null; ) Ui(e, r, n), e = e.sibling;
  }
  function Wi(e, r, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, r ? n.insertBefore(e, r) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (Wi(e, r, n), e = e.sibling; e !== null; ) Wi(e, r, n), e = e.sibling;
  }
  var He = null, jr = !1;
  function ft(e, r, n) {
    for (n = n.child; n !== null; ) pp(e, r, n), n = n.sibling;
  }
  function pp(e, r, n) {
    if (Lr && typeof Lr.onCommitFiberUnmount == "function") try {
      Lr.onCommitFiberUnmount(An, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ze || fa(n, r);
      case 6:
        var s = He, l = jr;
        He = null, ft(e, r, n), He = s, jr = l, He !== null && (jr ? (e = He, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : He.removeChild(n.stateNode));
        break;
      case 18:
        He !== null && (jr ? (e = He, n = n.stateNode, e.nodeType === 8 ? ai(e.parentNode, n) : e.nodeType === 1 && ai(e, n), Ia(e)) : ai(He, n.stateNode));
        break;
      case 4:
        s = He, l = jr, He = n.stateNode.containerInfo, jr = !0, ft(e, r, n), He = s, jr = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var c = l, m = c.destroy;
            c = c.tag, m !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Bi(n, r, m), l = l.next;
          } while (l !== s);
        }
        ft(e, r, n);
        break;
      case 1:
        if (!Ze && (fa(n, r), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (b) {
          Ae(n, r, b);
        }
        ft(e, r, n);
        break;
      case 21:
        ft(e, r, n);
        break;
      case 22:
        n.mode & 1 ? (Ze = (s = Ze) || n.memoizedState !== null, ft(e, r, n), Ze = s) : ft(e, r, n);
        break;
      default:
        ft(e, r, n);
    }
  }
  function fp(e) {
    var r = e.updateQueue;
    if (r !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Rv()), r.forEach(function(s) {
        var l = Uv.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function Mr(e, r) {
    var n = r.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var c = e, m = r, b = m;
        e: for (; b !== null; ) {
          switch (b.tag) {
            case 5:
              He = b.stateNode, jr = !1;
              break e;
            case 3:
              He = b.stateNode.containerInfo, jr = !0;
              break e;
            case 4:
              He = b.stateNode.containerInfo, jr = !0;
              break e;
          }
          b = b.return;
        }
        if (He === null) throw Error(o(160));
        pp(c, m, l), He = null, jr = !1;
        var _ = l.alternate;
        _ !== null && (_.return = null), l.return = null;
      } catch (j) {
        Ae(l, r, j);
      }
    }
    if (r.subtreeFlags & 12854) for (r = r.child; r !== null; ) mp(r, e), r = r.sibling;
  }
  function mp(e, r) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Mr(r, e), Or(e), s & 4) {
          try {
            sn(3, e, e.return), _o(3, e);
          } catch (ee) {
            Ae(e, e.return, ee);
          }
          try {
            sn(5, e, e.return);
          } catch (ee) {
            Ae(e, e.return, ee);
          }
        }
        break;
      case 1:
        Mr(r, e), Or(e), s & 512 && n !== null && fa(n, n.return);
        break;
      case 5:
        if (Mr(r, e), Or(e), s & 512 && n !== null && fa(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Ea(l, "");
          } catch (ee) {
            Ae(e, e.return, ee);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, m = n !== null ? n.memoizedProps : c, b = e.type, _ = e.updateQueue;
          if (e.updateQueue = null, _ !== null) try {
            b === "input" && c.type === "radio" && c.name != null && $d(l, c), bs(b, m);
            var j = bs(b, c);
            for (m = 0; m < _.length; m += 2) {
              var F = _[m], O = _[m + 1];
              F === "style" ? Qd(l, O) : F === "dangerouslySetInnerHTML" ? Gd(l, O) : F === "children" ? Ea(l, O) : U(l, F, O, j);
            }
            switch (b) {
              case "input":
                hs(l, c);
                break;
              case "textarea":
                Hd(l, c);
                break;
              case "select":
                var I = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var G = c.value;
                G != null ? Kt(l, !!c.multiple, G, !1) : I !== !!c.multiple && (c.defaultValue != null ? Kt(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Kt(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[Xa] = c;
          } catch (ee) {
            Ae(e, e.return, ee);
          }
        }
        break;
      case 6:
        if (Mr(r, e), Or(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (ee) {
            Ae(e, e.return, ee);
          }
        }
        break;
      case 3:
        if (Mr(r, e), Or(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Ia(r.containerInfo);
        } catch (ee) {
          Ae(e, e.return, ee);
        }
        break;
      case 4:
        Mr(r, e), Or(e);
        break;
      case 13:
        Mr(r, e), Or(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (Yi = De())), s & 4 && fp(e);
        break;
      case 22:
        if (F = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ze = (j = Ze) || F, Mr(r, e), Ze = j) : Mr(r, e), Or(e), s & 8192) {
          if (j = e.memoizedState !== null, (e.stateNode.isHidden = j) && !F && (e.mode & 1) !== 0) for (Q = e, F = e.child; F !== null; ) {
            for (O = Q = F; Q !== null; ) {
              switch (I = Q, G = I.child, I.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  sn(4, I, I.return);
                  break;
                case 1:
                  fa(I, I.return);
                  var q = I.stateNode;
                  if (typeof q.componentWillUnmount == "function") {
                    s = I, n = I.return;
                    try {
                      r = s, q.props = r.memoizedProps, q.state = r.memoizedState, q.componentWillUnmount();
                    } catch (ee) {
                      Ae(s, n, ee);
                    }
                  }
                  break;
                case 5:
                  fa(I, I.return);
                  break;
                case 22:
                  if (I.memoizedState !== null) {
                    vp(O);
                    continue;
                  }
              }
              G !== null ? (G.return = I, Q = G) : vp(O);
            }
            F = F.sibling;
          }
          e: for (F = null, O = e; ; ) {
            if (O.tag === 5) {
              if (F === null) {
                F = O;
                try {
                  l = O.stateNode, j ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (b = O.stateNode, _ = O.memoizedProps.style, m = _ != null && _.hasOwnProperty("display") ? _.display : null, b.style.display = Xd("display", m));
                } catch (ee) {
                  Ae(e, e.return, ee);
                }
              }
            } else if (O.tag === 6) {
              if (F === null) try {
                O.stateNode.nodeValue = j ? "" : O.memoizedProps;
              } catch (ee) {
                Ae(e, e.return, ee);
              }
            } else if ((O.tag !== 22 && O.tag !== 23 || O.memoizedState === null || O === e) && O.child !== null) {
              O.child.return = O, O = O.child;
              continue;
            }
            if (O === e) break e;
            for (; O.sibling === null; ) {
              if (O.return === null || O.return === e) break e;
              F === O && (F = null), O = O.return;
            }
            F === O && (F = null), O.sibling.return = O.return, O = O.sibling;
          }
        }
        break;
      case 19:
        Mr(r, e), Or(e), s & 4 && fp(e);
        break;
      case 21:
        break;
      default:
        Mr(
          r,
          e
        ), Or(e);
    }
  }
  function Or(e) {
    var r = e.flags;
    if (r & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (cp(n)) {
              var s = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (s.tag) {
          case 5:
            var l = s.stateNode;
            s.flags & 32 && (Ea(l, ""), s.flags &= -33);
            var c = up(e);
            Wi(e, c, l);
            break;
          case 3:
          case 4:
            var m = s.stateNode.containerInfo, b = up(e);
            Ui(e, b, m);
            break;
          default:
            throw Error(o(161));
        }
      } catch (_) {
        Ae(e, e.return, _);
      }
      e.flags &= -3;
    }
    r & 4096 && (e.flags &= -4097);
  }
  function Dv(e, r, n) {
    Q = e, gp(e);
  }
  function gp(e, r, n) {
    for (var s = (e.mode & 1) !== 0; Q !== null; ) {
      var l = Q, c = l.child;
      if (l.tag === 22 && s) {
        var m = l.memoizedState !== null || bo;
        if (!m) {
          var b = l.alternate, _ = b !== null && b.memoizedState !== null || Ze;
          b = bo;
          var j = Ze;
          if (bo = m, (Ze = _) && !j) for (Q = l; Q !== null; ) m = Q, _ = m.child, m.tag === 22 && m.memoizedState !== null ? yp(l) : _ !== null ? (_.return = m, Q = _) : yp(l);
          for (; c !== null; ) Q = c, gp(c), c = c.sibling;
          Q = l, bo = b, Ze = j;
        }
        hp(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, Q = c) : hp(e);
    }
  }
  function hp(e) {
    for (; Q !== null; ) {
      var r = Q;
      if ((r.flags & 8772) !== 0) {
        var n = r.alternate;
        try {
          if ((r.flags & 8772) !== 0) switch (r.tag) {
            case 0:
            case 11:
            case 15:
              Ze || _o(5, r);
              break;
            case 1:
              var s = r.stateNode;
              if (r.flags & 4 && !Ze) if (n === null) s.componentDidMount();
              else {
                var l = r.elementType === r.type ? n.memoizedProps : Pr(r.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var c = r.updateQueue;
              c !== null && vu(r, c, s);
              break;
            case 3:
              var m = r.updateQueue;
              if (m !== null) {
                if (n = null, r.child !== null) switch (r.child.tag) {
                  case 5:
                    n = r.child.stateNode;
                    break;
                  case 1:
                    n = r.child.stateNode;
                }
                vu(r, m, n);
              }
              break;
            case 5:
              var b = r.stateNode;
              if (n === null && r.flags & 4) {
                n = b;
                var _ = r.memoizedProps;
                switch (r.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    _.autoFocus && n.focus();
                    break;
                  case "img":
                    _.src && (n.src = _.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (r.memoizedState === null) {
                var j = r.alternate;
                if (j !== null) {
                  var F = j.memoizedState;
                  if (F !== null) {
                    var O = F.dehydrated;
                    O !== null && Ia(O);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(o(163));
          }
          Ze || r.flags & 512 && $i(r);
        } catch (I) {
          Ae(r, r.return, I);
        }
      }
      if (r === e) {
        Q = null;
        break;
      }
      if (n = r.sibling, n !== null) {
        n.return = r.return, Q = n;
        break;
      }
      Q = r.return;
    }
  }
  function vp(e) {
    for (; Q !== null; ) {
      var r = Q;
      if (r === e) {
        Q = null;
        break;
      }
      var n = r.sibling;
      if (n !== null) {
        n.return = r.return, Q = n;
        break;
      }
      Q = r.return;
    }
  }
  function yp(e) {
    for (; Q !== null; ) {
      var r = Q;
      try {
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            var n = r.return;
            try {
              _o(4, r);
            } catch (_) {
              Ae(r, n, _);
            }
            break;
          case 1:
            var s = r.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = r.return;
              try {
                s.componentDidMount();
              } catch (_) {
                Ae(r, l, _);
              }
            }
            var c = r.return;
            try {
              $i(r);
            } catch (_) {
              Ae(r, c, _);
            }
            break;
          case 5:
            var m = r.return;
            try {
              $i(r);
            } catch (_) {
              Ae(r, m, _);
            }
        }
      } catch (_) {
        Ae(r, r.return, _);
      }
      if (r === e) {
        Q = null;
        break;
      }
      var b = r.sibling;
      if (b !== null) {
        b.return = r.return, Q = b;
        break;
      }
      Q = r.return;
    }
  }
  var Lv = Math.ceil, ko = $.ReactCurrentDispatcher, Hi = $.ReactCurrentOwner, br = $.ReactCurrentBatchConfig, he = 0, Ue = null, Ve = null, Ke = 0, hr = 0, ma = lt(0), Oe = 0, ln = null, At = 0, So = 0, Ki = 0, dn = null, lr = null, Yi = 0, ga = 1 / 0, Zr = null, Co = !1, Gi = null, mt = null, To = !1, gt = null, Eo = 0, cn = 0, Xi = null, Po = -1, jo = 0;
  function rr() {
    return (he & 6) !== 0 ? De() : Po !== -1 ? Po : Po = De();
  }
  function ht(e) {
    return (e.mode & 1) === 0 ? 1 : (he & 2) !== 0 && Ke !== 0 ? Ke & -Ke : wv.transition !== null ? (jo === 0 && (jo = uc()), jo) : (e = we, e !== 0 || (e = window.event, e = e === void 0 ? 16 : xc(e.type)), e);
  }
  function zr(e, r, n, s) {
    if (50 < cn) throw cn = 0, Xi = null, Error(o(185));
    Ra(e, n, s), ((he & 2) === 0 || e !== Ue) && (e === Ue && ((he & 2) === 0 && (So |= n), Oe === 4 && vt(e, Ke)), dr(e, s), n === 1 && he === 0 && (r.mode & 1) === 0 && (ga = De() + 500, to && ct()));
  }
  function dr(e, r) {
    var n = e.callbackNode;
    wh(e, r);
    var s = Vn(e, e === Ue ? Ke : 0);
    if (s === 0) n !== null && lc(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (r = s & -s, e.callbackPriority !== r) {
      if (n != null && lc(n), r === 1) e.tag === 0 ? yv(xp.bind(null, e)) : ou(xp.bind(null, e)), mv(function() {
        (he & 6) === 0 && ct();
      }), n = null;
      else {
        switch (pc(s)) {
          case 1:
            n = Ps;
            break;
          case 4:
            n = dc;
            break;
          case 16:
            n = Rn;
            break;
          case 536870912:
            n = cc;
            break;
          default:
            n = Rn;
        }
        n = Pp(n, wp.bind(null, e));
      }
      e.callbackPriority = r, e.callbackNode = n;
    }
  }
  function wp(e, r) {
    if (Po = -1, jo = 0, (he & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (ha() && e.callbackNode !== n) return null;
    var s = Vn(e, e === Ue ? Ke : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || r) r = Mo(e, s);
    else {
      r = s;
      var l = he;
      he |= 2;
      var c = _p();
      (Ue !== e || Ke !== r) && (Zr = null, ga = De() + 500, Lt(e, r));
      do
        try {
          Fv();
          break;
        } catch (b) {
          bp(e, b);
        }
      while (!0);
      fi(), ko.current = c, he = l, Ve !== null ? r = 0 : (Ue = null, Ke = 0, r = Oe);
    }
    if (r !== 0) {
      if (r === 2 && (l = js(e), l !== 0 && (s = l, r = Qi(e, l))), r === 1) throw n = ln, Lt(e, 0), vt(e, s), dr(e, De()), n;
      if (r === 6) vt(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !Vv(l) && (r = Mo(e, s), r === 2 && (c = js(e), c !== 0 && (s = c, r = Qi(e, c))), r === 1)) throw n = ln, Lt(e, 0), vt(e, s), dr(e, De()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, r) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Vt(e, lr, Zr);
            break;
          case 3:
            if (vt(e, s), (s & 130023424) === s && (r = Yi + 500 - De(), 10 < r)) {
              if (Vn(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                rr(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = ti(Vt.bind(null, e, lr, Zr), r);
              break;
            }
            Vt(e, lr, Zr);
            break;
          case 4:
            if (vt(e, s), (s & 4194240) === s) break;
            for (r = e.eventTimes, l = -1; 0 < s; ) {
              var m = 31 - Cr(s);
              c = 1 << m, m = r[m], m > l && (l = m), s &= ~c;
            }
            if (s = l, s = De() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * Lv(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = ti(Vt.bind(null, e, lr, Zr), s);
              break;
            }
            Vt(e, lr, Zr);
            break;
          case 5:
            Vt(e, lr, Zr);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return dr(e, De()), e.callbackNode === n ? wp.bind(null, e) : null;
  }
  function Qi(e, r) {
    var n = dn;
    return e.current.memoizedState.isDehydrated && (Lt(e, r).flags |= 256), e = Mo(e, r), e !== 2 && (r = lr, lr = n, r !== null && qi(r)), e;
  }
  function qi(e) {
    lr === null ? lr = e : lr.push.apply(lr, e);
  }
  function Vv(e) {
    for (var r = e; ; ) {
      if (r.flags & 16384) {
        var n = r.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var l = n[s], c = l.getSnapshot;
          l = l.value;
          try {
            if (!Tr(c(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = r.child, r.subtreeFlags & 16384 && n !== null) n.return = r, r = n;
      else {
        if (r === e) break;
        for (; r.sibling === null; ) {
          if (r.return === null || r.return === e) return !0;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
    }
    return !0;
  }
  function vt(e, r) {
    for (r &= ~Ki, r &= ~So, e.suspendedLanes |= r, e.pingedLanes &= ~r, e = e.expirationTimes; 0 < r; ) {
      var n = 31 - Cr(r), s = 1 << n;
      e[n] = -1, r &= ~s;
    }
  }
  function xp(e) {
    if ((he & 6) !== 0) throw Error(o(327));
    ha();
    var r = Vn(e, 0);
    if ((r & 1) === 0) return dr(e, De()), null;
    var n = Mo(e, r);
    if (e.tag !== 0 && n === 2) {
      var s = js(e);
      s !== 0 && (r = s, n = Qi(e, s));
    }
    if (n === 1) throw n = ln, Lt(e, 0), vt(e, r), dr(e, De()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = r, Vt(e, lr, Zr), dr(e, De()), null;
  }
  function Zi(e, r) {
    var n = he;
    he |= 1;
    try {
      return e(r);
    } finally {
      he = n, he === 0 && (ga = De() + 500, to && ct());
    }
  }
  function Dt(e) {
    gt !== null && gt.tag === 0 && (he & 6) === 0 && ha();
    var r = he;
    he |= 1;
    var n = br.transition, s = we;
    try {
      if (br.transition = null, we = 1, e) return e();
    } finally {
      we = s, br.transition = n, he = r, (he & 6) === 0 && ct();
    }
  }
  function Ji() {
    hr = ma.current, Ee(ma);
  }
  function Lt(e, r) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, fv(n)), Ve !== null) for (n = Ve.return; n !== null; ) {
      var s = n;
      switch (li(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && eo();
          break;
        case 3:
          ua(), Ee(or), Ee(Xe), bi();
          break;
        case 5:
          wi(s);
          break;
        case 4:
          ua();
          break;
        case 13:
          Ee(ze);
          break;
        case 19:
          Ee(ze);
          break;
        case 10:
          mi(s.type._context);
          break;
        case 22:
        case 23:
          Ji();
      }
      n = n.return;
    }
    if (Ue = e, Ve = e = yt(e.current, null), Ke = hr = r, Oe = 0, ln = null, Ki = So = At = 0, lr = dn = null, zt !== null) {
      for (r = 0; r < zt.length; r++) if (n = zt[r], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, c = n.pending;
        if (c !== null) {
          var m = c.next;
          c.next = l, s.next = m;
        }
        n.pending = s;
      }
      zt = null;
    }
    return e;
  }
  function bp(e, r) {
    do {
      var n = Ve;
      try {
        if (fi(), fo.current = vo, mo) {
          for (var s = Ne.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          mo = !1;
        }
        if (Rt = 0, $e = Fe = Ne = null, rn = !1, tn = 0, Hi.current = null, n === null || n.return === null) {
          Oe = 1, ln = r, Ve = null;
          break;
        }
        e: {
          var c = e, m = n.return, b = n, _ = r;
          if (r = Ke, b.flags |= 32768, _ !== null && typeof _ == "object" && typeof _.then == "function") {
            var j = _, F = b, O = F.tag;
            if ((F.mode & 1) === 0 && (O === 0 || O === 11 || O === 15)) {
              var I = F.alternate;
              I ? (F.updateQueue = I.updateQueue, F.memoizedState = I.memoizedState, F.lanes = I.lanes) : (F.updateQueue = null, F.memoizedState = null);
            }
            var G = Ku(m);
            if (G !== null) {
              G.flags &= -257, Yu(G, m, b, c, r), G.mode & 1 && Hu(c, j, r), r = G, _ = j;
              var q = r.updateQueue;
              if (q === null) {
                var ee = /* @__PURE__ */ new Set();
                ee.add(_), r.updateQueue = ee;
              } else q.add(_);
              break e;
            } else {
              if ((r & 1) === 0) {
                Hu(c, j, r), el();
                break e;
              }
              _ = Error(o(426));
            }
          } else if (Me && b.mode & 1) {
            var Le = Ku(m);
            if (Le !== null) {
              (Le.flags & 65536) === 0 && (Le.flags |= 256), Yu(Le, m, b, c, r), ui(pa(_, b));
              break e;
            }
          }
          c = _ = pa(_, b), Oe !== 4 && (Oe = 2), dn === null ? dn = [c] : dn.push(c), c = m;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, r &= -r, c.lanes |= r;
                var T = Uu(c, _, r);
                hu(c, T);
                break e;
              case 1:
                b = _;
                var S = c.type, E = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof S.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (mt === null || !mt.has(E)))) {
                  c.flags |= 65536, r &= -r, c.lanes |= r;
                  var H = Wu(c, b, r);
                  hu(c, H);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        Sp(n);
      } catch (re) {
        r = re, Ve === n && n !== null && (Ve = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function _p() {
    var e = ko.current;
    return ko.current = vo, e === null ? vo : e;
  }
  function el() {
    (Oe === 0 || Oe === 3 || Oe === 2) && (Oe = 4), Ue === null || (At & 268435455) === 0 && (So & 268435455) === 0 || vt(Ue, Ke);
  }
  function Mo(e, r) {
    var n = he;
    he |= 2;
    var s = _p();
    (Ue !== e || Ke !== r) && (Zr = null, Lt(e, r));
    do
      try {
        Iv();
        break;
      } catch (l) {
        bp(e, l);
      }
    while (!0);
    if (fi(), he = n, ko.current = s, Ve !== null) throw Error(o(261));
    return Ue = null, Ke = 0, Oe;
  }
  function Iv() {
    for (; Ve !== null; ) kp(Ve);
  }
  function Fv() {
    for (; Ve !== null && !ch(); ) kp(Ve);
  }
  function kp(e) {
    var r = Ep(e.alternate, e, hr);
    e.memoizedProps = e.pendingProps, r === null ? Sp(e) : Ve = r, Hi.current = null;
  }
  function Sp(e) {
    var r = e;
    do {
      var n = r.alternate;
      if (e = r.return, (r.flags & 32768) === 0) {
        if (n = zv(n, r, hr), n !== null) {
          Ve = n;
          return;
        }
      } else {
        if (n = Nv(n, r), n !== null) {
          n.flags &= 32767, Ve = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Oe = 6, Ve = null;
          return;
        }
      }
      if (r = r.sibling, r !== null) {
        Ve = r;
        return;
      }
      Ve = r = e;
    } while (r !== null);
    Oe === 0 && (Oe = 5);
  }
  function Vt(e, r, n) {
    var s = we, l = br.transition;
    try {
      br.transition = null, we = 1, Ov(e, r, n, s);
    } finally {
      br.transition = l, we = s;
    }
    return null;
  }
  function Ov(e, r, n, s) {
    do
      ha();
    while (gt !== null);
    if ((he & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = n.lanes | n.childLanes;
    if (xh(e, c), e === Ue && (Ve = Ue = null, Ke = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || To || (To = !0, Pp(Rn, function() {
      return ha(), null;
    })), c = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || c) {
      c = br.transition, br.transition = null;
      var m = we;
      we = 1;
      var b = he;
      he |= 4, Hi.current = null, Av(e, n), mp(n, e), sv(ei), On = !!Js, ei = Js = null, e.current = n, Dv(n), uh(), he = b, we = m, br.transition = c;
    } else e.current = n;
    if (To && (To = !1, gt = e, Eo = l), c = e.pendingLanes, c === 0 && (mt = null), mh(n.stateNode), dr(e, De()), r !== null) for (s = e.onRecoverableError, n = 0; n < r.length; n++) l = r[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (Co) throw Co = !1, e = Gi, Gi = null, e;
    return (Eo & 1) !== 0 && e.tag !== 0 && ha(), c = e.pendingLanes, (c & 1) !== 0 ? e === Xi ? cn++ : (cn = 0, Xi = e) : cn = 0, ct(), null;
  }
  function ha() {
    if (gt !== null) {
      var e = pc(Eo), r = br.transition, n = we;
      try {
        if (br.transition = null, we = 16 > e ? 16 : e, gt === null) var s = !1;
        else {
          if (e = gt, gt = null, Eo = 0, (he & 6) !== 0) throw Error(o(331));
          var l = he;
          for (he |= 4, Q = e.current; Q !== null; ) {
            var c = Q, m = c.child;
            if ((Q.flags & 16) !== 0) {
              var b = c.deletions;
              if (b !== null) {
                for (var _ = 0; _ < b.length; _++) {
                  var j = b[_];
                  for (Q = j; Q !== null; ) {
                    var F = Q;
                    switch (F.tag) {
                      case 0:
                      case 11:
                      case 15:
                        sn(8, F, c);
                    }
                    var O = F.child;
                    if (O !== null) O.return = F, Q = O;
                    else for (; Q !== null; ) {
                      F = Q;
                      var I = F.sibling, G = F.return;
                      if (dp(F), F === j) {
                        Q = null;
                        break;
                      }
                      if (I !== null) {
                        I.return = G, Q = I;
                        break;
                      }
                      Q = G;
                    }
                  }
                }
                var q = c.alternate;
                if (q !== null) {
                  var ee = q.child;
                  if (ee !== null) {
                    q.child = null;
                    do {
                      var Le = ee.sibling;
                      ee.sibling = null, ee = Le;
                    } while (ee !== null);
                  }
                }
                Q = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && m !== null) m.return = c, Q = m;
            else e: for (; Q !== null; ) {
              if (c = Q, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  sn(9, c, c.return);
              }
              var T = c.sibling;
              if (T !== null) {
                T.return = c.return, Q = T;
                break e;
              }
              Q = c.return;
            }
          }
          var S = e.current;
          for (Q = S; Q !== null; ) {
            m = Q;
            var E = m.child;
            if ((m.subtreeFlags & 2064) !== 0 && E !== null) E.return = m, Q = E;
            else e: for (m = S; Q !== null; ) {
              if (b = Q, (b.flags & 2048) !== 0) try {
                switch (b.tag) {
                  case 0:
                  case 11:
                  case 15:
                    _o(9, b);
                }
              } catch (re) {
                Ae(b, b.return, re);
              }
              if (b === m) {
                Q = null;
                break e;
              }
              var H = b.sibling;
              if (H !== null) {
                H.return = b.return, Q = H;
                break e;
              }
              Q = b.return;
            }
          }
          if (he = l, ct(), Lr && typeof Lr.onPostCommitFiberRoot == "function") try {
            Lr.onPostCommitFiberRoot(An, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        we = n, br.transition = r;
      }
    }
    return !1;
  }
  function Cp(e, r, n) {
    r = pa(n, r), r = Uu(e, r, 1), e = pt(e, r, 1), r = rr(), e !== null && (Ra(e, 1, r), dr(e, r));
  }
  function Ae(e, r, n) {
    if (e.tag === 3) Cp(e, e, n);
    else for (; r !== null; ) {
      if (r.tag === 3) {
        Cp(r, e, n);
        break;
      } else if (r.tag === 1) {
        var s = r.stateNode;
        if (typeof r.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (mt === null || !mt.has(s))) {
          e = pa(n, e), e = Wu(r, e, 1), r = pt(r, e, 1), e = rr(), r !== null && (Ra(r, 1, e), dr(r, e));
          break;
        }
      }
      r = r.return;
    }
  }
  function Bv(e, r, n) {
    var s = e.pingCache;
    s !== null && s.delete(r), r = rr(), e.pingedLanes |= e.suspendedLanes & n, Ue === e && (Ke & n) === n && (Oe === 4 || Oe === 3 && (Ke & 130023424) === Ke && 500 > De() - Yi ? Lt(e, 0) : Ki |= n), dr(e, r);
  }
  function Tp(e, r) {
    r === 0 && ((e.mode & 1) === 0 ? r = 1 : (r = Ln, Ln <<= 1, (Ln & 130023424) === 0 && (Ln = 4194304)));
    var n = rr();
    e = Xr(e, r), e !== null && (Ra(e, r, n), dr(e, n));
  }
  function $v(e) {
    var r = e.memoizedState, n = 0;
    r !== null && (n = r.retryLane), Tp(e, n);
  }
  function Uv(e, r) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var s = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    s !== null && s.delete(r), Tp(e, n);
  }
  var Ep;
  Ep = function(e, r, n) {
    if (e !== null) if (e.memoizedProps !== r.pendingProps || or.current) ir = !0;
    else {
      if ((e.lanes & n) === 0 && (r.flags & 128) === 0) return ir = !1, Mv(e, r, n);
      ir = (e.flags & 131072) !== 0;
    }
    else ir = !1, Me && (r.flags & 1048576) !== 0 && su(r, no, r.index);
    switch (r.lanes = 0, r.tag) {
      case 2:
        var s = r.type;
        xo(e, r), e = r.pendingProps;
        var l = na(r, Xe.current);
        ca(r, n), l = Si(null, r, s, e, l, n);
        var c = Ci();
        return r.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (r.tag = 1, r.memoizedState = null, r.updateQueue = null, sr(s) ? (c = !0, ro(r)) : c = !1, r.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, vi(r), l.updater = yo, r.stateNode = l, l._reactInternals = r, zi(r, s, e, n), r = Di(null, r, s, !0, c, n)) : (r.tag = 0, Me && c && ii(r), er(null, r, l, n), r = r.child), r;
      case 16:
        s = r.elementType;
        e: {
          switch (xo(e, r), e = r.pendingProps, l = s._init, s = l(s._payload), r.type = s, l = r.tag = Hv(s), e = Pr(s, e), l) {
            case 0:
              r = Ai(null, r, s, e, n);
              break e;
            case 1:
              r = Ju(null, r, s, e, n);
              break e;
            case 11:
              r = Gu(null, r, s, e, n);
              break e;
            case 14:
              r = Xu(null, r, s, Pr(s.type, e), n);
              break e;
          }
          throw Error(o(
            306,
            s,
            ""
          ));
        }
        return r;
      case 0:
        return s = r.type, l = r.pendingProps, l = r.elementType === s ? l : Pr(s, l), Ai(e, r, s, l, n);
      case 1:
        return s = r.type, l = r.pendingProps, l = r.elementType === s ? l : Pr(s, l), Ju(e, r, s, l, n);
      case 3:
        e: {
          if (ep(r), e === null) throw Error(o(387));
          s = r.pendingProps, c = r.memoizedState, l = c.element, gu(e, r), uo(r, s, null, n);
          var m = r.memoizedState;
          if (s = m.element, c.isDehydrated) if (c = { element: s, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, r.updateQueue.baseState = c, r.memoizedState = c, r.flags & 256) {
            l = pa(Error(o(423)), r), r = rp(e, r, s, n, l);
            break e;
          } else if (s !== l) {
            l = pa(Error(o(424)), r), r = rp(e, r, s, n, l);
            break e;
          } else for (gr = it(r.stateNode.containerInfo.firstChild), mr = r, Me = !0, Er = null, n = fu(r, null, s, n), r.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (ia(), s === l) {
              r = qr(e, r, n);
              break e;
            }
            er(e, r, s, n);
          }
          r = r.child;
        }
        return r;
      case 5:
        return yu(r), e === null && ci(r), s = r.type, l = r.pendingProps, c = e !== null ? e.memoizedProps : null, m = l.children, ri(s, l) ? m = null : c !== null && ri(s, c) && (r.flags |= 32), Zu(e, r), er(e, r, m, n), r.child;
      case 6:
        return e === null && ci(r), null;
      case 13:
        return tp(e, r, n);
      case 4:
        return yi(r, r.stateNode.containerInfo), s = r.pendingProps, e === null ? r.child = la(r, null, s, n) : er(e, r, s, n), r.child;
      case 11:
        return s = r.type, l = r.pendingProps, l = r.elementType === s ? l : Pr(s, l), Gu(e, r, s, l, n);
      case 7:
        return er(e, r, r.pendingProps, n), r.child;
      case 8:
        return er(e, r, r.pendingProps.children, n), r.child;
      case 12:
        return er(e, r, r.pendingProps.children, n), r.child;
      case 10:
        e: {
          if (s = r.type._context, l = r.pendingProps, c = r.memoizedProps, m = l.value, Ce(io, s._currentValue), s._currentValue = m, c !== null) if (Tr(c.value, m)) {
            if (c.children === l.children && !or.current) {
              r = qr(e, r, n);
              break e;
            }
          } else for (c = r.child, c !== null && (c.return = r); c !== null; ) {
            var b = c.dependencies;
            if (b !== null) {
              m = c.child;
              for (var _ = b.firstContext; _ !== null; ) {
                if (_.context === s) {
                  if (c.tag === 1) {
                    _ = Qr(-1, n & -n), _.tag = 2;
                    var j = c.updateQueue;
                    if (j !== null) {
                      j = j.shared;
                      var F = j.pending;
                      F === null ? _.next = _ : (_.next = F.next, F.next = _), j.pending = _;
                    }
                  }
                  c.lanes |= n, _ = c.alternate, _ !== null && (_.lanes |= n), gi(
                    c.return,
                    n,
                    r
                  ), b.lanes |= n;
                  break;
                }
                _ = _.next;
              }
            } else if (c.tag === 10) m = c.type === r.type ? null : c.child;
            else if (c.tag === 18) {
              if (m = c.return, m === null) throw Error(o(341));
              m.lanes |= n, b = m.alternate, b !== null && (b.lanes |= n), gi(m, n, r), m = c.sibling;
            } else m = c.child;
            if (m !== null) m.return = c;
            else for (m = c; m !== null; ) {
              if (m === r) {
                m = null;
                break;
              }
              if (c = m.sibling, c !== null) {
                c.return = m.return, m = c;
                break;
              }
              m = m.return;
            }
            c = m;
          }
          er(e, r, l.children, n), r = r.child;
        }
        return r;
      case 9:
        return l = r.type, s = r.pendingProps.children, ca(r, n), l = wr(l), s = s(l), r.flags |= 1, er(e, r, s, n), r.child;
      case 14:
        return s = r.type, l = Pr(s, r.pendingProps), l = Pr(s.type, l), Xu(e, r, s, l, n);
      case 15:
        return Qu(e, r, r.type, r.pendingProps, n);
      case 17:
        return s = r.type, l = r.pendingProps, l = r.elementType === s ? l : Pr(s, l), xo(e, r), r.tag = 1, sr(s) ? (e = !0, ro(r)) : e = !1, ca(r, n), Bu(r, s, l), zi(r, s, l, n), Di(null, r, s, !0, e, n);
      case 19:
        return np(e, r, n);
      case 22:
        return qu(e, r, n);
    }
    throw Error(o(156, r.tag));
  };
  function Pp(e, r) {
    return ic(e, r);
  }
  function Wv(e, r, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function _r(e, r, n, s) {
    return new Wv(e, r, n, s);
  }
  function rl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Hv(e) {
    if (typeof e == "function") return rl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ie) return 11;
      if (e === Pe) return 14;
    }
    return 2;
  }
  function yt(e, r) {
    var n = e.alternate;
    return n === null ? (n = _r(e.tag, r, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = r, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, r = e.dependencies, n.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function zo(e, r, n, s, l, c) {
    var m = 2;
    if (s = e, typeof e == "function") rl(e) && (m = 1);
    else if (typeof e == "string") m = 5;
    else e: switch (e) {
      case J:
        return It(n.children, l, c, r);
      case V:
        m = 8, l |= 8;
        break;
      case Y:
        return e = _r(12, n, r, l | 2), e.elementType = Y, e.lanes = c, e;
      case pe:
        return e = _r(13, n, r, l), e.elementType = pe, e.lanes = c, e;
      case oe:
        return e = _r(19, n, r, l), e.elementType = oe, e.lanes = c, e;
      case be:
        return No(n, l, c, r);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case B:
            m = 10;
            break e;
          case ue:
            m = 9;
            break e;
          case ie:
            m = 11;
            break e;
          case Pe:
            m = 14;
            break e;
          case ce:
            m = 16, s = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return r = _r(m, n, r, l), r.elementType = e, r.type = s, r.lanes = c, r;
  }
  function It(e, r, n, s) {
    return e = _r(7, e, s, r), e.lanes = n, e;
  }
  function No(e, r, n, s) {
    return e = _r(22, e, s, r), e.elementType = be, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function tl(e, r, n) {
    return e = _r(6, e, null, r), e.lanes = n, e;
  }
  function al(e, r, n) {
    return r = _r(4, e.children !== null ? e.children : [], e.key, r), r.lanes = n, r.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, r;
  }
  function Kv(e, r, n, s, l) {
    this.tag = r, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ms(0), this.expirationTimes = Ms(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ms(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function nl(e, r, n, s, l, c, m, b, _) {
    return e = new Kv(e, r, n, b, _), r === 1 ? (r = 1, c === !0 && (r |= 8)) : r = 0, c = _r(3, null, null, r), e.current = c, c.stateNode = e, c.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, vi(c), e;
  }
  function Yv(e, r, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ne, key: s == null ? null : "" + s, children: e, containerInfo: r, implementation: n };
  }
  function jp(e) {
    if (!e) return dt;
    e = e._reactInternals;
    e: {
      if (Tt(e) !== e || e.tag !== 1) throw Error(o(170));
      var r = e;
      do {
        switch (r.tag) {
          case 3:
            r = r.stateNode.context;
            break e;
          case 1:
            if (sr(r.type)) {
              r = r.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        r = r.return;
      } while (r !== null);
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (sr(n)) return au(e, n, r);
    }
    return r;
  }
  function Mp(e, r, n, s, l, c, m, b, _) {
    return e = nl(n, s, !0, e, l, c, m, b, _), e.context = jp(null), n = e.current, s = rr(), l = ht(n), c = Qr(s, l), c.callback = r ?? null, pt(n, c, l), e.current.lanes = l, Ra(e, l, s), dr(e, s), e;
  }
  function Ro(e, r, n, s) {
    var l = r.current, c = rr(), m = ht(l);
    return n = jp(n), r.context === null ? r.context = n : r.pendingContext = n, r = Qr(c, m), r.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (r.callback = s), e = pt(l, r, m), e !== null && (zr(e, l, m, c), co(e, l, m)), m;
  }
  function Ao(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function zp(e, r) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < r ? n : r;
    }
  }
  function ol(e, r) {
    zp(e, r), (e = e.alternate) && zp(e, r);
  }
  function Gv() {
    return null;
  }
  var Np = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function sl(e) {
    this._internalRoot = e;
  }
  Do.prototype.render = sl.prototype.render = function(e) {
    var r = this._internalRoot;
    if (r === null) throw Error(o(409));
    Ro(e, r, null, null);
  }, Do.prototype.unmount = sl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var r = e.containerInfo;
      Dt(function() {
        Ro(null, e, null, null);
      }), r[Hr] = null;
    }
  };
  function Do(e) {
    this._internalRoot = e;
  }
  Do.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var r = gc();
      e = { blockedOn: null, target: e, priority: r };
      for (var n = 0; n < nt.length && r !== 0 && r < nt[n].priority; n++) ;
      nt.splice(n, 0, e), n === 0 && yc(e);
    }
  };
  function il(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Lo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Rp() {
  }
  function Xv(e, r, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var c = s;
        s = function() {
          var j = Ao(m);
          c.call(j);
        };
      }
      var m = Mp(r, s, e, 0, null, !1, !1, "", Rp);
      return e._reactRootContainer = m, e[Hr] = m.current, Ya(e.nodeType === 8 ? e.parentNode : e), Dt(), m;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var b = s;
      s = function() {
        var j = Ao(_);
        b.call(j);
      };
    }
    var _ = nl(e, 0, !1, null, null, !1, !1, "", Rp);
    return e._reactRootContainer = _, e[Hr] = _.current, Ya(e.nodeType === 8 ? e.parentNode : e), Dt(function() {
      Ro(r, _, n, s);
    }), _;
  }
  function Vo(e, r, n, s, l) {
    var c = n._reactRootContainer;
    if (c) {
      var m = c;
      if (typeof l == "function") {
        var b = l;
        l = function() {
          var _ = Ao(m);
          b.call(_);
        };
      }
      Ro(r, m, e, l);
    } else m = Xv(n, r, e, l, s);
    return Ao(m);
  }
  fc = function(e) {
    switch (e.tag) {
      case 3:
        var r = e.stateNode;
        if (r.current.memoizedState.isDehydrated) {
          var n = Na(r.pendingLanes);
          n !== 0 && (zs(r, n | 1), dr(r, De()), (he & 6) === 0 && (ga = De() + 500, ct()));
        }
        break;
      case 13:
        Dt(function() {
          var s = Xr(e, 1);
          if (s !== null) {
            var l = rr();
            zr(s, e, 1, l);
          }
        }), ol(e, 1);
    }
  }, Ns = function(e) {
    if (e.tag === 13) {
      var r = Xr(e, 134217728);
      if (r !== null) {
        var n = rr();
        zr(r, e, 134217728, n);
      }
      ol(e, 134217728);
    }
  }, mc = function(e) {
    if (e.tag === 13) {
      var r = ht(e), n = Xr(e, r);
      if (n !== null) {
        var s = rr();
        zr(n, e, r, s);
      }
      ol(e, r);
    }
  }, gc = function() {
    return we;
  }, hc = function(e, r) {
    var n = we;
    try {
      return we = e, r();
    } finally {
      we = n;
    }
  }, Ss = function(e, r, n) {
    switch (r) {
      case "input":
        if (hs(e, n), r = n.name, n.type === "radio" && r != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + r) + '][type="radio"]'), r = 0; r < n.length; r++) {
            var s = n[r];
            if (s !== e && s.form === e.form) {
              var l = Jn(s);
              if (!l) throw Error(o(90));
              Od(s), hs(s, l);
            }
          }
        }
        break;
      case "textarea":
        Hd(e, n);
        break;
      case "select":
        r = n.value, r != null && Kt(e, !!n.multiple, r, !1);
    }
  }, ec = Zi, rc = Dt;
  var Qv = { usingClientEntryPoint: !1, Events: [Qa, ta, Jn, Zd, Jd, Zi] }, un = { findFiberByHostInstance: Et, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, qv = { bundleType: un.bundleType, version: un.version, rendererPackageName: un.rendererPackageName, rendererConfig: un.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: $.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = oc(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: un.findFiberByHostInstance || Gv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Io = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Io.isDisabled && Io.supportsFiber) try {
      An = Io.inject(qv), Lr = Io;
    } catch {
    }
  }
  return cr.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Qv, cr.createPortal = function(e, r) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!il(r)) throw Error(o(200));
    return Yv(e, r, null, n);
  }, cr.createRoot = function(e, r) {
    if (!il(e)) throw Error(o(299));
    var n = !1, s = "", l = Np;
    return r != null && (r.unstable_strictMode === !0 && (n = !0), r.identifierPrefix !== void 0 && (s = r.identifierPrefix), r.onRecoverableError !== void 0 && (l = r.onRecoverableError)), r = nl(e, 1, !1, null, null, n, !1, s, l), e[Hr] = r.current, Ya(e.nodeType === 8 ? e.parentNode : e), new sl(r);
  }, cr.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var r = e._reactInternals;
    if (r === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = oc(r), e = e === null ? null : e.stateNode, e;
  }, cr.flushSync = function(e) {
    return Dt(e);
  }, cr.hydrate = function(e, r, n) {
    if (!Lo(r)) throw Error(o(200));
    return Vo(null, e, r, !0, n);
  }, cr.hydrateRoot = function(e, r, n) {
    if (!il(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, c = "", m = Np;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onRecoverableError !== void 0 && (m = n.onRecoverableError)), r = Mp(r, null, e, 1, n ?? null, l, !1, c, m), e[Hr] = r.current, Ya(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), r.mutableSourceEagerHydrationData == null ? r.mutableSourceEagerHydrationData = [n, l] : r.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Do(r);
  }, cr.render = function(e, r, n) {
    if (!Lo(r)) throw Error(o(200));
    return Vo(null, e, r, !1, n);
  }, cr.unmountComponentAtNode = function(e) {
    if (!Lo(e)) throw Error(o(40));
    return e._reactRootContainer ? (Dt(function() {
      Vo(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Hr] = null;
      });
    }), !0) : !1;
  }, cr.unstable_batchedUpdates = Zi, cr.unstable_renderSubtreeIntoContainer = function(e, r, n, s) {
    if (!Lo(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Vo(e, r, n, !1, s);
  }, cr.version = "18.3.1-next-f1338f8080-20240426", cr;
}
var Bp;
function oy() {
  if (Bp) return cl.exports;
  Bp = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (a) {
        console.error(a);
      }
  }
  return t(), cl.exports = ny(), cl.exports;
}
var $p;
function sy() {
  if ($p) return Fo;
  $p = 1;
  var t = oy();
  return Fo.createRoot = t.createRoot, Fo.hydrateRoot = t.hydrateRoot, Fo;
}
var iy = sy(), A = sd();
const id = A.createContext({});
function ld(t) {
  const a = A.useRef(null);
  return a.current === null && (a.current = t()), a.current;
}
const ly = typeof window < "u", dd = ly ? A.useLayoutEffect : A.useEffect, cs = /* @__PURE__ */ A.createContext(null);
function cd(t, a) {
  t.indexOf(a) === -1 && t.push(a);
}
function Jo(t, a) {
  const o = t.indexOf(a);
  o > -1 && t.splice(o, 1);
}
const Wr = (t, a, o) => o > a ? a : o < t ? t : o;
function Up(t, a) {
  return a ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${a}` : t;
}
let kn = () => {
}, _t = () => {
};
var um;
typeof process < "u" && ((um = process.env) == null ? void 0 : um.NODE_ENV) !== "production" && (kn = (t, a, o) => {
  !t && typeof console < "u" && console.warn(Up(a, o));
}, _t = (t, a, o) => {
  if (!t)
    throw new Error(Up(a, o));
});
const kt = {}, pm = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), fm = (t) => typeof t == "object" && t !== null, mm = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function gm(t) {
  let a;
  return () => (a === void 0 && (a = t()), a);
}
const Sr = /* @__NO_SIDE_EFFECTS__ */ (t) => t, Sn = (...t) => t.reduce((a, o) => (i) => o(a(i))), wn = /* @__NO_SIDE_EFFECTS__ */ (t, a, o) => {
  const i = a - t;
  return i ? (o - t) / i : 1;
};
class ud {
  constructor() {
    this.subscriptions = [];
  }
  add(a) {
    return cd(this.subscriptions, a), () => Jo(this.subscriptions, a);
  }
  notify(a, o, i) {
    const d = this.subscriptions.length;
    if (d)
      if (d === 1)
        this.subscriptions[0](a, o, i);
      else
        for (let p = 0; p < d; p++) {
          const u = this.subscriptions[p];
          u && u(a, o, i);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const ur = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, kr = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, hm = /* @__NO_SIDE_EFFECTS__ */ (t, a) => a ? t * (1e3 / a) : 0, vm = (t, a, o) => (((1 - 3 * o + 3 * a) * t + (3 * o - 6 * a)) * t + 3 * a) * t, dy = 1e-7, cy = 12;
function uy(t, a, o, i, d) {
  let p, u, f = 0;
  do
    u = a + (o - a) / 2, p = vm(u, i, d) - t, p > 0 ? o = u : a = u;
  while (Math.abs(p) > dy && ++f < cy);
  return u;
}
// @__NO_SIDE_EFFECTS__
function Cn(t, a, o, i) {
  if (t === a && o === i)
    return Sr;
  const d = (p) => uy(p, 0, 1, t, o);
  return (p) => p === 0 || p === 1 ? p : vm(d(p), a, i);
}
const ym = /* @__NO_SIDE_EFFECTS__ */ (t) => (a) => a <= 0.5 ? t(2 * a) / 2 : (2 - t(2 * (1 - a))) / 2, wm = /* @__NO_SIDE_EFFECTS__ */ (t) => (a) => 1 - t(1 - a), xm = /* @__PURE__ */ Cn(0.33, 1.53, 0.69, 0.99), pd = /* @__PURE__ */ wm(xm), bm = /* @__PURE__ */ ym(pd), _m = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * pd(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), fd = (t) => 1 - Math.sin(Math.acos(t)), km = /* @__PURE__ */ wm(fd), Sm = /* @__PURE__ */ ym(fd), py = /* @__PURE__ */ Cn(0.42, 0, 1, 1), fy = /* @__PURE__ */ Cn(0, 0, 0.58, 1), Cm = /* @__PURE__ */ Cn(0.42, 0, 0.58, 1), my = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number", Tm = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", Wp = {
  linear: Sr,
  easeIn: py,
  easeInOut: Cm,
  easeOut: fy,
  circIn: fd,
  circInOut: Sm,
  circOut: km,
  backIn: pd,
  backInOut: bm,
  backOut: xm,
  anticipate: _m
}, gy = (t) => typeof t == "string", Hp = (t) => {
  if (/* @__PURE__ */ Tm(t)) {
    _t(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [a, o, i, d] = t;
    return /* @__PURE__ */ Cn(a, o, i, d);
  } else if (gy(t))
    return _t(Wp[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), Wp[t];
  return t;
}, Oo = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function hy(t) {
  let a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), i = !1, d = !1;
  const p = /* @__PURE__ */ new WeakSet();
  let u = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function f(h) {
    p.has(h) && (g.schedule(h), t()), h(u);
  }
  const g = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (h, y = !1, w = !1) => {
      const C = w && i ? a : o;
      return y && p.add(h), C.add(h), h;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (h) => {
      o.delete(h), p.delete(h);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (h) => {
      if (u = h, i) {
        d = !0;
        return;
      }
      i = !0;
      const y = a;
      a = o, o = y, a.forEach(f), a.clear(), i = !1, d && (d = !1, g.process(h));
    }
  };
  return g;
}
const vy = 40;
function Em(t, a) {
  let o = !1, i = !0;
  const d = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, p = () => o = !0, u = Oo.reduce((U, $) => (U[$] = hy(p), U), {}), { setup: f, read: g, resolveKeyframes: h, preUpdate: y, update: w, preRender: x, render: C, postRender: P } = u, z = () => {
    const U = kt.useManualTiming, $ = U ? d.timestamp : performance.now();
    o = !1, U || (d.delta = i ? 1e3 / 60 : Math.max(Math.min($ - d.timestamp, vy), 1)), d.timestamp = $, d.isProcessing = !0, f.process(d), g.process(d), h.process(d), y.process(d), w.process(d), x.process(d), C.process(d), P.process(d), d.isProcessing = !1, o && a && (i = !1, t(z));
  }, M = () => {
    o = !0, i = !0, d.isProcessing || t(z);
  };
  return { schedule: Oo.reduce((U, $) => {
    const X = u[$];
    return U[$] = (ne, J = !1, V = !1) => (o || M(), X.schedule(ne, J, V)), U;
  }, {}), cancel: (U) => {
    for (let $ = 0; $ < Oo.length; $++)
      u[Oo[$]].cancel(U);
  }, state: d, steps: u };
}
const { schedule: ke, cancel: St, state: Ye, steps: fl } = /* @__PURE__ */ Em(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Sr, !0);
let Ho;
function yy() {
  Ho = void 0;
}
const ar = {
  now: () => (Ho === void 0 && ar.set(Ye.isProcessing || kt.useManualTiming ? Ye.timestamp : performance.now()), Ho),
  set: (t) => {
    Ho = t, queueMicrotask(yy);
  }
}, Pm = (t) => (a) => typeof a == "string" && a.startsWith(t), jm = /* @__PURE__ */ Pm("--"), wy = /* @__PURE__ */ Pm("var(--"), md = (t) => wy(t) ? xy.test(t.split("/*")[0].trim()) : !1, xy = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Kp(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const ka = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, xn = {
  ...ka,
  transform: (t) => Wr(0, 1, t)
}, Bo = {
  ...ka,
  default: 1
}, gn = (t) => Math.round(t * 1e5) / 1e5, gd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function by(t) {
  return t == null;
}
const _y = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, hd = (t, a) => (o) => !!(typeof o == "string" && _y.test(o) && o.startsWith(t) || a && !by(o) && Object.prototype.hasOwnProperty.call(o, a)), Mm = (t, a, o) => (i) => {
  if (typeof i != "string")
    return i;
  const [d, p, u, f] = i.match(gd);
  return {
    [t]: parseFloat(d),
    [a]: parseFloat(p),
    [o]: parseFloat(u),
    alpha: f !== void 0 ? parseFloat(f) : 1
  };
}, ky = (t) => Wr(0, 255, t), ml = {
  ...ka,
  transform: (t) => Math.round(ky(t))
}, Bt = {
  test: /* @__PURE__ */ hd("rgb", "red"),
  parse: /* @__PURE__ */ Mm("red", "green", "blue"),
  transform: ({ red: t, green: a, blue: o, alpha: i = 1 }) => "rgba(" + ml.transform(t) + ", " + ml.transform(a) + ", " + ml.transform(o) + ", " + gn(xn.transform(i)) + ")"
};
function Sy(t) {
  let a = "", o = "", i = "", d = "";
  return t.length > 5 ? (a = t.substring(1, 3), o = t.substring(3, 5), i = t.substring(5, 7), d = t.substring(7, 9)) : (a = t.substring(1, 2), o = t.substring(2, 3), i = t.substring(3, 4), d = t.substring(4, 5), a += a, o += o, i += i, d += d), {
    red: parseInt(a, 16),
    green: parseInt(o, 16),
    blue: parseInt(i, 16),
    alpha: d ? parseInt(d, 16) / 255 : 1
  };
}
const zl = {
  test: /* @__PURE__ */ hd("#"),
  parse: Sy,
  transform: Bt.transform
}, Tn = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (a) => typeof a == "string" && a.endsWith(t) && a.split(" ").length === 1,
  parse: parseFloat,
  transform: (a) => `${a}${t}`
}), et = /* @__PURE__ */ Tn("deg"), Ur = /* @__PURE__ */ Tn("%"), Z = /* @__PURE__ */ Tn("px"), Cy = /* @__PURE__ */ Tn("vh"), Ty = /* @__PURE__ */ Tn("vw"), Yp = {
  ...Ur,
  parse: (t) => Ur.parse(t) / 100,
  transform: (t) => Ur.transform(t * 100)
}, ya = {
  test: /* @__PURE__ */ hd("hsl", "hue"),
  parse: /* @__PURE__ */ Mm("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: a, lightness: o, alpha: i = 1 }) => "hsla(" + Math.round(t) + ", " + Ur.transform(gn(a)) + ", " + Ur.transform(gn(o)) + ", " + gn(xn.transform(i)) + ")"
}, Ie = {
  test: (t) => Bt.test(t) || zl.test(t) || ya.test(t),
  parse: (t) => Bt.test(t) ? Bt.parse(t) : ya.test(t) ? ya.parse(t) : zl.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Bt.transform(t) : ya.transform(t),
  getAnimatableNone: (t) => {
    const a = Ie.parse(t);
    return a.alpha = 0, Ie.transform(a);
  }
}, Ey = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Py(t) {
  var a, o;
  return isNaN(t) && typeof t == "string" && (((a = t.match(gd)) == null ? void 0 : a.length) || 0) + (((o = t.match(Ey)) == null ? void 0 : o.length) || 0) > 0;
}
const zm = "number", Nm = "color", jy = "var", My = "var(", Gp = "${}", zy = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ba(t) {
  const a = t.toString(), o = [], i = {
    color: [],
    number: [],
    var: []
  }, d = [];
  let p = 0;
  const f = a.replace(zy, (g) => (Ie.test(g) ? (i.color.push(p), d.push(Nm), o.push(Ie.parse(g))) : g.startsWith(My) ? (i.var.push(p), d.push(jy), o.push(g)) : (i.number.push(p), d.push(zm), o.push(parseFloat(g))), ++p, Gp)).split(Gp);
  return { values: o, split: f, indexes: i, types: d };
}
function Ny(t) {
  return ba(t).values;
}
function Rm({ split: t, types: a }) {
  const o = t.length;
  return (i) => {
    let d = "";
    for (let p = 0; p < o; p++)
      if (d += t[p], i[p] !== void 0) {
        const u = a[p];
        u === zm ? d += gn(i[p]) : u === Nm ? d += Ie.transform(i[p]) : d += i[p];
      }
    return d;
  };
}
function Ry(t) {
  return Rm(ba(t));
}
const Ay = (t) => typeof t == "number" ? 0 : Ie.test(t) ? Ie.getAnimatableNone(t) : t, Dy = (t, a) => typeof t == "number" ? a != null && a.trim().endsWith("/") ? t : 0 : Ay(t);
function Ly(t) {
  const a = ba(t);
  return Rm(a)(a.values.map((i, d) => Dy(i, a.split[d])));
}
const Dr = {
  test: Py,
  parse: Ny,
  createTransformer: Ry,
  getAnimatableNone: Ly
};
function gl(t, a, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? t + (a - t) * 6 * o : o < 1 / 2 ? a : o < 2 / 3 ? t + (a - t) * (2 / 3 - o) * 6 : t;
}
function Vy({ hue: t, saturation: a, lightness: o, alpha: i }) {
  t /= 360, a /= 100, o /= 100;
  let d = 0, p = 0, u = 0;
  if (!a)
    d = p = u = o;
  else {
    const f = o < 0.5 ? o * (1 + a) : o + a - o * a, g = 2 * o - f;
    d = gl(g, f, t + 1 / 3), p = gl(g, f, t), u = gl(g, f, t - 1 / 3);
  }
  return {
    red: Math.round(d * 255),
    green: Math.round(p * 255),
    blue: Math.round(u * 255),
    alpha: i
  };
}
function es(t, a) {
  return (o) => o > 0 ? a : t;
}
const _e = (t, a, o) => t + (a - t) * o, hl = (t, a, o) => {
  const i = t * t, d = o * (a * a - i) + i;
  return d < 0 ? 0 : Math.sqrt(d);
}, Iy = [zl, Bt, ya], Fy = (t) => Iy.find((a) => a.test(t));
function Xp(t) {
  const a = Fy(t);
  if (kn(!!a, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !a)
    return !1;
  let o = a.parse(t);
  return a === ya && (o = Vy(o)), o;
}
const Qp = (t, a) => {
  const o = Xp(t), i = Xp(a);
  if (!o || !i)
    return es(t, a);
  const d = { ...o };
  return (p) => (d.red = hl(o.red, i.red, p), d.green = hl(o.green, i.green, p), d.blue = hl(o.blue, i.blue, p), d.alpha = _e(o.alpha, i.alpha, p), Bt.transform(d));
}, Nl = /* @__PURE__ */ new Set(["none", "hidden"]);
function Oy(t, a) {
  return Nl.has(t) ? (o) => o <= 0 ? t : a : (o) => o >= 1 ? a : t;
}
function By(t, a) {
  return (o) => _e(t, a, o);
}
function vd(t) {
  return typeof t == "number" ? By : typeof t == "string" ? md(t) ? es : Ie.test(t) ? Qp : Wy : Array.isArray(t) ? Am : typeof t == "object" ? Ie.test(t) ? Qp : $y : es;
}
function Am(t, a) {
  const o = [...t], i = o.length, d = t.map((p, u) => vd(p)(p, a[u]));
  return (p) => {
    for (let u = 0; u < i; u++)
      o[u] = d[u](p);
    return o;
  };
}
function $y(t, a) {
  const o = { ...t, ...a }, i = {};
  for (const d in o)
    t[d] !== void 0 && a[d] !== void 0 && (i[d] = vd(t[d])(t[d], a[d]));
  return (d) => {
    for (const p in i)
      o[p] = i[p](d);
    return o;
  };
}
function Uy(t, a) {
  const o = [], i = { color: 0, var: 0, number: 0 };
  for (let d = 0; d < a.values.length; d++) {
    const p = a.types[d], u = t.indexes[p][i[p]], f = t.values[u] ?? 0;
    o[d] = f, i[p]++;
  }
  return o;
}
const Wy = (t, a) => {
  const o = Dr.createTransformer(a), i = ba(t), d = ba(a);
  return i.indexes.var.length === d.indexes.var.length && i.indexes.color.length === d.indexes.color.length && i.indexes.number.length >= d.indexes.number.length ? Nl.has(t) && !d.values.length || Nl.has(a) && !i.values.length ? Oy(t, a) : Sn(Am(Uy(i, d), d.values), o) : (kn(!0, `Complex values '${t}' and '${a}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), es(t, a));
};
function Dm(t, a, o) {
  return typeof t == "number" && typeof a == "number" && typeof o == "number" ? _e(t, a, o) : vd(t)(t, a);
}
const Hy = (t) => {
  const a = ({ timestamp: o }) => t(o);
  return {
    start: (o = !0) => ke.update(a, o),
    stop: () => St(a),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ye.isProcessing ? Ye.timestamp : ar.now()
  };
}, Lm = (t, a, o = 10) => {
  let i = "";
  const d = Math.max(Math.round(a / o), 2);
  for (let p = 0; p < d; p++)
    i += Math.round(t(p / (d - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${i.substring(0, i.length - 2)})`;
}, rs = 2e4;
function yd(t) {
  let a = 0;
  const o = 50;
  let i = t.next(a);
  for (; !i.done && a < rs; )
    a += o, i = t.next(a);
  return a >= rs ? 1 / 0 : a;
}
function Ky(t, a = 100, o) {
  const i = o({ ...t, keyframes: [0, a] }), d = Math.min(yd(i), rs);
  return {
    type: "keyframes",
    ease: (p) => i.next(d * p).value / a,
    duration: /* @__PURE__ */ kr(d)
  };
}
const Re = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
};
function Rl(t, a) {
  return t * Math.sqrt(1 - a * a);
}
const Yy = 12;
function Gy(t, a, o) {
  let i = o;
  for (let d = 1; d < Yy; d++)
    i = i - t(i) / a(i);
  return i;
}
const vl = 1e-3;
function Xy({ duration: t = Re.duration, bounce: a = Re.bounce, velocity: o = Re.velocity, mass: i = Re.mass }) {
  let d, p;
  kn(t <= /* @__PURE__ */ ur(Re.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let u = 1 - a;
  u = Wr(Re.minDamping, Re.maxDamping, u), t = Wr(Re.minDuration, Re.maxDuration, /* @__PURE__ */ kr(t)), u < 1 ? (d = (h) => {
    const y = h * u, w = y * t, x = y - o, C = Rl(h, u), P = Math.exp(-w);
    return vl - x / C * P;
  }, p = (h) => {
    const w = h * u * t, x = w * o + o, C = Math.pow(u, 2) * Math.pow(h, 2) * t, P = Math.exp(-w), z = Rl(Math.pow(h, 2), u);
    return (-d(h) + vl > 0 ? -1 : 1) * ((x - C) * P) / z;
  }) : (d = (h) => {
    const y = Math.exp(-h * t), w = (h - o) * t + 1;
    return -vl + y * w;
  }, p = (h) => {
    const y = Math.exp(-h * t), w = (o - h) * (t * t);
    return y * w;
  });
  const f = 5 / t, g = Gy(d, p, f);
  if (t = /* @__PURE__ */ ur(t), isNaN(g))
    return {
      stiffness: Re.stiffness,
      damping: Re.damping,
      duration: t
    };
  {
    const h = Math.pow(g, 2) * i;
    return {
      stiffness: h,
      damping: u * 2 * Math.sqrt(i * h),
      duration: t
    };
  }
}
const Qy = ["duration", "bounce"], qy = ["stiffness", "damping", "mass"];
function qp(t, a) {
  return a.some((o) => t[o] !== void 0);
}
function Zy(t) {
  let a = {
    velocity: Re.velocity,
    stiffness: Re.stiffness,
    damping: Re.damping,
    mass: Re.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!qp(t, qy) && qp(t, Qy))
    if (a.velocity = 0, t.visualDuration) {
      const o = t.visualDuration, i = 2 * Math.PI / (o * 1.2), d = i * i, p = 2 * Wr(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(d);
      a = {
        ...a,
        mass: Re.mass,
        stiffness: d,
        damping: p
      };
    } else {
      const o = Xy({ ...t, velocity: 0 });
      a = {
        ...a,
        ...o,
        mass: Re.mass
      }, a.isResolvedFromDuration = !0;
    }
  return a;
}
function ts(t = Re.visualDuration, a = Re.bounce) {
  const o = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: a
  } : t;
  let { restSpeed: i, restDelta: d } = o;
  const p = o.keyframes[0], u = o.keyframes[o.keyframes.length - 1], f = { done: !1, value: p }, { stiffness: g, damping: h, mass: y, duration: w, velocity: x, isResolvedFromDuration: C } = Zy({
    ...o,
    velocity: -/* @__PURE__ */ kr(o.velocity || 0)
  }), P = x || 0, z = h / (2 * Math.sqrt(g * y)), M = u - p, L = /* @__PURE__ */ kr(Math.sqrt(g / y)), K = Math.abs(M) < 5;
  i || (i = K ? Re.restSpeed.granular : Re.restSpeed.default), d || (d = K ? Re.restDelta.granular : Re.restDelta.default);
  let U, $, X, ne, J, V;
  if (z < 1)
    X = Rl(L, z), ne = (P + z * L * M) / X, U = (B) => {
      const ue = Math.exp(-z * L * B);
      return u - ue * (ne * Math.sin(X * B) + M * Math.cos(X * B));
    }, J = z * L * ne + M * X, V = z * L * M - ne * X, $ = (B) => Math.exp(-z * L * B) * (J * Math.sin(X * B) + V * Math.cos(X * B));
  else if (z === 1) {
    U = (ue) => u - Math.exp(-L * ue) * (M + (P + L * M) * ue);
    const B = P + L * M;
    $ = (ue) => Math.exp(-L * ue) * (L * B * ue - P);
  } else {
    const B = L * Math.sqrt(z * z - 1);
    U = (oe) => {
      const Pe = Math.exp(-z * L * oe), ce = Math.min(B * oe, 300);
      return u - Pe * ((P + z * L * M) * Math.sinh(ce) + B * M * Math.cosh(ce)) / B;
    };
    const ue = (P + z * L * M) / B, ie = z * L * ue - M * B, pe = z * L * M - ue * B;
    $ = (oe) => {
      const Pe = Math.exp(-z * L * oe), ce = Math.min(B * oe, 300);
      return Pe * (ie * Math.sinh(ce) + pe * Math.cosh(ce));
    };
  }
  const Y = {
    calculatedDuration: C && w || null,
    velocity: (B) => /* @__PURE__ */ ur($(B)),
    next: (B) => {
      if (!C && z < 1) {
        const ie = Math.exp(-z * L * B), pe = Math.sin(X * B), oe = Math.cos(X * B), Pe = u - ie * (ne * pe + M * oe), ce = /* @__PURE__ */ ur(ie * (J * pe + V * oe));
        return f.done = Math.abs(ce) <= i && Math.abs(u - Pe) <= d, f.value = f.done ? u : Pe, f;
      }
      const ue = U(B);
      if (C)
        f.done = B >= w;
      else {
        const ie = /* @__PURE__ */ ur($(B));
        f.done = Math.abs(ie) <= i && Math.abs(u - ue) <= d;
      }
      return f.value = f.done ? u : ue, f;
    },
    toString: () => {
      const B = Math.min(yd(Y), rs), ue = Lm((ie) => Y.next(B * ie).value, B, 30);
      return B + "ms " + ue;
    },
    toTransition: () => {
    }
  };
  return Y;
}
ts.applyToOptions = (t) => {
  const a = Ky(t, 100, ts);
  return t.ease = a.ease, t.duration = /* @__PURE__ */ ur(a.duration), t.type = "keyframes", t;
};
const Jy = 5;
function Vm(t, a, o) {
  const i = Math.max(a - Jy, 0);
  return /* @__PURE__ */ hm(o - t(i), a - i);
}
function Al({ keyframes: t, velocity: a = 0, power: o = 0.8, timeConstant: i = 325, bounceDamping: d = 10, bounceStiffness: p = 500, modifyTarget: u, min: f, max: g, restDelta: h = 0.5, restSpeed: y }) {
  const w = t[0], x = {
    done: !1,
    value: w
  }, C = (V) => f !== void 0 && V < f || g !== void 0 && V > g, P = (V) => f === void 0 ? g : g === void 0 || Math.abs(f - V) < Math.abs(g - V) ? f : g;
  let z = o * a;
  const M = w + z, L = u === void 0 ? M : u(M);
  L !== M && (z = L - w);
  const K = (V) => -z * Math.exp(-V / i), U = (V) => L + K(V), $ = (V) => {
    const Y = K(V), B = U(V);
    x.done = Math.abs(Y) <= h, x.value = x.done ? L : B;
  };
  let X, ne;
  const J = (V) => {
    C(x.value) && (X = V, ne = ts({
      keyframes: [x.value, P(x.value)],
      velocity: Vm(U, V, x.value),
      // TODO: This should be passing * 1000
      damping: d,
      stiffness: p,
      restDelta: h,
      restSpeed: y
    }));
  };
  return J(0), {
    calculatedDuration: null,
    next: (V) => {
      let Y = !1;
      return !ne && X === void 0 && (Y = !0, $(V), J(V)), X !== void 0 && V >= X ? ne.next(V - X) : (!Y && $(V), x);
    }
  };
}
function ew(t, a, o) {
  const i = [], d = o || kt.mix || Dm, p = t.length - 1;
  for (let u = 0; u < p; u++) {
    let f = d(t[u], t[u + 1]);
    if (a) {
      const g = Array.isArray(a) ? a[u] || Sr : a;
      f = Sn(g, f);
    }
    i.push(f);
  }
  return i;
}
function rw(t, a, { clamp: o = !0, ease: i, mixer: d } = {}) {
  const p = t.length;
  if (_t(p === a.length, "Both input and output ranges must be the same length", "range-length"), p === 1)
    return () => a[0];
  if (p === 2 && a[0] === a[1])
    return () => a[1];
  const u = t[0] === t[1];
  t[0] > t[p - 1] && (t = [...t].reverse(), a = [...a].reverse());
  const f = ew(a, i, d), g = f.length, h = (y) => {
    if (u && y < t[0])
      return a[0];
    let w = 0;
    if (g > 1)
      for (; w < t.length - 2 && !(y < t[w + 1]); w++)
        ;
    const x = /* @__PURE__ */ wn(t[w], t[w + 1], y);
    return f[w](x);
  };
  return o ? (y) => h(Wr(t[0], t[p - 1], y)) : h;
}
function tw(t, a) {
  const o = t[t.length - 1];
  for (let i = 1; i <= a; i++) {
    const d = /* @__PURE__ */ wn(0, a, i);
    t.push(_e(o, 1, d));
  }
}
function aw(t) {
  const a = [0];
  return tw(a, t.length - 1), a;
}
function nw(t, a) {
  return t.map((o) => o * a);
}
function ow(t, a) {
  return t.map(() => a || Cm).splice(0, t.length - 1);
}
function hn({ duration: t = 300, keyframes: a, times: o, ease: i = "easeInOut" }) {
  const d = /* @__PURE__ */ my(i) ? i.map(Hp) : Hp(i), p = {
    done: !1,
    value: a[0]
  }, u = nw(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    o && o.length === a.length ? o : aw(a),
    t
  ), f = rw(u, a, {
    ease: Array.isArray(d) ? d : ow(a, d)
  });
  return {
    calculatedDuration: t,
    next: (g) => (p.value = f(g), p.done = g >= t, p)
  };
}
const sw = (t) => t !== null;
function us(t, { repeat: a, repeatType: o = "loop" }, i, d = 1) {
  const p = t.filter(sw), f = d < 0 || a && o !== "loop" && a % 2 === 1 ? 0 : p.length - 1;
  return !f || i === void 0 ? p[f] : i;
}
const iw = {
  decay: Al,
  inertia: Al,
  tween: hn,
  keyframes: hn,
  spring: ts
};
function Im(t) {
  typeof t.type == "string" && (t.type = iw[t.type]);
}
class wd {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((a) => {
      this.resolve = a;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(a, o) {
    return this.finished.then(a, o);
  }
}
const lw = (t) => t / 100;
class as extends wd {
  constructor(a) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var i, d;
      const { motionValue: o } = this.options;
      o && o.updatedAt !== ar.now() && this.tick(ar.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (d = (i = this.options).onStop) == null || d.call(i));
    }, this.options = a, this.initAnimation(), this.play(), a.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: a } = this;
    Im(a);
    const { type: o = hn, repeat: i = 0, repeatDelay: d = 0, repeatType: p, velocity: u = 0 } = a;
    let { keyframes: f } = a;
    const g = o || hn;
    g !== hn && typeof f[0] != "number" && (this.mixKeyframes = Sn(lw, Dm(f[0], f[1])), f = [0, 100]);
    const h = g({ ...a, keyframes: f });
    p === "mirror" && (this.mirroredGenerator = g({
      ...a,
      keyframes: [...f].reverse(),
      velocity: -u
    })), h.calculatedDuration === null && (h.calculatedDuration = yd(h));
    const { calculatedDuration: y } = h;
    this.calculatedDuration = y, this.resolvedDuration = y + d, this.totalDuration = this.resolvedDuration * (i + 1) - d, this.generator = h;
  }
  updateTime(a) {
    const o = Math.round(a - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = o;
  }
  tick(a, o = !1) {
    const { generator: i, totalDuration: d, mixKeyframes: p, mirroredGenerator: u, resolvedDuration: f, calculatedDuration: g } = this;
    if (this.startTime === null)
      return i.next(0);
    const { delay: h = 0, keyframes: y, repeat: w, repeatType: x, repeatDelay: C, type: P, onUpdate: z, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, a) : this.speed < 0 && (this.startTime = Math.min(a - d / this.speed, this.startTime)), o ? this.currentTime = a : this.updateTime(a);
    const L = this.currentTime - h * (this.playbackSpeed >= 0 ? 1 : -1), K = this.playbackSpeed >= 0 ? L < 0 : L > d;
    this.currentTime = Math.max(L, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = d);
    let U = this.currentTime, $ = i;
    if (w) {
      const V = Math.min(this.currentTime, d) / f;
      let Y = Math.floor(V), B = V % 1;
      !B && V >= 1 && (B = 1), B === 1 && Y--, Y = Math.min(Y, w + 1), !!(Y % 2) && (x === "reverse" ? (B = 1 - B, C && (B -= C / f)) : x === "mirror" && ($ = u)), U = Wr(0, 1, B) * f;
    }
    let X;
    K ? (this.delayState.value = y[0], X = this.delayState) : X = $.next(U), p && !K && (X.value = p(X.value));
    let { done: ne } = X;
    !K && g !== null && (ne = this.playbackSpeed >= 0 ? this.currentTime >= d : this.currentTime <= 0);
    const J = this.holdTime === null && (this.state === "finished" || this.state === "running" && ne);
    return J && P !== Al && (X.value = us(y, this.options, M, this.speed)), z && z(X.value), J && this.finish(), X;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(a, o) {
    return this.finished.then(a, o);
  }
  get duration() {
    return /* @__PURE__ */ kr(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ kr(a);
  }
  get time() {
    return /* @__PURE__ */ kr(this.currentTime);
  }
  set time(a) {
    a = /* @__PURE__ */ ur(a), this.currentTime = a, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = a : this.driver && (this.startTime = this.driver.now() - a / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = a, this.tick(a));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const a = this.currentTime;
    if (a <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(a);
    const o = this.generator.next(a).value;
    return Vm((i) => this.generator.next(i).value, a, o);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(a) {
    const o = this.playbackSpeed !== a;
    o && this.driver && this.updateTime(ar.now()), this.playbackSpeed = a, o && this.driver && (this.time = /* @__PURE__ */ kr(this.currentTime));
  }
  play() {
    var d, p;
    if (this.isStopped)
      return;
    const { driver: a = Hy, startTime: o } = this.options;
    this.driver || (this.driver = a((u) => this.tick(u))), (p = (d = this.options).onPlay) == null || p.call(d);
    const i = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = i) : this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = o ?? i), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(ar.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var a, o;
    this.notifyFinished(), this.teardown(), this.state = "finished", (o = (a = this.options).onComplete) == null || o.call(a);
  }
  cancel() {
    var a, o;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (o = (a = this.options).onCancel) == null || o.call(a);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(a) {
    return this.startTime = 0, this.tick(a, !0);
  }
  attachTimeline(a) {
    var o;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (o = this.driver) == null || o.stop(), a.observe(this);
  }
}
function dw(t) {
  for (let a = 1; a < t.length; a++)
    t[a] ?? (t[a] = t[a - 1]);
}
const $t = (t) => t * 180 / Math.PI, Dl = (t) => {
  const a = $t(Math.atan2(t[1], t[0]));
  return Ll(a);
}, cw = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: Dl,
  rotateZ: Dl,
  skewX: (t) => $t(Math.atan(t[1])),
  skewY: (t) => $t(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, Ll = (t) => (t = t % 360, t < 0 && (t += 360), t), Zp = Dl, Jp = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), ef = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), uw = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Jp,
  scaleY: ef,
  scale: (t) => (Jp(t) + ef(t)) / 2,
  rotateX: (t) => Ll($t(Math.atan2(t[6], t[5]))),
  rotateY: (t) => Ll($t(Math.atan2(-t[2], t[0]))),
  rotateZ: Zp,
  rotate: Zp,
  skewX: (t) => $t(Math.atan(t[4])),
  skewY: (t) => $t(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function Vl(t) {
  return t.includes("scale") ? 1 : 0;
}
function Il(t, a) {
  if (!t || t === "none")
    return Vl(a);
  const o = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let i, d;
  if (o)
    i = uw, d = o;
  else {
    const f = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    i = cw, d = f;
  }
  if (!d)
    return Vl(a);
  const p = i[a], u = d[1].split(",").map(fw);
  return typeof p == "function" ? p(u) : u[p];
}
const pw = (t, a) => {
  const { transform: o = "none" } = getComputedStyle(t);
  return Il(o, a);
};
function fw(t) {
  return parseFloat(t.trim());
}
const Sa = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], Ca = /* @__PURE__ */ new Set([...Sa, "pathRotation"]), rf = (t) => t === ka || t === Z, mw = /* @__PURE__ */ new Set(["x", "y", "z"]), gw = Sa.filter((t) => !mw.has(t));
function hw(t) {
  const a = [];
  return gw.forEach((o) => {
    const i = t.getValue(o);
    i !== void 0 && (a.push([o, i.get()]), i.set(o.startsWith("scale") ? 1 : 0));
  }), a;
}
const bt = {
  // Dimensions
  width: ({ x: t }, { paddingLeft: a = "0", paddingRight: o = "0", boxSizing: i }) => {
    const d = t.max - t.min;
    return i === "border-box" ? d : d - parseFloat(a) - parseFloat(o);
  },
  height: ({ y: t }, { paddingTop: a = "0", paddingBottom: o = "0", boxSizing: i }) => {
    const d = t.max - t.min;
    return i === "border-box" ? d : d - parseFloat(a) - parseFloat(o);
  },
  top: (t, { top: a }) => parseFloat(a),
  left: (t, { left: a }) => parseFloat(a),
  bottom: ({ y: t }, { top: a }) => parseFloat(a) + (t.max - t.min),
  right: ({ x: t }, { left: a }) => parseFloat(a) + (t.max - t.min),
  // Transform
  x: (t, { transform: a }) => Il(a, "x"),
  y: (t, { transform: a }) => Il(a, "y")
};
bt.translateX = bt.x;
bt.translateY = bt.y;
const Wt = /* @__PURE__ */ new Set();
let Fl = !1, Ol = !1, Bl = !1;
function Fm() {
  if (Ol) {
    const t = Array.from(Wt).filter((i) => i.needsMeasurement), a = new Set(t.map((i) => i.element)), o = /* @__PURE__ */ new Map();
    a.forEach((i) => {
      const d = hw(i);
      d.length && (o.set(i, d), i.render());
    }), t.forEach((i) => i.measureInitialState()), a.forEach((i) => {
      i.render();
      const d = o.get(i);
      d && d.forEach(([p, u]) => {
        var f;
        (f = i.getValue(p)) == null || f.set(u);
      });
    }), t.forEach((i) => i.measureEndState()), t.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  Ol = !1, Fl = !1, Wt.forEach((t) => t.complete(Bl)), Wt.clear();
}
function Om() {
  Wt.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (Ol = !0);
  });
}
function vw() {
  Bl = !0, Om(), Fm(), Bl = !1;
}
class xd {
  constructor(a, o, i, d, p, u = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...a], this.onComplete = o, this.name = i, this.motionValue = d, this.element = p, this.isAsync = u;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Wt.add(this), Fl || (Fl = !0, ke.read(Om), ke.resolveKeyframes(Fm))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, name: o, element: i, motionValue: d } = this;
    if (a[0] === null) {
      const p = d == null ? void 0 : d.get(), u = a[a.length - 1];
      if (p !== void 0)
        a[0] = p;
      else if (i && o) {
        const f = i.readValue(o, u);
        f != null && (a[0] = f);
      }
      a[0] === void 0 && (a[0] = u), d && p === void 0 && d.set(a[0]);
    }
    dw(a);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(a = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, a), Wt.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Wt.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const yw = (t) => t.startsWith("--");
function Bm(t, a, o) {
  yw(a) ? t.style.setProperty(a, o) : t.style[a] = o;
}
const ww = {};
function $m(t, a) {
  const o = /* @__PURE__ */ gm(t);
  return () => ww[a] ?? o();
}
const xw = /* @__PURE__ */ $m(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Um = /* @__PURE__ */ $m(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), mn = ([t, a, o, i]) => `cubic-bezier(${t}, ${a}, ${o}, ${i})`, tf = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ mn([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ mn([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ mn([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ mn([0.33, 1.53, 0.69, 0.99])
};
function Wm(t, a) {
  if (t)
    return typeof t == "function" ? Um() ? Lm(t, a) : "ease-out" : /* @__PURE__ */ Tm(t) ? mn(t) : Array.isArray(t) ? t.map((o) => Wm(o, a) || tf.easeOut) : tf[t];
}
function bw(t, a, o, { delay: i = 0, duration: d = 300, repeat: p = 0, repeatType: u = "loop", ease: f = "easeOut", times: g } = {}, h = void 0) {
  const y = {
    [a]: o
  };
  g && (y.offset = g);
  const w = Wm(f, d);
  Array.isArray(w) && (y.easing = w);
  const x = {
    delay: i,
    duration: d,
    easing: Array.isArray(w) ? "linear" : w,
    fill: "both",
    iterations: p + 1,
    direction: u === "reverse" ? "alternate" : "normal"
  };
  return h && (x.pseudoElement = h), t.animate(y, x);
}
function Hm(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function _w({ type: t, ...a }) {
  return Hm(t) && Um() ? t.applyToOptions(a) : (a.duration ?? (a.duration = 300), a.ease ?? (a.ease = "easeOut"), a);
}
class Km extends wd {
  constructor(a) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !a)
      return;
    const { element: o, name: i, keyframes: d, pseudoElement: p, allowFlatten: u = !1, finalKeyframe: f, onComplete: g } = a;
    this.isPseudoElement = !!p, this.allowFlatten = u, this.options = a, _t(typeof a.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const h = _w(a);
    this.animation = bw(o, i, d, h, p), h.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !p) {
        const y = us(d, this.options, f, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), Bm(o, i, y), this.animation.cancel();
      }
      g == null || g(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var a, o;
    (o = (a = this.animation).finish) == null || o.call(a);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: a } = this;
    a === "idle" || a === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    var o, i, d;
    const a = (o = this.options) == null ? void 0 : o.element;
    !this.isPseudoElement && (a != null && a.isConnected) && ((d = (i = this.animation).commitStyles) == null || d.call(i));
  }
  get duration() {
    var o, i;
    const a = ((i = (o = this.animation.effect) == null ? void 0 : o.getComputedTiming) == null ? void 0 : i.call(o).duration) || 0;
    return /* @__PURE__ */ kr(Number(a));
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ kr(a);
  }
  get time() {
    return /* @__PURE__ */ kr(Number(this.animation.currentTime) || 0);
  }
  set time(a) {
    const o = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ur(a), o && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(a) {
    a < 0 && (this.finishedTime = null), this.animation.playbackRate = a;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(a) {
    this.manualStartTime = this.animation.startTime = a;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: a, rangeStart: o, rangeEnd: i, observe: d }) {
    var p;
    return this.allowFlatten && ((p = this.animation.effect) == null || p.updateTiming({ easing: "linear" })), this.animation.onfinish = null, a && xw() ? (this.animation.timeline = a, o && (this.animation.rangeStart = o), i && (this.animation.rangeEnd = i), Sr) : d(this);
  }
}
const Ym = {
  anticipate: _m,
  backInOut: bm,
  circInOut: Sm
};
function kw(t) {
  return t in Ym;
}
function Sw(t) {
  typeof t.ease == "string" && kw(t.ease) && (t.ease = Ym[t.ease]);
}
const yl = 10;
class Cw extends Km {
  constructor(a) {
    Sw(a), Im(a), super(a), a.startTime !== void 0 && a.autoplay !== !1 && (this.startTime = a.startTime), this.options = a;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(a) {
    const { motionValue: o, onUpdate: i, onComplete: d, element: p, ...u } = this.options;
    if (!o)
      return;
    if (a !== void 0) {
      o.set(a);
      return;
    }
    const f = new as({
      ...u,
      autoplay: !1
    }), g = Math.max(yl, ar.now() - this.startTime), h = Wr(0, yl, g - yl), y = f.sample(g).value, { name: w } = this.options;
    p && w && Bm(p, w, y), o.setWithVelocity(f.sample(Math.max(0, g - h)).value, y, h), f.stop();
  }
}
const af = (t, a) => a === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(Dr.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function Tw(t) {
  const a = t[0];
  if (t.length === 1)
    return !0;
  for (let o = 0; o < t.length; o++)
    if (t[o] !== a)
      return !0;
}
function Ew(t, a, o, i) {
  const d = t[0];
  if (d === null)
    return !1;
  if (a === "display" || a === "visibility")
    return !0;
  const p = t[t.length - 1], u = af(d, a), f = af(p, a);
  return kn(u === f, `You are trying to animate ${a} from "${d}" to "${p}". "${u ? p : d}" is not an animatable value.`, "value-not-animatable"), !u || !f ? !1 : Tw(t) || (o === "spring" || Hm(o)) && i;
}
function $l(t) {
  t.duration = 0, t.type = "keyframes";
}
const Gm = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), Pw = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function jw(t) {
  for (let a = 0; a < t.length; a++)
    if (typeof t[a] == "string" && Pw.test(t[a]))
      return !0;
  return !1;
}
const Mw = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), zw = /* @__PURE__ */ gm(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function Nw(t) {
  var w;
  const { motionValue: a, name: o, repeatDelay: i, repeatType: d, damping: p, type: u, keyframes: f } = t, g = (w = a == null ? void 0 : a.owner) == null ? void 0 : w.current;
  if (!(g instanceof HTMLElement) && !(g instanceof SVGElement))
    return !1;
  const { onUpdate: h, transformTemplate: y } = a.owner.getProps();
  return zw() && o && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Gm.has(o) || Mw.has(o) && jw(f)) && (o !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !h && !i && d !== "mirror" && p !== 0 && u !== "inertia";
}
const Rw = 40;
class Aw extends wd {
  constructor({ autoplay: a = !0, delay: o = 0, type: i = "keyframes", repeat: d = 0, repeatDelay: p = 0, repeatType: u = "loop", keyframes: f, name: g, motionValue: h, element: y, ...w }) {
    var P;
    super(), this.stop = () => {
      var z, M;
      this._animation && (this._animation.stop(), (z = this.stopTimeline) == null || z.call(this)), (M = this.keyframeResolver) == null || M.cancel();
    }, this.createdAt = ar.now();
    const x = {
      autoplay: a,
      delay: o,
      type: i,
      repeat: d,
      repeatDelay: p,
      repeatType: u,
      name: g,
      motionValue: h,
      element: y,
      ...w
    }, C = (y == null ? void 0 : y.KeyframeResolver) || xd;
    this.keyframeResolver = new C(f, (z, M, L) => this.onKeyframesResolved(z, M, x, !L), g, h, y), (P = this.keyframeResolver) == null || P.scheduleResolve();
  }
  onKeyframesResolved(a, o, i, d) {
    var L, K;
    this.keyframeResolver = void 0;
    const { name: p, type: u, velocity: f, delay: g, isHandoff: h, onUpdate: y } = i;
    this.resolvedAt = ar.now();
    let w = !0;
    Ew(a, p, u, f) || (w = !1, (kt.instantAnimations || !g) && (y == null || y(us(a, i, o))), a[0] = a[a.length - 1], $l(i), i.repeat = 0);
    const C = {
      startTime: d ? this.resolvedAt ? this.resolvedAt - this.createdAt > Rw ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: o,
      ...i,
      keyframes: a
    }, P = w && !h && Nw(C), z = (K = (L = C.motionValue) == null ? void 0 : L.owner) == null ? void 0 : K.current;
    let M;
    if (P)
      try {
        M = new Cw({
          ...C,
          element: z
        });
      } catch {
        M = new as(C);
      }
    else
      M = new as(C);
    M.finished.then(() => {
      this.notifyFinished();
    }).catch(Sr), this.pendingTimeline && (this.stopTimeline = M.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = M;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(a, o) {
    return this.finished.finally(a).then(() => {
    });
  }
  get animation() {
    var a;
    return this._animation || ((a = this.keyframeResolver) == null || a.resume(), vw()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(a) {
    this.animation.time = a;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(a) {
    this.animation.speed = a;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(a) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(a) : this.pendingTimeline = a, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var a;
    this._animation && this.animation.cancel(), (a = this.keyframeResolver) == null || a.cancel();
  }
}
function Xm(t, a, o, i = 0, d = 1) {
  const p = Array.from(t).sort((h, y) => h.sortNodePosition(y)).indexOf(a), u = t.size, f = (u - 1) * i;
  return typeof o == "function" ? o(p, u) : d === 1 ? p * i : f - p * i;
}
const nf = 30, Dw = (t) => !isNaN(parseFloat(t));
class Lw {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(a, o = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (i) => {
      var p;
      const d = ar.now();
      if (this.updatedAt !== d && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(i), this.current !== this.prev && ((p = this.events.change) == null || p.notify(this.current), this.dependents))
        for (const u of this.dependents)
          u.dirty();
    }, this.hasAnimated = !1, this.setCurrent(a), this.owner = o.owner;
  }
  setCurrent(a) {
    this.current = a, this.updatedAt = ar.now(), this.canTrackVelocity === null && a !== void 0 && (this.canTrackVelocity = Dw(this.current));
  }
  setPrevFrameValue(a = this.current) {
    this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(a) {
    return this.on("change", a);
  }
  on(a, o) {
    this.events[a] || (this.events[a] = new ud());
    const i = this.events[a].add(o);
    return a === "change" ? () => {
      i(), ke.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : i;
  }
  clearListeners() {
    for (const a in this.events)
      this.events[a].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(a, o) {
    this.passiveEffect = a, this.stopPassiveEffect = o;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(a) {
    this.passiveEffect ? this.passiveEffect(a, this.updateAndNotify) : this.updateAndNotify(a);
  }
  setWithVelocity(a, o, i) {
    this.set(o), this.prev = void 0, this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt - i;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(a, o = !0) {
    this.updateAndNotify(a), this.prev = a, this.prevUpdatedAt = this.prevFrameValue = void 0, o && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var a;
    (a = this.events.change) == null || a.notify(this.current);
  }
  addDependent(a) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(a);
  }
  removeDependent(a) {
    this.dependents && this.dependents.delete(a);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const a = ar.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || a - this.updatedAt > nf)
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, nf);
    return /* @__PURE__ */ hm(parseFloat(this.current) - parseFloat(this.prevFrameValue), o);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(a) {
    return this.stop(), new Promise((o) => {
      this.hasAnimated = !0, this.animation = a(o), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var a, o;
    (a = this.dependents) == null || a.clear(), (o = this.events.destroy) == null || o.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function _a(t, a) {
  return new Lw(t, a);
}
function Qm(t, a) {
  if (t != null && t.inherit && a) {
    const { inherit: o, ...i } = t;
    return { ...a, ...i };
  }
  return t;
}
function bd(t, a) {
  const o = (t == null ? void 0 : t[a]) ?? (t == null ? void 0 : t.default) ?? t;
  return o !== t ? Qm(o, t) : o;
}
const Vw = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, Iw = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), Fw = {
  type: "keyframes",
  duration: 0.8
}, Ow = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, Bw = (t, { keyframes: a }) => a.length > 2 ? Fw : Ca.has(t) ? t.startsWith("scale") ? Iw(a[1]) : Vw : Ow, $w = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function Uw(t) {
  for (const a in t)
    if (!$w.has(a))
      return !0;
  return !1;
}
const _d = (t, a, o, i = {}, d, p) => (u) => {
  const f = bd(i, t) || {}, g = f.delay || i.delay || 0;
  let { elapsed: h = 0 } = i;
  h = h - /* @__PURE__ */ ur(g);
  const y = {
    keyframes: Array.isArray(o) ? o : [null, o],
    ease: "easeOut",
    velocity: a.getVelocity(),
    ...f,
    delay: -h,
    onUpdate: (x) => {
      a.set(x), f.onUpdate && f.onUpdate(x);
    },
    onComplete: () => {
      u(), f.onComplete && f.onComplete();
    },
    name: t,
    motionValue: a,
    element: p ? void 0 : d
  };
  Uw(f) || Object.assign(y, Bw(t, y)), y.duration && (y.duration = /* @__PURE__ */ ur(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ ur(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let w = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && ($l(y), y.delay === 0 && (w = !0)), (kt.instantAnimations || kt.skipAnimations || d != null && d.shouldSkipAnimations || f.skipAnimations) && (w = !0, $l(y), y.delay = 0), y.allowFlatten = !f.type && !f.ease, w && !p && a.get() !== void 0) {
    const x = us(y.keyframes, f);
    if (x !== void 0) {
      ke.update(() => {
        y.onUpdate(x), y.onComplete();
      });
      return;
    }
  }
  return f.isSync ? new as(y) : new Aw(y);
}, Ww = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function Hw(t) {
  const a = Ww.exec(t);
  if (!a)
    return [,];
  const [, o, i, d] = a;
  return [`--${o ?? i}`, d];
}
const Kw = 4;
function qm(t, a, o = 1) {
  _t(o <= Kw, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [i, d] = Hw(t);
  if (!i)
    return;
  const p = window.getComputedStyle(a).getPropertyValue(i);
  if (p) {
    const u = p.trim();
    return pm(u) ? parseFloat(u) : u;
  }
  return md(d) ? qm(d, a, o + 1) : d;
}
function of(t) {
  const a = [{}, {}];
  return t == null || t.values.forEach((o, i) => {
    a[0][i] = o.get(), a[1][i] = o.getVelocity();
  }), a;
}
function kd(t, a, o, i) {
  if (typeof a == "function") {
    const [d, p] = of(i);
    a = a(o !== void 0 ? o : t.custom, d, p);
  }
  if (typeof a == "string" && (a = t.variants && t.variants[a]), typeof a == "function") {
    const [d, p] = of(i);
    a = a(o !== void 0 ? o : t.custom, d, p);
  }
  return a;
}
function Ht(t, a, o) {
  const i = t.getProps();
  return kd(i, a, o !== void 0 ? o : i.custom, t);
}
const Zm = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Sa
]), Ul = (t) => Array.isArray(t);
function Yw(t, a, o) {
  t.hasValue(a) ? t.getValue(a).set(o) : t.addValue(a, _a(o));
}
function Gw(t) {
  return Ul(t) ? t[t.length - 1] || 0 : t;
}
function Xw(t, a) {
  const o = Ht(t, a);
  let { transitionEnd: i = {}, transition: d = {}, ...p } = o || {};
  p = { ...p, ...i };
  for (const u in p) {
    const f = Gw(p[u]);
    Yw(t, u, f);
  }
}
const Ge = (t) => !!(t && t.getVelocity);
function Qw(t) {
  return !!(Ge(t) && t.add);
}
function Wl(t, a) {
  const o = t.getValue("willChange");
  if (Qw(o))
    return o.add(a);
  if (!o && kt.WillChange) {
    const i = new kt.WillChange("auto");
    t.addValue("willChange", i), i.add(a);
  }
}
function Sd(t) {
  return t.replace(/([A-Z])/g, (a) => `-${a.toLowerCase()}`);
}
const qw = "framerAppearId", Jm = "data-" + Sd(qw);
function eg(t) {
  return t.props[Jm];
}
function Zw({ protectedKeys: t, needsAnimating: a }, o) {
  const i = t.hasOwnProperty(o) && a[o] !== !0;
  return a[o] = !1, i;
}
function rg(t, a, { delay: o = 0, transitionOverride: i, type: d } = {}) {
  let { transition: p, transitionEnd: u, ...f } = a;
  const g = t.getDefaultTransition();
  p = p ? Qm(p, g) : g;
  const h = p == null ? void 0 : p.reduceMotion, y = p == null ? void 0 : p.skipAnimations;
  i && (p = i);
  const w = [], x = d && t.animationState && t.animationState.getState()[d], C = p == null ? void 0 : p.path;
  C && C.animateVisualElement(t, f, p, o, w);
  for (const P in f) {
    const z = t.getValue(P, t.latestValues[P] ?? null), M = f[P];
    if (M === void 0 || x && Zw(x, P))
      continue;
    const L = {
      delay: o,
      ...bd(p || {}, P)
    };
    y && (L.skipAnimations = !0);
    const K = z.get();
    if (K !== void 0 && !z.isAnimating() && !Array.isArray(M) && M === K && !L.velocity) {
      ke.update(() => z.set(M));
      continue;
    }
    let U = !1;
    if (window.MotionHandoffAnimation) {
      const ne = eg(t);
      if (ne) {
        const J = window.MotionHandoffAnimation(ne, P, ke);
        J !== null && (L.startTime = J, U = !0);
      }
    }
    Wl(t, P);
    const $ = h ?? t.shouldReduceMotion;
    z.start(_d(P, z, M, $ && Zm.has(P) ? { type: !1 } : L, t, U));
    const X = z.animation;
    X && w.push(X);
  }
  if (u) {
    const P = () => ke.update(() => {
      u && Xw(t, u);
    });
    w.length ? Promise.all(w).then(P) : P();
  }
  return w;
}
function Hl(t, a, o = {}) {
  var g;
  const i = Ht(t, a, o.type === "exit" ? (g = t.presenceContext) == null ? void 0 : g.custom : void 0);
  let { transition: d = t.getDefaultTransition() || {} } = i || {};
  o.transitionOverride && (d = o.transitionOverride);
  const p = i ? () => Promise.all(rg(t, i, o)) : () => Promise.resolve(), u = t.variantChildren && t.variantChildren.size ? (h = 0) => {
    const { delayChildren: y = 0, staggerChildren: w, staggerDirection: x } = d;
    return Jw(t, a, h, y, w, x, o);
  } : () => Promise.resolve(), { when: f } = d;
  if (f) {
    const [h, y] = f === "beforeChildren" ? [p, u] : [u, p];
    return h().then(() => y());
  } else
    return Promise.all([p(), u(o.delay)]);
}
function Jw(t, a, o = 0, i = 0, d = 0, p = 1, u) {
  const f = [];
  for (const g of t.variantChildren)
    g.notify("AnimationStart", a), f.push(Hl(g, a, {
      ...u,
      delay: o + (typeof i == "function" ? 0 : i) + Xm(t.variantChildren, g, i, d, p)
    }).then(() => g.notify("AnimationComplete", a)));
  return Promise.all(f);
}
function e0(t, a, o = {}) {
  t.notify("AnimationStart", a);
  let i;
  if (Array.isArray(a)) {
    const d = a.map((p) => Hl(t, p, o));
    i = Promise.all(d);
  } else if (typeof a == "string")
    i = Hl(t, a, o);
  else {
    const d = typeof a == "function" ? Ht(t, a, o.custom) : a;
    i = Promise.all(rg(t, d, o));
  }
  return i.then(() => {
    t.notify("AnimationComplete", a);
  });
}
const r0 = {
  test: (t) => t === "auto",
  parse: (t) => t
}, tg = (t) => (a) => a.test(t), ag = [ka, Z, Ur, et, Ty, Cy, r0], sf = (t) => ag.find(tg(t));
function t0(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || mm(t) : !0;
}
const a0 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function n0(t) {
  const [a, o] = t.slice(0, -1).split("(");
  if (a === "drop-shadow")
    return t;
  const [i] = o.match(gd) || [];
  if (!i)
    return t;
  const d = o.replace(i, "");
  let p = a0.has(a) ? 1 : 0;
  return i !== o && (p *= 100), a + "(" + p + d + ")";
}
const o0 = /\b([a-z-]*)\(.*?\)/gu, Kl = {
  ...Dr,
  getAnimatableNone: (t) => {
    const a = t.match(o0);
    return a ? a.map(n0).join(" ") : t;
  }
}, Yl = {
  ...Dr,
  getAnimatableNone: (t) => {
    const a = Dr.parse(t);
    return Dr.createTransformer(t)(a.map((i) => typeof i == "number" ? 0 : typeof i == "object" ? { ...i, alpha: 1 } : i));
  }
}, lf = {
  ...ka,
  transform: Math.round
}, s0 = {
  rotate: et,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: et,
  rotateX: et,
  rotateY: et,
  rotateZ: et,
  scale: Bo,
  scaleX: Bo,
  scaleY: Bo,
  scaleZ: Bo,
  skew: et,
  skewX: et,
  skewY: et,
  distance: Z,
  translateX: Z,
  translateY: Z,
  translateZ: Z,
  x: Z,
  y: Z,
  z: Z,
  perspective: Z,
  transformPerspective: Z,
  opacity: xn,
  originX: Yp,
  originY: Yp,
  originZ: Z
}, ns = {
  // Border props
  borderWidth: Z,
  borderTopWidth: Z,
  borderRightWidth: Z,
  borderBottomWidth: Z,
  borderLeftWidth: Z,
  borderRadius: Z,
  borderTopLeftRadius: Z,
  borderTopRightRadius: Z,
  borderBottomRightRadius: Z,
  borderBottomLeftRadius: Z,
  // Positioning props
  width: Z,
  maxWidth: Z,
  height: Z,
  maxHeight: Z,
  top: Z,
  right: Z,
  bottom: Z,
  left: Z,
  inset: Z,
  insetBlock: Z,
  insetBlockStart: Z,
  insetBlockEnd: Z,
  insetInline: Z,
  insetInlineStart: Z,
  insetInlineEnd: Z,
  // Spacing props
  padding: Z,
  paddingTop: Z,
  paddingRight: Z,
  paddingBottom: Z,
  paddingLeft: Z,
  paddingBlock: Z,
  paddingBlockStart: Z,
  paddingBlockEnd: Z,
  paddingInline: Z,
  paddingInlineStart: Z,
  paddingInlineEnd: Z,
  margin: Z,
  marginTop: Z,
  marginRight: Z,
  marginBottom: Z,
  marginLeft: Z,
  marginBlock: Z,
  marginBlockStart: Z,
  marginBlockEnd: Z,
  marginInline: Z,
  marginInlineStart: Z,
  marginInlineEnd: Z,
  // Typography
  fontSize: Z,
  // Misc
  backgroundPositionX: Z,
  backgroundPositionY: Z,
  ...s0,
  zIndex: lf,
  // SVG
  fillOpacity: xn,
  strokeOpacity: xn,
  numOctaves: lf
}, i0 = {
  ...ns,
  // Color props
  color: Ie,
  backgroundColor: Ie,
  outlineColor: Ie,
  fill: Ie,
  stroke: Ie,
  // Border props
  borderColor: Ie,
  borderTopColor: Ie,
  borderRightColor: Ie,
  borderBottomColor: Ie,
  borderLeftColor: Ie,
  filter: Kl,
  WebkitFilter: Kl,
  mask: Yl,
  WebkitMask: Yl
}, ng = (t) => i0[t], l0 = /* @__PURE__ */ new Set([Kl, Yl]);
function og(t, a) {
  let o = ng(t);
  return l0.has(o) || (o = Dr), o.getAnimatableNone ? o.getAnimatableNone(a) : void 0;
}
const d0 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function c0(t, a, o) {
  let i = 0, d;
  for (; i < t.length && !d; ) {
    const p = t[i];
    typeof p == "string" && !d0.has(p) && ba(p).values.length && (d = t[i]), i++;
  }
  if (d && o)
    for (const p of a)
      t[p] = og(o, d);
}
class u0 extends xd {
  constructor(a, o, i, d, p) {
    super(a, o, i, d, p, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, element: o, name: i } = this;
    if (!o || !o.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < a.length; y++) {
      let w = a[y];
      if (typeof w == "string" && (w = w.trim(), md(w))) {
        const x = qm(w, o.current);
        x !== void 0 && (a[y] = x), y === a.length - 1 && (this.finalKeyframe = w);
      }
    }
    if (this.resolveNoneKeyframes(), !Zm.has(i) || a.length !== 2)
      return;
    const [d, p] = a, u = sf(d), f = sf(p), g = Kp(d), h = Kp(p);
    if (g !== h && bt[i]) {
      this.needsMeasurement = !0;
      return;
    }
    if (u !== f)
      if (rf(u) && rf(f))
        for (let y = 0; y < a.length; y++) {
          const w = a[y];
          typeof w == "string" && (a[y] = parseFloat(w));
        }
      else bt[i] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: a, name: o } = this, i = [];
    for (let d = 0; d < a.length; d++)
      (a[d] === null || t0(a[d])) && i.push(d);
    i.length && c0(a, i, o);
  }
  measureInitialState() {
    const { element: a, unresolvedKeyframes: o, name: i } = this;
    if (!a || !a.current)
      return;
    i === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = bt[i](a.measureViewportBox(), window.getComputedStyle(a.current)), o[0] = this.measuredOrigin;
    const d = o[o.length - 1];
    d !== void 0 && a.getValue(i, d).jump(d, !1);
  }
  measureEndState() {
    var f;
    const { element: a, name: o, unresolvedKeyframes: i } = this;
    if (!a || !a.current)
      return;
    const d = a.getValue(o);
    d && d.jump(this.measuredOrigin, !1);
    const p = i.length - 1, u = i[p];
    i[p] = bt[o](a.measureViewportBox(), window.getComputedStyle(a.current)), u !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = u), (f = this.removedTransforms) != null && f.length && this.removedTransforms.forEach(([g, h]) => {
      a.getValue(g).set(h);
    }), this.resolveNoneKeyframes();
  }
}
const Cd = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Td(t, a, o) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    const d = document.querySelectorAll(t);
    return d ? Array.from(d) : [];
  }
  return Array.from(t).filter((i) => i != null);
}
const Gl = (t, a) => a && typeof t == "number" ? a.transform(t) : t;
function Ko(t) {
  return fm(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const { schedule: Ed } = /* @__PURE__ */ Em(queueMicrotask, !1), Ar = {
  x: !1,
  y: !1
};
function sg() {
  return Ar.x || Ar.y;
}
function p0(t) {
  return t === "x" || t === "y" ? Ar[t] ? null : (Ar[t] = !0, () => {
    Ar[t] = !1;
  }) : Ar.x || Ar.y ? null : (Ar.x = Ar.y = !0, () => {
    Ar.x = Ar.y = !1;
  });
}
function ig(t, a) {
  const o = Td(t), i = new AbortController(), d = {
    passive: !0,
    ...a,
    signal: i.signal
  };
  return [o, d, () => i.abort()];
}
function f0(t) {
  return !(t.pointerType === "touch" || sg());
}
function m0(t, a, o = {}) {
  const [i, d, p] = ig(t, o);
  return i.forEach((u) => {
    let f = !1, g = !1, h;
    const y = () => {
      u.removeEventListener("pointerleave", P);
    }, w = (M) => {
      h && (h(M), h = void 0), y();
    }, x = (M) => {
      f = !1, window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", x), g && (g = !1, w(M));
    }, C = () => {
      f = !0, window.addEventListener("pointerup", x, d), window.addEventListener("pointercancel", x, d);
    }, P = (M) => {
      if (M.pointerType !== "touch") {
        if (f) {
          g = !0;
          return;
        }
        w(M);
      }
    }, z = (M) => {
      if (!f0(M))
        return;
      g = !1;
      const L = a(u, M);
      typeof L == "function" && (h = L, u.addEventListener("pointerleave", P, d));
    };
    u.addEventListener("pointerenter", z, d), u.addEventListener("pointerdown", C, d);
  }), p;
}
const lg = (t, a) => a ? t === a ? !0 : lg(t, a.parentElement) : !1, Pd = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, g0 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function h0(t) {
  return g0.has(t.tagName) || t.isContentEditable === !0;
}
const v0 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function y0(t) {
  return v0.has(t.tagName) || t.isContentEditable === !0;
}
const Yo = /* @__PURE__ */ new WeakSet();
function df(t) {
  return (a) => {
    a.key === "Enter" && t(a);
  };
}
function wl(t, a) {
  t.dispatchEvent(new PointerEvent("pointer" + a, { isPrimary: !0, bubbles: !0 }));
}
const w0 = (t, a) => {
  const o = t.currentTarget;
  if (!o)
    return;
  const i = df(() => {
    if (Yo.has(o))
      return;
    wl(o, "down");
    const d = df(() => {
      wl(o, "up");
    }), p = () => wl(o, "cancel");
    o.addEventListener("keyup", d, a), o.addEventListener("blur", p, a);
  });
  o.addEventListener("keydown", i, a), o.addEventListener("blur", () => o.removeEventListener("keydown", i), a);
};
function cf(t) {
  return Pd(t) && !sg();
}
const uf = /* @__PURE__ */ new WeakSet();
function x0(t, a, o = {}) {
  const [i, d, p] = ig(t, o), u = (f) => {
    const g = f.currentTarget;
    if (!cf(f) || uf.has(f))
      return;
    Yo.add(g), o.stopPropagation && uf.add(f);
    const h = a(g, f), y = { ...d, capture: !0 }, w = (P, z) => {
      window.removeEventListener("pointerup", x, y), window.removeEventListener("pointercancel", C, y), Yo.has(g) && Yo.delete(g), cf(P) && typeof h == "function" && h(P, { success: z });
    }, x = (P) => {
      w(P, g === window || g === document || o.useGlobalTarget || lg(g, P.target));
    }, C = (P) => {
      w(P, !1);
    };
    window.addEventListener("pointerup", x, y), window.addEventListener("pointercancel", C, y);
  };
  return i.forEach((f) => {
    (o.useGlobalTarget ? window : f).addEventListener("pointerdown", u, d), Ko(f) && (f.addEventListener("focus", (h) => w0(h, d)), !h0(f) && !f.hasAttribute("tabindex") && (f.tabIndex = 0));
  }), p;
}
function jd(t) {
  return fm(t) && "ownerSVGElement" in t;
}
const Go = /* @__PURE__ */ new WeakMap();
let xt;
const dg = (t, a, o) => (i, d) => d && d[0] ? d[0][t + "Size"] : jd(i) && "getBBox" in i ? i.getBBox()[a] : i[o], b0 = /* @__PURE__ */ dg("inline", "width", "offsetWidth"), _0 = /* @__PURE__ */ dg("block", "height", "offsetHeight");
function k0({ target: t, borderBoxSize: a }) {
  var o;
  (o = Go.get(t)) == null || o.forEach((i) => {
    i(t, {
      get width() {
        return b0(t, a);
      },
      get height() {
        return _0(t, a);
      }
    });
  });
}
function S0(t) {
  t.forEach(k0);
}
function C0() {
  typeof ResizeObserver > "u" || (xt = new ResizeObserver(S0));
}
function T0(t, a) {
  xt || C0();
  const o = Td(t);
  return o.forEach((i) => {
    let d = Go.get(i);
    d || (d = /* @__PURE__ */ new Set(), Go.set(i, d)), d.add(a), xt == null || xt.observe(i);
  }), () => {
    o.forEach((i) => {
      const d = Go.get(i);
      d == null || d.delete(a), d != null && d.size || xt == null || xt.unobserve(i);
    });
  };
}
const Xo = /* @__PURE__ */ new Set();
let wa;
function E0() {
  wa = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Xo.forEach((a) => a(t));
  }, window.addEventListener("resize", wa);
}
function P0(t) {
  return Xo.add(t), wa || E0(), () => {
    Xo.delete(t), !Xo.size && typeof wa == "function" && (window.removeEventListener("resize", wa), wa = void 0);
  };
}
function pf(t, a) {
  return typeof t == "function" ? P0(t) : T0(t, a);
}
function j0(t) {
  return jd(t) && t.tagName === "svg";
}
const M0 = [...ag, Ie, Dr], z0 = (t) => M0.find(tg(t)), ff = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), xa = () => ({
  x: ff(),
  y: ff()
}), mf = () => ({ min: 0, max: 0 }), Be = () => ({
  x: mf(),
  y: mf()
}), N0 = /* @__PURE__ */ new WeakMap();
function ps(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function bn(t) {
  return typeof t == "string" || Array.isArray(t);
}
const Md = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], zd = ["initial", ...Md];
function fs(t) {
  return ps(t.animate) || zd.some((a) => bn(t[a]));
}
function cg(t) {
  return !!(fs(t) || t.variants);
}
function R0(t, a, o) {
  for (const i in a) {
    const d = a[i], p = o[i];
    if (Ge(d))
      t.addValue(i, d);
    else if (Ge(p))
      t.addValue(i, _a(d, { owner: t }));
    else if (p !== d)
      if (t.hasValue(i)) {
        const u = t.getValue(i);
        u.liveStyle === !0 ? u.jump(d) : u.hasAnimated || u.set(d);
      } else {
        const u = t.getStaticValue(i);
        t.addValue(i, _a(u !== void 0 ? u : d, { owner: t }));
      }
  }
  for (const i in o)
    a[i] === void 0 && t.removeValue(i);
  return a;
}
const os = { current: null }, Nd = { current: !1 }, A0 = typeof window < "u";
function ug() {
  if (Nd.current = !0, !!A0)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), a = () => os.current = t.matches;
      t.addEventListener("change", a), a();
    } else
      os.current = !1;
}
const gf = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let ss = {};
function pg(t) {
  ss = t;
}
function D0() {
  return ss;
}
class L0 {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(a, o, i) {
    return {};
  }
  constructor({ parent: a, props: o, presenceContext: i, reducedMotionConfig: d, skipAnimations: p, blockInitialAnimation: u, visualState: f }, g = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = xd, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const C = ar.now();
      this.renderScheduledAt < C && (this.renderScheduledAt = C, ke.render(this.render, !1, !0));
    };
    const { latestValues: h, renderState: y } = f;
    this.latestValues = h, this.baseTarget = { ...h }, this.initialValues = o.initial ? { ...h } : {}, this.renderState = y, this.parent = a, this.props = o, this.presenceContext = i, this.depth = a ? a.depth + 1 : 0, this.reducedMotionConfig = d, this.skipAnimationsConfig = p, this.options = g, this.blockInitialAnimation = !!u, this.isControllingVariants = fs(o), this.isVariantNode = cg(o), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(a && a.current);
    const { willChange: w, ...x } = this.scrapeMotionValuesFromProps(o, {}, this);
    for (const C in x) {
      const P = x[C];
      h[C] !== void 0 && Ge(P) && P.set(h[C]);
    }
  }
  mount(a) {
    var o, i;
    if (this.hasBeenMounted)
      for (const d in this.initialValues)
        (o = this.values.get(d)) == null || o.jump(this.initialValues[d]), this.latestValues[d] = this.initialValues[d];
    this.current = a, N0.set(a, this), this.projection && !this.projection.instance && this.projection.mount(a), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((d, p) => this.bindToMotionValue(p, d)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Nd.current || ug(), this.shouldReduceMotion = os.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (i = this.parent) == null || i.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var a;
    this.projection && this.projection.unmount(), St(this.notifyUpdate), St(this.render), this.valueSubscriptions.forEach((o) => o()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (a = this.parent) == null || a.removeChild(this);
    for (const o in this.events)
      this.events[o].clear();
    for (const o in this.features) {
      const i = this.features[o];
      i && (i.unmount(), i.isMounted = !1);
    }
    this.current = null;
  }
  addChild(a) {
    this.children.add(a), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(a);
  }
  removeChild(a) {
    this.children.delete(a), this.enteringChildren && this.enteringChildren.delete(a);
  }
  bindToMotionValue(a, o) {
    if (this.valueSubscriptions.has(a) && this.valueSubscriptions.get(a)(), o.accelerate && Gm.has(a) && this.current instanceof HTMLElement) {
      const { factory: u, keyframes: f, times: g, ease: h, duration: y } = o.accelerate, w = new Km({
        element: this.current,
        name: a,
        keyframes: f,
        times: g,
        ease: h,
        duration: /* @__PURE__ */ ur(y)
      }), x = u(w);
      this.valueSubscriptions.set(a, () => {
        x(), w.cancel();
      });
      return;
    }
    const i = Ca.has(a);
    i && this.onBindTransform && this.onBindTransform();
    const d = o.on("change", (u) => {
      this.latestValues[a] = u, this.props.onUpdate && ke.preRender(this.notifyUpdate), i && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let p;
    typeof window < "u" && window.MotionCheckAppearSync && (p = window.MotionCheckAppearSync(this, a, o)), this.valueSubscriptions.set(a, () => {
      d(), p && p();
    });
  }
  sortNodePosition(a) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== a.type ? 0 : this.sortInstanceNodePosition(this.current, a.current);
  }
  updateFeatures() {
    let a = "animation";
    for (a in ss) {
      const o = ss[a];
      if (!o)
        continue;
      const { isEnabled: i, Feature: d } = o;
      if (!this.features[a] && d && i(this.props) && (this.features[a] = new d(this)), this.features[a]) {
        const p = this.features[a];
        p.isMounted ? p.update() : (p.mount(), p.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Be();
  }
  getStaticValue(a) {
    return this.latestValues[a];
  }
  setStaticValue(a, o) {
    this.latestValues[a] = o;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(a, o) {
    (a.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = a, this.prevPresenceContext = this.presenceContext, this.presenceContext = o;
    for (let i = 0; i < gf.length; i++) {
      const d = gf[i];
      this.propEventSubscriptions[d] && (this.propEventSubscriptions[d](), delete this.propEventSubscriptions[d]);
      const p = "on" + d, u = a[p];
      u && (this.propEventSubscriptions[d] = this.on(d, u));
    }
    this.prevMotionValues = R0(this, this.scrapeMotionValuesFromProps(a, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(a) {
    return this.props.variants ? this.props.variants[a] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(a) {
    const o = this.getClosestVariantNode();
    if (o)
      return o.variantChildren && o.variantChildren.add(a), () => o.variantChildren.delete(a);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(a, o) {
    const i = this.values.get(a);
    o !== i && (i && this.removeValue(a), this.bindToMotionValue(a, o), this.values.set(a, o), this.latestValues[a] = o.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(a) {
    this.values.delete(a);
    const o = this.valueSubscriptions.get(a);
    o && (o(), this.valueSubscriptions.delete(a)), delete this.latestValues[a], this.removeValueFromRenderState(a, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(a) {
    return this.values.has(a);
  }
  getValue(a, o) {
    if (this.props.values && this.props.values[a])
      return this.props.values[a];
    let i = this.values.get(a);
    return i === void 0 && o !== void 0 && (i = _a(o === null ? void 0 : o, { owner: this }), this.addValue(a, i)), i;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(a, o) {
    let i = this.latestValues[a] !== void 0 || !this.current ? this.latestValues[a] : this.getBaseTargetFromProps(this.props, a) ?? this.readValueFromInstance(this.current, a, this.options);
    return i != null && (typeof i == "string" && (pm(i) || mm(i)) ? i = parseFloat(i) : !z0(i) && Dr.test(o) && (i = og(a, o)), this.setBaseTarget(a, Ge(i) ? i.get() : i)), Ge(i) ? i.get() : i;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(a, o) {
    this.baseTarget[a] = o;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(a) {
    var p;
    const { initial: o } = this.props;
    let i;
    if (typeof o == "string" || typeof o == "object") {
      const u = kd(this.props, o, (p = this.presenceContext) == null ? void 0 : p.custom);
      u && (i = u[a]);
    }
    if (o && i !== void 0)
      return i;
    const d = this.getBaseTargetFromProps(this.props, a);
    return d !== void 0 && !Ge(d) ? d : this.initialValues[a] !== void 0 && i === void 0 ? void 0 : this.baseTarget[a];
  }
  on(a, o) {
    return this.events[a] || (this.events[a] = new ud()), this.events[a].add(o);
  }
  notify(a, ...o) {
    this.events[a] && this.events[a].notify(...o);
  }
  scheduleRenderMicrotask() {
    Ed.render(this.render);
  }
}
class fg extends L0 {
  constructor() {
    super(...arguments), this.KeyframeResolver = u0;
  }
  sortInstanceNodePosition(a, o) {
    return a.compareDocumentPosition(o) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(a, o) {
    const i = a.style;
    return i ? i[o] : void 0;
  }
  removeValueFromRenderState(a, { vars: o, style: i }) {
    delete o[a], delete i[a];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: a } = this.props;
    Ge(a) && (this.childSubscription = a.on("change", (o) => {
      this.current && (this.current.textContent = `${o}`);
    }));
  }
}
class Ct {
  constructor(a) {
    this.isMounted = !1, this.node = a;
  }
  update() {
  }
}
function mg({ top: t, left: a, right: o, bottom: i }) {
  return {
    x: { min: a, max: o },
    y: { min: t, max: i }
  };
}
function V0({ x: t, y: a }) {
  return { top: a.min, right: t.max, bottom: a.max, left: t.min };
}
function I0(t, a) {
  if (!a)
    return t;
  const o = a({ x: t.left, y: t.top }), i = a({ x: t.right, y: t.bottom });
  return {
    top: o.y,
    left: o.x,
    bottom: i.y,
    right: i.x
  };
}
function xl(t) {
  return t === void 0 || t === 1;
}
function Xl({ scale: t, scaleX: a, scaleY: o }) {
  return !xl(t) || !xl(a) || !xl(o);
}
function Ot(t) {
  return Xl(t) || gg(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function gg(t) {
  return hf(t.x) || hf(t.y);
}
function hf(t) {
  return t && t !== "0%";
}
function is(t, a, o) {
  const i = t - o, d = a * i;
  return o + d;
}
function vf(t, a, o, i, d) {
  return d !== void 0 && (t = is(t, d, i)), is(t, o, i) + a;
}
function Ql(t, a = 0, o = 1, i, d) {
  t.min = vf(t.min, a, o, i, d), t.max = vf(t.max, a, o, i, d);
}
function hg(t, { x: a, y: o }) {
  Ql(t.x, a.translate, a.scale, a.originPoint), Ql(t.y, o.translate, o.scale, o.originPoint);
}
const yf = 0.999999999999, wf = 1.0000000000001;
function F0(t, a, o, i = !1) {
  var f;
  const d = o.length;
  if (!d)
    return;
  a.x = a.y = 1;
  let p, u;
  for (let g = 0; g < d; g++) {
    p = o[g], u = p.projectionDelta;
    const { visualElement: h } = p.options;
    h && h.props.style && h.props.style.display === "contents" || (i && p.options.layoutScroll && p.scroll && p !== p.root && ($r(t.x, -p.scroll.offset.x), $r(t.y, -p.scroll.offset.y)), u && (a.x *= u.x.scale, a.y *= u.y.scale, hg(t, u)), i && Ot(p.latestValues) && Qo(t, p.latestValues, (f = p.layout) == null ? void 0 : f.layoutBox));
  }
  a.x < wf && a.x > yf && (a.x = 1), a.y < wf && a.y > yf && (a.y = 1);
}
function $r(t, a) {
  t.min += a, t.max += a;
}
function xf(t, a, o, i, d = 0.5) {
  const p = _e(t.min, t.max, d);
  Ql(t, a, o, p, i);
}
function bf(t, a) {
  return typeof t == "string" ? parseFloat(t) / 100 * (a.max - a.min) : t;
}
function Qo(t, a, o) {
  const i = o ?? t;
  xf(t.x, bf(a.x, i.x), a.scaleX, a.scale, a.originX), xf(t.y, bf(a.y, i.y), a.scaleY, a.scale, a.originY);
}
function vg(t, a) {
  return mg(I0(t.getBoundingClientRect(), a));
}
function O0(t, a, o) {
  const i = vg(t, o), { scroll: d } = a;
  return d && ($r(i.x, d.offset.x), $r(i.y, d.offset.y)), i;
}
const B0 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, $0 = Sa.length;
function U0(t, a, o) {
  let i = "", d = !0;
  for (let u = 0; u < $0; u++) {
    const f = Sa[u], g = t[f];
    if (g === void 0)
      continue;
    let h = !0;
    if (typeof g == "number")
      h = g === (f.startsWith("scale") ? 1 : 0);
    else {
      const y = parseFloat(g);
      h = f.startsWith("scale") ? y === 1 : y === 0;
    }
    if (!h || o) {
      const y = Gl(g, ns[f]);
      if (!h) {
        d = !1;
        const w = B0[f] || f;
        i += `${w}(${y}) `;
      }
      o && (a[f] = y);
    }
  }
  const p = t.pathRotation;
  return p && (d = !1, i += `rotate(${Gl(p, ns.pathRotation)}) `), i = i.trim(), o ? i = o(a, d ? "" : i) : d && (i = "none"), i;
}
function Rd(t, a, o) {
  const { style: i, vars: d, transformOrigin: p } = t;
  let u = !1, f = !1;
  for (const g in a) {
    const h = a[g];
    if (Ca.has(g)) {
      u = !0;
      continue;
    } else if (jm(g)) {
      d[g] = h;
      continue;
    } else {
      const y = Gl(h, ns[g]);
      g.startsWith("origin") ? (f = !0, p[g] = y) : i[g] = y;
    }
  }
  if (a.transform || (u || o ? i.transform = U0(a, t.transform, o) : i.transform && (i.transform = "none")), f) {
    const { originX: g = "50%", originY: h = "50%", originZ: y = 0 } = p;
    i.transformOrigin = `${g} ${h} ${y}`;
  }
}
function yg(t, { style: a, vars: o }, i, d) {
  const p = t.style;
  let u;
  for (u in a)
    p[u] = a[u];
  d == null || d.applyProjectionStyles(p, i);
  for (u in o)
    p.setProperty(u, o[u]);
}
function _f(t, a) {
  return a.max === a.min ? 0 : t / (a.max - a.min) * 100;
}
const fn = {
  correct: (t, a) => {
    if (!a.target)
      return t;
    if (typeof t == "string")
      if (Z.test(t))
        t = parseFloat(t);
      else
        return t;
    const o = _f(t, a.target.x), i = _f(t, a.target.y);
    return `${o}% ${i}%`;
  }
}, W0 = {
  correct: (t, { treeScale: a, projectionDelta: o }) => {
    const i = t, d = Dr.parse(t);
    if (d.length > 5)
      return i;
    const p = Dr.createTransformer(t), u = typeof d[0] != "number" ? 1 : 0, f = o.x.scale * a.x, g = o.y.scale * a.y;
    d[0 + u] /= f, d[1 + u] /= g;
    const h = _e(f, g, 0.5);
    return typeof d[2 + u] == "number" && (d[2 + u] /= h), typeof d[3 + u] == "number" && (d[3 + u] /= h), p(d);
  }
}, ql = {
  borderRadius: {
    ...fn,
    applyTo: [...Cd]
  },
  borderTopLeftRadius: fn,
  borderTopRightRadius: fn,
  borderBottomLeftRadius: fn,
  borderBottomRightRadius: fn,
  boxShadow: W0
};
function wg(t, { layout: a, layoutId: o }) {
  return Ca.has(t) || t.startsWith("origin") || (a || o !== void 0) && (!!ql[t] || t === "opacity");
}
function Ad(t, a, o) {
  var u;
  const i = t.style, d = a == null ? void 0 : a.style, p = {};
  if (!i)
    return p;
  for (const f in i)
    (Ge(i[f]) || d && Ge(d[f]) || wg(f, t) || ((u = o == null ? void 0 : o.getValue(f)) == null ? void 0 : u.liveStyle) !== void 0) && (p[f] = i[f]);
  return p;
}
function H0(t) {
  return window.getComputedStyle(t);
}
class K0 extends fg {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = yg;
  }
  mount(a) {
    _t(!!a.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(a);
  }
  readValueFromInstance(a, o) {
    var i;
    if (Ca.has(o))
      return (i = this.projection) != null && i.isProjecting ? Vl(o) : pw(a, o);
    {
      const d = H0(a), p = (jm(o) ? d.getPropertyValue(o) : d[o]) || 0;
      return typeof p == "string" ? p.trim() : p;
    }
  }
  measureInstanceViewportBox(a, { transformPagePoint: o }) {
    return vg(a, o);
  }
  build(a, o, i) {
    Rd(a, o, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(a, o, i) {
    return Ad(a, o, i);
  }
}
const Y0 = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, G0 = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function X0(t, a, o = 1, i = 0, d = !0) {
  t.pathLength = 1;
  const p = d ? Y0 : G0;
  t[p.offset] = `${-i}`, t[p.array] = `${a} ${o}`;
}
const Q0 = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function xg(t, {
  attrX: a,
  attrY: o,
  attrScale: i,
  pathLength: d,
  pathSpacing: p = 1,
  pathOffset: u = 0,
  // This is object creation, which we try to avoid per-frame.
  ...f
}, g, h, y) {
  if (Rd(t, f, h), g) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: w, style: x } = t;
  w.transform && (x.transform = w.transform, delete w.transform), (x.transform || w.transformOrigin) && (x.transformOrigin = w.transformOrigin ?? "50% 50%", delete w.transformOrigin), x.transform && (x.transformBox = (y == null ? void 0 : y.transformBox) ?? "fill-box", delete w.transformBox);
  for (const C of Q0)
    w[C] !== void 0 && (x[C] = w[C], delete w[C]);
  a !== void 0 && (w.x = a), o !== void 0 && (w.y = o), i !== void 0 && (w.scale = i), d !== void 0 && X0(w, d, p, u, !1);
}
const bg = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), _g = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function q0(t, a, o, i) {
  yg(t, a, void 0, i);
  for (const d in a.attrs)
    t.setAttribute(bg.has(d) ? d : Sd(d), a.attrs[d]);
}
function kg(t, a, o) {
  const i = Ad(t, a, o);
  for (const d in t)
    if (Ge(t[d]) || Ge(a[d])) {
      const p = Sa.indexOf(d) !== -1 ? "attr" + d.charAt(0).toUpperCase() + d.substring(1) : d;
      i[p] = t[d];
    }
  return i;
}
class Z0 extends fg {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Be;
  }
  getBaseTargetFromProps(a, o) {
    return a[o];
  }
  readValueFromInstance(a, o) {
    if (Ca.has(o)) {
      const i = ng(o);
      return i && i.default || 0;
    }
    return o = bg.has(o) ? o : Sd(o), a.getAttribute(o);
  }
  scrapeMotionValuesFromProps(a, o, i) {
    return kg(a, o, i);
  }
  build(a, o, i) {
    xg(a, o, this.isSVGTag, i.transformTemplate, i.style);
  }
  renderInstance(a, o, i, d) {
    q0(a, o, i, d);
  }
  mount(a) {
    this.isSVGTag = _g(a.tagName), super.mount(a);
  }
}
const J0 = zd.length;
function Sg(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const o = t.parent ? Sg(t.parent) || {} : {};
    return t.props.initial !== void 0 && (o.initial = t.props.initial), o;
  }
  const a = {};
  for (let o = 0; o < J0; o++) {
    const i = zd[o], d = t.props[i];
    (bn(d) || d === !1) && (a[i] = d);
  }
  return a;
}
function Cg(t, a) {
  if (!Array.isArray(a))
    return !1;
  const o = a.length;
  if (o !== t.length)
    return !1;
  for (let i = 0; i < o; i++)
    if (a[i] !== t[i])
      return !1;
  return !0;
}
const ex = [...Md].reverse(), rx = Md.length;
function tx(t) {
  return (a) => Promise.all(a.map(({ animation: o, options: i }) => e0(t, o, i)));
}
function ax(t) {
  let a = tx(t), o = kf(), i = !0, d = !1;
  const p = (h) => (y, w) => {
    var C;
    const x = Ht(t, w, h === "exit" ? (C = t.presenceContext) == null ? void 0 : C.custom : void 0);
    if (x) {
      const { transition: P, transitionEnd: z, ...M } = x;
      y = { ...y, ...M, ...z };
    }
    return y;
  };
  function u(h) {
    a = h(t);
  }
  function f(h) {
    const { props: y } = t, w = Sg(t.parent) || {}, x = [], C = /* @__PURE__ */ new Set();
    let P = {}, z = 1 / 0;
    for (let L = 0; L < rx; L++) {
      const K = ex[L], U = o[K], $ = y[K] !== void 0 ? y[K] : w[K], X = bn($), ne = K === h ? U.isActive : null;
      ne === !1 && (z = L);
      let J = $ === w[K] && $ !== y[K] && X;
      if (J && (i || d) && t.manuallyAnimateOnMount && (J = !1), U.protectedKeys = { ...P }, // If it isn't active and hasn't *just* been set as inactive
      !U.isActive && ne === null || // If we didn't and don't have any defined prop for this animation type
      !$ && !U.prevProp || // Or if the prop doesn't define an animation
      ps($) || typeof $ == "boolean")
        continue;
      if (K === "exit" && U.isActive && ne !== !0) {
        U.prevResolvedValues && (P = {
          ...P,
          ...U.prevResolvedValues
        });
        continue;
      }
      const V = nx(U.prevProp, $);
      let Y = V || // If we're making this variant active, we want to always make it active
      K === h && U.isActive && !J && X || // If we removed a higher-priority variant (i is in reverse order)
      L > z && X, B = !1;
      const ue = Array.isArray($) ? $ : [$];
      let ie = ue.reduce(p(K), {});
      ne === !1 && (ie = {});
      const { prevResolvedValues: pe = {} } = U, oe = {
        ...pe,
        ...ie
      }, Pe = (W) => {
        Y = !0, C.has(W) && (B = !0, C.delete(W)), U.needsAnimating[W] = !0;
        const N = t.getValue(W);
        N && (N.liveStyle = !1);
      };
      for (const W in oe) {
        const N = ie[W], D = pe[W];
        if (P.hasOwnProperty(W))
          continue;
        let k = !1;
        Ul(N) && Ul(D) ? k = !Cg(N, D) || V : k = N !== D, k ? N != null ? Pe(W) : C.add(W) : N !== void 0 && C.has(W) ? Pe(W) : U.protectedKeys[W] = !0;
      }
      U.prevProp = $, U.prevResolvedValues = ie, U.isActive && (P = { ...P, ...ie }), (i || d) && t.blockInitialAnimation && (Y = !1);
      const ce = J && V;
      Y && (!ce || B) && x.push(...ue.map((W) => {
        const N = { type: K };
        if (typeof W == "string" && (i || d) && !ce && t.manuallyAnimateOnMount && t.parent) {
          const { parent: D } = t, k = Ht(D, W);
          if (D.enteringChildren && k) {
            const { delayChildren: R } = k.transition || {};
            N.delay = Xm(D.enteringChildren, t, R);
          }
        }
        return {
          animation: W,
          options: N
        };
      }));
    }
    if (C.size) {
      const L = {};
      if (typeof y.initial != "boolean") {
        const K = Ht(t, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        K && K.transition && (L.transition = K.transition);
      }
      C.forEach((K) => {
        const U = t.getBaseTarget(K), $ = t.getValue(K);
        $ && ($.liveStyle = !0), L[K] = U ?? null;
      }), x.push({ animation: L });
    }
    let M = !!x.length;
    return i && (y.initial === !1 || y.initial === y.animate) && !t.manuallyAnimateOnMount && (M = !1), i = !1, d = !1, M ? a(x) : Promise.resolve();
  }
  function g(h, y) {
    var x;
    if (o[h].isActive === y)
      return Promise.resolve();
    (x = t.variantChildren) == null || x.forEach((C) => {
      var P;
      return (P = C.animationState) == null ? void 0 : P.setActive(h, y);
    }), o[h].isActive = y;
    const w = f(h);
    for (const C in o)
      o[C].protectedKeys = {};
    return w;
  }
  return {
    animateChanges: f,
    setActive: g,
    setAnimateFunction: u,
    getState: () => o,
    reset: () => {
      o = kf(), d = !0;
    }
  };
}
function nx(t, a) {
  return typeof a == "string" ? a !== t : Array.isArray(a) ? !Cg(a, t) : !1;
}
function Ft(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function kf() {
  return {
    animate: Ft(!0),
    whileInView: Ft(),
    whileHover: Ft(),
    whileTap: Ft(),
    whileDrag: Ft(),
    whileFocus: Ft(),
    exit: Ft()
  };
}
function Zl(t, a) {
  t.min = a.min, t.max = a.max;
}
function Nr(t, a) {
  Zl(t.x, a.x), Zl(t.y, a.y);
}
function Sf(t, a) {
  t.translate = a.translate, t.scale = a.scale, t.originPoint = a.originPoint, t.origin = a.origin;
}
const Tg = 1e-4, ox = 1 - Tg, sx = 1 + Tg, Eg = 0.01, ix = 0 - Eg, lx = 0 + Eg;
function nr(t) {
  return t.max - t.min;
}
function dx(t, a, o) {
  return Math.abs(t - a) <= o;
}
function Cf(t, a, o, i = 0.5) {
  t.origin = i, t.originPoint = _e(a.min, a.max, t.origin), t.scale = nr(o) / nr(a), t.translate = _e(o.min, o.max, t.origin) - t.originPoint, (t.scale >= ox && t.scale <= sx || isNaN(t.scale)) && (t.scale = 1), (t.translate >= ix && t.translate <= lx || isNaN(t.translate)) && (t.translate = 0);
}
function vn(t, a, o, i) {
  Cf(t.x, a.x, o.x, i ? i.originX : void 0), Cf(t.y, a.y, o.y, i ? i.originY : void 0);
}
function Tf(t, a, o, i = 0) {
  const d = i ? _e(o.min, o.max, i) : o.min;
  t.min = d + a.min, t.max = t.min + nr(a);
}
function cx(t, a, o, i) {
  Tf(t.x, a.x, o.x, i == null ? void 0 : i.x), Tf(t.y, a.y, o.y, i == null ? void 0 : i.y);
}
function Ef(t, a, o, i = 0) {
  const d = i ? _e(o.min, o.max, i) : o.min;
  t.min = a.min - d, t.max = t.min + nr(a);
}
function ls(t, a, o, i) {
  Ef(t.x, a.x, o.x, i == null ? void 0 : i.x), Ef(t.y, a.y, o.y, i == null ? void 0 : i.y);
}
function Pf(t, a, o, i, d) {
  return t -= a, t = is(t, 1 / o, i), d !== void 0 && (t = is(t, 1 / d, i)), t;
}
function ux(t, a = 0, o = 1, i = 0.5, d, p = t, u = t) {
  if (Ur.test(a) && (a = parseFloat(a), a = _e(u.min, u.max, a / 100) - u.min), typeof a != "number")
    return;
  let f = _e(p.min, p.max, i);
  t === p && (f -= a), t.min = Pf(t.min, a, o, f, d), t.max = Pf(t.max, a, o, f, d);
}
function jf(t, a, [o, i, d], p, u) {
  ux(t, a[o], a[i], a[d], a.scale, p, u);
}
const px = ["x", "scaleX", "originX"], fx = ["y", "scaleY", "originY"];
function Mf(t, a, o, i) {
  jf(t.x, a, px, o ? o.x : void 0, i ? i.x : void 0), jf(t.y, a, fx, o ? o.y : void 0, i ? i.y : void 0);
}
function zf(t) {
  return t.translate === 0 && t.scale === 1;
}
function Pg(t) {
  return zf(t.x) && zf(t.y);
}
function Nf(t, a) {
  return t.min === a.min && t.max === a.max;
}
function mx(t, a) {
  return Nf(t.x, a.x) && Nf(t.y, a.y);
}
function Rf(t, a) {
  return Math.round(t.min) === Math.round(a.min) && Math.round(t.max) === Math.round(a.max);
}
function jg(t, a) {
  return Rf(t.x, a.x) && Rf(t.y, a.y);
}
function Af(t) {
  return nr(t.x) / nr(t.y);
}
function Df(t, a) {
  return t.translate === a.translate && t.scale === a.scale && t.originPoint === a.originPoint;
}
function Br(t) {
  return [t("x"), t("y")];
}
function gx(t, a, o) {
  let i = "";
  const d = t.x.translate / a.x, p = t.y.translate / a.y, u = (o == null ? void 0 : o.z) || 0;
  if ((d || p || u) && (i = `translate3d(${d}px, ${p}px, ${u}px) `), (a.x !== 1 || a.y !== 1) && (i += `scale(${1 / a.x}, ${1 / a.y}) `), o) {
    const { transformPerspective: h, rotate: y, pathRotation: w, rotateX: x, rotateY: C, skewX: P, skewY: z } = o;
    h && (i = `perspective(${h}px) ${i}`), y && (i += `rotate(${y}deg) `), w && (i += `rotate(${w}deg) `), x && (i += `rotateX(${x}deg) `), C && (i += `rotateY(${C}deg) `), P && (i += `skewX(${P}deg) `), z && (i += `skewY(${z}deg) `);
  }
  const f = t.x.scale * a.x, g = t.y.scale * a.y;
  return (f !== 1 || g !== 1) && (i += `scale(${f}, ${g})`), i || "none";
}
const hx = Cd.length, Lf = (t) => typeof t == "string" ? parseFloat(t) : t, Vf = (t) => typeof t == "number" || Z.test(t);
function vx(t, a, o, i, d, p) {
  d ? (t.opacity = _e(0, o.opacity ?? 1, yx(i)), t.opacityExit = _e(a.opacity ?? 1, 0, wx(i))) : p && (t.opacity = _e(a.opacity ?? 1, o.opacity ?? 1, i));
  for (let u = 0; u < hx; u++) {
    const f = Cd[u];
    let g = If(a, f), h = If(o, f);
    if (g === void 0 && h === void 0)
      continue;
    g || (g = 0), h || (h = 0), g === 0 || h === 0 || Vf(g) === Vf(h) ? (t[f] = Math.max(_e(Lf(g), Lf(h), i), 0), (Ur.test(h) || Ur.test(g)) && (t[f] += "%")) : t[f] = h;
  }
  (a.rotate || o.rotate) && (t.rotate = _e(a.rotate || 0, o.rotate || 0, i));
}
function If(t, a) {
  return t[a] !== void 0 ? t[a] : t.borderRadius;
}
const yx = /* @__PURE__ */ Mg(0, 0.5, km), wx = /* @__PURE__ */ Mg(0.5, 0.95, Sr);
function Mg(t, a, o) {
  return (i) => i < t ? 0 : i > a ? 1 : o(/* @__PURE__ */ wn(t, a, i));
}
function xx(t, a, o) {
  const i = Ge(t) ? t : _a(t);
  return i.start(_d("", i, a, o)), i.animation;
}
function _n(t, a, o, i = { passive: !0 }) {
  return t.addEventListener(a, o, i), () => t.removeEventListener(a, o, i);
}
const bx = (t, a) => t.depth - a.depth;
class _x {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(a) {
    cd(this.children, a), this.isDirty = !0;
  }
  remove(a) {
    Jo(this.children, a), this.isDirty = !0;
  }
  forEach(a) {
    this.isDirty && this.children.sort(bx), this.isDirty = !1, this.children.forEach(a);
  }
}
function kx(t, a) {
  const o = ar.now(), i = ({ timestamp: d }) => {
    const p = d - o;
    p >= a && (St(i), t(p - a));
  };
  return ke.setup(i, !0), () => St(i);
}
function qo(t) {
  return Ge(t) ? t.get() : t;
}
class Sx {
  constructor() {
    this.members = [];
  }
  add(a) {
    cd(this.members, a);
    for (let o = this.members.length - 1; o >= 0; o--) {
      const i = this.members[o];
      if (i === a || i === this.lead || i === this.prevLead)
        continue;
      const d = i.instance;
      (!d || d.isConnected === !1) && !i.snapshot && (Jo(this.members, i), i.unmount());
    }
    a.scheduleRender();
  }
  remove(a) {
    if (Jo(this.members, a), a === this.prevLead && (this.prevLead = void 0), a === this.lead) {
      const o = this.members[this.members.length - 1];
      o && this.promote(o);
    }
  }
  relegate(a) {
    var o;
    for (let i = this.members.indexOf(a) - 1; i >= 0; i--) {
      const d = this.members[i];
      if (d.isPresent !== !1 && ((o = d.instance) == null ? void 0 : o.isConnected) !== !1)
        return this.promote(d), !0;
    }
    return !1;
  }
  promote(a, o) {
    var d;
    const i = this.lead;
    if (a !== i && (this.prevLead = i, this.lead = a, a.show(), i)) {
      i.updateSnapshot(), a.scheduleRender();
      const { layoutDependency: p } = i.options, { layoutDependency: u } = a.options;
      (p === void 0 || p !== u) && (a.resumeFrom = i, o && (i.preserveOpacity = !0), i.snapshot && (a.snapshot = i.snapshot, a.snapshot.latestValues = i.animationValues || i.latestValues), (d = a.root) != null && d.isUpdating && (a.isLayoutDirty = !0)), a.options.crossfade === !1 && i.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((a) => {
      var o, i, d, p, u;
      (i = (o = a.options).onExitComplete) == null || i.call(o), (u = (d = a.resumingFrom) == null ? void 0 : (p = d.options).onExitComplete) == null || u.call(p);
    });
  }
  scheduleRender() {
    this.members.forEach((a) => a.instance && a.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var a;
    (a = this.lead) != null && a.snapshot && (this.lead.snapshot = void 0);
  }
}
const Zo = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, bl = ["", "X", "Y", "Z"], Cx = 1e3;
let Tx = 0;
function _l(t, a, o, i) {
  const { latestValues: d } = a;
  d[t] && (o[t] = d[t], a.setStaticValue(t, 0), i && (i[t] = 0));
}
function zg(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: a } = t.options;
  if (!a)
    return;
  const o = eg(a);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: d, layoutId: p } = t.options;
    window.MotionCancelOptimisedAnimation(o, "transform", ke, !(d || p));
  }
  const { parent: i } = t;
  i && !i.hasCheckedOptimisedAppear && zg(i);
}
function Ng({ attachResizeListener: t, defaultParent: a, measureScroll: o, checkIsScrollRoot: i, resetTransform: d }) {
  return class {
    constructor(u = {}, f = a == null ? void 0 : a()) {
      this.id = Tx++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(jx), this.nodes.forEach(Dx), this.nodes.forEach(Lx), this.nodes.forEach(Mx);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = u, this.root = f ? f.root || f : this, this.path = f ? [...f.path, f] : [], this.parent = f, this.depth = f ? f.depth + 1 : 0;
      for (let g = 0; g < this.path.length; g++)
        this.path[g].shouldResetTransform = !0;
      this.root === this && (this.nodes = new _x());
    }
    addEventListener(u, f) {
      return this.eventHandlers.has(u) || this.eventHandlers.set(u, new ud()), this.eventHandlers.get(u).add(f);
    }
    notifyListeners(u, ...f) {
      const g = this.eventHandlers.get(u);
      g && g.notify(...f);
    }
    hasListeners(u) {
      return this.eventHandlers.has(u);
    }
    /**
     * Lifecycles
     */
    mount(u) {
      if (this.instance)
        return;
      this.isSVG = jd(u) && !j0(u), this.instance = u;
      const { layoutId: f, layout: g, visualElement: h } = this.options;
      if (h && !h.current && h.mount(u), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (g || f) && (this.isLayoutDirty = !0), t) {
        let y, w = 0;
        const x = () => this.root.updateBlockedByResize = !1;
        ke.read(() => {
          w = window.innerWidth;
        }), t(u, () => {
          const C = window.innerWidth;
          C !== w && (w = C, this.root.updateBlockedByResize = !0, y && y(), y = kx(x, 250), Zo.hasAnimatedSinceResize && (Zo.hasAnimatedSinceResize = !1, this.nodes.forEach(Bf)));
        });
      }
      f && this.root.registerSharedNode(f, this), this.options.animate !== !1 && h && (f || g) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: w, hasRelativeLayoutChanged: x, layout: C }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const P = this.options.transition || h.getDefaultTransition() || Bx, { onLayoutAnimationStart: z, onLayoutAnimationComplete: M } = h.getProps(), L = !this.targetLayout || !jg(this.targetLayout, C), K = !w && x;
        if (this.options.layoutRoot || this.resumeFrom || K || w && (L || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const U = {
            ...bd(P, "layout"),
            onPlay: z,
            onComplete: M
          };
          (h.shouldReduceMotion || this.options.layoutRoot) && (U.delay = 0, U.type = !1), this.startAnimation(U), this.setAnimationOrigin(y, K, U.path);
        } else
          w || Bf(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = C;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const u = this.getStack();
      u && u.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), St(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Vx), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: u } = this.options;
      return u && u.getProps().transformTemplate;
    }
    willUpdate(u = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && zg(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const w = this.path[y];
        w.shouldResetTransform = !0, (typeof w.latestValues.x == "string" || typeof w.latestValues.y == "string") && (w.isLayoutDirty = !0), w.updateScroll("snapshot"), w.options.layoutRoot && w.willUpdate(!1);
      }
      const { layoutId: f, layout: g } = this.options;
      if (f === void 0 && !g)
        return;
      const h = this.getTransformTemplate();
      this.prevTransformTemplateValue = h ? h(this.latestValues, "") : void 0, this.updateSnapshot(), u && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const g = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), g && this.nodes.forEach(Nx), this.nodes.forEach(Ff);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Of);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Rx), this.nodes.forEach(Ax), this.nodes.forEach(Ex), this.nodes.forEach(Px)) : this.nodes.forEach(Of), this.clearAllSnapshots();
      const f = ar.now();
      Ye.delta = Wr(0, 1e3 / 60, f - Ye.timestamp), Ye.timestamp = f, Ye.isProcessing = !0, fl.update.process(Ye), fl.preRender.process(Ye), fl.render.process(Ye), Ye.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Ed.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(zx), this.sharedNodes.forEach(Ix);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, ke.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      ke.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !nr(this.snapshot.measuredBox.x) && !nr(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let g = 0; g < this.path.length; g++)
          this.path[g].updateScroll();
      const u = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Be()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: f } = this.options;
      f && f.notify("LayoutMeasure", this.layout.layoutBox, u ? u.layoutBox : void 0);
    }
    updateScroll(u = "measure") {
      let f = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === u && (f = !1), f && this.instance) {
        const g = i(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: u,
          isRoot: g,
          offset: o(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : g
        };
      }
    }
    resetTransform() {
      if (!d)
        return;
      const u = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, f = this.projectionDelta && !Pg(this.projectionDelta), g = this.getTransformTemplate(), h = g ? g(this.latestValues, "") : void 0, y = h !== this.prevTransformTemplateValue;
      u && this.instance && (f || Ot(this.latestValues) || y) && (d(this.instance, h), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(u = !0) {
      const f = this.measurePageBox();
      let g = this.removeElementScroll(f);
      return u && (g = this.removeTransform(g)), $x(g), {
        animationId: this.root.animationId,
        measuredBox: f,
        layoutBox: g,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var h;
      const { visualElement: u } = this.options;
      if (!u)
        return Be();
      const f = u.measureViewportBox();
      if (!(((h = this.scroll) == null ? void 0 : h.wasRoot) || this.path.some(Ux))) {
        const { scroll: y } = this.root;
        y && ($r(f.x, y.offset.x), $r(f.y, y.offset.y));
      }
      return f;
    }
    removeElementScroll(u) {
      var g;
      const f = Be();
      if (Nr(f, u), (g = this.scroll) != null && g.wasRoot)
        return f;
      for (let h = 0; h < this.path.length; h++) {
        const y = this.path[h], { scroll: w, options: x } = y;
        y !== this.root && w && x.layoutScroll && (w.wasRoot && Nr(f, u), $r(f.x, w.offset.x), $r(f.y, w.offset.y));
      }
      return f;
    }
    applyTransform(u, f = !1, g) {
      var y, w;
      const h = g || Be();
      Nr(h, u);
      for (let x = 0; x < this.path.length; x++) {
        const C = this.path[x];
        !f && C.options.layoutScroll && C.scroll && C !== C.root && ($r(h.x, -C.scroll.offset.x), $r(h.y, -C.scroll.offset.y)), Ot(C.latestValues) && Qo(h, C.latestValues, (y = C.layout) == null ? void 0 : y.layoutBox);
      }
      return Ot(this.latestValues) && Qo(h, this.latestValues, (w = this.layout) == null ? void 0 : w.layoutBox), h;
    }
    removeTransform(u) {
      var g;
      const f = Be();
      Nr(f, u);
      for (let h = 0; h < this.path.length; h++) {
        const y = this.path[h];
        if (!Ot(y.latestValues))
          continue;
        let w;
        y.instance && (Xl(y.latestValues) && y.updateSnapshot(), w = Be(), Nr(w, y.measurePageBox())), Mf(f, y.latestValues, (g = y.snapshot) == null ? void 0 : g.layoutBox, w);
      }
      return Ot(this.latestValues) && Mf(f, this.latestValues), f;
    }
    setTargetDelta(u) {
      this.targetDelta = u, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(u) {
      this.options = {
        ...this.options,
        ...u,
        crossfade: u.crossfade !== void 0 ? u.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ye.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(u = !1) {
      var C;
      const f = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = f.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = f.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = f.isSharedProjectionDirty);
      const g = !!this.resumingFrom || this !== f;
      if (!(u || g && this.isSharedProjectionDirty || this.isProjectionDirty || (C = this.parent) != null && C.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: y, layoutId: w } = this.options;
      if (!this.layout || !(y || w))
        return;
      this.resolvedRelativeTargetAt = Ye.timestamp;
      const x = this.getClosestProjectingParent();
      x && this.linkedParentVersion !== x.layoutVersion && !x.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && x && x.layout ? this.createRelativeTarget(x, this.layout.layoutBox, x.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Be(), this.targetWithTransforms = Be()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), cx(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Nr(this.target, this.layout.layoutBox), hg(this.target, this.targetDelta)) : Nr(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && x && !!x.resumingFrom == !!this.resumingFrom && !x.options.layoutScroll && x.target && this.animationProgress !== 1 ? this.createRelativeTarget(x, this.target, x.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Xl(this.parent.latestValues) || gg(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(u, f, g) {
      this.relativeParent = u, this.linkedParentVersion = u.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Be(), this.relativeTargetOrigin = Be(), ls(this.relativeTargetOrigin, f, g, this.options.layoutAnchor || void 0), Nr(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var P;
      const u = this.getLead(), f = !!this.resumingFrom || this !== u;
      let g = !0;
      if ((this.isProjectionDirty || (P = this.parent) != null && P.isProjectionDirty) && (g = !1), f && (this.isSharedProjectionDirty || this.isTransformDirty) && (g = !1), this.resolvedRelativeTargetAt === Ye.timestamp && (g = !1), g)
        return;
      const { layout: h, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(h || y))
        return;
      Nr(this.layoutCorrected, this.layout.layoutBox);
      const w = this.treeScale.x, x = this.treeScale.y;
      F0(this.layoutCorrected, this.treeScale, this.path, f), u.layout && !u.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (u.target = u.layout.layoutBox, u.targetWithTransforms = Be());
      const { target: C } = u;
      if (!C) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Sf(this.prevProjectionDelta.x, this.projectionDelta.x), Sf(this.prevProjectionDelta.y, this.projectionDelta.y)), vn(this.projectionDelta, this.layoutCorrected, C, this.latestValues), (this.treeScale.x !== w || this.treeScale.y !== x || !Df(this.projectionDelta.x, this.prevProjectionDelta.x) || !Df(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", C));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(u = !0) {
      var f;
      if ((f = this.options.visualElement) == null || f.scheduleRender(), u) {
        const g = this.getStack();
        g && g.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = xa(), this.projectionDelta = xa(), this.projectionDeltaWithTransform = xa();
    }
    setAnimationOrigin(u, f = !1, g) {
      const h = this.snapshot, y = h ? h.latestValues : {}, w = { ...this.latestValues }, x = xa();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !f;
      const C = Be(), P = h ? h.source : void 0, z = this.layout ? this.layout.source : void 0, M = P !== z, L = this.getStack(), K = !L || L.members.length <= 1, U = !!(M && !K && this.options.crossfade === !0 && !this.path.some(Ox));
      this.animationProgress = 0;
      let $;
      const X = g == null ? void 0 : g.interpolateProjection(u);
      this.mixTargetDelta = (ne) => {
        const J = ne / 1e3, V = X == null ? void 0 : X(J);
        V ? (x.x.translate = V.x, x.x.scale = _e(u.x.scale, 1, J), x.x.origin = u.x.origin, x.x.originPoint = u.x.originPoint, x.y.translate = V.y, x.y.scale = _e(u.y.scale, 1, J), x.y.origin = u.y.origin, x.y.originPoint = u.y.originPoint) : ($f(x.x, u.x, J), $f(x.y, u.y, J)), this.setTargetDelta(x), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ls(C, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Fx(this.relativeTarget, this.relativeTargetOrigin, C, J), $ && mx(this.relativeTarget, $) && (this.isProjectionDirty = !1), $ || ($ = Be()), Nr($, this.relativeTarget)), M && (this.animationValues = w, vx(w, y, this.latestValues, J, U, K)), V && V.rotate !== void 0 && (this.animationValues || (this.animationValues = w), this.animationValues.pathRotation = V.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = J;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(u) {
      var f, g, h;
      this.notifyListeners("animationStart"), (f = this.currentAnimation) == null || f.stop(), (h = (g = this.resumingFrom) == null ? void 0 : g.currentAnimation) == null || h.stop(), this.pendingAnimation && (St(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ke.update(() => {
        Zo.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = _a(0)), this.motionValue.jump(0, !1), this.currentAnimation = xx(this.motionValue, [0, 1e3], {
          ...u,
          velocity: 0,
          isSync: !0,
          onUpdate: (y) => {
            this.mixTargetDelta(y), u.onUpdate && u.onUpdate(y);
          },
          onComplete: () => {
            u.onComplete && u.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const u = this.getStack();
      u && u.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Cx), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const u = this.getLead();
      let { targetWithTransforms: f, target: g, layout: h, latestValues: y } = u;
      if (!(!f || !g || !h)) {
        if (this !== u && this.layout && h && Rg(this.options.animationType, this.layout.layoutBox, h.layoutBox)) {
          g = this.target || Be();
          const w = nr(this.layout.layoutBox.x);
          g.x.min = u.target.x.min, g.x.max = g.x.min + w;
          const x = nr(this.layout.layoutBox.y);
          g.y.min = u.target.y.min, g.y.max = g.y.min + x;
        }
        Nr(f, g), Qo(f, y), vn(this.projectionDeltaWithTransform, this.layoutCorrected, f, y);
      }
    }
    registerSharedNode(u, f) {
      this.sharedNodes.has(u) || this.sharedNodes.set(u, new Sx()), this.sharedNodes.get(u).add(f);
      const h = f.options.initialPromotionConfig;
      f.promote({
        transition: h ? h.transition : void 0,
        preserveFollowOpacity: h && h.shouldPreserveFollowOpacity ? h.shouldPreserveFollowOpacity(f) : void 0
      });
    }
    isLead() {
      const u = this.getStack();
      return u ? u.lead === this : !0;
    }
    getLead() {
      var f;
      const { layoutId: u } = this.options;
      return u ? ((f = this.getStack()) == null ? void 0 : f.lead) || this : this;
    }
    getPrevLead() {
      var f;
      const { layoutId: u } = this.options;
      return u ? (f = this.getStack()) == null ? void 0 : f.prevLead : void 0;
    }
    getStack() {
      const { layoutId: u } = this.options;
      if (u)
        return this.root.sharedNodes.get(u);
    }
    promote({ needsReset: u, transition: f, preserveFollowOpacity: g } = {}) {
      const h = this.getStack();
      h && h.promote(this, g), u && (this.projectionDelta = void 0, this.needsReset = !0), f && this.setOptions({ transition: f });
    }
    relegate() {
      const u = this.getStack();
      return u ? u.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: u } = this.options;
      if (!u)
        return;
      let f = !1;
      const { latestValues: g } = u;
      if ((g.z || g.rotate || g.rotateX || g.rotateY || g.rotateZ || g.skewX || g.skewY) && (f = !0), !f)
        return;
      const h = {};
      g.z && _l("z", u, h, this.animationValues);
      for (let y = 0; y < bl.length; y++)
        _l(`rotate${bl[y]}`, u, h, this.animationValues), _l(`skew${bl[y]}`, u, h, this.animationValues);
      u.render();
      for (const y in h)
        u.setStaticValue(y, h[y]), this.animationValues && (this.animationValues[y] = h[y]);
      u.scheduleRender();
    }
    applyProjectionStyles(u, f) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        u.visibility = "hidden";
        return;
      }
      const g = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, u.visibility = "", u.opacity = "", u.pointerEvents = qo(f == null ? void 0 : f.pointerEvents) || "", u.transform = g ? g(this.latestValues, "") : "none";
        return;
      }
      const h = this.getLead();
      if (!this.projectionDelta || !this.layout || !h.target) {
        this.options.layoutId && (u.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, u.pointerEvents = qo(f == null ? void 0 : f.pointerEvents) || ""), this.hasProjected && !Ot(this.latestValues) && (u.transform = g ? g({}, "") : "none", this.hasProjected = !1);
        return;
      }
      u.visibility = "";
      const y = h.animationValues || h.latestValues;
      this.applyTransformsToTarget();
      let w = gx(this.projectionDeltaWithTransform, this.treeScale, y);
      g && (w = g(y, w)), u.transform = w;
      const { x, y: C } = this.projectionDelta;
      u.transformOrigin = `${x.origin * 100}% ${C.origin * 100}% 0`, h.animationValues ? u.opacity = h === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : u.opacity = h === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const P in ql) {
        if (y[P] === void 0)
          continue;
        const { correct: z, applyTo: M, isCSSVariable: L } = ql[P], K = w === "none" ? y[P] : z(y[P], h);
        if (M) {
          const U = M.length;
          for (let $ = 0; $ < U; $++)
            u[M[$]] = K;
        } else
          L ? this.options.visualElement.renderState.vars[P] = K : u[P] = K;
      }
      this.options.layoutId && (u.pointerEvents = h === this ? qo(f == null ? void 0 : f.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((u) => {
        var f;
        return (f = u.currentAnimation) == null ? void 0 : f.stop();
      }), this.root.nodes.forEach(Ff), this.root.sharedNodes.clear();
    }
  };
}
function Ex(t) {
  t.updateLayout();
}
function Px(t) {
  var o;
  const a = ((o = t.resumeFrom) == null ? void 0 : o.snapshot) || t.snapshot;
  if (t.isLead() && t.layout && a && t.hasListeners("didUpdate")) {
    const { layoutBox: i, measuredBox: d } = t.layout, { animationType: p } = t.options, u = a.source !== t.layout.source;
    if (p === "size")
      Br((w) => {
        const x = u ? a.measuredBox[w] : a.layoutBox[w], C = nr(x);
        x.min = i[w].min, x.max = x.min + C;
      });
    else if (p === "x" || p === "y") {
      const w = p === "x" ? "y" : "x";
      Zl(u ? a.measuredBox[w] : a.layoutBox[w], i[w]);
    } else Rg(p, a.layoutBox, i) && Br((w) => {
      const x = u ? a.measuredBox[w] : a.layoutBox[w], C = nr(i[w]);
      x.max = x.min + C, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[w].max = t.relativeTarget[w].min + C);
    });
    const f = xa();
    vn(f, i, a.layoutBox);
    const g = xa();
    u ? vn(g, t.applyTransform(d, !0), a.measuredBox) : vn(g, i, a.layoutBox);
    const h = !Pg(f);
    let y = !1;
    if (!t.resumeFrom) {
      const w = t.getClosestProjectingParent();
      if (w && !w.resumeFrom) {
        const { snapshot: x, layout: C } = w;
        if (x && C) {
          const P = t.options.layoutAnchor || void 0, z = Be();
          ls(z, a.layoutBox, x.layoutBox, P);
          const M = Be();
          ls(M, i, C.layoutBox, P), jg(z, M) || (y = !0), w.options.layoutRoot && (t.relativeTarget = M, t.relativeTargetOrigin = z, t.relativeParent = w);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: i,
      snapshot: a,
      delta: g,
      layoutDelta: f,
      hasLayoutChanged: h,
      hasRelativeLayoutChanged: y
    });
  } else if (t.isLead()) {
    const { onExitComplete: i } = t.options;
    i && i();
  }
  t.options.transition = void 0;
}
function jx(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function Mx(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function zx(t) {
  t.clearSnapshot();
}
function Ff(t) {
  t.clearMeasurements();
}
function Nx(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function Of(t) {
  t.isLayoutDirty = !1;
}
function Rx(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function Ax(t) {
  const { visualElement: a } = t.options;
  a && a.getProps().onBeforeLayoutMeasure && a.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function Bf(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function Dx(t) {
  t.resolveTargetDelta();
}
function Lx(t) {
  t.calcProjection();
}
function Vx(t) {
  t.resetSkewAndRotation();
}
function Ix(t) {
  t.removeLeadSnapshot();
}
function $f(t, a, o) {
  t.translate = _e(a.translate, 0, o), t.scale = _e(a.scale, 1, o), t.origin = a.origin, t.originPoint = a.originPoint;
}
function Uf(t, a, o, i) {
  t.min = _e(a.min, o.min, i), t.max = _e(a.max, o.max, i);
}
function Fx(t, a, o, i) {
  Uf(t.x, a.x, o.x, i), Uf(t.y, a.y, o.y, i);
}
function Ox(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const Bx = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Wf = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), Hf = Wf("applewebkit/") && !Wf("chrome/") ? Math.round : Sr;
function Kf(t) {
  t.min = Hf(t.min), t.max = Hf(t.max);
}
function $x(t) {
  Kf(t.x), Kf(t.y);
}
function Rg(t, a, o) {
  return t === "position" || t === "preserve-aspect" && !dx(Af(a), Af(o), 0.2);
}
function Ux(t) {
  var a;
  return t !== t.root && ((a = t.scroll) == null ? void 0 : a.wasRoot);
}
const Wx = Ng({
  attachResizeListener: (t, a) => _n(t, "resize", a),
  measureScroll: () => {
    var t, a;
    return {
      x: document.documentElement.scrollLeft || ((t = document.body) == null ? void 0 : t.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((a = document.body) == null ? void 0 : a.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), kl = {
  current: void 0
}, Ag = Ng({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!kl.current) {
      const t = new Wx({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), kl.current = t;
    }
    return kl.current;
  },
  resetTransform: (t, a) => {
    t.style.transform = a !== void 0 ? a : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), Dd = A.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function Yf(t, a) {
  if (typeof t == "function")
    return t(a);
  t != null && (t.current = a);
}
function Hx(...t) {
  return (a) => {
    let o = !1;
    const i = t.map((d) => {
      const p = Yf(d, a);
      return !o && typeof p == "function" && (o = !0), p;
    });
    if (o)
      return () => {
        for (let d = 0; d < i.length; d++) {
          const p = i[d];
          typeof p == "function" ? p() : Yf(t[d], null);
        }
      };
  };
}
function Kx(...t) {
  return A.useCallback(Hx(...t), t);
}
class Yx extends A.Component {
  getSnapshotBeforeUpdate(a) {
    const o = this.props.childRef.current;
    if (Ko(o) && a.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const i = o.offsetParent, d = Ko(i) && i.offsetWidth || 0, p = Ko(i) && i.offsetHeight || 0, u = getComputedStyle(o), f = this.props.sizeRef.current;
      f.height = parseFloat(u.height), f.width = parseFloat(u.width), f.top = o.offsetTop, f.left = o.offsetLeft, f.right = d - f.width - f.left, f.bottom = p - f.height - f.top, f.direction = u.direction;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function Gx({ children: t, isPresent: a, anchorX: o, anchorY: i, root: d, pop: p }) {
  var x;
  const u = A.useId(), f = A.useRef(null), g = A.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: h } = A.useContext(Dd), y = p !== !1 ? ((x = t.props) == null ? void 0 : x.ref) ?? (t == null ? void 0 : t.ref) : void 0, w = Kx(f, y);
  return A.useInsertionEffect(() => {
    const { width: C, height: P, top: z, left: M, right: L, bottom: K, direction: U } = g.current;
    if (a || p === !1 || !f.current || !C || !P)
      return;
    const $ = U === "rtl", X = o === "left" ? $ ? `right: ${L}` : `left: ${M}` : $ ? `left: ${M}` : `right: ${L}`, ne = i === "bottom" ? `bottom: ${K}` : `top: ${z}`;
    f.current.dataset.motionPopId = u;
    const J = document.createElement("style");
    h && (J.nonce = h);
    const V = d ?? document.head;
    return V.appendChild(J), J.sheet && J.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${C}px !important;
            height: ${P}px !important;
            ${X}px !important;
            ${ne}px !important;
          }
        `), () => {
      var Y;
      (Y = f.current) == null || Y.removeAttribute("data-motion-pop-id"), V.contains(J) && V.removeChild(J);
    };
  }, [a]), v.jsx(Yx, { isPresent: a, childRef: f, sizeRef: g, pop: p, children: p === !1 ? t : A.cloneElement(t, { ref: w }) });
}
const Xx = ({ children: t, initial: a, isPresent: o, onExitComplete: i, custom: d, presenceAffectsLayout: p, mode: u, anchorX: f, anchorY: g, root: h }) => {
  const y = ld(Qx), w = A.useId(), x = A.useRef(o), C = A.useRef(i);
  dd(() => {
    x.current = o, C.current = i;
  });
  let P = !0, z = A.useMemo(() => (P = !1, {
    id: w,
    initial: a,
    isPresent: o,
    custom: d,
    onExitComplete: (M) => {
      y.set(M, !0);
      for (const L of y.values())
        if (!L)
          return;
      i && i();
    },
    register: (M) => (y.set(M, !1), () => {
      var L;
      y.delete(M), !x.current && !y.size && ((L = C.current) == null || L.call(C));
    })
  }), [o, y, i]);
  return p && P && (z = { ...z }), A.useMemo(() => {
    y.forEach((M, L) => y.set(L, !1));
  }, [o]), A.useEffect(() => {
    !o && !y.size && i && i();
  }, [o]), t = v.jsx(Gx, { pop: u === "popLayout", isPresent: o, anchorX: f, anchorY: g, root: h, children: t }), v.jsx(cs.Provider, { value: z, children: t });
};
function Qx() {
  return /* @__PURE__ */ new Map();
}
function Dg(t = !0) {
  const a = A.useContext(cs);
  if (a === null)
    return [!0, null];
  const { isPresent: o, onExitComplete: i, register: d } = a, p = A.useId();
  A.useEffect(() => {
    if (t)
      return d(p);
  }, [t]);
  const u = A.useCallback(() => t && i && i(p), [p, i, t]);
  return !o && i ? [!1, u] : [!0];
}
const $o = (t) => t.key || "";
function Gf(t) {
  const a = [];
  return A.Children.forEach(t, (o) => {
    A.isValidElement(o) && a.push(o);
  }), a;
}
const qx = ({ children: t, custom: a, initial: o = !0, onExitComplete: i, presenceAffectsLayout: d = !0, mode: p = "sync", propagate: u = !1, anchorX: f = "left", anchorY: g = "top", root: h }) => {
  const [y, w] = Dg(u), x = A.useMemo(() => Gf(t), [t]), C = u && !y ? [] : x.map($o), P = A.useRef(!0), z = A.useRef(x), M = ld(() => /* @__PURE__ */ new Map()), L = A.useRef(/* @__PURE__ */ new Set()), [K, U] = A.useState(x), [$, X] = A.useState(x);
  dd(() => {
    P.current = !1, z.current = x;
    for (let V = 0; V < $.length; V++) {
      const Y = $o($[V]);
      C.includes(Y) ? (M.delete(Y), L.current.delete(Y)) : M.get(Y) !== !0 && M.set(Y, !1);
    }
  }, [$, C.length, C.join("-")]);
  const ne = [];
  if (x !== K) {
    let V = [...x];
    for (let Y = 0; Y < $.length; Y++) {
      const B = $[Y], ue = $o(B);
      C.includes(ue) || (V.splice(Y, 0, B), ne.push(B));
    }
    return p === "wait" && ne.length && (V = ne), X(Gf(V)), U(x), null;
  }
  const { forceRender: J } = A.useContext(id);
  return v.jsx(v.Fragment, { children: $.map((V) => {
    const Y = $o(V), B = u && !y ? !1 : x === $ || C.includes(Y), ue = () => {
      if (L.current.has(Y))
        return;
      if (M.has(Y))
        L.current.add(Y), M.set(Y, !0);
      else
        return;
      let ie = !0;
      M.forEach((pe) => {
        pe || (ie = !1);
      }), ie && (J == null || J(), X(z.current), u && (w == null || w()), i && i());
    };
    return v.jsx(Xx, { isPresent: B, initial: !P.current || o ? void 0 : !1, custom: a, presenceAffectsLayout: d, mode: p, root: h, onExitComplete: B ? void 0 : ue, anchorX: f, anchorY: g, children: V }, Y);
  }) });
}, Lg = A.createContext({ strict: !1 }), Xf = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let Qf = !1;
function Zx() {
  if (Qf)
    return;
  const t = {};
  for (const a in Xf)
    t[a] = {
      isEnabled: (o) => Xf[a].some((i) => !!o[i])
    };
  pg(t), Qf = !0;
}
function Vg() {
  return Zx(), D0();
}
function Jx(t) {
  const a = Vg();
  for (const o in t)
    a[o] = {
      ...a[o],
      ...t[o]
    };
  pg(a);
}
const eb = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function ds(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || eb.has(t);
}
let Ig = (t) => !ds(t);
function rb(t) {
  typeof t == "function" && (Ig = (a) => a.startsWith("on") ? !ds(a) : t(a));
}
try {
  rb(require("@emotion/is-prop-valid").default);
} catch {
}
function tb(t, a, o) {
  const i = {};
  for (const d in t)
    d === "values" && typeof t.values == "object" || Ge(t[d]) || (Ig(d) || o === !0 && ds(d) || !a && !ds(d) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && d.startsWith("onDrag")) && (i[d] = t[d]);
  return i;
}
const ms = /* @__PURE__ */ A.createContext({});
function ab(t, a) {
  if (fs(t)) {
    const { initial: o, animate: i } = t;
    return {
      initial: o === !1 || bn(o) ? o : void 0,
      animate: bn(i) ? i : void 0
    };
  }
  return t.inherit !== !1 ? a : {};
}
function nb(t) {
  const { initial: a, animate: o } = ab(t, A.useContext(ms));
  return A.useMemo(() => ({ initial: a, animate: o }), [qf(a), qf(o)]);
}
function qf(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const Ld = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Fg(t, a, o) {
  for (const i in a)
    !Ge(a[i]) && !wg(i, o) && (t[i] = a[i]);
}
function ob({ transformTemplate: t }, a) {
  return A.useMemo(() => {
    const o = Ld();
    return Rd(o, a, t), Object.assign({}, o.vars, o.style);
  }, [a]);
}
function sb(t, a) {
  const o = t.style || {}, i = {};
  return Fg(i, o, t), Object.assign(i, ob(t, a)), i;
}
function ib(t, a) {
  const o = {}, i = sb(t, a);
  return t.drag && t.dragListener !== !1 && (o.draggable = !1, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (o.tabIndex = 0), o.style = i, o;
}
const Og = () => ({
  ...Ld(),
  attrs: {}
});
function lb(t, a, o, i) {
  const d = A.useMemo(() => {
    const p = Og();
    return xg(p, a, _g(i), t.transformTemplate, t.style), {
      ...p.attrs,
      style: { ...p.style }
    };
  }, [a]);
  if (t.style) {
    const p = {};
    Fg(p, t.style, t), d.style = { ...p, ...d.style };
  }
  return d;
}
const db = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Vd(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(db.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function cb(t, a, o, { latestValues: i }, d, p = !1, u) {
  const g = (u ?? Vd(t) ? lb : ib)(a, i, d, t), h = tb(a, typeof t == "string", p), y = t !== A.Fragment ? { ...h, ...g, ref: o } : {}, { children: w } = a, x = A.useMemo(() => Ge(w) ? w.get() : w, [w]);
  return A.createElement(t, {
    ...y,
    children: x
  });
}
function ub({ scrapeMotionValuesFromProps: t, createRenderState: a }, o, i, d) {
  return {
    latestValues: pb(o, i, d, t),
    renderState: a()
  };
}
function pb(t, a, o, i) {
  const d = {}, p = i(t, {});
  for (const x in p)
    d[x] = qo(p[x]);
  let { initial: u, animate: f } = t;
  const g = fs(t), h = cg(t);
  a && h && !g && t.inherit !== !1 && (u === void 0 && (u = a.initial), f === void 0 && (f = a.animate));
  let y = o ? o.initial === !1 : !1;
  y = y || u === !1;
  const w = y ? f : u;
  if (w && typeof w != "boolean" && !ps(w)) {
    const x = Array.isArray(w) ? w : [w];
    for (let C = 0; C < x.length; C++) {
      const P = kd(t, x[C]);
      if (P) {
        const { transitionEnd: z, transition: M, ...L } = P;
        for (const K in L) {
          let U = L[K];
          if (Array.isArray(U)) {
            const $ = y ? U.length - 1 : 0;
            U = U[$];
          }
          U !== null && (d[K] = U);
        }
        for (const K in z)
          d[K] = z[K];
      }
    }
  }
  return d;
}
const Bg = (t) => (a, o) => {
  const i = A.useContext(ms), d = A.useContext(cs), p = () => ub(t, a, i, d);
  return o ? p() : ld(p);
}, fb = /* @__PURE__ */ Bg({
  scrapeMotionValuesFromProps: Ad,
  createRenderState: Ld
}), mb = /* @__PURE__ */ Bg({
  scrapeMotionValuesFromProps: kg,
  createRenderState: Og
}), gb = Symbol.for("motionComponentSymbol");
function hb(t, a, o) {
  const i = A.useRef(o);
  A.useInsertionEffect(() => {
    i.current = o;
  });
  const d = A.useRef(null);
  return A.useCallback((p) => {
    var f;
    p && ((f = t.onMount) == null || f.call(t, p)), a && (p ? a.mount(p) : a.unmount());
    const u = i.current;
    if (typeof u == "function")
      if (p) {
        const g = u(p);
        typeof g == "function" && (d.current = g);
      } else d.current ? (d.current(), d.current = null) : u(p);
    else u && (u.current = p);
  }, [a]);
}
const $g = A.createContext({});
function va(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function vb(t, a, o, i, d, p) {
  var U, $;
  const { visualElement: u } = A.useContext(ms), f = A.useContext(Lg), g = A.useContext(cs), h = A.useContext(Dd), y = h.reducedMotion, w = h.skipAnimations, x = A.useRef(null), C = A.useRef(!1);
  i = i || f.renderer, !x.current && i && (x.current = i(t, {
    visualState: a,
    parent: u,
    props: o,
    presenceContext: g,
    blockInitialAnimation: g ? g.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: w,
    isSVG: p
  }), C.current && x.current && (x.current.manuallyAnimateOnMount = !0));
  const P = x.current, z = A.useContext($g);
  P && !P.projection && d && (P.type === "html" || P.type === "svg") && yb(x.current, o, d, z);
  const M = A.useRef(!1);
  A.useInsertionEffect(() => {
    P && M.current && P.update(o, g);
  });
  const L = o[Jm], K = A.useRef(!!L && typeof window < "u" && !((U = window.MotionHandoffIsComplete) != null && U.call(window, L)) && (($ = window.MotionHasOptimisedAnimation) == null ? void 0 : $.call(window, L)));
  return dd(() => {
    C.current = !0, P && (M.current = !0, window.MotionIsMounted = !0, P.updateFeatures(), P.scheduleRenderMicrotask(), K.current && P.animationState && P.animationState.animateChanges());
  }), A.useEffect(() => {
    P && (!K.current && P.animationState && P.animationState.animateChanges(), K.current && (queueMicrotask(() => {
      var X;
      (X = window.MotionHandoffMarkAsComplete) == null || X.call(window, L);
    }), K.current = !1), P.enteringChildren = void 0);
  }), P;
}
function yb(t, a, o, i) {
  const { layoutId: d, layout: p, drag: u, dragConstraints: f, layoutScroll: g, layoutRoot: h, layoutAnchor: y, layoutCrossfade: w } = a;
  t.projection = new o(t.latestValues, a["data-framer-portal-id"] ? void 0 : Ug(t.parent)), t.projection.setOptions({
    layoutId: d,
    layout: p,
    alwaysMeasureLayout: !!u || f && va(f),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof p == "string" ? p : "both",
    initialPromotionConfig: i,
    crossfade: w,
    layoutScroll: g,
    layoutRoot: h,
    layoutAnchor: y
  });
}
function Ug(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : Ug(t.parent);
}
function Sl(t, { forwardMotionProps: a = !1, type: o } = {}, i, d) {
  i && Jx(i);
  const p = o ? o === "svg" : Vd(t), u = p ? mb : fb;
  function f(h, y) {
    let w;
    const x = {
      ...A.useContext(Dd),
      ...h,
      layoutId: wb(h)
    }, { isStatic: C } = x, P = nb(h), z = u(h, C);
    if (!C && typeof window < "u") {
      xb();
      const M = bb(x);
      w = M.MeasureLayout, P.visualElement = vb(t, z, x, d, M.ProjectionNode, p);
    }
    return v.jsxs(ms.Provider, { value: P, children: [w && P.visualElement ? v.jsx(w, { visualElement: P.visualElement, ...x }) : null, cb(t, h, hb(z, P.visualElement, y), z, C, a, p)] });
  }
  f.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const g = A.forwardRef(f);
  return g[gb] = t, g;
}
function wb({ layoutId: t }) {
  const a = A.useContext(id).id;
  return a && t !== void 0 ? a + "-" + t : t;
}
function xb(t, a) {
  A.useContext(Lg).strict;
}
function bb(t) {
  const a = Vg(), { drag: o, layout: i } = a;
  if (!o && !i)
    return {};
  const d = { ...o, ...i };
  return {
    MeasureLayout: o != null && o.isEnabled(t) || i != null && i.isEnabled(t) ? d.MeasureLayout : void 0,
    ProjectionNode: d.ProjectionNode
  };
}
function _b(t, a) {
  if (typeof Proxy > "u")
    return Sl;
  const o = /* @__PURE__ */ new Map(), i = (p, u) => Sl(p, u, t, a), d = (p, u) => i(p, u);
  return new Proxy(d, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (p, u) => u === "create" ? i : (o.has(u) || o.set(u, Sl(u, void 0, t, a)), o.get(u))
  });
}
const kb = (t, a) => a.isSVG ?? Vd(t) ? new Z0(a) : new K0(a, {
  allowProjection: t !== A.Fragment
});
class Sb extends Ct {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(a) {
    super(a), a.animationState || (a.animationState = ax(a));
  }
  updateAnimationControlsSubscription() {
    const { animate: a } = this.node.getProps();
    ps(a) && (this.unmountControls = a.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: a } = this.node.getProps(), { animate: o } = this.node.prevProps || {};
    a !== o && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var a;
    this.node.animationState.reset(), (a = this.unmountControls) == null || a.call(this);
  }
}
let Cb = 0;
class Tb extends Ct {
  constructor() {
    super(...arguments), this.id = Cb++, this.isExitComplete = !1;
  }
  update() {
    var p;
    if (!this.node.presenceContext)
      return;
    const { isPresent: a, onExitComplete: o } = this.node.presenceContext, { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || a === i)
      return;
    if (a && i === !1) {
      if (this.isExitComplete) {
        const { initial: u, custom: f } = this.node.getProps();
        if (typeof u == "string" || typeof u == "object" && u !== null && !Array.isArray(u)) {
          const g = Ht(this.node, u, f);
          if (g) {
            const { transition: h, transitionEnd: y, ...w } = g;
            for (const x in w)
              (p = this.node.getValue(x)) == null || p.jump(w[x]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const d = this.node.animationState.setActive("exit", !a);
    o && !a && d.then(() => {
      this.isExitComplete = !0, o(this.id);
    });
  }
  mount() {
    const { register: a, onExitComplete: o } = this.node.presenceContext || {};
    o && o(this.id), a && (this.unmount = a(this.id));
  }
  unmount() {
  }
}
const Eb = {
  animation: {
    Feature: Sb
  },
  exit: {
    Feature: Tb
  }
};
function En(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const Pb = (t) => (a) => Pd(a) && t(a, En(a));
function yn(t, a, o, i) {
  return _n(t, a, Pb(o), i);
}
const Wg = ({ current: t }) => t ? t.ownerDocument.defaultView : null, Zf = (t, a) => Math.abs(t - a);
function jb(t, a) {
  const o = Zf(t.x, a.x), i = Zf(t.y, a.y);
  return Math.sqrt(o ** 2 + i ** 2);
}
const Jf = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Hg {
  constructor(a, o, { transformPagePoint: i, contextWindow: d = window, dragSnapToOrigin: p = !1, distanceThreshold: u = 3, element: f } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (P) => {
      this.handleScroll(P.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Uo(this.lastRawMoveEventInfo, this.transformPagePoint));
      const P = Cl(this.lastMoveEventInfo, this.history), z = this.startEvent !== null, M = jb(P.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!z && !M)
        return;
      const { point: L } = P, { timestamp: K } = Ye;
      this.history.push({ ...L, timestamp: K });
      const { onStart: U, onMove: $ } = this.handlers;
      z || (U && U(this.lastMoveEvent, P), this.startEvent = this.lastMoveEvent), $ && $(this.lastMoveEvent, P);
    }, this.handlePointerMove = (P, z) => {
      this.lastMoveEvent = P, this.lastRawMoveEventInfo = z, this.lastMoveEventInfo = Uo(z, this.transformPagePoint), ke.update(this.updatePoint, !0);
    }, this.handlePointerUp = (P, z) => {
      this.end();
      const { onEnd: M, onSessionEnd: L, resumeAnimation: K } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && K && K(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const U = Cl(P.type === "pointercancel" ? this.lastMoveEventInfo : Uo(z, this.transformPagePoint), this.history);
      this.startEvent && M && M(P, U), L && L(P, U);
    }, !Pd(a))
      return;
    this.dragSnapToOrigin = p, this.handlers = o, this.transformPagePoint = i, this.distanceThreshold = u, this.contextWindow = d || window;
    const g = En(a), h = Uo(g, this.transformPagePoint), { point: y } = h, { timestamp: w } = Ye;
    this.history = [{ ...y, timestamp: w }];
    const { onSessionStart: x } = o;
    x && x(a, Cl(h, this.history));
    const C = { passive: !0, capture: !0 };
    this.removeListeners = Sn(yn(this.contextWindow, "pointermove", this.handlePointerMove, C), yn(this.contextWindow, "pointerup", this.handlePointerUp, C), yn(this.contextWindow, "pointercancel", this.handlePointerUp, C)), f && this.startScrollTracking(f);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(a) {
    let o = a.parentElement;
    for (; o; ) {
      const i = getComputedStyle(o);
      (Jf.has(i.overflowX) || Jf.has(i.overflowY)) && this.scrollPositions.set(o, {
        x: o.scrollLeft,
        y: o.scrollTop
      }), o = o.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(a) {
    const o = this.scrollPositions.get(a);
    if (!o)
      return;
    const i = a === window, d = i ? { x: window.scrollX, y: window.scrollY } : {
      x: a.scrollLeft,
      y: a.scrollTop
    }, p = { x: d.x - o.x, y: d.y - o.y };
    p.x === 0 && p.y === 0 || (i ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += p.x, this.lastMoveEventInfo.point.y += p.y) : this.history.length > 0 && (this.history[0].x -= p.x, this.history[0].y -= p.y), this.scrollPositions.set(a, d), ke.update(this.updatePoint, !0));
  }
  updateHandlers(a) {
    this.handlers = a;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), St(this.updatePoint);
  }
}
function Uo(t, a) {
  return a ? { point: a(t.point) } : t;
}
function em(t, a) {
  return { x: t.x - a.x, y: t.y - a.y };
}
function Cl({ point: t }, a) {
  return {
    point: t,
    delta: em(t, Kg(a)),
    offset: em(t, Mb(a)),
    velocity: zb(a, 0.1)
  };
}
function Mb(t) {
  return t[0];
}
function Kg(t) {
  return t[t.length - 1];
}
function zb(t, a) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let o = t.length - 1, i = null;
  const d = Kg(t);
  for (; o >= 0 && (i = t[o], !(d.timestamp - i.timestamp > /* @__PURE__ */ ur(a))); )
    o--;
  if (!i)
    return { x: 0, y: 0 };
  i === t[0] && t.length > 2 && d.timestamp - i.timestamp > /* @__PURE__ */ ur(a) * 2 && (i = t[1]);
  const p = /* @__PURE__ */ kr(d.timestamp - i.timestamp);
  if (p === 0)
    return { x: 0, y: 0 };
  const u = {
    x: (d.x - i.x) / p,
    y: (d.y - i.y) / p
  };
  return u.x === 1 / 0 && (u.x = 0), u.y === 1 / 0 && (u.y = 0), u;
}
function Nb(t, { min: a, max: o }, i) {
  return a !== void 0 && t < a ? t = i ? _e(a, t, i.min) : Math.max(t, a) : o !== void 0 && t > o && (t = i ? _e(o, t, i.max) : Math.min(t, o)), t;
}
function rm(t, a, o) {
  return {
    min: a !== void 0 ? t.min + a : void 0,
    max: o !== void 0 ? t.max + o - (t.max - t.min) : void 0
  };
}
function Rb(t, { top: a, left: o, bottom: i, right: d }) {
  return {
    x: rm(t.x, o, d),
    y: rm(t.y, a, i)
  };
}
function tm(t, a) {
  let o = a.min - t.min, i = a.max - t.max;
  return a.max - a.min < t.max - t.min && ([o, i] = [i, o]), { min: o, max: i };
}
function Ab(t, a) {
  return {
    x: tm(t.x, a.x),
    y: tm(t.y, a.y)
  };
}
function Db(t, a) {
  let o = 0.5;
  const i = nr(t), d = nr(a);
  return d > i ? o = /* @__PURE__ */ wn(a.min, a.max - i, t.min) : i > d && (o = /* @__PURE__ */ wn(t.min, t.max - d, a.min)), Wr(0, 1, o);
}
function Lb(t, a) {
  const o = {};
  return a.min !== void 0 && (o.min = a.min - t.min), a.max !== void 0 && (o.max = a.max - t.min), o;
}
const Jl = 0.35;
function Vb(t = Jl) {
  return t === !1 ? t = 0 : t === !0 && (t = Jl), {
    x: am(t, "left", "right"),
    y: am(t, "top", "bottom")
  };
}
function am(t, a, o) {
  return {
    min: nm(t, a),
    max: nm(t, o)
  };
}
function nm(t, a) {
  return typeof t == "number" ? t : t[a] || 0;
}
const Ib = /* @__PURE__ */ new WeakMap();
class Fb {
  constructor(a) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Be(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = a;
  }
  start(a, { snapToCursor: o = !1, distanceThreshold: i } = {}) {
    const { presenceContext: d } = this.visualElement;
    if (d && d.isPresent === !1)
      return;
    const p = (w) => {
      o && this.snapToCursor(En(w).point), this.stopAnimation();
    }, u = (w, x) => {
      const { drag: C, dragPropagation: P, onDragStart: z } = this.getProps();
      if (C && !P && (this.openDragLock && this.openDragLock(), this.openDragLock = p0(C), !this.openDragLock))
        return;
      this.latestPointerEvent = w, this.latestPanInfo = x, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Br((L) => {
        let K = this.getAxisMotionValue(L).get() || 0;
        if (Ur.test(K)) {
          const { projection: U } = this.visualElement;
          if (U && U.layout) {
            const $ = U.layout.layoutBox[L];
            $ && (K = nr($) * (parseFloat(K) / 100));
          }
        }
        this.originPoint[L] = K;
      }), z && ke.update(() => z(w, x), !1, !0), Wl(this.visualElement, "transform");
      const { animationState: M } = this.visualElement;
      M && M.setActive("whileDrag", !0);
    }, f = (w, x) => {
      this.latestPointerEvent = w, this.latestPanInfo = x;
      const { dragPropagation: C, dragDirectionLock: P, onDirectionLock: z, onDrag: M } = this.getProps();
      if (!C && !this.openDragLock)
        return;
      const { offset: L } = x;
      if (P && this.currentDirection === null) {
        this.currentDirection = Bb(L), this.currentDirection !== null && z && z(this.currentDirection);
        return;
      }
      this.updateAxis("x", x.point, L), this.updateAxis("y", x.point, L), this.visualElement.render(), M && ke.update(() => M(w, x), !1, !0);
    }, g = (w, x) => {
      this.latestPointerEvent = w, this.latestPanInfo = x, this.stop(w, x), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, h = () => {
      const { dragSnapToOrigin: w } = this.getProps();
      (w || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new Hg(a, {
      onSessionStart: p,
      onStart: u,
      onMove: f,
      onSessionEnd: g,
      resumeAnimation: h
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: i,
      contextWindow: Wg(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(a, o) {
    const i = a || this.latestPointerEvent, d = o || this.latestPanInfo, p = this.isDragging;
    if (this.cancel(), !p || !d || !i)
      return;
    const { velocity: u } = d;
    this.startAnimation(u);
    const { onDragEnd: f } = this.getProps();
    f && ke.postRender(() => f(i, d));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: a, animationState: o } = this.visualElement;
    a && (a.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: i } = this.getProps();
    !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), o && o.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(a, o, i) {
    const { drag: d } = this.getProps();
    if (!i || !Wo(a, d, this.currentDirection))
      return;
    const p = this.getAxisMotionValue(a);
    let u = this.originPoint[a] + i[a];
    this.constraints && this.constraints[a] && (u = Nb(u, this.constraints[a], this.elastic[a])), p.set(u);
  }
  resolveConstraints() {
    var p;
    const { dragConstraints: a, dragElastic: o } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (p = this.visualElement.projection) == null ? void 0 : p.layout, d = this.constraints;
    a && va(a) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : a && i ? this.constraints = Rb(i.layoutBox, a) : this.constraints = !1, this.elastic = Vb(o), d !== this.constraints && !va(a) && i && this.constraints && !this.hasMutatedConstraints && Br((u) => {
      this.constraints !== !1 && this.getAxisMotionValue(u) && (this.constraints[u] = Lb(i.layoutBox[u], this.constraints[u]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: a, onMeasureDragConstraints: o } = this.getProps();
    if (!a || !va(a))
      return !1;
    const i = a.current;
    _t(i !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: d } = this.visualElement;
    if (!d || !d.layout)
      return !1;
    d.root && (d.root.scroll = void 0, d.root.updateScroll());
    const p = O0(i, d.root, this.visualElement.getTransformPagePoint());
    let u = Ab(d.layout.layoutBox, p);
    if (o) {
      const f = o(V0(u));
      this.hasMutatedConstraints = !!f, f && (u = mg(f));
    }
    return u;
  }
  startAnimation(a) {
    const { drag: o, dragMomentum: i, dragElastic: d, dragTransition: p, dragSnapToOrigin: u, onDragTransitionEnd: f } = this.getProps(), g = this.constraints || {}, h = Br((y) => {
      if (!Wo(y, o, this.currentDirection))
        return;
      let w = g && g[y] || {};
      (u === !0 || u === y) && (w = { min: 0, max: 0 });
      const x = d ? 200 : 1e6, C = d ? 40 : 1e7, P = {
        type: "inertia",
        velocity: i ? a[y] : 0,
        bounceStiffness: x,
        bounceDamping: C,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...p,
        ...w
      };
      return this.startAxisValueAnimation(y, P);
    });
    return Promise.all(h).then(f);
  }
  startAxisValueAnimation(a, o) {
    const i = this.getAxisMotionValue(a);
    return Wl(this.visualElement, a), i.start(_d(a, i, 0, o, this.visualElement, !1));
  }
  stopAnimation() {
    Br((a) => this.getAxisMotionValue(a).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(a) {
    const o = `_drag${a.toUpperCase()}`, d = this.visualElement.getProps()[o];
    return d || this.visualElement.getValue(a, this.visualElement.latestValues[a] ?? 0);
  }
  snapToCursor(a) {
    Br((o) => {
      const { drag: i } = this.getProps();
      if (!Wo(o, i, this.currentDirection))
        return;
      const { projection: d } = this.visualElement, p = this.getAxisMotionValue(o);
      if (d && d.layout) {
        const { min: u, max: f } = d.layout.layoutBox[o], g = p.get() || 0;
        p.set(a[o] - _e(u, f, 0.5) + g);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: a, dragConstraints: o } = this.getProps(), { projection: i } = this.visualElement;
    if (!va(o) || !i || !this.constraints)
      return;
    this.stopAnimation();
    const d = { x: 0, y: 0 };
    Br((u) => {
      const f = this.getAxisMotionValue(u);
      if (f && this.constraints !== !1) {
        const g = f.get();
        d[u] = Db({ min: g, max: g }, this.constraints[u]);
      }
    });
    const { transformTemplate: p } = this.visualElement.getProps();
    this.visualElement.current.style.transform = p ? p({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.constraints = !1, this.resolveConstraints(), Br((u) => {
      if (!Wo(u, a, null))
        return;
      const f = this.getAxisMotionValue(u), { min: g, max: h } = this.constraints[u];
      f.set(_e(g, h, d[u]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    Ib.set(this.visualElement, this);
    const a = this.visualElement.current, o = yn(a, "pointerdown", (h) => {
      const { drag: y, dragListener: w = !0 } = this.getProps(), x = h.target, C = x !== a && y0(x);
      y && w && !C && this.start(h);
    });
    let i;
    const d = () => {
      const { dragConstraints: h } = this.getProps();
      va(h) && h.current && (this.constraints = this.resolveRefConstraints(), i || (i = Ob(a, h.current, () => this.scalePositionWithinConstraints())));
    }, { projection: p } = this.visualElement, u = p.addEventListener("measure", d);
    p && !p.layout && (p.root && p.root.updateScroll(), p.updateLayout()), ke.read(d);
    const f = _n(window, "resize", () => this.scalePositionWithinConstraints()), g = p.addEventListener("didUpdate", (({ delta: h, hasLayoutChanged: y }) => {
      this.isDragging && y && (Br((w) => {
        const x = this.getAxisMotionValue(w);
        x && (this.originPoint[w] += h[w].translate, x.set(x.get() + h[w].translate));
      }), this.visualElement.render());
    }));
    return () => {
      f(), o(), u(), g && g(), i && i();
    };
  }
  getProps() {
    const a = this.visualElement.getProps(), { drag: o = !1, dragDirectionLock: i = !1, dragPropagation: d = !1, dragConstraints: p = !1, dragElastic: u = Jl, dragMomentum: f = !0 } = a;
    return {
      ...a,
      drag: o,
      dragDirectionLock: i,
      dragPropagation: d,
      dragConstraints: p,
      dragElastic: u,
      dragMomentum: f
    };
  }
}
function om(t) {
  let a = !0;
  return () => {
    if (a) {
      a = !1;
      return;
    }
    t();
  };
}
function Ob(t, a, o) {
  const i = pf(t, om(o)), d = pf(a, om(o));
  return () => {
    i(), d();
  };
}
function Wo(t, a, o) {
  return (a === !0 || a === t) && (o === null || o === t);
}
function Bb(t, a = 10) {
  let o = null;
  return Math.abs(t.y) > a ? o = "y" : Math.abs(t.x) > a && (o = "x"), o;
}
class $b extends Ct {
  constructor(a) {
    super(a), this.removeGroupControls = Sr, this.removeListeners = Sr, this.controls = new Fb(a);
  }
  mount() {
    const { dragControls: a } = this.node.getProps();
    a && (this.removeGroupControls = a.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Sr;
  }
  update() {
    const { dragControls: a } = this.node.getProps(), { dragControls: o } = this.node.prevProps || {};
    a !== o && (this.removeGroupControls(), a && (this.removeGroupControls = a.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Tl = (t) => (a, o) => {
  t && ke.update(() => t(a, o), !1, !0);
};
class Ub extends Ct {
  constructor() {
    super(...arguments), this.removePointerDownListener = Sr;
  }
  onPointerDown(a) {
    this.session = new Hg(a, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Wg(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: a, onPanStart: o, onPan: i, onPanEnd: d } = this.node.getProps();
    return {
      onSessionStart: Tl(a),
      onStart: Tl(o),
      onMove: Tl(i),
      onEnd: (p, u) => {
        delete this.session, d && ke.postRender(() => d(p, u));
      }
    };
  }
  mount() {
    this.removePointerDownListener = yn(this.node.current, "pointerdown", (a) => this.onPointerDown(a));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let El = !1;
class Wb extends A.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: a, layoutGroup: o, switchLayoutGroup: i, layoutId: d } = this.props, { projection: p } = a;
    p && (o.group && o.group.add(p), i && i.register && d && i.register(p), El && p.root.didUpdate(), p.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), p.setOptions({
      ...p.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Zo.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(a) {
    const { layoutDependency: o, visualElement: i, drag: d, isPresent: p } = this.props, { projection: u } = i;
    return u && (u.isPresent = p, a.layoutDependency !== o && u.setOptions({
      ...u.options,
      layoutDependency: o
    }), El = !0, d || a.layoutDependency !== o || o === void 0 || a.isPresent !== p ? u.willUpdate() : this.safeToRemove(), a.isPresent !== p && (p ? u.promote() : u.relegate() || ke.postRender(() => {
      const f = u.getStack();
      (!f || !f.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: a, layoutAnchor: o } = this.props, { projection: i } = a;
    i && (i.options.layoutAnchor = o, i.root.didUpdate(), Ed.postRender(() => {
      !i.currentAnimation && i.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: a, layoutGroup: o, switchLayoutGroup: i } = this.props, { projection: d } = a;
    El = !0, d && (d.scheduleCheckAfterUnmount(), o && o.group && o.group.remove(d), i && i.deregister && i.deregister(d));
  }
  safeToRemove() {
    const { safeToRemove: a } = this.props;
    a && a();
  }
  render() {
    return null;
  }
}
function Yg(t) {
  const [a, o] = Dg(), i = A.useContext(id);
  return v.jsx(Wb, { ...t, layoutGroup: i, switchLayoutGroup: A.useContext($g), isPresent: a, safeToRemove: o });
}
const Hb = {
  pan: {
    Feature: Ub
  },
  drag: {
    Feature: $b,
    ProjectionNode: Ag,
    MeasureLayout: Yg
  }
};
function sm(t, a, o) {
  const { props: i } = t;
  t.animationState && i.whileHover && t.animationState.setActive("whileHover", o === "Start");
  const d = "onHover" + o, p = i[d];
  p && ke.postRender(() => p(a, En(a)));
}
class Kb extends Ct {
  mount() {
    const { current: a } = this.node;
    a && (this.unmount = m0(a, (o, i) => (sm(this.node, i, "Start"), (d) => sm(this.node, d, "End"))));
  }
  unmount() {
  }
}
class Yb extends Ct {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let a = !1;
    try {
      a = this.node.current.matches(":focus-visible");
    } catch {
      a = !0;
    }
    !a || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = Sn(_n(this.node.current, "focus", () => this.onFocus()), _n(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function im(t, a, o) {
  const { props: i } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && i.whileTap && t.animationState.setActive("whileTap", o === "Start");
  const d = "onTap" + (o === "End" ? "" : o), p = i[d];
  p && ke.postRender(() => p(a, En(a)));
}
class Gb extends Ct {
  mount() {
    const { current: a } = this.node;
    if (!a)
      return;
    const { globalTapTarget: o, propagate: i } = this.node.props;
    this.unmount = x0(a, (d, p) => (im(this.node, p, "Start"), (u, { success: f }) => im(this.node, u, f ? "End" : "Cancel")), {
      useGlobalTarget: o,
      stopPropagation: (i == null ? void 0 : i.tap) === !1
    });
  }
  unmount() {
  }
}
const ed = /* @__PURE__ */ new WeakMap(), Pl = /* @__PURE__ */ new WeakMap(), Xb = (t) => {
  const a = ed.get(t.target);
  a && a(t);
}, Qb = (t) => {
  t.forEach(Xb);
};
function qb({ root: t, ...a }) {
  const o = t || document;
  Pl.has(o) || Pl.set(o, {});
  const i = Pl.get(o), d = JSON.stringify(a);
  return i[d] || (i[d] = new IntersectionObserver(Qb, { root: t, ...a })), i[d];
}
function Zb(t, a, o) {
  const i = qb(a);
  return ed.set(t, o), i.observe(t), () => {
    ed.delete(t), i.unobserve(t);
  };
}
const Jb = {
  some: 0,
  all: 1
};
class e1 extends Ct {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var g;
    (g = this.stopObserver) == null || g.call(this);
    const { viewport: a = {} } = this.node.getProps(), { root: o, margin: i, amount: d = "some", once: p } = a, u = {
      root: o ? o.current : void 0,
      rootMargin: i,
      threshold: typeof d == "number" ? d : Jb[d]
    }, f = (h) => {
      const { isIntersecting: y } = h;
      if (this.isInView === y || (this.isInView = y, p && !y && this.hasEnteredView))
        return;
      y && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", y);
      const { onViewportEnter: w, onViewportLeave: x } = this.node.getProps(), C = y ? w : x;
      C && C(h);
    };
    this.stopObserver = Zb(this.node.current, u, f);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: a, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(r1(a, o)) && this.startObserver();
  }
  unmount() {
    var a;
    (a = this.stopObserver) == null || a.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function r1({ viewport: t = {} }, { viewport: a = {} } = {}) {
  return (o) => t[o] !== a[o];
}
const t1 = {
  inView: {
    Feature: e1
  },
  tap: {
    Feature: Gb
  },
  focus: {
    Feature: Yb
  },
  hover: {
    Feature: Kb
  }
}, a1 = {
  layout: {
    ProjectionNode: Ag,
    MeasureLayout: Yg
  }
}, n1 = {
  ...Eb,
  ...t1,
  ...Hb,
  ...a1
}, Je = /* @__PURE__ */ _b(n1, kb);
function Id() {
  !Nd.current && ug();
  const [t] = A.useState(os.current);
  return t;
}
const o1 = {
  some: 0,
  all: 1
};
function s1(t, a, { root: o, margin: i, amount: d = "some" } = {}) {
  const p = Td(t), u = /* @__PURE__ */ new WeakMap(), f = (h) => {
    h.forEach((y) => {
      const w = u.get(y.target);
      if (y.isIntersecting !== !!w)
        if (y.isIntersecting) {
          const x = a(y.target, y);
          typeof x == "function" ? u.set(y.target, x) : g.unobserve(y.target);
        } else typeof w == "function" && (w(y), u.delete(y.target));
    });
  }, g = new IntersectionObserver(f, {
    root: o,
    rootMargin: i,
    threshold: typeof d == "number" ? d : o1[d]
  });
  return p.forEach((h) => g.observe(h)), () => g.disconnect();
}
function lm(t, { root: a, margin: o, amount: i, once: d = !1, initial: p = !1 } = {}) {
  const [u, f] = A.useState(p);
  return A.useEffect(() => {
    if (!t.current || d && u)
      return;
    const g = () => (f(!0), d ? void 0 : () => f(!1)), h = {
      root: a && a.current || void 0,
      margin: o,
      amount: i
    };
    return s1(t.current, g, h);
  }, [a, t, o, d, i]), u;
}
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i1 = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Gg = (...t) => t.filter((a, o, i) => !!a && a.trim() !== "" && i.indexOf(a) === o).join(" ").trim();
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var l1 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d1 = A.forwardRef(
  ({
    color: t = "currentColor",
    size: a = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: i,
    className: d = "",
    children: p,
    iconNode: u,
    ...f
  }, g) => A.createElement(
    "svg",
    {
      ref: g,
      ...l1,
      width: a,
      height: a,
      stroke: t,
      strokeWidth: i ? Number(o) * 24 / Number(a) : o,
      className: Gg("lucide", d),
      ...f
    },
    [
      ...u.map(([h, y]) => A.createElement(h, y)),
      ...Array.isArray(p) ? p : [p]
    ]
  )
);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xe = (t, a) => {
  const o = A.forwardRef(
    ({ className: i, ...d }, p) => A.createElement(d1, {
      ref: p,
      iconNode: a,
      className: Gg(`lucide-${i1(t)}`, i),
      ...d
    })
  );
  return o.displayName = `${t}`, o;
};
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c1 = xe("Activity", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u1 = xe("ArrowDownToLine", [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = xe("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f1 = xe("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fd = xe("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xg = xe("Asterisk", [
  ["path", { d: "M12 6v12", key: "1vza4d" }],
  ["path", { d: "M17.196 9 6.804 15", key: "1ah31z" }],
  ["path", { d: "m6.804 9 10.392 6", key: "1b6pxd" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m1 = xe("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rd = xe("CalendarDays", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ut = xe("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qg = xe("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g1 = xe("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h1 = xe("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v1 = xe("Dumbbell", [
  ["path", { d: "M14.4 14.4 9.6 9.6", key: "ic80wn" }],
  [
    "path",
    {
      d: "M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",
      key: "nnl7wr"
    }
  ],
  ["path", { d: "m21.5 21.5-1.4-1.4", key: "1f1ice" }],
  ["path", { d: "M3.9 3.9 2.5 2.5", key: "1evmna" }],
  [
    "path",
    {
      d: "M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",
      key: "yhosts"
    }
  ]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y1 = xe("FileCheck2", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "m3 15 2 2 4-4", key: "1lhrkk" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qg = xe("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w1 = xe("HeartPulse", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ],
  ["path", { d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "1uw2ng" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x1 = xe("LayoutDashboard", [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b1 = xe("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zg = xe("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const td = xe("Pill", [
  [
    "path",
    { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z", key: "wa1lgi" }
  ],
  ["path", { d: "m8.5 8.5 7 7", key: "rvfmvr" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jg = xe("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ad = xe("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _1 = xe("ScanLine", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
  ["path", { d: "M7 12h10", key: "b7w52i" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k1 = xe("ShieldAlert", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S1 = xe("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nd = xe("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C1 = xe("Wind", [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T1 = xe("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E1 = xe("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), P1 = [
  { key: "mon", day: "Monday" },
  { key: "tue", day: "Tuesday" },
  { key: "wed", day: "Wednesday" },
  { key: "thu", day: "Thursday" },
  { key: "fri", day: "Friday" },
  { key: "sat", day: "Saturday" },
  { key: "sun", day: "Sunday" }
];
function jl(t, a, o, i = !1) {
  const d = P1.map((u, f) => ({
    ...u,
    value: t[f],
    x: 12 + f * 116,
    y: 232 - (t[f] - a) / (o - a) * 208
  })), p = d.reduce((u, f, g) => {
    if (g === 0) return `M${f.x} ${f.y}`;
    const h = d[g - 1];
    if (i) return `${u} H${(h.x + f.x) / 2} V${f.y} H${f.x}`;
    const y = (h.x + f.x) / 2;
    return `${u} C${y} ${h.y} ${y} ${f.y} ${f.x} ${f.y}`;
  }, "");
  return {
    points: Object.fromEntries(d.map((u) => [u.key, u])),
    path: p
  };
}
const j1 = {
  pain: {
    name: "Pain & CRPS",
    title: "Pain level · 0–10",
    metric: "Pain level",
    included: { heading: "Pain & CRPS", text: "Severity, location and colour changes" },
    description: "Illustrative daily pain entries on a scale from 0 to 10.",
    format: (t) => `${t}/10`,
    ...jl([3, 7, 4, 8, 5, 6, 4], 0, 10)
  },
  asthma: {
    name: "Asthma",
    title: "Peak flow · L/min",
    metric: "Peak flow",
    included: { heading: "Asthma", text: "Peak flow, inhaler use and triggers" },
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (t) => `${t} L/min`,
    ...jl([360, 390, 350, 420, 400, 440, 410], 200, 600)
  },
  epilepsy: {
    name: "Epilepsy",
    title: "Seizure entries · per day",
    metric: "Seizures recorded",
    included: { heading: "Seizures", text: "Type, duration and recovery" },
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (t) => `${t} ${t === 1 ? "seizure" : "seizures"}`,
    ...jl([0, 1, 0, 2, 1, 0, 1], 0, 4, !0)
  }
}, M1 = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" }, od = [0.42, 0, 0.58, 1], dm = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 }
}, Jr = {
  hidden: { opacity: 0 },
  visible: (t) => ({
    opacity: 1,
    transition: { delay: Math.max(0, t), duration: t < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }
  })
}, z1 = {
  hidden: { opacity: 0 },
  visible: (t) => ({
    opacity: 1,
    transition: { delay: t ? 0 : 0.55, duration: t ? 0 : 0.95, ease: od }
  })
};
function N1({ onPreview: t }) {
  const [a, o] = A.useState("pain"), [i, d] = A.useState(!0), [p, u] = A.useState(null), [f, g] = A.useState(null), h = A.useRef(null), y = lm(h, { once: !0, amount: 0.4 }), w = lm(h, { amount: 0.25 }), x = Id(), [C, P] = A.useState(() => !x), [z, M] = A.useState(!1), [L, K] = A.useState(!1), [U, $] = A.useState(() => document.visibilityState === "visible");
  A.useEffect(() => {
    const ce = () => $(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", ce), () => document.removeEventListener("visibilitychange", ce);
  }, []), A.useEffect(() => {
    if (!C || !w || !U || z || L) return;
    const ce = window.setTimeout(() => {
      u(null), g(null), o((be) => M1[be]);
    }, 7e3);
    return () => window.clearTimeout(ce);
  }, [a, C, w, U, z, L]);
  function X(ce) {
    u(null), g(null), o(ce);
  }
  const ne = y || x ? "visible" : "hidden", J = {
    pathLength: { delay: x ? 0 : 0.08, duration: x ? 0 : 1.8, ease: od },
    opacity: { duration: x ? 0 : 0.42, ease: od }
  }, V = A.useId().replace(/:/g, ""), Y = j1[a], B = Y.points, ue = Y.path, ie = p ?? f, pe = ie ? B[ie] : null, oe = pe ?? B.sat, Pe = `${oe.day} · ${Y.metric}: ${Y.format(oe.value)}`;
  return /* @__PURE__ */ v.jsxs(
    "article",
    {
      "aria-labelledby": `${V}-heading`,
      onPointerEnter: (ce) => {
        ce.pointerType !== "touch" && M(!0);
      },
      onPointerLeave: () => M(!1),
      onFocusCapture: () => K(!0),
      onBlurCapture: (ce) => {
        ce.currentTarget.contains(ce.relatedTarget) || K(!1);
      },
      className: "relative isolate overflow-hidden rounded-xl border border-ring bg-secondary bg-[radial-gradient(ellipse_at_0%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_60%),radial-gradient(ellipse_at_100%_100%,color-mix(in_srgb,var(--ring)_35%,transparent),transparent_55%)] text-secondary-foreground shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_10%,transparent),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_18%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_12%,transparent)] ",
      children: [
        /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute left-ds-xl right-ds-xl top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" }),
        /* @__PURE__ */ v.jsxs("div", { className: "grid items-center gap-ds-lg p-ds-md sm:gap-ds-lg sm:p-ds-lg md:p-ds-lg lg:grid-cols-[1fr_1.1fr] lg:gap-ds-xl lg:px-ds-xl lg:py-ds-lg", children: [
          /* @__PURE__ */ v.jsxs("div", { className: "@container min-w-0", children: [
            /* @__PURE__ */ v.jsxs("p", { className: "type-caption mb-ds-md flex items-center gap-ds-sm text-secondary-foreground/70 sm:mb-ds-lg", children: [
              /* @__PURE__ */ v.jsx(c1, { "aria-hidden": "true", className: "size-4 shrink-0 text-primary" }),
              "CONDITION BY CONDITION. DAY BY DAY."
            ] }),
            /* @__PURE__ */ v.jsxs("h3", { id: `${V}-heading`, className: "type-heading text-secondary-foreground max-sm:text-[length:calc(var(--text-heading)*8/11)] sm:whitespace-nowrap sm:text-[length:min(var(--text-heading),7cqi)]", children: [
              "Track each condition ",
              /* @__PURE__ */ v.jsx("span", { className: "text-primary", children: "in detail." })
            ] }),
            /* @__PURE__ */ v.jsxs("div", { role: "group", "aria-label": "Choose a condition to explore", className: "mt-ds-lg grid w-full max-w-full grid-cols-3 gap-ds-xs rounded-lg border border-secondary-foreground/20 bg-secondary/50 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_4%,transparent),transparent)] p-ds-xs shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_50%,transparent),0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_6%,transparent)] sm:mt-ds-lg sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ v.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": a === "pain",
                  onClick: () => X("pain"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Pain & CRPS"
                }
              ),
              /* @__PURE__ */ v.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": a === "asthma",
                  onClick: () => X("asthma"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Asthma"
                }
              ),
              /* @__PURE__ */ v.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": a === "epilepsy",
                  onClick: () => X("epilepsy"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Epilepsy"
                }
              )
            ] }),
            /* @__PURE__ */ v.jsx("div", { id: `${V}-included`, hidden: !i, className: "mt-ds-md min-h-[3.25rem]", children: /* @__PURE__ */ v.jsx(qx, { mode: "wait", initial: !1, children: /* @__PURE__ */ v.jsxs(
              Je.div,
              {
                "aria-live": "polite",
                initial: x ? !1 : { opacity: 0, y: 6 },
                animate: { opacity: 1, y: 0 },
                exit: x ? { opacity: 0 } : { opacity: 0, y: -6 },
                transition: { duration: x ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
                className: "flex items-start gap-ds-sm",
                children: [
                  /* @__PURE__ */ v.jsx("span", { className: "mt-px flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ v.jsx(Ut, { "aria-hidden": "true", className: "size-4" }) }),
                  /* @__PURE__ */ v.jsxs("div", { children: [
                    /* @__PURE__ */ v.jsx("p", { className: "type-label text-secondary-foreground", children: Y.included.heading }),
                    /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: Y.included.text })
                  ] })
                ]
              },
              a
            ) }) }),
            /* @__PURE__ */ v.jsxs("div", { className: "mt-ds-lg flex flex-col items-stretch gap-ds-sm sm:mt-ds-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ v.jsxs("button", { type: "button", onClick: t, className: "group/preview ds-button ds-button-primary min-h-11 w-full gap-ds-sm whitespace-normal border-primary bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_30%,transparent),transparent_75%)] px-ds-md py-ds-md shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-lg)_color-mix(in_srgb,var(--primary)_16%,transparent)] transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out sm:w-auto sm:gap-ds-md sm:whitespace-nowrap sm:px-ds-lg hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_70%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_22%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: [
                "Explore symptom tracking ",
                /* @__PURE__ */ v.jsxs("span", { "aria-hidden": "true", className: "relative flex size-4 shrink-0 items-center justify-center", children: [
                  /* @__PURE__ */ v.jsx("span", { className: "pointer-events-none absolute -inset-ds-sm rounded-full border border-primary-foreground/25 bg-primary-foreground/12 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_35%,transparent)] transition-colors duration-300 group-hover/preview:border-primary-foreground/40 group-hover/preview:bg-primary-foreground/20 group-focus-visible/preview:border-primary-foreground/40 group-focus-visible/preview:bg-primary-foreground/20 motion-reduce:transition-none" }),
                  /* @__PURE__ */ v.jsx(Fd, { className: "relative size-4 transition-transform duration-300 ease-out group-hover/preview:-translate-y-px group-hover/preview:translate-x-px group-focus-visible/preview:-translate-y-px group-focus-visible/preview:translate-x-px motion-reduce:transform-none motion-reduce:translate-none motion-reduce:transition-none", strokeWidth: 2.25 })
                ] })
              ] }),
              /* @__PURE__ */ v.jsxs(
                "button",
                {
                  type: "button",
                  "aria-expanded": i,
                  "aria-controls": `${V}-included`,
                  onClick: () => d(!i),
                  className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary",
                  children: [
                    "What’s included",
                    /* @__PURE__ */ v.jsx(Qg, { "aria-hidden": "true", "data-expanded": i, className: "size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ v.jsxs("figure", { ref: h, className: "relative min-w-0 rounded-lg border border-secondary-foreground/10 bg-secondary/35 p-ds-md md:p-ds-lg", children: [
            /* @__PURE__ */ v.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm", children: [
              /* @__PURE__ */ v.jsxs("p", { className: "type-label flex items-center gap-ds-sm text-secondary-foreground", children: [
                /* @__PURE__ */ v.jsx("span", { "aria-hidden": "true", className: "size-2 rounded-full bg-primary" }),
                /* @__PURE__ */ v.jsx("span", { children: Y.title })
              ] }),
              /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-ds-xs", children: [
                /* @__PURE__ */ v.jsx("span", { className: "type-caption rounded-full border border-secondary-foreground/15 px-ds-sm py-ds-xs text-secondary-foreground/65", children: "Example data" }),
                /* @__PURE__ */ v.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => P((ce) => !ce),
                    "aria-label": C ? "Pause automatic condition cycling" : "Start automatic condition cycling",
                    title: C ? "Pause cycling · pauses while exploring" : "Start cycling",
                    className: "ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary",
                    children: C ? /* @__PURE__ */ v.jsx(Zg, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ v.jsx(Jg, { "aria-hidden": "true", className: "size-4" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ v.jsxs("div", { className: "relative mt-ds-md max-sm:pt-ds-md", children: [
              /* @__PURE__ */ v.jsxs("div", { className: "relative", onKeyDown: (ce) => {
                ce.key === "Escape" && (u(null), g(null));
              }, children: [
                /* @__PURE__ */ v.jsxs(Je.svg, { initial: x ? !1 : "hidden", animate: ne, viewBox: "0 0 720 250", role: "img", "aria-labelledby": `${V}-chart-title ${V}-chart-desc`, className: "block h-auto w-full overflow-visible", children: [
                  /* @__PURE__ */ v.jsx("title", { id: `${V}-chart-title`, children: `${Y.name}: example entries from Monday to Sunday` }),
                  /* @__PURE__ */ v.jsx("desc", { id: `${V}-chart-desc`, children: `${Y.description} These are example data, not medical advice or predicted outcomes.` }),
                  /* @__PURE__ */ v.jsxs("defs", { children: [
                    /* @__PURE__ */ v.jsxs("linearGradient", { id: `${V}-area`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                      /* @__PURE__ */ v.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.18" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "65%", stopColor: "var(--primary)", stopOpacity: "0.05" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ v.jsxs("linearGradient", { id: `${V}-grid`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ v.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "12%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "88%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ v.jsxs("linearGradient", { id: `${V}-vertical-grid`, x1: "0", y1: "24", x2: "0", y2: "232", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ v.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "45%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.04" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ v.jsxs("linearGradient", { id: `${V}-line`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ v.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.65" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "48%", stopColor: "var(--primary)", stopOpacity: "0.9" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "84%", stopColor: "var(--primary)" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.85" })
                    ] }),
                    /* @__PURE__ */ v.jsxs("linearGradient", { id: `${V}-guide`, x1: "0", y1: oe.y, x2: "0", y2: "250", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ v.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.03" })
                    ] }),
                    /* @__PURE__ */ v.jsxs("radialGradient", { id: `${V}-point-halo`, children: [
                      /* @__PURE__ */ v.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.25" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "55%", stopColor: "var(--primary)", stopOpacity: "0.1" }),
                      /* @__PURE__ */ v.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ v.jsx("filter", { id: `${V}-line-glow`, x: "-10%", y: "-25%", width: "120%", height: "150%", colorInterpolationFilters: "sRGB", children: /* @__PURE__ */ v.jsx("feGaussianBlur", { stdDeviation: "3.5" }) })
                  ] }),
                  /* @__PURE__ */ v.jsx("g", { stroke: `url(#${V}-grid)`, strokeWidth: "1", fill: "none", children: /* @__PURE__ */ v.jsx("path", { d: "M12 48H708 M12 116H708 M12 184H708" }) }),
                  /* @__PURE__ */ v.jsx("path", { d: "M128 24V232 M244 24V232 M360 24V232 M476 24V232 M592 24V232", stroke: `url(#${V}-vertical-grid)`, strokeWidth: "1", fill: "none" }),
                  /* @__PURE__ */ v.jsx(Je.path, { variants: z1, custom: !!x, d: `${ue} L708 232 L12 232Z`, fill: `url(#${V}-area)` }),
                  /* @__PURE__ */ v.jsx(Je.path, { variants: Jr, custom: x ? -1 : 1.4, d: `M${oe.x} ${oe.y}V250`, stroke: `url(#${V}-guide)`, strokeWidth: "1" }),
                  /* @__PURE__ */ v.jsx(Je.path, { variants: dm, transition: J, d: ue, fill: "none", stroke: "var(--primary)", strokeOpacity: "0.28", strokeWidth: "7", strokeLinecap: "round", filter: `url(#${V}-line-glow)` }),
                  /* @__PURE__ */ v.jsx(Je.path, { variants: dm, transition: J, d: ue, fill: "none", stroke: `url(#${V}-line)`, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }),
                  /* @__PURE__ */ v.jsxs("g", { fill: "var(--secondary)", stroke: "var(--primary)", strokeWidth: "2", strokeOpacity: "0.8", children: [
                    /* @__PURE__ */ v.jsx(Je.circle, { variants: Jr, custom: x ? -1 : 0.08, cx: "12", cy: B.mon.y, r: "4" }),
                    /* @__PURE__ */ v.jsx(Je.circle, { variants: Jr, custom: x ? -1 : 0.52, cx: "128", cy: B.tue.y, r: "4" }),
                    /* @__PURE__ */ v.jsx(Je.circle, { variants: Jr, custom: x ? -1 : 0.78, cx: "244", cy: B.wed.y, r: "4" }),
                    /* @__PURE__ */ v.jsx(Je.circle, { variants: Jr, custom: x ? -1 : 0.98, cx: "360", cy: B.thu.y, r: "4" }),
                    /* @__PURE__ */ v.jsx(Je.circle, { variants: Jr, custom: x ? -1 : 1.18, cx: "476", cy: B.fri.y, r: "4" }),
                    /* @__PURE__ */ v.jsx(Je.circle, { variants: Jr, custom: x ? -1 : 1.4, cx: "592", cy: B.sat.y, r: "4" }),
                    /* @__PURE__ */ v.jsx(Je.circle, { variants: Jr, custom: x ? -1 : 1.82, cx: "708", cy: B.sun.y, r: "4" })
                  ] }),
                  /* @__PURE__ */ v.jsxs(Je.g, { variants: Jr, custom: x ? -1 : 1.4, children: [
                    /* @__PURE__ */ v.jsx("circle", { cx: oe.x, cy: oe.y, r: "30", fill: `url(#${V}-point-halo)` }),
                    /* @__PURE__ */ v.jsx("circle", { cx: oe.x, cy: oe.y, r: "14", fill: "var(--primary)", fillOpacity: "0.05", stroke: "var(--primary)", strokeOpacity: "0.3", strokeWidth: "1" }),
                    /* @__PURE__ */ v.jsx("circle", { cx: oe.x, cy: oe.y, r: "7", fill: "var(--primary)", stroke: "var(--secondary)", strokeWidth: "3" }),
                    /* @__PURE__ */ v.jsx("circle", { cx: oe.x, cy: oe.y, r: "2", fill: "var(--secondary-foreground)", fillOpacity: "0.9" })
                  ] })
                ] }, a),
                /* @__PURE__ */ v.jsxs("div", { role: "group", "aria-label": `${Y.name}: explore example entries`, className: "pointer-events-none absolute inset-0", children: [
                  /* @__PURE__ */ v.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Monday, ${Y.metric}: ${Y.format(B.mon.value)}, example entry`,
                      "aria-describedby": ie === "mon" ? `${V}-point-tooltip` : void 0,
                      "data-active": ie === "mon",
                      onPointerEnter: () => u("mon"),
                      onPointerLeave: () => u(null),
                      onFocus: () => g("mon"),
                      onBlur: () => g(null),
                      onClick: () => g("mon"),
                      style: { left: `${B.mon.x / 720 * 100}%`, top: `${B.mon.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ v.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Tuesday, ${Y.metric}: ${Y.format(B.tue.value)}, example entry`,
                      "aria-describedby": ie === "tue" ? `${V}-point-tooltip` : void 0,
                      "data-active": ie === "tue",
                      onPointerEnter: () => u("tue"),
                      onPointerLeave: () => u(null),
                      onFocus: () => g("tue"),
                      onBlur: () => g(null),
                      onClick: () => g("tue"),
                      style: { left: `${B.tue.x / 720 * 100}%`, top: `${B.tue.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ v.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Wednesday, ${Y.metric}: ${Y.format(B.wed.value)}, example entry`,
                      "aria-describedby": ie === "wed" ? `${V}-point-tooltip` : void 0,
                      "data-active": ie === "wed",
                      onPointerEnter: () => u("wed"),
                      onPointerLeave: () => u(null),
                      onFocus: () => g("wed"),
                      onBlur: () => g(null),
                      onClick: () => g("wed"),
                      style: { left: `${B.wed.x / 720 * 100}%`, top: `${B.wed.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ v.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Thursday, ${Y.metric}: ${Y.format(B.thu.value)}, example entry`,
                      "aria-describedby": ie === "thu" ? `${V}-point-tooltip` : void 0,
                      "data-active": ie === "thu",
                      onPointerEnter: () => u("thu"),
                      onPointerLeave: () => u(null),
                      onFocus: () => g("thu"),
                      onBlur: () => g(null),
                      onClick: () => g("thu"),
                      style: { left: `${B.thu.x / 720 * 100}%`, top: `${B.thu.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ v.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Friday, ${Y.metric}: ${Y.format(B.fri.value)}, example entry`,
                      "aria-describedby": ie === "fri" ? `${V}-point-tooltip` : void 0,
                      "data-active": ie === "fri",
                      onPointerEnter: () => u("fri"),
                      onPointerLeave: () => u(null),
                      onFocus: () => g("fri"),
                      onBlur: () => g(null),
                      onClick: () => g("fri"),
                      style: { left: `${B.fri.x / 720 * 100}%`, top: `${B.fri.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ v.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Saturday, ${Y.metric}: ${Y.format(B.sat.value)}, example entry`,
                      "aria-describedby": ie === "sat" ? `${V}-point-tooltip` : void 0,
                      "data-active": ie === "sat",
                      onPointerEnter: () => u("sat"),
                      onPointerLeave: () => u(null),
                      onFocus: () => g("sat"),
                      onBlur: () => g(null),
                      onClick: () => g("sat"),
                      style: { left: `${B.sat.x / 720 * 100}%`, top: `${B.sat.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ v.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Sunday, ${Y.metric}: ${Y.format(B.sun.value)}, example entry`,
                      "aria-describedby": ie === "sun" ? `${V}-point-tooltip` : void 0,
                      "data-active": ie === "sun",
                      onPointerEnter: () => u("sun"),
                      onPointerLeave: () => u(null),
                      onFocus: () => g("sun"),
                      onBlur: () => g(null),
                      onClick: () => g("sun"),
                      style: { left: `${B.sun.x / 720 * 100}%`, top: `${B.sun.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  )
                ] }),
                /* @__PURE__ */ v.jsxs(
                  "div",
                  {
                    id: `${V}-point-tooltip`,
                    role: "tooltip",
                    "aria-hidden": !pe,
                    "data-open": !!pe,
                    style: { left: `clamp(var(--ds-space-3xl), ${((pe == null ? void 0 : pe.x) ?? 360) / 720 * 100}%, calc(100% - var(--ds-space-3xl)))`, top: `${((pe == null ? void 0 : pe.y) ?? 125) / 250 * 100}%` },
                    className: "pointer-events-none absolute z-10 -mt-ds-lg w-max -translate-x-1/2 -translate-y-full rounded-md border border-primary/25 bg-secondary px-ds-md py-ds-sm opacity-0 shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_40%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_8%,transparent)] transition-opacity duration-150 data-[open=true]:opacity-100 motion-reduce:transition-none",
                    children: [
                      /* @__PURE__ */ v.jsx("p", { className: "type-label text-primary", children: (pe == null ? void 0 : pe.day) ?? "Monday" }),
                      /* @__PURE__ */ v.jsx("p", { className: "type-caption text-secondary-foreground/70", children: pe ? `${Y.metric}: ${Y.format(pe.value)}` : "Example entry" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ v.jsxs("div", { "aria-hidden": "true", className: "flex justify-between px-ds-xs", children: [
                /* @__PURE__ */ v.jsx("span", { "data-active": oe.key === "mon", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Mon" }),
                /* @__PURE__ */ v.jsx("span", { "data-active": oe.key === "tue", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Tue" }),
                /* @__PURE__ */ v.jsx("span", { "data-active": oe.key === "wed", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Wed" }),
                /* @__PURE__ */ v.jsx("span", { "data-active": oe.key === "thu", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Thu" }),
                /* @__PURE__ */ v.jsx("span", { "data-active": oe.key === "fri", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Fri" }),
                /* @__PURE__ */ v.jsx("span", { "data-active": oe.key === "sat", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sat" }),
                /* @__PURE__ */ v.jsx("span", { "data-active": oe.key === "sun", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sun" })
              ] })
            ] }),
            /* @__PURE__ */ v.jsxs("figcaption", { className: "mt-ds-md flex flex-col justify-between gap-ds-sm border-t border-secondary-foreground/10 pt-ds-md sm:mt-ds-lg sm:flex-row sm:items-center sm:gap-ds-md", children: [
              /* @__PURE__ */ v.jsxs("div", { "aria-live": "polite", "aria-atomic": "true", children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label text-secondary-foreground", children: Y.name }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: Pe })
              ] }),
              /* @__PURE__ */ v.jsxs("p", { className: "type-caption flex shrink-0 items-center gap-ds-sm text-primary", children: [
                /* @__PURE__ */ v.jsx(Xg, { "aria-hidden": "true", className: "size-5" }),
                "Every entry adds context"
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
const R1 = {
  hidden: { opacity: 0, y: "var(--ds-space-lg)" },
  visible: { opacity: 1, y: 0 }
}, A1 = {
  hidden: { opacity: 0, y: "var(--ds-space-sm)" },
  visible: { opacity: 1, y: 0 }
};
function eh() {
  const t = Id(), [a, o] = A.useState(
    () => typeof window < "u" && window.matchMedia("(max-width: 639px)").matches
  );
  return A.useEffect(() => {
    const i = window.matchMedia("(max-width: 639px)"), d = () => o(i.matches);
    return d(), i.addEventListener("change", d), () => i.removeEventListener("change", d);
  }, []), {
    variants: a ? A1 : R1,
    initial: t ? !1 : "hidden",
    animate: t ? "visible" : void 0,
    whileInView: "visible",
    viewport: { once: !0, amount: 0.06 },
    transition: {
      duration: t ? 0 : a ? 0.48 : 0.72,
      ease: [0.16, 1, 0.3, 1]
    }
  };
}
function D1(t) {
  const a = t === "week" ? "12-18 August 2026" : "1-30 August 2026", o = (h) => h.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"), i = (h, y, w, x = 11) => `BT /F1 ${x} Tf ${y} ${w} Td (${o(h)}) Tj ET`, d = [
    i("WELLNEST / HEALTH SUMMARY", 48, 782, 12),
    i("Your health story, ready to share.", 48, 733, 24),
    i("EXAMPLE DATA ONLY - Not a medical record or medical advice.", 48, 704, 10),
    "0.8 G 48 684 m 547 684 l S 0 G",
    i(`Report period: ${a}`, 48, 654, 12),
    i("Illustrative symptom record", 48, 610, 16),
    i("Sample entries use a self-reported scale from 0 to 10.", 48, 586),
    i("Date                 Symptom level       Example note", 48, 551),
    i("12 August            6 / 10              Morning check-in", 48, 526),
    i("14 August            4 / 10              Added a sleep note", 48, 501),
    i("16 August            7 / 10              Noted an afternoon flare", 48, 476),
    i("18 August            5 / 10              Prepared appointment questions", 48, 451),
    i("Medication and everyday-care notes", 48, 399, 16),
    i("Example: Daily medication recorded as prescribed.", 48, 373),
    i("Example: GP review on 20 August at 10:30 am.", 48, 349),
    i("Questions for the next appointment", 48, 297, 16),
    i("- Which changes would be useful to keep recording?", 48, 270),
    i("- What should I bring to the next review?", 48, 246),
    "0.8 G 48 100 m 547 100 l S 0 G",
    i("This sample demonstrates a dated, printable summary. No personal data is included.", 48, 78, 9),
    i("WellNest / Illustrative report / Page 1 of 1", 48, 59, 9)
  ].join(`
`), p = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${d.length} >>
stream
${d}
endstream`
  ];
  let u = `%PDF-1.4
`;
  const f = [0];
  p.forEach((h, y) => {
    f.push(u.length), u += `${y + 1} 0 obj
${h}
endobj
`;
  });
  const g = u.length;
  return u += `xref
0 ${p.length + 1}
0000000000 65535 f 
`, f.slice(1).forEach((h) => {
    u += `${String(h).padStart(10, "0")} 00000 n 
`;
  }), u += `trailer
<< /Size ${p.length + 1} /Root 1 0 R >>
startxref
${g}
%%EOF`, new Blob([u], { type: "application/pdf" });
}
function L1({ onPreview: t }) {
  const a = eh(), [o, i] = A.useState("week"), [d, p] = A.useState("");
  return A.useEffect(() => {
    const u = URL.createObjectURL(D1(o));
    return p(u), () => URL.revokeObjectURL(u);
  }, [o]), /* @__PURE__ */ v.jsxs(
    Je.article,
    {
      ...a,
      "aria-labelledby": "records-card-title",
      className: "records-care-card relative isolate flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-ring/20 bg-card px-ds-md py-ds-lg shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_calc(-1*var(--ds-space-md))_color-mix(in_srgb,var(--secondary)_15%,transparent)] hover:border-ring/35 hover:shadow-[inset_0_1px_0_var(--card),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-within:border-ring/35 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-500 sm:p-ds-lg lg:p-ds-xl",
      children: [
        /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--primary)_38%,transparent),transparent_55%),linear-gradient(145deg,transparent_45%,color-mix(in_srgb,var(--muted)_40%,transparent))]" }),
        /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "records-care-light pointer-events-none absolute -inset-ds-md -z-10 bg-[radial-gradient(ellipse_at_85%_5%,color-mix(in_srgb,var(--primary)_20%,transparent),transparent_55%)] opacity-0" }),
        /* @__PURE__ */ v.jsx("div", { className: "flex items-center justify-end gap-ds-md", children: /* @__PURE__ */ v.jsx(y1, { "aria-hidden": "true", className: "size-6 text-ring", strokeWidth: 1.5 }) }),
        /* @__PURE__ */ v.jsxs("h3", { id: "records-card-title", className: "type-heading -mt-ds-sm max-w-lg text-balance text-[length:calc(var(--text-heading)*0.75)] text-foreground sm:text-heading sm:text-wrap", children: [
          "Your records,",
          /* @__PURE__ */ v.jsx("br", {}),
          "ready to share."
        ] }),
        /* @__PURE__ */ v.jsxs("ul", { "aria-label": "Report features", className: "mt-ds-md flex flex-wrap gap-x-ds-md gap-y-ds-sm sm:mt-ds-lg sm:gap-x-ds-lg", children: [
          /* @__PURE__ */ v.jsxs("li", { className: "type-caption flex items-center gap-ds-xs text-muted-foreground", children: [
            /* @__PURE__ */ v.jsx(Ut, { className: "size-4 text-ring", "aria-hidden": "true" }),
            "Dated PDFs"
          ] }),
          /* @__PURE__ */ v.jsxs("li", { className: "type-caption flex items-center gap-ds-xs text-muted-foreground", children: [
            /* @__PURE__ */ v.jsx(Ut, { className: "size-4 text-ring", "aria-hidden": "true" }),
            "Print or share"
          ] }),
          /* @__PURE__ */ v.jsxs("li", { className: "type-caption flex items-center gap-ds-xs text-muted-foreground", children: [
            /* @__PURE__ */ v.jsx(Ut, { className: "size-4 text-ring", "aria-hidden": "true" }),
            "Doctor-ready"
          ] })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "relative mt-ds-lg flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-ds-md self-center rounded-lg border border-ring/10 bg-background/70 p-ds-xs sm:mt-ds-xl sm:flex-row sm:gap-0 sm:p-ds-md xl:max-w-none xl:p-ds-lg", children: [
          /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-x-ds-xl bottom-ds-md top-ds-xl rotate-2 rounded-lg border border-ring/10 bg-muted/70" }),
          /* @__PURE__ */ v.jsxs("figure", { className: "relative w-full rounded-lg border border-ring/20 bg-card p-ds-md shadow-[0_var(--ds-space-md)_var(--ds-space-lg)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_14%,transparent)] sm:p-ds-lg motion-reduce:transform-none motion-reduce:transition-none", children: [
            /* @__PURE__ */ v.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm border-b border-border pb-ds-md sm:gap-ds-md", children: [
              /* @__PURE__ */ v.jsxs("p", { className: "type-caption flex items-center gap-ds-sm font-semibold text-foreground", children: [
                /* @__PURE__ */ v.jsx(Xg, { className: "size-5 text-ring", "aria-hidden": "true" }),
                "WELLNEST / SUMMARY"
              ] }),
              /* @__PURE__ */ v.jsx("span", { className: "type-caption rounded-full bg-background px-ds-sm py-ds-xs text-muted-foreground", children: "Example data" })
            ] }),
            /* @__PURE__ */ v.jsxs("div", { className: "mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm", children: [
              /* @__PURE__ */ v.jsxs("div", { children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label text-foreground", children: "Your symptom history" }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", "aria-live": "polite", children: o === "week" ? "12–18 August 2026" : "1–30 August 2026" })
              ] }),
              /* @__PURE__ */ v.jsxs("div", { role: "group", "aria-label": "Example report period", className: "inline-flex w-full rounded-full border border-border bg-background p-ds-xs sm:w-auto", children: [
                /* @__PURE__ */ v.jsx("button", { type: "button", "aria-pressed": o === "week", onClick: () => i("week"), className: "ds-button min-h-11 flex-1 px-ds-sm text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground sm:flex-none motion-reduce:transform-none motion-reduce:transition-none", children: "7 days" }),
                /* @__PURE__ */ v.jsx("button", { type: "button", "aria-pressed": o === "month", onClick: () => i("month"), className: "ds-button min-h-11 flex-1 px-ds-sm text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground sm:flex-none motion-reduce:transform-none motion-reduce:transition-none", children: "30 days" })
              ] })
            ] }),
            /* @__PURE__ */ v.jsxs("svg", { viewBox: "0 0 520 132", role: "img", "aria-label": o === "week" ? "Illustrative seven-day symptom levels on a scale from zero to ten" : "Illustrative thirty-day symptom levels on a scale from zero to ten", className: "mt-ds-lg h-24 w-full overflow-visible sm:h-32", children: [
              /* @__PURE__ */ v.jsx("defs", { children: /* @__PURE__ */ v.jsxs("linearGradient", { id: "records-chart-fill", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ v.jsx("stop", { offset: "0%", stopColor: "var(--ring)", stopOpacity: "0.17" }),
                /* @__PURE__ */ v.jsx("stop", { offset: "100%", stopColor: "var(--ring)", stopOpacity: "0" })
              ] }) }),
              /* @__PURE__ */ v.jsx("path", { d: "M0 12H520 M0 52H520 M0 92H520 M0 132H520", fill: "none", stroke: "var(--border)", strokeDasharray: "3 6" }),
              /* @__PURE__ */ v.jsx("path", { d: o === "week" ? "M0 65 C32 65 45 25 86 25 S135 90 173 90 S220 42 260 42 S304 12 346 12 S397 70 433 70 S490 47 520 47 V132 H0Z" : "M0 92 C25 92 32 42 65 42 S100 65 130 65 S170 16 205 16 S245 77 280 77 S320 40 355 40 S400 93 435 93 S490 62 520 62 V132 H0Z", fill: "url(#records-chart-fill)" }),
              /* @__PURE__ */ v.jsx("path", { d: o === "week" ? "M0 65 C32 65 45 25 86 25 S135 90 173 90 S220 42 260 42 S304 12 346 12 S397 70 433 70 S490 47 520 47" : "M0 92 C25 92 32 42 65 42 S100 65 130 65 S170 16 205 16 S245 77 280 77 S320 40 355 40 S400 93 435 93 S490 62 520 62", fill: "none", stroke: "var(--ring)", strokeWidth: "3", strokeLinecap: "round" }),
              /* @__PURE__ */ v.jsx("circle", { cx: o === "week" ? 346 : 205, cy: o === "week" ? 12 : 16, r: "11", fill: "var(--primary)" }),
              /* @__PURE__ */ v.jsx("circle", { cx: o === "week" ? 346 : 205, cy: o === "week" ? 12 : 16, r: "4", fill: "var(--secondary)" })
            ] }),
            /* @__PURE__ */ v.jsxs("figcaption", { className: "type-caption mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm border-t border-border pt-ds-md text-muted-foreground", children: [
              /* @__PURE__ */ v.jsx("span", { children: "Daily notes, brought together." }),
              /* @__PURE__ */ v.jsxs("span", { className: "flex items-center gap-ds-xs font-semibold text-ring", children: [
                /* @__PURE__ */ v.jsx(qg, { className: "size-4", "aria-hidden": "true" }),
                "Dated report"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ v.jsxs("p", { className: "type-caption relative flex items-center gap-ds-sm self-end rounded-full border border-primary bg-primary px-ds-md py-ds-sm font-semibold text-primary-foreground shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_15%,transparent)] sm:absolute sm:-right-px sm:bottom-ds-xl sm:rounded-r-none", children: [
            /* @__PURE__ */ v.jsx(Ut, { className: "size-4", "aria-hidden": "true" }),
            "Appointment ready"
          ] })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "mt-ds-lg grid grid-cols-[minmax(0,1fr)_auto] items-center justify-between gap-ds-sm border-t border-ring/15 pt-ds-lg sm:flex sm:flex-wrap sm:gap-ds-md", children: [
          /* @__PURE__ */ v.jsxs("a", { href: d || void 0, target: "_blank", rel: "noopener noreferrer", className: "records-care-action ds-button ds-button-primary group min-h-11 min-w-0 gap-ds-sm whitespace-normal border-ring/25 bg-gradient-to-b from-primary to-primary/80 px-ds-sm shadow-[inset_0_1px_0_color-mix(in_srgb,var(--card)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--ring)_12%,transparent)] hover:border-ring/45 hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--card)_75%,transparent),0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--ring)_20%,transparent)] sm:px-ds-lg motion-reduce:transform-none motion-reduce:transition-none", children: [
            "View a sample report (PDF)",
            /* @__PURE__ */ v.jsx(Fd, { className: "records-care-action-arrow size-4 shrink-0", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ v.jsx("a", { href: d || void 0, download: "wellnest-example-report.pdf", "aria-label": "Download the example health report as a PDF", title: "Download sample PDF", className: "records-care-action ds-button ds-button-secondary size-11 border-ring/25 bg-card p-ds-sm text-ring shadow-[inset_0_1px_0_var(--card)] hover:border-ring/50 hover:bg-background hover:text-foreground motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ v.jsx(u1, { className: "size-4", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ v.jsxs("details", { className: "group mt-ds-md", children: [
          /* @__PURE__ */ v.jsxs("summary", { className: "type-label -mx-ds-sm flex min-h-11 cursor-pointer list-none items-center justify-between gap-ds-sm rounded-md px-ds-sm text-muted-foreground outline-offset-4 hover:bg-ring/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden", children: [
            "What’s included",
            /* @__PURE__ */ v.jsx(ad, { className: "size-4 transition-transform group-open:rotate-45 motion-reduce:transition-none", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ v.jsx("p", { className: "type-body border-t border-border pt-ds-md text-muted-foreground", children: "Turn your daily notes into clear, dated reports. Walk into your next appointment feeling prepared, not put on the spot. Bring together symptom history, medication notes and questions for your care team." })
        ] })
      ]
    }
  );
}
function V1({ onPreview: t }) {
  const a = eh(), [o, i] = A.useState("medications"), [d, p] = A.useState(!1), u = Id(), [f, g] = A.useState(!1), [h, y] = A.useState(!1);
  A.useEffect(() => {
    if (u || f || h) return;
    const x = window.setTimeout(() => {
      document.visibilityState === "visible" && i((C) => C === "medications" ? "appointments" : C === "appointments" ? "costs" : "medications");
    }, 5e3);
    return () => window.clearTimeout(x);
  }, [o, u, f, h]);
  const w = (x) => {
    var M;
    const C = ["medications", "appointments", "costs"], P = C.indexOf(o);
    let z = P;
    if (x.key === "ArrowRight") z = (P + 1) % C.length;
    else if (x.key === "ArrowLeft") z = (P + C.length - 1) % C.length;
    else if (x.key === "Home") z = 0;
    else if (x.key === "End") z = C.length - 1;
    else return;
    x.preventDefault(), i(C[z]), (M = x.currentTarget.querySelectorAll('[role="tab"]')[z]) == null || M.focus();
  };
  return /* @__PURE__ */ v.jsxs(
    Je.article,
    {
      ...a,
      onPointerEnter: (x) => {
        x.pointerType !== "touch" && g(!0);
      },
      onPointerLeave: () => g(!1),
      onFocusCapture: () => y(!0),
      onBlurCapture: (x) => {
        x.currentTarget.contains(x.relatedTarget) || y(!1);
      },
      "aria-labelledby": "care-card-title",
      className: "records-care-card relative isolate flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-ring bg-secondary px-ds-md py-ds-lg text-secondary-foreground shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_calc(-1*var(--ds-space-md))_color-mix(in_srgb,var(--secondary)_24%,transparent)] hover:border-primary/40 hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--primary)_12%,transparent),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_32%,transparent)] focus-within:border-primary/40 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-500 sm:p-ds-lg lg:p-ds-xl",
      children: [
        /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_65%),radial-gradient(ellipse_at_0%_100%,color-mix(in_srgb,var(--primary)_9%,transparent),transparent_60%)]" }),
        /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "records-care-light pointer-events-none absolute -inset-ds-md -z-10 bg-[radial-gradient(ellipse_at_85%_5%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_60%)] opacity-0" }),
        /* @__PURE__ */ v.jsx("div", { className: "flex items-center justify-end gap-ds-md", children: /* @__PURE__ */ v.jsx("span", { className: "flex size-6 items-center justify-center rounded-full border border-primary/40", children: /* @__PURE__ */ v.jsx(ad, { className: "size-4 text-primary", "aria-hidden": "true" }) }) }),
        /* @__PURE__ */ v.jsxs("h3", { id: "care-card-title", className: "type-heading -mt-ds-sm max-w-xl text-balance text-[length:calc(var(--text-heading)*0.75)] text-secondary-foreground sm:text-heading sm:text-wrap", children: [
          "Medications, appointments and ",
          /* @__PURE__ */ v.jsx("span", { className: "text-primary", children: "health costs." })
        ] }),
        /* @__PURE__ */ v.jsxs("ul", { "aria-label": "Everyday care features", className: "mt-ds-md flex flex-wrap gap-x-ds-md gap-y-ds-sm sm:mt-ds-lg sm:gap-x-ds-lg", children: [
          /* @__PURE__ */ v.jsx("li", { className: "type-caption text-secondary-foreground/75", children: "Daily routines" }),
          /* @__PURE__ */ v.jsx("li", { className: "type-caption border-l border-secondary-foreground/25 pl-ds-md text-secondary-foreground/75 sm:pl-ds-lg", children: "eScripts & refills" }),
          /* @__PURE__ */ v.jsx("li", { className: "type-caption border-l border-secondary-foreground/25 pl-ds-md text-secondary-foreground/75 sm:pl-ds-lg", children: "Exercise log" })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "ds-tabs mt-ds-lg w-full max-w-3xl flex-1 gap-0 self-center rounded-lg border border-secondary-foreground/15 bg-secondary/40 p-ds-sm text-secondary-foreground sm:mt-ds-xl sm:p-ds-md xl:max-w-none xl:p-ds-lg", children: [
          /* @__PURE__ */ v.jsxs("div", { className: "mb-ds-lg flex flex-wrap items-center justify-between gap-ds-sm", children: [
            /* @__PURE__ */ v.jsx("p", { className: "type-label text-secondary-foreground", children: "Your day, at a glance." }),
            /* @__PURE__ */ v.jsx("span", { className: "type-caption text-secondary-foreground/60", children: "Interactive example" })
          ] }),
          /* @__PURE__ */ v.jsxs("div", { role: "tablist", "aria-label": "Explore everyday care", onKeyDown: w, className: "ds-tab-list mb-ds-lg flex gap-ds-xs overflow-x-auto rounded-full border border-secondary-foreground/15 bg-secondary p-ds-xs sm:grid sm:grid-cols-3 sm:overflow-visible", children: [
            /* @__PURE__ */ v.jsx("button", { id: "care-medications-tab", type: "button", role: "tab", tabIndex: o === "medications" ? 0 : -1, "aria-selected": o === "medications", "aria-controls": "care-medications-panel", onClick: () => i("medications"), className: "ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label", children: "Medications" }),
            /* @__PURE__ */ v.jsx("button", { id: "care-appointments-tab", type: "button", role: "tab", tabIndex: o === "appointments" ? 0 : -1, "aria-selected": o === "appointments", "aria-controls": "care-appointments-panel", onClick: () => i("appointments"), className: "ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label", children: "Appointments" }),
            /* @__PURE__ */ v.jsx("button", { id: "care-costs-tab", type: "button", role: "tab", tabIndex: o === "costs" ? 0 : -1, "aria-selected": o === "costs", "aria-controls": "care-costs-panel", onClick: () => i("costs"), className: "ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label", children: "Health costs" })
          ] }),
          /* @__PURE__ */ v.jsxs("div", { id: "care-medications-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-medications-tab", hidden: o !== "medications", className: "ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", children: [
            /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ v.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring", children: /* @__PURE__ */ v.jsx(td, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ v.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label", children: "Daily medication" }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", children: "As prescribed · 8:00 am" })
              ] }),
              /* @__PURE__ */ v.jsx("button", { type: "button", "aria-label": d ? "Reset the example medication entry" : "Mark the example medication as taken", "aria-pressed": d, onClick: () => p(!d), className: "ds-button size-11 shrink-0 rounded-full border border-input bg-background p-ds-sm text-muted-foreground hover:bg-primary aria-pressed:border-success aria-pressed:bg-success aria-pressed:text-success-foreground motion-reduce:transition-none", children: d ? /* @__PURE__ */ v.jsx(Ut, { className: "size-5", "aria-hidden": "true" }) : /* @__PURE__ */ v.jsx(ad, { className: "size-5", "aria-hidden": "true" }) })
            ] }),
            /* @__PURE__ */ v.jsxs("div", { className: "mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ v.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary", children: /* @__PURE__ */ v.jsx(_1, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ v.jsxs("div", { children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label text-secondary-foreground", children: "eScripts & refills" }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "QR codes and refill notes, together." })
              ] })
            ] }),
            /* @__PURE__ */ v.jsxs("p", { "aria-live": "polite", className: "type-caption mt-ds-md flex items-center gap-ds-sm text-primary", children: [
              /* @__PURE__ */ v.jsx(Ut, { className: "size-4", "aria-hidden": "true" }),
              d ? "Example dose recorded. Nothing is stored." : "Try marking the example dose as taken."
            ] })
          ] }),
          /* @__PURE__ */ v.jsxs("div", { id: "care-appointments-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-appointments-tab", hidden: o !== "appointments", className: "ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", children: [
            /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ v.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring", children: /* @__PURE__ */ v.jsx(rd, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ v.jsxs("div", { children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label", children: "GP review" }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", children: "20 Aug · 10:30 am" })
              ] }),
              /* @__PURE__ */ v.jsx(h1, { className: "ml-auto size-5 shrink-0 text-ring", "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ v.jsxs("div", { className: "mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ v.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary", children: /* @__PURE__ */ v.jsx(qg, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ v.jsxs("div", { children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label text-secondary-foreground", children: "Ready for your visit" }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "Symptom notes and questions to bring." })
              ] })
            ] }),
            /* @__PURE__ */ v.jsxs("p", { className: "type-caption mt-ds-md flex items-center gap-ds-sm text-primary", children: [
              /* @__PURE__ */ v.jsx(rd, { className: "size-4", "aria-hidden": "true" }),
              "A little less to keep in your head."
            ] })
          ] }),
          /* @__PURE__ */ v.jsxs("div", { id: "care-costs-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-costs-tab", hidden: o !== "costs", className: "ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", children: [
            /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ v.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring", children: /* @__PURE__ */ v.jsx(nd, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ v.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label", children: "Appointment expense" }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", children: "20 Aug · Example entry" })
              ] }),
              /* @__PURE__ */ v.jsx("span", { className: "type-label", children: "$45.00" })
            ] }),
            /* @__PURE__ */ v.jsxs("div", { className: "mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ v.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary", children: /* @__PURE__ */ v.jsx(td, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ v.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ v.jsx("p", { className: "type-label text-secondary-foreground", children: "Pharmacy expense" }),
                /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "18 Aug · Example entry" })
              ] }),
              /* @__PURE__ */ v.jsx("span", { className: "type-label text-secondary-foreground", children: "$12.50" })
            ] }),
            /* @__PURE__ */ v.jsxs("p", { className: "type-caption mt-ds-md flex items-center gap-ds-sm text-primary", children: [
              /* @__PURE__ */ v.jsx(nd, { className: "size-4", "aria-hidden": "true" }),
              "Example total: $57.50 AUD"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ v.jsxs("button", { type: "button", onClick: t, className: "records-care-action ds-button group mt-ds-lg flex min-h-11 w-full items-center justify-between gap-ds-md whitespace-normal rounded-none border-0 border-t border-secondary-foreground/15 p-0 pt-ds-lg text-left text-secondary-foreground/85 hover:border-primary/40 hover:text-primary focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none", children: [
          /* @__PURE__ */ v.jsx("span", { className: "type-label", children: "The everyday, a little more organised." }),
          /* @__PURE__ */ v.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/45 bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-[inset_0_1px_0_color-mix(in_srgb,var(--primary)_18%,transparent)] group-hover:border-primary/75 group-hover:bg-primary group-hover:text-primary-foreground", children: /* @__PURE__ */ v.jsx(Fd, { className: "records-care-action-arrow size-5", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ v.jsxs("details", { className: "group mt-ds-md", children: [
          /* @__PURE__ */ v.jsxs("summary", { className: "type-label -mx-ds-sm flex min-h-11 cursor-pointer list-none items-center justify-between gap-ds-sm rounded-md px-ds-sm text-secondary-foreground/70 outline-offset-4 hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden", children: [
            "What’s included",
            /* @__PURE__ */ v.jsx(Qg, { className: "size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ v.jsxs("ul", { className: "space-y-ds-sm border-t border-secondary-foreground/15 pt-ds-md", children: [
            /* @__PURE__ */ v.jsx("li", { className: "type-body text-secondary-foreground/75", children: "Medications — doses, times and side effects." }),
            /* @__PURE__ */ v.jsx("li", { className: "type-body text-secondary-foreground/75", children: "Pharmacy — refills and eScript QR codes." }),
            /* @__PURE__ */ v.jsx("li", { className: "type-body text-secondary-foreground/75", children: "Everyday care — appointments, exercise and expenses." })
          ] })
        ] }),
        /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/50", children: "Example data only. No personal health information." })
      ]
    }
  );
}
const Rr = typeof location < "u" && location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", tr = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: x1,
    className: "tour-dashboard",
    description: "Your health records, together in one overview.",
    src: Rr + "/landing/product-tour/dashboard.webp"
  },
  {
    id: "chronic-pain",
    label: "Chronic Pain",
    icon: w1,
    className: "tour-chronic-pain",
    description: "Pain entries, flares and the details you want to remember.",
    src: Rr + "/landing/product-tour/chronic-pain.webp"
  },
  {
    id: "asthma",
    label: "Asthma",
    icon: C1,
    className: "tour-asthma",
    description: "Keep peak flow readings and asthma notes in one place.",
    src: Rr + "/landing/product-tour/asthma.webp"
  },
  {
    id: "epilepsy",
    label: "Epilepsy",
    icon: E1,
    className: "tour-epilepsy",
    description: "Seizure events, warning signs, duration and recovery.",
    src: Rr + "/landing/product-tour/epilepsy.webp"
  },
  {
    id: "medications",
    label: "Medications",
    icon: td,
    className: "tour-medications",
    description: "A clearer view of medications, schedules and dose records.",
    src: Rr + "/landing/product-tour/medications.webp"
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: rd,
    className: "tour-appointments",
    description: "Keep appointments and the notes that go with them together.",
    src: Rr + "/landing/product-tour/appointments.webp"
  },
  {
    id: "care-circle",
    label: "Care Circle",
    icon: S1,
    className: "tour-care-circle",
    description: "Keep the people involved in your care close at hand.",
    src: Rr + "/landing/product-tour/care-circle.webp"
  },
  {
    id: "exercises",
    label: "Exercises",
    icon: v1,
    className: "tour-exercises",
    description: "A place for your exercise routines and activity records.",
    src: Rr + "/landing/product-tour/exercises.webp"
  },
  {
    id: "reflection",
    label: "Reflection",
    icon: m1,
    className: "tour-reflection",
    description: "Make space for personal reflections and everyday observations.",
    src: Rr + "/landing/product-tour/reflection.webp"
  },
  {
    id: "expenses",
    label: "Expenses",
    icon: nd,
    className: "tour-expenses",
    description: "Keep health-related expenses organised in one place.",
    src: Rr + "/landing/product-tour/expenses.webp"
  },
  {
    id: "emergency-plan",
    label: "Emergency Plan",
    icon: k1,
    className: "tour-emergency-plan",
    description: "Keep important care instructions and emergency details together.",
    src: Rr + "/landing/product-tour/emergency-plan.webp"
  }
];
function rh({ initialSlide: t = 0, onExpand: a, onClose: o }) {
  const i = A.useId(), d = A.useRef(null), p = A.useRef(null), u = A.useRef([]), f = A.useRef(null), g = A.useRef(1e4), [h, y] = A.useState(t), [w, x] = A.useState(() => !(typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)), [C, P] = A.useState(!1), [z, M] = A.useState(!1), [L, K] = A.useState(!1), [U, $] = A.useState(!0), [X, ne] = A.useState(!1), [J, V] = A.useState(!1), [Y, B] = A.useState({}), ue = tr[h], ie = ue.icon, pe = w && C && !z && !L && U && !J;
  A.useEffect(() => {
    const N = window.matchMedia("(max-width: 1023px)"), D = window.matchMedia("(prefers-reduced-motion: reduce)"), k = () => ne(N.matches), R = () => {
      V(D.matches), D.matches && x(!1);
    }, se = () => $(document.visibilityState === "visible");
    k(), R(), se(), document.addEventListener("visibilitychange", se), N.addEventListener("change", k), D.addEventListener("change", R);
    const de = new IntersectionObserver(([fe]) => P(fe.isIntersecting), { threshold: 0.25 });
    return d.current && de.observe(d.current), () => {
      N.removeEventListener("change", k), D.removeEventListener("change", R), document.removeEventListener("visibilitychange", se), de.disconnect();
    };
  }, []), A.useEffect(() => {
    g.current = 1e4;
  }, [h, w]), A.useEffect(() => {
    if (!pe) return;
    const N = performance.now(), D = window.setTimeout(() => {
      y((k) => (k + 1) % tr.length);
    }, g.current);
    return () => {
      window.clearTimeout(D), g.current = Math.max(0, g.current - (performance.now() - N));
    };
  }, [h, w, pe]), A.useEffect(() => {
    const N = p.current, D = u.current[h];
    X && N && D && N.scrollTo({ left: D.offsetLeft - N.offsetLeft - (N.clientWidth - D.clientWidth) / 2, behavior: J ? "instant" : "smooth" });
  }, [h, X, J]);
  const oe = (N) => {
    y((N + tr.length) % tr.length), x(!1);
  }, Pe = (N) => {
    if (N.touches.length !== 1) {
      f.current = null;
      return;
    }
    const D = N.touches[0];
    f.current = { x: D.clientX, y: D.clientY, time: performance.now() };
  }, ce = (N) => {
    const D = f.current;
    if (!D) return;
    if (N.touches.length !== 1) {
      f.current = null;
      return;
    }
    const k = N.touches[0], R = Math.abs(k.clientX - D.x), se = Math.abs(k.clientY - D.y);
    se > 12 && se > R && (f.current = null);
  }, be = (N) => {
    const D = f.current;
    if (f.current = null, !D || N.touches.length || !N.changedTouches.length) return;
    const k = N.changedTouches[0], R = k.clientX - D.x, se = k.clientY - D.y, de = Math.max(1, performance.now() - D.time), fe = Math.abs(R), ge = Math.min(64, N.currentTarget.clientWidth * 0.16);
    fe > Math.abs(se) * 1.4 && (fe > ge || fe > 28 && fe / de > 0.4) && oe(h + (R < 0 ? 1 : -1));
  }, W = (N, D) => {
    var R;
    let k = D;
    if (N.key === "ArrowDown" || N.key === "ArrowRight") k = (D + 1) % tr.length;
    else if (N.key === "ArrowUp" || N.key === "ArrowLeft") k = (D - 1 + tr.length) % tr.length;
    else if (N.key === "Home") k = 0;
    else if (N.key === "End") k = tr.length - 1;
    else return;
    N.preventDefault(), oe(k), (R = u.current[k]) == null || R.focus({ preventScroll: !0 });
  };
  return /* @__PURE__ */ v.jsxs("section", { ref: d, "aria-labelledby": `${i}-title`, "data-expanded": !!o, className: "relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-xl border border-ring/15 bg-card shadow-[0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_3%,transparent),0_var(--ds-space-xl)_var(--ds-space-3xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_17%,transparent)] data-[expanded=true]:max-w-none", children: [
    /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_90%_0%,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_65%)]" }),
    /* @__PURE__ */ v.jsxs("header", { className: "flex flex-col items-start justify-between gap-ds-md p-ds-md sm:flex-row sm:flex-wrap sm:items-center lg:gap-ds-lg lg:p-ds-lg", children: [
      /* @__PURE__ */ v.jsxs("div", { children: [
        /* @__PURE__ */ v.jsxs("p", { className: "type-caption mb-ds-sm flex items-center gap-ds-sm font-semibold uppercase text-muted-foreground", children: [
          /* @__PURE__ */ v.jsx("span", { "aria-hidden": "true", className: "size-1.5 rounded-full bg-ring" }),
          "Product tour"
        ] }),
        /* @__PURE__ */ v.jsx("h2", { id: `${i}-title`, className: "type-heading text-pretty text-foreground", children: "Take a look inside." }),
        /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-sm text-muted-foreground", children: "Explore WellNest at your own pace." })
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "flex w-full items-center justify-between gap-ds-sm sm:w-auto sm:justify-start", children: [
        /* @__PURE__ */ v.jsx("button", { type: "button", onClick: () => oe(h - 1), "aria-label": "Previous screenshot", className: "ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ v.jsx(p1, { className: "size-4", "aria-hidden": "true" }) }),
        /* @__PURE__ */ v.jsx("output", { "aria-label": "Current slide", "aria-live": w ? "off" : "polite", className: "type-caption min-w-16 text-center tabular-nums text-muted-foreground", children: `${String(h + 1).padStart(2, "0")} / ${tr.length}` }),
        /* @__PURE__ */ v.jsx("button", { type: "button", onClick: () => oe(h + 1), "aria-label": "Next screenshot", className: "ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ v.jsx(f1, { className: "size-4", "aria-hidden": "true" }) }),
        o && /* @__PURE__ */ v.jsx("button", { type: "button", autoFocus: !0, onClick: o, "aria-label": "Close product tour", className: "ds-button ds-button-secondary ml-ds-sm size-11 border-border bg-background p-ds-sm text-foreground hover:bg-muted motion-reduce:transition-none", children: /* @__PURE__ */ v.jsx(T1, { className: "size-5", "aria-hidden": "true" }) })
      ] })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "ds-tabs grid gap-0 lg:grid-cols-[224px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]", children: [
      /* @__PURE__ */ v.jsxs("aside", { className: "flex min-w-0 flex-col px-ds-md pb-ds-sm md:px-ds-lg md:pb-ds-md lg:pb-ds-xl", children: [
        /* @__PURE__ */ v.jsx("p", { className: "type-caption mb-ds-sm hidden px-ds-sm font-semibold uppercase text-muted-foreground lg:block", children: "Explore" }),
        /* @__PURE__ */ v.jsx("div", { ref: p, role: "tablist", "aria-label": "WellNest product screens", "aria-orientation": X ? "horizontal" : "vertical", className: "ds-tab-list relative snap-x snap-proximity scroll-px-ds-xs flex-row gap-ds-xs overflow-x-auto overscroll-x-contain border-0 p-ds-xs [scrollbar-width:none] lg:snap-none lg:flex-col lg:overflow-x-visible lg:p-0", children: tr.map((N, D) => {
          const k = N.icon;
          return /* @__PURE__ */ v.jsxs("button", { ref: (R) => {
            u.current[D] = R;
          }, id: `${i}-tab-${N.id}`, role: "tab", type: "button", "aria-selected": h === D, "aria-controls": `${i}-panel`, tabIndex: h === D ? 0 : -1, onClick: () => oe(D), onKeyDown: (R) => W(R, D), className: `ds-tab group relative flex min-h-11 shrink-0 snap-center items-center gap-ds-sm whitespace-nowrap rounded-md border-0 bg-transparent px-ds-md py-ds-sm text-left text-muted-foreground shadow-none transition-[background-color,color,box-shadow] duration-300 hover:bg-background hover:text-foreground hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ring)_12%,transparent)] active:bg-muted aria-selected:bg-secondary aria-selected:bg-[linear-gradient(115deg,color-mix(in_srgb,var(--ring)_40%,var(--secondary)),var(--secondary))] aria-selected:text-secondary-foreground aria-selected:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--primary)_20%,transparent),0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_12%,transparent)] focus-visible:outline-ring lg:gap-ds-md motion-reduce:transition-none ${N.className}`, children: [
            /* @__PURE__ */ v.jsx(k, { className: "size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-ring group-aria-selected:text-primary motion-reduce:transition-none", strokeWidth: 1.6, "aria-hidden": "true" }),
            /* @__PURE__ */ v.jsx("span", { className: "type-label font-medium group-aria-selected:font-semibold", children: N.label }),
            /* @__PURE__ */ v.jsx(g1, { className: "ml-auto hidden size-3.5 shrink-0 text-primary opacity-0 transition-opacity duration-300 group-aria-selected:opacity-100 lg:block motion-reduce:transition-none", "aria-hidden": "true" })
          ] }, N.id);
        }) }),
        /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-auto hidden px-ds-sm pt-ds-xl text-muted-foreground/75 lg:block", children: "No sign-up needed." })
      ] }),
      /* @__PURE__ */ v.jsx("div", { className: "min-w-0 px-ds-sm pb-ds-sm md:px-ds-md md:pb-ds-md lg:pl-0", children: /* @__PURE__ */ v.jsxs("section", { id: `${i}-panel`, role: "tabpanel", "aria-labelledby": `${i}-tab-${ue.id}`, tabIndex: 0, onFocusCapture: () => K(!0), onBlurCapture: (N) => {
        N.currentTarget.contains(N.relatedTarget) || K(!1);
      }, onKeyDown: (N) => {
        N.target === N.currentTarget && (N.key === "ArrowRight" || N.key === "ArrowLeft") && (N.preventDefault(), oe(h + (N.key === "ArrowRight" ? 1 : -1)));
      }, className: "ds-tab-panel relative isolate overflow-hidden rounded-lg border border-secondary-foreground/10 bg-secondary p-ds-sm text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-ds-md", children: [
        /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_70%)]" }),
        /* @__PURE__ */ v.jsxs("div", { onPointerEnter: (N) => {
          N.pointerType === "mouse" && M(!0);
        }, onPointerLeave: (N) => {
          N.pointerType === "mouse" && M(!1);
        }, onTouchStart: Pe, onTouchMove: ce, onTouchEnd: be, onTouchCancel: () => {
          f.current = null;
        }, className: "relative isolate aspect-[4/3] w-full touch-pan-y touch-pinch-zoom select-none overflow-hidden rounded-md border border-secondary-foreground/10 bg-secondary shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_color-mix(in_srgb,var(--secondary)_65%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_4%,transparent)] sm:aspect-[3/2] lg:aspect-[16/10]", children: [
          tr.map((N, D) => {
            const k = D === h, R = Y[N.id], se = k || D === (h + 1) % tr.length || !!R;
            return /* @__PURE__ */ v.jsxs("figure", { "aria-hidden": !k, "data-active": k, className: `pointer-events-none absolute inset-0 m-0 opacity-0 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[active=true]:z-10 data-[active=true]:opacity-100 sm:duration-700 sm:motion-safe:translate-y-ds-xs sm:motion-safe:scale-[1.018] sm:motion-safe:blur-[1px] sm:motion-safe:data-[active=true]:translate-y-0 sm:motion-safe:data-[active=true]:scale-100 sm:motion-safe:data-[active=true]:blur-none motion-reduce:transition-none lg:duration-1000 ${N.className}-preview`, children: [
              k && R !== "loaded" && /* @__PURE__ */ v.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center p-ds-lg", children: /* @__PURE__ */ v.jsx("p", { role: "status", className: "type-caption text-center text-secondary-foreground/75", children: R === "error" ? "Screenshot unavailable. Please try again later." : "Loading screenshot…" }) }),
              se && N.src && R !== "error" && /* @__PURE__ */ v.jsx("img", { src: N.src, alt: `WellNest ${N.label} screenshot`, width: 1600, height: 1e3, decoding: "async", loading: k ? "eager" : "lazy", "data-loaded": R === "loaded", onLoad: () => B((de) => ({ ...de, [N.id]: "loaded" })), onError: (de) => {
                de.currentTarget.hidden = !0, B((fe) => ({ ...fe, [N.id]: "error" }));
              }, className: "absolute inset-0 h-full w-full object-contain object-center opacity-0 transition-opacity duration-300 ease-out data-[loaded=true]:opacity-100 sm:duration-700 motion-reduce:transition-none lg:object-top" })
            ] }, N.id);
          }),
          /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-inset ring-secondary-foreground/5" })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col items-start justify-between gap-ds-sm px-ds-sm pb-ds-xs pt-ds-md sm:flex-row sm:items-center sm:gap-ds-md md:px-0 lg:flex-wrap", children: [
          /* @__PURE__ */ v.jsxs("div", { "aria-live": w ? "off" : "polite", "aria-atomic": "true", className: "min-w-0", children: [
            /* @__PURE__ */ v.jsxs("h3", { className: "type-body flex items-center gap-ds-sm font-semibold text-secondary-foreground", children: [
              /* @__PURE__ */ v.jsx(ie, { className: "size-4 text-primary", strokeWidth: 1.6, "aria-hidden": "true" }),
              ue.label
            ] }),
            /* @__PURE__ */ v.jsx("p", { className: "type-caption mt-ds-xs min-h-[3lh] max-w-lg text-pretty text-secondary-foreground/75 sm:min-h-0", children: ue.description })
          ] }),
          a && /* @__PURE__ */ v.jsxs("button", { type: "button", onClick: () => {
            x(!1), a(h);
          }, className: "ds-button ds-button-secondary min-h-11 w-full shrink-0 gap-ds-sm border-secondary-foreground/20 px-ds-md text-secondary-foreground hover:border-primary/40 hover:bg-secondary-foreground/10 hover:text-secondary-foreground focus-visible:outline-primary sm:w-auto motion-reduce:transform-none motion-reduce:transition-none", children: [
            "Expand view",
            /* @__PURE__ */ v.jsx(b1, { className: "size-3.5", "aria-hidden": "true" })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ v.jsxs("footer", { className: "grid grid-cols-[minmax(0,1fr)_auto] items-center justify-between gap-ds-sm border-t border-border/75 px-ds-md py-ds-sm sm:flex sm:flex-wrap sm:gap-ds-md lg:px-ds-lg", children: [
      /* @__PURE__ */ v.jsx("p", { className: "type-caption text-muted-foreground", children: "Provided screenshots · Non-interactive previews" }),
      /* @__PURE__ */ v.jsx("div", { role: "progressbar", "aria-label": "Product tour slide progress", "aria-valuemin": 1, "aria-valuemax": tr.length, "aria-valuenow": h + 1, "aria-valuetext": `${h + 1} of ${tr.length}: ${ue.label}`, className: "order-last col-span-2 flex w-full items-center gap-ds-xs pb-ds-xs sm:order-none sm:max-w-xs sm:flex-1 sm:pb-0", children: tr.map((N, D) => /* @__PURE__ */ v.jsx("span", { "data-complete": D < h, className: `relative h-0.5 min-w-0 flex-1 overflow-hidden rounded-full bg-border transition-colors duration-300 data-[complete=true]:bg-ring/35 motion-reduce:transition-none ${N.className}-progress`, children: D === h && /* @__PURE__ */ v.jsx("span", { "data-playing": w, "data-running": pe, className: "wellnest-tour-progress-fill pointer-events-none absolute inset-0 origin-left rounded-full bg-ring" }, `${h}-${w}`) }, N.id)) }),
      /* @__PURE__ */ v.jsxs("button", { type: "button", disabled: J, "aria-pressed": w, onClick: () => x((N) => !N), className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-muted-foreground hover:text-foreground aria-pressed:text-foreground motion-reduce:transition-none", children: [
        w ? /* @__PURE__ */ v.jsx(Zg, { className: "size-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ v.jsx(Jg, { className: "size-3.5", "aria-hidden": "true" }),
        J ? "Manual tour" : w ? "Pause tour" : "Play tour"
      ] })
    ] })
  ] });
}
function I1({ onClose: t, initialSlide: a = 0 }) {
  const o = A.useRef(null);
  return A.useEffect(() => {
    var p, u;
    const i = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    (p = o.current) != null && p.open || (u = o.current) == null || u.showModal();
    const d = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = d, i == null || i.focus({ preventScroll: !0 });
    };
  }, []), /* @__PURE__ */ v.jsx(
    "dialog",
    {
      ref: o,
      "aria-label": "WellNest product tour",
      onClose: t,
      onCancel: (i) => {
        i.preventDefault(), t();
      },
      onClick: (i) => {
        i.target === i.currentTarget && t();
      },
      className: "fixed inset-0 m-auto max-h-[94dvh] w-[96%] max-w-[1600px] overflow-y-auto rounded-xl border-0 bg-card p-0 font-body text-foreground shadow-2xl backdrop:bg-secondary/75 backdrop:backdrop-blur-md",
      children: /* @__PURE__ */ v.jsx(rh, { initialSlide: a, onClose: t })
    }
  );
}
function F1() {
  const [t, a] = A.useState(null);
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx(rh, { onExpand: a }),
    t !== null && /* @__PURE__ */ v.jsx(I1, { initialSlide: t, onClose: () => a(null) })
  ] });
}
const O1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-xl:36rem;--container-3xl:48rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.-inset-ds-md{inset:calc(var(--ds-space-md) * -1)}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.inset-x-ds-xl{inset-inline:var(--ds-space-xl)}.top-0{top:0}.top-ds-xl{top:var(--ds-space-xl)}.right-ds-xl{right:var(--ds-space-xl)}.bottom-ds-md{bottom:var(--ds-space-md)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.-mx-ds-sm{margin-inline:calc(var(--ds-space-sm) * -1)}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.-mt-ds-sm{margin-top:calc(var(--ds-space-sm) * -1)}.mt-auto{margin-top:auto}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-lg{margin-bottom:var(--ds-space-lg)}.mb-ds-md{margin-bottom:var(--ds-space-md)}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-24{height:calc(var(--spacing) * 24)}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-52{min-height:calc(var(--spacing) * 52)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-3xl{max-width:var(--container-3xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-2{rotate:2deg}.cursor-crosshair{cursor:crosshair}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.list-none{list-style-type:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}:where(.space-y-ds-sm>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--ds-space-sm) * var(--tw-space-y-reverse));margin-block-end:calc(var(--ds-space-sm) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-ds-md{column-gap:var(--ds-space-md)}.gap-y-ds-sm{row-gap:var(--ds-space-sm)}.self-center{align-self:center}.self-end{align-self:flex-end}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-none{border-radius:0}.rounded-sm{border-radius:.375rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-card\\/25{border-color:var(--card)}@supports (color:color-mix(in lab,red,red)){.border-card\\/25{border-color:color-mix(in oklab,var(--card) 25%,transparent)}}.border-input{border-color:var(--input)}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-primary\\/40{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/40{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.border-primary\\/45{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/45{border-color:color-mix(in oklab,var(--primary) 45%,transparent)}}.border-ring,.border-ring\\/10{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/10{border-color:color-mix(in oklab,var(--ring) 10%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-ring\\/20{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/20{border-color:color-mix(in oklab,var(--ring) 20%,transparent)}}.border-ring\\/25{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/25{border-color:color-mix(in oklab,var(--ring) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-secondary-foreground\\/25{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/25{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.border-transparent{border-color:#0000}.bg-background,.bg-background\\/70{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/70{background-color:color-mix(in oklab,var(--background) 70%,transparent)}}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-muted\\/70{background-color:var(--muted)}@supports (color:color-mix(in lab,red,red)){.bg-muted\\/70{background-color:color-mix(in oklab,var(--muted) 70%,transparent)}}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary{background-color:var(--secondary)}.bg-secondary-foreground\\/5{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/5{background-color:color-mix(in oklab,var(--secondary-foreground) 5%,transparent)}}.bg-secondary-foreground\\/10{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/10{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/40{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/40{background-color:color-mix(in oklab,var(--secondary) 40%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 8%,transparent),transparent 60%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 20%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--primary),transparent 55%),linear-gradient(145deg,transparent 45%,var(--muted))}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--primary) 38%,transparent),transparent 55%),linear-gradient(145deg,transparent 45%,color-mix(in srgb,var(--muted) 40%,transparent))}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--ring),transparent 65%),radial-gradient(ellipse at 0% 100%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 65%),radial-gradient(ellipse at 0% 100%,color-mix(in srgb,var(--primary) 9%,transparent),transparent 60%)}}.from-primary{--tw-gradient-from:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary\\/20{--tw-gradient-from:var(--primary)}@supports (color:color-mix(in lab,red,red)){.from-primary\\/20{--tw-gradient-from:color-mix(in oklab, var(--primary) 20%, transparent)}}.from-primary\\/20{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-primary\\/5{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/5{--tw-gradient-to:color-mix(in oklab, var(--primary) 5%, transparent)}}.to-primary\\/5{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary\\/80{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/80{--tw-gradient-to:color-mix(in oklab, var(--primary) 80%, transparent)}}.to-primary\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-lg{padding-block:var(--ds-space-lg)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-lg{padding-top:var(--ds-space-lg)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-0{padding-bottom:0}.pb-ds-md{padding-bottom:var(--ds-space-md)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.pl-ds-md{padding-left:var(--ds-space-md)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.text-caption{font-size:.8125rem;line-height:var(--tw-leading,1.5);letter-spacing:var(--tw-tracking,.01em)}.text-\\[length\\:calc\\(var\\(--text-heading\\)\\*0\\.75\\)\\]{font-size:calc(var(--text-heading) * .75)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-balance{text-wrap:balance}.text-pretty{text-wrap:pretty}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-card-foreground{color:var(--card-foreground)}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-ring{color:var(--ring)}.text-secondary-foreground,.text-secondary-foreground\\/50{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/50{color:color-mix(in oklab,var(--secondary-foreground) 50%,transparent)}}.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/60{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/60{color:color-mix(in oklab,var(--secondary-foreground) 60%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.text-secondary-foreground\\/85{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/85{color:color-mix(in oklab,var(--secondary-foreground) 85%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 24%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 14%,transparent))}}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 18%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--card\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.outline-offset-4{outline-offset:4px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-45){rotate:45deg}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-180){rotate:180deg}@media(hover:hover){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:color-mix(in oklab,var(--primary) 75%,transparent)}}:is(:where(.group):hover .group-hover\\:bg-primary){background-color:var(--primary)}:is(:where(.group):hover .group-hover\\:text-primary-foreground){color:var(--primary-foreground)}:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.focus-within\\:border-primary\\/40:focus-within{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-primary\\/40:focus-within{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.focus-within\\:border-ring\\/35:focus-within{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-ring\\/35:focus-within{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:border-ring\\/35:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/35:hover{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.hover\\:border-ring\\/45:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/45:hover{border-color:color-mix(in oklab,var(--ring) 45%,transparent)}}.hover\\:border-ring\\/50:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/50:hover{border-color:color-mix(in oklab,var(--ring) 50%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-primary:hover,.hover\\:bg-primary\\/5:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-primary\\/5:hover{background-color:color-mix(in oklab,var(--primary) 5%,transparent)}}.hover\\:bg-ring\\/5:hover{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-ring\\/5:hover{background-color:color-mix(in oklab,var(--ring) 5%,transparent)}}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 75%,transparent)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 12%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 32%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-muted:active{background-color:var(--muted)}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:border-success[aria-pressed=true]{border-color:var(--success)}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-secondary[aria-pressed=true]{background-color:var(--secondary)}.aria-pressed\\:bg-success[aria-pressed=true]{background-color:var(--success)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:text-secondary-foreground[aria-pressed=true]{color:var(--secondary-foreground)}.aria-pressed\\:text-success-foreground[aria-pressed=true]{color:var(--success-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-primary[aria-selected=true]{background-color:var(--primary)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-primary-foreground[aria-selected=true]{color:var(--primary-foreground)}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:no-preference){.motion-safe\\:transition-\\[box-shadow\\,border-color\\,translate\\]{transition-property:box-shadow,border-color,translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.motion-safe\\:duration-500{--tw-duration:.5s;transition-duration:.5s}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:absolute{position:absolute}.sm\\:-right-px{right:-1px}.sm\\:bottom-ds-xl{bottom:var(--ds-space-xl)}.sm\\:order-none{order:0}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mt-ds-xl{margin-top:var(--ds-space-xl)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:grid{display:grid}.sm\\:inline-flex{display:inline-flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:h-32{height:calc(var(--spacing) * 32)}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-none{flex:none}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-0{gap:0}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:gap-x-ds-lg{column-gap:var(--ds-space-lg)}.sm\\:overflow-visible{overflow:visible}.sm\\:rounded-full{border-radius:9999px}.sm\\:rounded-r-none{border-top-right-radius:0;border-bottom-right-radius:0}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:p-ds-md{padding:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pb-0{padding-bottom:0}.sm\\:pl-ds-lg{padding-left:var(--ds-space-lg)}.sm\\:text-heading{font-size:2.75rem;line-height:var(--tw-leading,1.12);letter-spacing:var(--tw-tracking,-.035em)}.sm\\:text-label{font-size:.875rem;line-height:var(--tw-leading,1.4);letter-spacing:var(--tw-tracking,.01em)}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:text-wrap{text-wrap:wrap}.sm\\:whitespace-nowrap{white-space:nowrap}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:p-ds-xl{padding:var(--ds-space-xl)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:max-w-none{max-width:none}.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}.xl\\:p-ds-lg{padding:var(--ds-space-lg)}}.\\[\\&\\:\\:-webkit-details-marker\\]\\:hidden::-webkit-details-marker{display:none}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', B1 = ".wellnest-tour-progress-fill[data-playing=true]{animation:wellnest-tour-progress 10s linear both;animation-play-state:paused}.wellnest-tour-progress-fill[data-playing=true][data-running=true]{animation-play-state:running}@keyframes wellnest-tour-progress{0%{transform:scaleX(0)}to{transform:scaleX(1)}}@media(prefers-reduced-motion:reduce){.wellnest-tour-progress-fill[data-playing=true]{animation:none}}", $1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-xl:36rem;--container-3xl:48rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.-inset-ds-md{inset:calc(var(--ds-space-md) * -1)}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.inset-x-ds-xl{inset-inline:var(--ds-space-xl)}.top-0{top:0}.top-ds-xl{top:var(--ds-space-xl)}.right-ds-xl{right:var(--ds-space-xl)}.bottom-ds-md{bottom:var(--ds-space-md)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.-mx-ds-sm{margin-inline:calc(var(--ds-space-sm) * -1)}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.-mt-ds-sm{margin-top:calc(var(--ds-space-sm) * -1)}.mt-auto{margin-top:auto}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-lg{margin-bottom:var(--ds-space-lg)}.mb-ds-md{margin-bottom:var(--ds-space-md)}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-24{height:calc(var(--spacing) * 24)}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-52{min-height:calc(var(--spacing) * 52)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-3xl{max-width:var(--container-3xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-2{rotate:2deg}.cursor-crosshair{cursor:crosshair}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.list-none{list-style-type:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}:where(.space-y-ds-sm>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--ds-space-sm) * var(--tw-space-y-reverse));margin-block-end:calc(var(--ds-space-sm) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-ds-md{column-gap:var(--ds-space-md)}.gap-y-ds-sm{row-gap:var(--ds-space-sm)}.self-center{align-self:center}.self-end{align-self:flex-end}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-none{border-radius:0}.rounded-sm{border-radius:.375rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-card\\/25{border-color:var(--card)}@supports (color:color-mix(in lab,red,red)){.border-card\\/25{border-color:color-mix(in oklab,var(--card) 25%,transparent)}}.border-input{border-color:var(--input)}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-primary\\/40{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/40{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.border-primary\\/45{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/45{border-color:color-mix(in oklab,var(--primary) 45%,transparent)}}.border-ring,.border-ring\\/10{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/10{border-color:color-mix(in oklab,var(--ring) 10%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-ring\\/20{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/20{border-color:color-mix(in oklab,var(--ring) 20%,transparent)}}.border-ring\\/25{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/25{border-color:color-mix(in oklab,var(--ring) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-secondary-foreground\\/25{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/25{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.border-transparent{border-color:#0000}.bg-background,.bg-background\\/70{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/70{background-color:color-mix(in oklab,var(--background) 70%,transparent)}}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-muted\\/70{background-color:var(--muted)}@supports (color:color-mix(in lab,red,red)){.bg-muted\\/70{background-color:color-mix(in oklab,var(--muted) 70%,transparent)}}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary{background-color:var(--secondary)}.bg-secondary-foreground\\/5{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/5{background-color:color-mix(in oklab,var(--secondary-foreground) 5%,transparent)}}.bg-secondary-foreground\\/10{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/10{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/40{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/40{background-color:color-mix(in oklab,var(--secondary) 40%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 8%,transparent),transparent 60%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 20%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--primary),transparent 55%),linear-gradient(145deg,transparent 45%,var(--muted))}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--primary) 38%,transparent),transparent 55%),linear-gradient(145deg,transparent 45%,color-mix(in srgb,var(--muted) 40%,transparent))}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--ring),transparent 65%),radial-gradient(ellipse at 0% 100%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 65%),radial-gradient(ellipse at 0% 100%,color-mix(in srgb,var(--primary) 9%,transparent),transparent 60%)}}.from-primary{--tw-gradient-from:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary\\/20{--tw-gradient-from:var(--primary)}@supports (color:color-mix(in lab,red,red)){.from-primary\\/20{--tw-gradient-from:color-mix(in oklab, var(--primary) 20%, transparent)}}.from-primary\\/20{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-primary\\/5{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/5{--tw-gradient-to:color-mix(in oklab, var(--primary) 5%, transparent)}}.to-primary\\/5{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary\\/80{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/80{--tw-gradient-to:color-mix(in oklab, var(--primary) 80%, transparent)}}.to-primary\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-lg{padding-block:var(--ds-space-lg)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-lg{padding-top:var(--ds-space-lg)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-0{padding-bottom:0}.pb-ds-md{padding-bottom:var(--ds-space-md)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.pl-ds-md{padding-left:var(--ds-space-md)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.text-caption{font-size:.8125rem;line-height:var(--tw-leading,1.5);letter-spacing:var(--tw-tracking,.01em)}.text-\\[length\\:calc\\(var\\(--text-heading\\)\\*0\\.75\\)\\]{font-size:calc(var(--text-heading) * .75)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-balance{text-wrap:balance}.text-pretty{text-wrap:pretty}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-card-foreground{color:var(--card-foreground)}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-ring{color:var(--ring)}.text-secondary-foreground,.text-secondary-foreground\\/50{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/50{color:color-mix(in oklab,var(--secondary-foreground) 50%,transparent)}}.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/60{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/60{color:color-mix(in oklab,var(--secondary-foreground) 60%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.text-secondary-foreground\\/85{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/85{color:color-mix(in oklab,var(--secondary-foreground) 85%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 24%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 14%,transparent))}}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 18%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--card\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.outline-offset-4{outline-offset:4px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-45){rotate:45deg}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-180){rotate:180deg}@media(hover:hover){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:color-mix(in oklab,var(--primary) 75%,transparent)}}:is(:where(.group):hover .group-hover\\:bg-primary){background-color:var(--primary)}:is(:where(.group):hover .group-hover\\:text-primary-foreground){color:var(--primary-foreground)}:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.focus-within\\:border-primary\\/40:focus-within{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-primary\\/40:focus-within{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.focus-within\\:border-ring\\/35:focus-within{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-ring\\/35:focus-within{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:border-ring\\/35:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/35:hover{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.hover\\:border-ring\\/45:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/45:hover{border-color:color-mix(in oklab,var(--ring) 45%,transparent)}}.hover\\:border-ring\\/50:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/50:hover{border-color:color-mix(in oklab,var(--ring) 50%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-primary:hover,.hover\\:bg-primary\\/5:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-primary\\/5:hover{background-color:color-mix(in oklab,var(--primary) 5%,transparent)}}.hover\\:bg-ring\\/5:hover{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-ring\\/5:hover{background-color:color-mix(in oklab,var(--ring) 5%,transparent)}}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 75%,transparent)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 12%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 32%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-muted:active{background-color:var(--muted)}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:border-success[aria-pressed=true]{border-color:var(--success)}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-secondary[aria-pressed=true]{background-color:var(--secondary)}.aria-pressed\\:bg-success[aria-pressed=true]{background-color:var(--success)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:text-secondary-foreground[aria-pressed=true]{color:var(--secondary-foreground)}.aria-pressed\\:text-success-foreground[aria-pressed=true]{color:var(--success-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-primary[aria-selected=true]{background-color:var(--primary)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-primary-foreground[aria-selected=true]{color:var(--primary-foreground)}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:no-preference){.motion-safe\\:transition-\\[box-shadow\\,border-color\\,translate\\]{transition-property:box-shadow,border-color,translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.motion-safe\\:duration-500{--tw-duration:.5s;transition-duration:.5s}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:absolute{position:absolute}.sm\\:-right-px{right:-1px}.sm\\:bottom-ds-xl{bottom:var(--ds-space-xl)}.sm\\:order-none{order:0}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mt-ds-xl{margin-top:var(--ds-space-xl)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:grid{display:grid}.sm\\:inline-flex{display:inline-flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:h-32{height:calc(var(--spacing) * 32)}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-none{flex:none}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-0{gap:0}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:gap-x-ds-lg{column-gap:var(--ds-space-lg)}.sm\\:overflow-visible{overflow:visible}.sm\\:rounded-full{border-radius:9999px}.sm\\:rounded-r-none{border-top-right-radius:0;border-bottom-right-radius:0}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:p-ds-md{padding:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pb-0{padding-bottom:0}.sm\\:pl-ds-lg{padding-left:var(--ds-space-lg)}.sm\\:text-heading{font-size:2.75rem;line-height:var(--tw-leading,1.12);letter-spacing:var(--tw-tracking,-.035em)}.sm\\:text-label{font-size:.875rem;line-height:var(--tw-leading,1.4);letter-spacing:var(--tw-tracking,.01em)}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:text-wrap{text-wrap:wrap}.sm\\:whitespace-nowrap{white-space:nowrap}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:p-ds-xl{padding:var(--ds-space-xl)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:max-w-none{max-width:none}.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}.xl\\:p-ds-lg{padding:var(--ds-space-lg)}}.\\[\\&\\:\\:-webkit-details-marker\\]\\:hidden::-webkit-details-marker{display:none}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', U1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-xl:36rem;--container-3xl:48rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.-inset-ds-md{inset:calc(var(--ds-space-md) * -1)}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.inset-x-ds-xl{inset-inline:var(--ds-space-xl)}.top-0{top:0}.top-ds-xl{top:var(--ds-space-xl)}.right-ds-xl{right:var(--ds-space-xl)}.bottom-ds-md{bottom:var(--ds-space-md)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.-mx-ds-sm{margin-inline:calc(var(--ds-space-sm) * -1)}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.-mt-ds-sm{margin-top:calc(var(--ds-space-sm) * -1)}.mt-auto{margin-top:auto}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-lg{margin-bottom:var(--ds-space-lg)}.mb-ds-md{margin-bottom:var(--ds-space-md)}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-24{height:calc(var(--spacing) * 24)}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-52{min-height:calc(var(--spacing) * 52)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-3xl{max-width:var(--container-3xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-2{rotate:2deg}.cursor-crosshair{cursor:crosshair}.cursor-pointer{cursor:pointer}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.list-none{list-style-type:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}:where(.space-y-ds-sm>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--ds-space-sm) * var(--tw-space-y-reverse));margin-block-end:calc(var(--ds-space-sm) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-ds-md{column-gap:var(--ds-space-md)}.gap-y-ds-sm{row-gap:var(--ds-space-sm)}.self-center{align-self:center}.self-end{align-self:flex-end}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-none{border-radius:0}.rounded-sm{border-radius:.375rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-card\\/25{border-color:var(--card)}@supports (color:color-mix(in lab,red,red)){.border-card\\/25{border-color:color-mix(in oklab,var(--card) 25%,transparent)}}.border-input{border-color:var(--input)}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-primary\\/40{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/40{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.border-primary\\/45{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/45{border-color:color-mix(in oklab,var(--primary) 45%,transparent)}}.border-ring,.border-ring\\/10{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/10{border-color:color-mix(in oklab,var(--ring) 10%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-ring\\/20{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/20{border-color:color-mix(in oklab,var(--ring) 20%,transparent)}}.border-ring\\/25{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/25{border-color:color-mix(in oklab,var(--ring) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-secondary-foreground\\/25{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/25{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.border-transparent{border-color:#0000}.bg-background,.bg-background\\/70{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/70{background-color:color-mix(in oklab,var(--background) 70%,transparent)}}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-muted\\/70{background-color:var(--muted)}@supports (color:color-mix(in lab,red,red)){.bg-muted\\/70{background-color:color-mix(in oklab,var(--muted) 70%,transparent)}}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary{background-color:var(--secondary)}.bg-secondary-foreground\\/5{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/5{background-color:color-mix(in oklab,var(--secondary-foreground) 5%,transparent)}}.bg-secondary-foreground\\/10{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/10{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/40{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/40{background-color:color-mix(in oklab,var(--secondary) 40%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 8%,transparent),transparent 60%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 20%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--primary),transparent 55%),linear-gradient(145deg,transparent 45%,var(--muted))}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--primary) 38%,transparent),transparent 55%),linear-gradient(145deg,transparent 45%,color-mix(in srgb,var(--muted) 40%,transparent))}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--ring),transparent 65%),radial-gradient(ellipse at 0% 100%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 65%),radial-gradient(ellipse at 0% 100%,color-mix(in srgb,var(--primary) 9%,transparent),transparent 60%)}}.from-primary{--tw-gradient-from:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary\\/20{--tw-gradient-from:var(--primary)}@supports (color:color-mix(in lab,red,red)){.from-primary\\/20{--tw-gradient-from:color-mix(in oklab, var(--primary) 20%, transparent)}}.from-primary\\/20{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-primary\\/5{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/5{--tw-gradient-to:color-mix(in oklab, var(--primary) 5%, transparent)}}.to-primary\\/5{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary\\/80{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/80{--tw-gradient-to:color-mix(in oklab, var(--primary) 80%, transparent)}}.to-primary\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-lg{padding-block:var(--ds-space-lg)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-lg{padding-top:var(--ds-space-lg)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-0{padding-bottom:0}.pb-ds-md{padding-bottom:var(--ds-space-md)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.pl-ds-md{padding-left:var(--ds-space-md)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.text-caption{font-size:.8125rem;line-height:var(--tw-leading,1.5);letter-spacing:var(--tw-tracking,.01em)}.text-\\[length\\:calc\\(var\\(--text-heading\\)\\*0\\.75\\)\\]{font-size:calc(var(--text-heading) * .75)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-balance{text-wrap:balance}.text-pretty{text-wrap:pretty}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-card-foreground{color:var(--card-foreground)}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-ring{color:var(--ring)}.text-secondary-foreground,.text-secondary-foreground\\/50{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/50{color:color-mix(in oklab,var(--secondary-foreground) 50%,transparent)}}.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/60{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/60{color:color-mix(in oklab,var(--secondary-foreground) 60%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.text-secondary-foreground\\/85{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/85{color:color-mix(in oklab,var(--secondary-foreground) 85%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 24%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 14%,transparent))}}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 18%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--card\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.outline-offset-4{outline-offset:4px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-45){rotate:45deg}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-180){rotate:180deg}@media(hover:hover){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:color-mix(in oklab,var(--primary) 75%,transparent)}}:is(:where(.group):hover .group-hover\\:bg-primary){background-color:var(--primary)}:is(:where(.group):hover .group-hover\\:text-primary-foreground){color:var(--primary-foreground)}:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.focus-within\\:border-primary\\/40:focus-within{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-primary\\/40:focus-within{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.focus-within\\:border-ring\\/35:focus-within{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-ring\\/35:focus-within{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:border-ring\\/35:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/35:hover{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.hover\\:border-ring\\/45:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/45:hover{border-color:color-mix(in oklab,var(--ring) 45%,transparent)}}.hover\\:border-ring\\/50:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/50:hover{border-color:color-mix(in oklab,var(--ring) 50%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-primary:hover,.hover\\:bg-primary\\/5:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-primary\\/5:hover{background-color:color-mix(in oklab,var(--primary) 5%,transparent)}}.hover\\:bg-ring\\/5:hover{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-ring\\/5:hover{background-color:color-mix(in oklab,var(--ring) 5%,transparent)}}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 75%,transparent)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 12%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 32%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-muted:active{background-color:var(--muted)}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:border-success[aria-pressed=true]{border-color:var(--success)}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-secondary[aria-pressed=true]{background-color:var(--secondary)}.aria-pressed\\:bg-success[aria-pressed=true]{background-color:var(--success)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:text-secondary-foreground[aria-pressed=true]{color:var(--secondary-foreground)}.aria-pressed\\:text-success-foreground[aria-pressed=true]{color:var(--success-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-primary[aria-selected=true]{background-color:var(--primary)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-primary-foreground[aria-selected=true]{color:var(--primary-foreground)}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:no-preference){.motion-safe\\:transition-\\[box-shadow\\,border-color\\,translate\\]{transition-property:box-shadow,border-color,translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.motion-safe\\:duration-500{--tw-duration:.5s;transition-duration:.5s}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:absolute{position:absolute}.sm\\:-right-px{right:-1px}.sm\\:bottom-ds-xl{bottom:var(--ds-space-xl)}.sm\\:order-none{order:0}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mt-ds-xl{margin-top:var(--ds-space-xl)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:grid{display:grid}.sm\\:inline-flex{display:inline-flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:h-32{height:calc(var(--spacing) * 32)}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-none{flex:none}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-0{gap:0}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:gap-x-ds-lg{column-gap:var(--ds-space-lg)}.sm\\:overflow-visible{overflow:visible}.sm\\:rounded-full{border-radius:9999px}.sm\\:rounded-r-none{border-top-right-radius:0;border-bottom-right-radius:0}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:p-ds-md{padding:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pb-0{padding-bottom:0}.sm\\:pl-ds-lg{padding-left:var(--ds-space-lg)}.sm\\:text-heading{font-size:2.75rem;line-height:var(--tw-leading,1.12);letter-spacing:var(--tw-tracking,-.035em)}.sm\\:text-label{font-size:.875rem;line-height:var(--tw-leading,1.4);letter-spacing:var(--tw-tracking,.01em)}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:text-wrap{text-wrap:wrap}.sm\\:whitespace-nowrap{white-space:nowrap}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:p-ds-xl{padding:var(--ds-space-xl)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:max-w-none{max-width:none}.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}.xl\\:p-ds-lg{padding:var(--ds-space-lg)}}.\\[\\&\\:\\:-webkit-details-marker\\]\\:hidden::-webkit-details-marker{display:none}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', W1 = "@media(prefers-reduced-motion:no-preference){.records-care-action{transition:background-color .22s ease,border-color .22s ease,color .22s ease,box-shadow .32s ease,transform .22s ease}.records-care-action-arrow{transition:translate .32s cubic-bezier(.16,1,.3,1)}}@media(hover:hover)and (pointer:fine)and (prefers-reduced-motion:no-preference){.records-care-card:hover{translate:0 calc(-1 * var(--ds-space-xs))}.records-care-light{transition:opacity .6s ease,translate .7s cubic-bezier(.16,1,.3,1)}.records-care-card:hover>.records-care-light{opacity:1;translate:calc(-1 * var(--ds-space-sm)) var(--ds-space-xs)}.records-care-action:hover .records-care-action-arrow,.records-care-action:focus-visible .records-care-action-arrow{translate:var(--ds-space-xs) calc(-1 * var(--ds-space-xs))}}", cm = U1 + `
` + W1, H1 = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", Ml = () => {
  location.href = H1 + "/chronic-pain-diary";
}, K1 = [
  { selector: "#hb-features .hb-card-mint", id: "wn-condition-card", css: $1, full: !0, render: () => /* @__PURE__ */ v.jsx(N1, { onPreview: Ml }) },
  { selector: "#hb-features .hb-card-lilac", id: "wn-records-card", css: cm + `
article[aria-labelledby='records-card-title']{border:1.5px solid color-mix(in srgb, var(--ring) 42%, transparent) !important;box-shadow:0 0 0 4px color-mix(in srgb, var(--ring) 6%, transparent),0 24px 48px -32px color-mix(in srgb, var(--secondary) 35%, transparent) !important;}`, render: () => /* @__PURE__ */ v.jsx(L1, { onPreview: Ml }) },
  { selector: "#hb-features .hb-card-peach", id: "wn-care-card", css: cm, render: () => /* @__PURE__ */ v.jsx(V1, { onPreview: Ml }) },
  { selector: "section.hb-product-tour .wn-tour", id: "wn-tour-card", css: O1 + `
` + B1 + `
section[data-expanded='false']{border:1.5px solid color-mix(in srgb, var(--ring) 42%, transparent) !important;box-shadow:0 0 0 4px color-mix(in srgb, var(--ring) 6%, transparent),0 24px 48px -32px color-mix(in srgb, var(--secondary) 35%, transparent) !important;}`, render: () => /* @__PURE__ */ v.jsx(F1, {}) }
];
function Y1(t) {
  const a = document.querySelector(`#homebeta ${t.selector}`);
  if (!a || document.getElementById(t.id)) return;
  const o = document.createElement("div");
  o.id = t.id, o.className = "wn-react-card", o.style.minWidth = "0", t.full && (o.style.gridColumn = "1 / -1"), a.before(o), a.style.display = "none", a.setAttribute("data-wn-replaced", "1");
  const i = o.attachShadow({ mode: "open" }), d = document.createElement("style");
  d.textContent = t.css + `
.wn-cc-root{height:100%;color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}
.wn-cc-root>*{height:100%;}`;
  const p = document.createElement("div");
  p.className = "wn-cc-root", i.append(d, p), iy.createRoot(p).render(t.render());
}
const th = () => K1.forEach(Y1);
new MutationObserver(th).observe(document.documentElement, { childList: !0, subtree: !0 });
th();
