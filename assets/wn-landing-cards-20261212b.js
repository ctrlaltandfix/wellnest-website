var ll = { exports: {} }, fo = {}, dl = { exports: {} }, he = {};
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
function Zv() {
  if (Ap) return he;
  Ap = 1;
  var r = Symbol.for("react.element"), n = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), p = Symbol.for("react.provider"), u = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), w = Symbol.iterator;
  function x(k) {
    return k === null || typeof k != "object" ? null : (k = w && k[w] || k["@@iterator"], typeof k == "function" ? k : null);
  }
  var C = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, z = {};
  function M(k, A, ie) {
    this.props = k, this.context = A, this.refs = z, this.updater = ie || C;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(k, A) {
    if (typeof k != "object" && typeof k != "function" && k != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, k, A, "setState");
  }, M.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function D() {
  }
  D.prototype = M.prototype;
  function K(k, A, ie) {
    this.props = k, this.context = A, this.refs = z, this.updater = ie || C;
  }
  var U = K.prototype = new D();
  U.constructor = K, P(U, M.prototype), U.isPureReactComponent = !0;
  var $ = Array.isArray, X = Object.prototype.hasOwnProperty, oe = { current: null }, J = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(k, A, ie) {
    var de, fe = {}, me = null, Se = null;
    if (A != null) for (de in A.ref !== void 0 && (Se = A.ref), A.key !== void 0 && (me = "" + A.key), A) X.call(A, de) && !J.hasOwnProperty(de) && (fe[de] = A[de]);
    var ye = arguments.length - 2;
    if (ye === 1) fe.children = ie;
    else if (1 < ye) {
      for (var je = Array(ye), pt = 0; pt < ye; pt++) je[pt] = arguments[pt + 2];
      fe.children = je;
    }
    if (k && k.defaultProps) for (de in ye = k.defaultProps, ye) fe[de] === void 0 && (fe[de] = ye[de]);
    return { $$typeof: r, type: k, key: me, ref: Se, props: fe, _owner: oe.current };
  }
  function G(k, A) {
    return { $$typeof: r, type: k.type, key: A, ref: k.ref, props: k.props, _owner: k._owner };
  }
  function B(k) {
    return typeof k == "object" && k !== null && k.$$typeof === r;
  }
  function ue(k) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(ie) {
      return A[ie];
    });
  }
  var se = /\/+/g;
  function pe(k, A) {
    return typeof k == "object" && k !== null && k.key != null ? ue("" + k.key) : A.toString(36);
  }
  function ae(k, A, ie, de, fe) {
    var me = typeof k;
    (me === "undefined" || me === "boolean") && (k = null);
    var Se = !1;
    if (k === null) Se = !0;
    else switch (me) {
      case "string":
      case "number":
        Se = !0;
        break;
      case "object":
        switch (k.$$typeof) {
          case r:
          case n:
            Se = !0;
        }
    }
    if (Se) return Se = k, fe = fe(Se), k = de === "" ? "." + pe(Se, 0) : de, $(fe) ? (ie = "", k != null && (ie = k.replace(se, "$&/") + "/"), ae(fe, A, ie, "", function(pt) {
      return pt;
    })) : fe != null && (B(fe) && (fe = G(fe, ie + (!fe.key || Se && Se.key === fe.key ? "" : ("" + fe.key).replace(se, "$&/") + "/") + k)), A.push(fe)), 1;
    if (Se = 0, de = de === "" ? "." : de + ":", $(k)) for (var ye = 0; ye < k.length; ye++) {
      me = k[ye];
      var je = de + pe(me, ye);
      Se += ae(me, A, ie, je, fe);
    }
    else if (je = x(k), typeof je == "function") for (k = je.call(k), ye = 0; !(me = k.next()).done; ) me = me.value, je = de + pe(me, ye++), Se += ae(me, A, ie, je, fe);
    else if (me === "object") throw A = String(k), Error("Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead.");
    return Se;
  }
  function Pe(k, A, ie) {
    if (k == null) return k;
    var de = [], fe = 0;
    return ae(k, de, "", "", function(me) {
      return A.call(ie, me, fe++);
    }), de;
  }
  function ce(k) {
    if (k._status === -1) {
      var A = k._result;
      A = A(), A.then(function(ie) {
        (k._status === 0 || k._status === -1) && (k._status = 1, k._result = ie);
      }, function(ie) {
        (k._status === 0 || k._status === -1) && (k._status = 2, k._result = ie);
      }), k._status === -1 && (k._status = 0, k._result = A);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var be = { current: null }, W = { transition: null }, R = { ReactCurrentDispatcher: be, ReactCurrentBatchConfig: W, ReactCurrentOwner: oe };
  function L() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return he.Children = { map: Pe, forEach: function(k, A, ie) {
    Pe(k, function() {
      A.apply(this, arguments);
    }, ie);
  }, count: function(k) {
    var A = 0;
    return Pe(k, function() {
      A++;
    }), A;
  }, toArray: function(k) {
    return Pe(k, function(A) {
      return A;
    }) || [];
  }, only: function(k) {
    if (!B(k)) throw Error("React.Children.only expected to receive a single React element child.");
    return k;
  } }, he.Component = M, he.Fragment = a, he.Profiler = d, he.PureComponent = K, he.StrictMode = s, he.Suspense = m, he.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = R, he.act = L, he.cloneElement = function(k, A, ie) {
    if (k == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + k + ".");
    var de = P({}, k.props), fe = k.key, me = k.ref, Se = k._owner;
    if (A != null) {
      if (A.ref !== void 0 && (me = A.ref, Se = oe.current), A.key !== void 0 && (fe = "" + A.key), k.type && k.type.defaultProps) var ye = k.type.defaultProps;
      for (je in A) X.call(A, je) && !J.hasOwnProperty(je) && (de[je] = A[je] === void 0 && ye !== void 0 ? ye[je] : A[je]);
    }
    var je = arguments.length - 2;
    if (je === 1) de.children = ie;
    else if (1 < je) {
      ye = Array(je);
      for (var pt = 0; pt < je; pt++) ye[pt] = arguments[pt + 2];
      de.children = ye;
    }
    return { $$typeof: r, type: k.type, key: fe, ref: me, props: de, _owner: Se };
  }, he.createContext = function(k) {
    return k = { $$typeof: u, _currentValue: k, _currentValue2: k, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, k.Provider = { $$typeof: p, _context: k }, k.Consumer = k;
  }, he.createElement = V, he.createFactory = function(k) {
    var A = V.bind(null, k);
    return A.type = k, A;
  }, he.createRef = function() {
    return { current: null };
  }, he.forwardRef = function(k) {
    return { $$typeof: f, render: k };
  }, he.isValidElement = B, he.lazy = function(k) {
    return { $$typeof: y, _payload: { _status: -1, _result: k }, _init: ce };
  }, he.memo = function(k, A) {
    return { $$typeof: v, type: k, compare: A === void 0 ? null : A };
  }, he.startTransition = function(k) {
    var A = W.transition;
    W.transition = {};
    try {
      k();
    } finally {
      W.transition = A;
    }
  }, he.unstable_act = L, he.useCallback = function(k, A) {
    return be.current.useCallback(k, A);
  }, he.useContext = function(k) {
    return be.current.useContext(k);
  }, he.useDebugValue = function() {
  }, he.useDeferredValue = function(k) {
    return be.current.useDeferredValue(k);
  }, he.useEffect = function(k, A) {
    return be.current.useEffect(k, A);
  }, he.useId = function() {
    return be.current.useId();
  }, he.useImperativeHandle = function(k, A, ie) {
    return be.current.useImperativeHandle(k, A, ie);
  }, he.useInsertionEffect = function(k, A) {
    return be.current.useInsertionEffect(k, A);
  }, he.useLayoutEffect = function(k, A) {
    return be.current.useLayoutEffect(k, A);
  }, he.useMemo = function(k, A) {
    return be.current.useMemo(k, A);
  }, he.useReducer = function(k, A, ie) {
    return be.current.useReducer(k, A, ie);
  }, he.useRef = function(k) {
    return be.current.useRef(k);
  }, he.useState = function(k) {
    return be.current.useState(k);
  }, he.useSyncExternalStore = function(k, A, ie) {
    return be.current.useSyncExternalStore(k, A, ie);
  }, he.useTransition = function() {
    return be.current.useTransition();
  }, he.version = "18.3.1", he;
}
var Np;
function od() {
  return Np || (Np = 1, dl.exports = Zv()), dl.exports;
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
function Jv() {
  if (Lp) return fo;
  Lp = 1;
  var r = od(), n = Symbol.for("react.element"), a = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(f, m, v) {
    var y, w = {}, x = null, C = null;
    v !== void 0 && (x = "" + v), m.key !== void 0 && (x = "" + m.key), m.ref !== void 0 && (C = m.ref);
    for (y in m) s.call(m, y) && !p.hasOwnProperty(y) && (w[y] = m[y]);
    if (f && f.defaultProps) for (y in m = f.defaultProps, m) w[y] === void 0 && (w[y] = m[y]);
    return { $$typeof: n, type: f, key: x, ref: C, props: w, _owner: d.current };
  }
  return fo.Fragment = a, fo.jsx = u, fo.jsxs = u, fo;
}
var Dp;
function ey() {
  return Dp || (Dp = 1, ll.exports = Jv()), ll.exports;
}
var g = ey(), Fa = {}, cl = { exports: {} }, ct = {}, ul = { exports: {} }, pl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vp;
function ty() {
  return Vp || (Vp = 1, (function(r) {
    function n(W, R) {
      var L = W.length;
      W.push(R);
      e: for (; 0 < L; ) {
        var k = L - 1 >>> 1, A = W[k];
        if (0 < d(A, R)) W[k] = R, W[L] = A, L = k;
        else break e;
      }
    }
    function a(W) {
      return W.length === 0 ? null : W[0];
    }
    function s(W) {
      if (W.length === 0) return null;
      var R = W[0], L = W.pop();
      if (L !== R) {
        W[0] = L;
        e: for (var k = 0, A = W.length, ie = A >>> 1; k < ie; ) {
          var de = 2 * (k + 1) - 1, fe = W[de], me = de + 1, Se = W[me];
          if (0 > d(fe, L)) me < A && 0 > d(Se, fe) ? (W[k] = Se, W[me] = L, k = me) : (W[k] = fe, W[de] = L, k = de);
          else if (me < A && 0 > d(Se, L)) W[k] = Se, W[me] = L, k = me;
          else break e;
        }
      }
      return R;
    }
    function d(W, R) {
      var L = W.sortIndex - R.sortIndex;
      return L !== 0 ? L : W.id - R.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      r.unstable_now = function() {
        return p.now();
      };
    } else {
      var u = Date, f = u.now();
      r.unstable_now = function() {
        return u.now() - f;
      };
    }
    var m = [], v = [], y = 1, w = null, x = 3, C = !1, P = !1, z = !1, M = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, K = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(W) {
      for (var R = a(v); R !== null; ) {
        if (R.callback === null) s(v);
        else if (R.startTime <= W) s(v), R.sortIndex = R.expirationTime, n(m, R);
        else break;
        R = a(v);
      }
    }
    function $(W) {
      if (z = !1, U(W), !P) if (a(m) !== null) P = !0, ce(X);
      else {
        var R = a(v);
        R !== null && be($, R.startTime - W);
      }
    }
    function X(W, R) {
      P = !1, z && (z = !1, D(V), V = -1), C = !0;
      var L = x;
      try {
        for (U(R), w = a(m); w !== null && (!(w.expirationTime > R) || W && !ue()); ) {
          var k = w.callback;
          if (typeof k == "function") {
            w.callback = null, x = w.priorityLevel;
            var A = k(w.expirationTime <= R);
            R = r.unstable_now(), typeof A == "function" ? w.callback = A : w === a(m) && s(m), U(R);
          } else s(m);
          w = a(m);
        }
        if (w !== null) var ie = !0;
        else {
          var de = a(v);
          de !== null && be($, de.startTime - R), ie = !1;
        }
        return ie;
      } finally {
        w = null, x = L, C = !1;
      }
    }
    var oe = !1, J = null, V = -1, G = 5, B = -1;
    function ue() {
      return !(r.unstable_now() - B < G);
    }
    function se() {
      if (J !== null) {
        var W = r.unstable_now();
        B = W;
        var R = !0;
        try {
          R = J(!0, W);
        } finally {
          R ? pe() : (oe = !1, J = null);
        }
      } else oe = !1;
    }
    var pe;
    if (typeof K == "function") pe = function() {
      K(se);
    };
    else if (typeof MessageChannel < "u") {
      var ae = new MessageChannel(), Pe = ae.port2;
      ae.port1.onmessage = se, pe = function() {
        Pe.postMessage(null);
      };
    } else pe = function() {
      M(se, 0);
    };
    function ce(W) {
      J = W, oe || (oe = !0, pe());
    }
    function be(W, R) {
      V = M(function() {
        W(r.unstable_now());
      }, R);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, r.unstable_continueExecution = function() {
      P || C || (P = !0, ce(X));
    }, r.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : G = 0 < W ? Math.floor(1e3 / W) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, r.unstable_getFirstCallbackNode = function() {
      return a(m);
    }, r.unstable_next = function(W) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = x;
      }
      var L = x;
      x = R;
      try {
        return W();
      } finally {
        x = L;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(W, R) {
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
      var L = x;
      x = W;
      try {
        return R();
      } finally {
        x = L;
      }
    }, r.unstable_scheduleCallback = function(W, R, L) {
      var k = r.unstable_now();
      switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? k + L : k) : L = k, W) {
        case 1:
          var A = -1;
          break;
        case 2:
          A = 250;
          break;
        case 5:
          A = 1073741823;
          break;
        case 4:
          A = 1e4;
          break;
        default:
          A = 5e3;
      }
      return A = L + A, W = { id: y++, callback: R, priorityLevel: W, startTime: L, expirationTime: A, sortIndex: -1 }, L > k ? (W.sortIndex = L, n(v, W), a(m) === null && W === a(v) && (z ? (D(V), V = -1) : z = !0, be($, L - k))) : (W.sortIndex = A, n(m, W), P || C || (P = !0, ce(X))), W;
    }, r.unstable_shouldYield = ue, r.unstable_wrapCallback = function(W) {
      var R = x;
      return function() {
        var L = x;
        x = R;
        try {
          return W.apply(this, arguments);
        } finally {
          x = L;
        }
      };
    };
  })(pl)), pl;
}
var Ip;
function ry() {
  return Ip || (Ip = 1, ul.exports = ty()), ul.exports;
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
var Fp;
function ny() {
  if (Fp) return ct;
  Fp = 1;
  var r = od(), n = ry();
  function a(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, o = 1; o < arguments.length; o++) t += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var s = /* @__PURE__ */ new Set(), d = {};
  function p(e, t) {
    u(e, t), u(e + "Capture", t);
  }
  function u(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) s.add(t[e]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, v = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, w = {};
  function x(e) {
    return m.call(w, e) ? !0 : m.call(y, e) ? !1 : v.test(e) ? w[e] = !0 : (y[e] = !0, !1);
  }
  function C(e, t, o, i) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return i ? !1 : o !== null ? !o.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function P(e, t, o, i) {
    if (t === null || typeof t > "u" || C(e, t, o, i)) return !0;
    if (i) return !1;
    if (o !== null) switch (o.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function z(e, t, o, i, l, c, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = l, this.mustUseProperty = o, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = h;
  }
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    M[e] = new z(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    M[t] = new z(t, 1, !1, e[1], null, !1, !1);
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
  var D = /[\-:]([a-z])/g;
  function K(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      K
    );
    M[t] = new z(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, K);
    M[t] = new z(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, K);
    M[t] = new z(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    M[e] = new z(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new z("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    M[e] = new z(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function U(e, t, o, i) {
    var l = M.hasOwnProperty(t) ? M[t] : null;
    (l !== null ? l.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (P(t, o, l, i) && (o = null), i || l === null ? x(t) && (o === null ? e.removeAttribute(t) : e.setAttribute(t, "" + o)) : l.mustUseProperty ? e[l.propertyName] = o === null ? l.type === 3 ? !1 : "" : o : (t = l.attributeName, i = l.attributeNamespace, o === null ? e.removeAttribute(t) : (l = l.type, o = l === 3 || l === 4 && o === !0 ? "" : "" + o, i ? e.setAttributeNS(i, t, o) : e.setAttribute(t, o))));
  }
  var $ = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, X = Symbol.for("react.element"), oe = Symbol.for("react.portal"), J = Symbol.for("react.fragment"), V = Symbol.for("react.strict_mode"), G = Symbol.for("react.profiler"), B = Symbol.for("react.provider"), ue = Symbol.for("react.context"), se = Symbol.for("react.forward_ref"), pe = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), Pe = Symbol.for("react.memo"), ce = Symbol.for("react.lazy"), be = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function R(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var L = Object.assign, k;
  function A(e) {
    if (k === void 0) try {
      throw Error();
    } catch (o) {
      var t = o.stack.trim().match(/\n( *(at )?)/);
      k = t && t[1] || "";
    }
    return `
` + k + e;
  }
  var ie = !1;
  function de(e, t) {
    if (!e || ie) return "";
    ie = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (j) {
          var i = j;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (j) {
          i = j;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (j) {
          i = j;
        }
        e();
      }
    } catch (j) {
      if (j && i && typeof j.stack == "string") {
        for (var l = j.stack.split(`
`), c = i.stack.split(`
`), h = l.length - 1, b = c.length - 1; 1 <= h && 0 <= b && l[h] !== c[b]; ) b--;
        for (; 1 <= h && 0 <= b; h--, b--) if (l[h] !== c[b]) {
          if (h !== 1 || b !== 1)
            do
              if (h--, b--, 0 > b || l[h] !== c[b]) {
                var _ = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", e.displayName)), _;
              }
            while (1 <= h && 0 <= b);
          break;
        }
      }
    } finally {
      ie = !1, Error.prepareStackTrace = o;
    }
    return (e = e ? e.displayName || e.name : "") ? A(e) : "";
  }
  function fe(e) {
    switch (e.tag) {
      case 5:
        return A(e.type);
      case 16:
        return A("Lazy");
      case 13:
        return A("Suspense");
      case 19:
        return A("SuspenseList");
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
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case J:
        return "Fragment";
      case oe:
        return "Portal";
      case G:
        return "Profiler";
      case V:
        return "StrictMode";
      case pe:
        return "Suspense";
      case ae:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ue:
        return (e.displayName || "Context") + ".Consumer";
      case B:
        return (e._context.displayName || "Context") + ".Provider";
      case se:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Pe:
        return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
      case ce:
        t = e._payload, e = e._init;
        try {
          return me(e(t));
        } catch {
        }
    }
    return null;
  }
  function Se(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return me(t);
      case 8:
        return t === V ? "StrictMode" : "Mode";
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
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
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
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function pt(e) {
    var t = je(e) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var l = o.get, c = o.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(h) {
        i = "" + h, c.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: o.enumerable }), { getValue: function() {
        return i;
      }, setValue: function(h) {
        i = "" + h;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function jo(e) {
    e._valueTracker || (e._valueTracker = pt(e));
  }
  function Fd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var o = t.getValue(), i = "";
    return e && (i = je(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== o ? (t.setValue(e), !0) : !1;
  }
  function Mo(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function mi(e, t) {
    var o = t.checked;
    return L({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? e._wrapperState.initialChecked });
  }
  function Od(e, t) {
    var o = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    o = ye(t.value != null ? t.value : o), e._wrapperState = { initialChecked: i, initialValue: o, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Bd(e, t) {
    t = t.checked, t != null && U(e, "checked", t, !1);
  }
  function gi(e, t) {
    Bd(e, t);
    var o = ye(t.value), i = t.type;
    if (o != null) i === "number" ? (o === 0 && e.value === "" || e.value != o) && (e.value = "" + o) : e.value !== "" + o && (e.value = "" + o);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? vi(e, t.type, o) : t.hasOwnProperty("defaultValue") && vi(e, t.type, ye(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function $d(e, t, o) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = e.name, o !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, o !== "" && (e.name = o);
  }
  function vi(e, t, o) {
    (t !== "number" || Mo(e.ownerDocument) !== e) && (o == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + o && (e.defaultValue = "" + o));
  }
  var En = Array.isArray;
  function Hr(e, t, o, i) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < o.length; l++) t["$" + o[l]] = !0;
      for (o = 0; o < e.length; o++) l = t.hasOwnProperty("$" + e[o].value), e[o].selected !== l && (e[o].selected = l), l && i && (e[o].defaultSelected = !0);
    } else {
      for (o = "" + ye(o), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === o) {
          e[l].selected = !0, i && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function yi(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return L({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ud(e, t) {
    var o = t.value;
    if (o == null) {
      if (o = t.children, t = t.defaultValue, o != null) {
        if (t != null) throw Error(a(92));
        if (En(o)) {
          if (1 < o.length) throw Error(a(93));
          o = o[0];
        }
        t = o;
      }
      t == null && (t = ""), o = t;
    }
    e._wrapperState = { initialValue: ye(o) };
  }
  function Wd(e, t) {
    var o = ye(t.value), i = ye(t.defaultValue);
    o != null && (o = "" + o, o !== e.value && (e.value = o), t.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)), i != null && (e.defaultValue = "" + i);
  }
  function Hd(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Kd(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function wi(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Kd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var zo, Gd = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, o, i, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, o, i, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (zo = zo || document.createElement("div"), zo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = zo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Pn(e, t) {
    if (t) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var jn = {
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
  }, rg = ["Webkit", "ms", "Moz", "O"];
  Object.keys(jn).forEach(function(e) {
    rg.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), jn[t] = jn[e];
    });
  });
  function Yd(e, t, o) {
    return t == null || typeof t == "boolean" || t === "" ? "" : o || typeof t != "number" || t === 0 || jn.hasOwnProperty(e) && jn[e] ? ("" + t).trim() : t + "px";
  }
  function Xd(e, t) {
    e = e.style;
    for (var o in t) if (t.hasOwnProperty(o)) {
      var i = o.indexOf("--") === 0, l = Yd(o, t[o], i);
      o === "float" && (o = "cssFloat"), i ? e.setProperty(o, l) : e[o] = l;
    }
  }
  var ng = L({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function xi(e, t) {
    if (t) {
      if (ng[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function bi(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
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
  var _i = null;
  function ki(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Si = null, Kr = null, Gr = null;
  function qd(e) {
    if (e = Qn(e)) {
      if (typeof Si != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = ea(t), Si(e.stateNode, e.type, t));
    }
  }
  function Qd(e) {
    Kr ? Gr ? Gr.push(e) : Gr = [e] : Kr = e;
  }
  function Zd() {
    if (Kr) {
      var e = Kr, t = Gr;
      if (Gr = Kr = null, qd(e), t) for (e = 0; e < t.length; e++) qd(t[e]);
    }
  }
  function Jd(e, t) {
    return e(t);
  }
  function ec() {
  }
  var Ci = !1;
  function tc(e, t, o) {
    if (Ci) return e(t, o);
    Ci = !0;
    try {
      return Jd(e, t, o);
    } finally {
      Ci = !1, (Kr !== null || Gr !== null) && (ec(), Zd());
    }
  }
  function Mn(e, t) {
    var o = e.stateNode;
    if (o === null) return null;
    var i = ea(o);
    if (i === null) return null;
    o = i[t];
    e: switch (t) {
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (o && typeof o != "function") throw Error(a(231, t, typeof o));
    return o;
  }
  var Ti = !1;
  if (f) try {
    var zn = {};
    Object.defineProperty(zn, "passive", { get: function() {
      Ti = !0;
    } }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
  } catch {
    Ti = !1;
  }
  function og(e, t, o, i, l, c, h, b, _) {
    var j = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(o, j);
    } catch (F) {
      this.onError(F);
    }
  }
  var Rn = !1, Ro = null, Ao = !1, Ei = null, ag = { onError: function(e) {
    Rn = !0, Ro = e;
  } };
  function ig(e, t, o, i, l, c, h, b, _) {
    Rn = !1, Ro = null, og.apply(ag, arguments);
  }
  function sg(e, t, o, i, l, c, h, b, _) {
    if (ig.apply(this, arguments), Rn) {
      if (Rn) {
        var j = Ro;
        Rn = !1, Ro = null;
      } else throw Error(a(198));
      Ao || (Ao = !0, Ei = j);
    }
  }
  function Tr(e) {
    var t = e, o = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (o = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? o : null;
  }
  function rc(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function nc(e) {
    if (Tr(e) !== e) throw Error(a(188));
  }
  function lg(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Tr(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var o = e, i = t; ; ) {
      var l = o.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (i = l.return, i !== null) {
          o = i;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === o) return nc(l), e;
          if (c === i) return nc(l), t;
          c = c.sibling;
        }
        throw Error(a(188));
      }
      if (o.return !== i.return) o = l, i = c;
      else {
        for (var h = !1, b = l.child; b; ) {
          if (b === o) {
            h = !0, o = l, i = c;
            break;
          }
          if (b === i) {
            h = !0, i = l, o = c;
            break;
          }
          b = b.sibling;
        }
        if (!h) {
          for (b = c.child; b; ) {
            if (b === o) {
              h = !0, o = c, i = l;
              break;
            }
            if (b === i) {
              h = !0, i = c, o = l;
              break;
            }
            b = b.sibling;
          }
          if (!h) throw Error(a(189));
        }
      }
      if (o.alternate !== i) throw Error(a(190));
    }
    if (o.tag !== 3) throw Error(a(188));
    return o.stateNode.current === o ? e : t;
  }
  function oc(e) {
    return e = lg(e), e !== null ? ac(e) : null;
  }
  function ac(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ac(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ic = n.unstable_scheduleCallback, sc = n.unstable_cancelCallback, dg = n.unstable_shouldYield, cg = n.unstable_requestPaint, Le = n.unstable_now, ug = n.unstable_getCurrentPriorityLevel, Pi = n.unstable_ImmediatePriority, lc = n.unstable_UserBlockingPriority, No = n.unstable_NormalPriority, pg = n.unstable_LowPriority, dc = n.unstable_IdlePriority, Lo = null, Dt = null;
  function fg(e) {
    if (Dt && typeof Dt.onCommitFiberRoot == "function") try {
      Dt.onCommitFiberRoot(Lo, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ct = Math.clz32 ? Math.clz32 : gg, hg = Math.log, mg = Math.LN2;
  function gg(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (hg(e) / mg | 0) | 0;
  }
  var Do = 64, Vo = 4194304;
  function An(e) {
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
  function Io(e, t) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var i = 0, l = e.suspendedLanes, c = e.pingedLanes, h = o & 268435455;
    if (h !== 0) {
      var b = h & ~l;
      b !== 0 ? i = An(b) : (c &= h, c !== 0 && (i = An(c)));
    } else h = o & ~l, h !== 0 ? i = An(h) : c !== 0 && (i = An(c));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & l) === 0 && (l = i & -i, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= o & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) o = 31 - Ct(t), l = 1 << o, i |= e[o], t &= ~l;
    return i;
  }
  function vg(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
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
        return t + 5e3;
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
  function yg(e, t) {
    for (var o = e.suspendedLanes, i = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var h = 31 - Ct(c), b = 1 << h, _ = l[h];
      _ === -1 ? ((b & o) === 0 || (b & i) !== 0) && (l[h] = vg(b, t)) : _ <= t && (e.expiredLanes |= b), c &= ~b;
    }
  }
  function ji(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function cc() {
    var e = Do;
    return Do <<= 1, (Do & 4194240) === 0 && (Do = 64), e;
  }
  function Mi(e) {
    for (var t = [], o = 0; 31 > o; o++) t.push(e);
    return t;
  }
  function Nn(e, t, o) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ct(t), e[t] = o;
  }
  function wg(e, t) {
    var o = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < o; ) {
      var l = 31 - Ct(o), c = 1 << l;
      t[l] = 0, i[l] = -1, e[l] = -1, o &= ~c;
    }
  }
  function zi(e, t) {
    var o = e.entangledLanes |= t;
    for (e = e.entanglements; o; ) {
      var i = 31 - Ct(o), l = 1 << i;
      l & t | e[i] & t && (e[i] |= t), o &= ~l;
    }
  }
  var we = 0;
  function uc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var pc, Ri, fc, hc, mc, Ai = !1, Fo = [], tr = null, rr = null, nr = null, Ln = /* @__PURE__ */ new Map(), Dn = /* @__PURE__ */ new Map(), or = [], xg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function gc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        tr = null;
        break;
      case "dragenter":
      case "dragleave":
        rr = null;
        break;
      case "mouseover":
      case "mouseout":
        nr = null;
        break;
      case "pointerover":
      case "pointerout":
        Ln.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Dn.delete(t.pointerId);
    }
  }
  function Vn(e, t, o, i, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: o, eventSystemFlags: i, nativeEvent: c, targetContainers: [l] }, t !== null && (t = Qn(t), t !== null && Ri(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function bg(e, t, o, i, l) {
    switch (t) {
      case "focusin":
        return tr = Vn(tr, e, t, o, i, l), !0;
      case "dragenter":
        return rr = Vn(rr, e, t, o, i, l), !0;
      case "mouseover":
        return nr = Vn(nr, e, t, o, i, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return Ln.set(c, Vn(Ln.get(c) || null, e, t, o, i, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, Dn.set(c, Vn(Dn.get(c) || null, e, t, o, i, l)), !0;
    }
    return !1;
  }
  function vc(e) {
    var t = Er(e.target);
    if (t !== null) {
      var o = Tr(t);
      if (o !== null) {
        if (t = o.tag, t === 13) {
          if (t = rc(o), t !== null) {
            e.blockedOn = t, mc(e.priority, function() {
              fc(o);
            });
            return;
          }
        } else if (t === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Oo(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var o = Li(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var i = new o.constructor(o.type, o);
        _i = i, o.target.dispatchEvent(i), _i = null;
      } else return t = Qn(o), t !== null && Ri(t), e.blockedOn = o, !1;
      t.shift();
    }
    return !0;
  }
  function yc(e, t, o) {
    Oo(e) && o.delete(t);
  }
  function _g() {
    Ai = !1, tr !== null && Oo(tr) && (tr = null), rr !== null && Oo(rr) && (rr = null), nr !== null && Oo(nr) && (nr = null), Ln.forEach(yc), Dn.forEach(yc);
  }
  function In(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ai || (Ai = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, _g)));
  }
  function Fn(e) {
    function t(l) {
      return In(l, e);
    }
    if (0 < Fo.length) {
      In(Fo[0], e);
      for (var o = 1; o < Fo.length; o++) {
        var i = Fo[o];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (tr !== null && In(tr, e), rr !== null && In(rr, e), nr !== null && In(nr, e), Ln.forEach(t), Dn.forEach(t), o = 0; o < or.length; o++) i = or[o], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < or.length && (o = or[0], o.blockedOn === null); ) vc(o), o.blockedOn === null && or.shift();
  }
  var Yr = $.ReactCurrentBatchConfig, Bo = !0;
  function kg(e, t, o, i) {
    var l = we, c = Yr.transition;
    Yr.transition = null;
    try {
      we = 1, Ni(e, t, o, i);
    } finally {
      we = l, Yr.transition = c;
    }
  }
  function Sg(e, t, o, i) {
    var l = we, c = Yr.transition;
    Yr.transition = null;
    try {
      we = 4, Ni(e, t, o, i);
    } finally {
      we = l, Yr.transition = c;
    }
  }
  function Ni(e, t, o, i) {
    if (Bo) {
      var l = Li(e, t, o, i);
      if (l === null) Zi(e, t, i, $o, o), gc(e, i);
      else if (bg(l, e, t, o, i)) i.stopPropagation();
      else if (gc(e, i), t & 4 && -1 < xg.indexOf(e)) {
        for (; l !== null; ) {
          var c = Qn(l);
          if (c !== null && pc(c), c = Li(e, t, o, i), c === null && Zi(e, t, i, $o, o), c === l) break;
          l = c;
        }
        l !== null && i.stopPropagation();
      } else Zi(e, t, i, null, o);
    }
  }
  var $o = null;
  function Li(e, t, o, i) {
    if ($o = null, e = ki(i), e = Er(e), e !== null) if (t = Tr(e), t === null) e = null;
    else if (o = t.tag, o === 13) {
      if (e = rc(t), e !== null) return e;
      e = null;
    } else if (o === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return $o = e, null;
  }
  function wc(e) {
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
        switch (ug()) {
          case Pi:
            return 1;
          case lc:
            return 4;
          case No:
          case pg:
            return 16;
          case dc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var ar = null, Di = null, Uo = null;
  function xc() {
    if (Uo) return Uo;
    var e, t = Di, o = t.length, i, l = "value" in ar ? ar.value : ar.textContent, c = l.length;
    for (e = 0; e < o && t[e] === l[e]; e++) ;
    var h = o - e;
    for (i = 1; i <= h && t[o - i] === l[c - i]; i++) ;
    return Uo = l.slice(e, 1 < i ? 1 - i : void 0);
  }
  function Wo(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ho() {
    return !0;
  }
  function bc() {
    return !1;
  }
  function ft(e) {
    function t(o, i, l, c, h) {
      this._reactName = o, this._targetInst = l, this.type = i, this.nativeEvent = c, this.target = h, this.currentTarget = null;
      for (var b in e) e.hasOwnProperty(b) && (o = e[b], this[b] = o ? o(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Ho : bc, this.isPropagationStopped = bc, this;
    }
    return L(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Ho);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Ho);
    }, persist: function() {
    }, isPersistent: Ho }), t;
  }
  var Xr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Vi = ft(Xr), On = L({}, Xr, { view: 0, detail: 0 }), Cg = ft(On), Ii, Fi, Bn, Ko = L({}, On, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Bi, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Bn && (Bn && e.type === "mousemove" ? (Ii = e.screenX - Bn.screenX, Fi = e.screenY - Bn.screenY) : Fi = Ii = 0, Bn = e), Ii);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Fi;
  } }), _c = ft(Ko), Tg = L({}, Ko, { dataTransfer: 0 }), Eg = ft(Tg), Pg = L({}, On, { relatedTarget: 0 }), Oi = ft(Pg), jg = L({}, Xr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Mg = ft(jg), zg = L({}, Xr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Rg = ft(zg), Ag = L({}, Xr, { data: 0 }), kc = ft(Ag), Ng = {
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
  }, Lg = {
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
  }, Dg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Vg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Dg[e]) ? !!t[e] : !1;
  }
  function Bi() {
    return Vg;
  }
  var Ig = L({}, On, { key: function(e) {
    if (e.key) {
      var t = Ng[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Wo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Lg[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Bi, charCode: function(e) {
    return e.type === "keypress" ? Wo(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Wo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Fg = ft(Ig), Og = L({}, Ko, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Sc = ft(Og), Bg = L({}, On, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Bi }), $g = ft(Bg), Ug = L({}, Xr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Wg = ft(Ug), Hg = L({}, Ko, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Kg = ft(Hg), Gg = [9, 13, 27, 32], $i = f && "CompositionEvent" in window, $n = null;
  f && "documentMode" in document && ($n = document.documentMode);
  var Yg = f && "TextEvent" in window && !$n, Cc = f && (!$i || $n && 8 < $n && 11 >= $n), Tc = " ", Ec = !1;
  function Pc(e, t) {
    switch (e) {
      case "keyup":
        return Gg.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function jc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var qr = !1;
  function Xg(e, t) {
    switch (e) {
      case "compositionend":
        return jc(t);
      case "keypress":
        return t.which !== 32 ? null : (Ec = !0, Tc);
      case "textInput":
        return e = t.data, e === Tc && Ec ? null : e;
      default:
        return null;
    }
  }
  function qg(e, t) {
    if (qr) return e === "compositionend" || !$i && Pc(e, t) ? (e = xc(), Uo = Di = ar = null, qr = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Cc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Qg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Mc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Qg[e.type] : t === "textarea";
  }
  function zc(e, t, o, i) {
    Qd(i), t = Qo(t, "onChange"), 0 < t.length && (o = new Vi("onChange", "change", null, o, i), e.push({ event: o, listeners: t }));
  }
  var Un = null, Wn = null;
  function Zg(e) {
    Xc(e, 0);
  }
  function Go(e) {
    var t = tn(e);
    if (Fd(t)) return e;
  }
  function Jg(e, t) {
    if (e === "change") return t;
  }
  var Rc = !1;
  if (f) {
    var Ui;
    if (f) {
      var Wi = "oninput" in document;
      if (!Wi) {
        var Ac = document.createElement("div");
        Ac.setAttribute("oninput", "return;"), Wi = typeof Ac.oninput == "function";
      }
      Ui = Wi;
    } else Ui = !1;
    Rc = Ui && (!document.documentMode || 9 < document.documentMode);
  }
  function Nc() {
    Un && (Un.detachEvent("onpropertychange", Lc), Wn = Un = null);
  }
  function Lc(e) {
    if (e.propertyName === "value" && Go(Wn)) {
      var t = [];
      zc(t, Wn, e, ki(e)), tc(Zg, t);
    }
  }
  function ev(e, t, o) {
    e === "focusin" ? (Nc(), Un = t, Wn = o, Un.attachEvent("onpropertychange", Lc)) : e === "focusout" && Nc();
  }
  function tv(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Go(Wn);
  }
  function rv(e, t) {
    if (e === "click") return Go(t);
  }
  function nv(e, t) {
    if (e === "input" || e === "change") return Go(t);
  }
  function ov(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : ov;
  function Hn(e, t) {
    if (Tt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var o = Object.keys(e), i = Object.keys(t);
    if (o.length !== i.length) return !1;
    for (i = 0; i < o.length; i++) {
      var l = o[i];
      if (!m.call(t, l) || !Tt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Dc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Vc(e, t) {
    var o = Dc(e);
    e = 0;
    for (var i; o; ) {
      if (o.nodeType === 3) {
        if (i = e + o.textContent.length, e <= t && i >= t) return { node: o, offset: t - e };
        e = i;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Dc(o);
    }
  }
  function Ic(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ic(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Fc() {
    for (var e = window, t = Mo(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof t.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = t.contentWindow;
      else break;
      t = Mo(e.document);
    }
    return t;
  }
  function Hi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function av(e) {
    var t = Fc(), o = e.focusedElem, i = e.selectionRange;
    if (t !== o && o && o.ownerDocument && Ic(o.ownerDocument.documentElement, o)) {
      if (i !== null && Hi(o)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in o) o.selectionStart = t, o.selectionEnd = Math.min(e, o.value.length);
        else if (e = (t = o.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = o.textContent.length, c = Math.min(i.start, l);
          i = i.end === void 0 ? c : Math.min(i.end, l), !e.extend && c > i && (l = i, i = c, c = l), l = Vc(o, c);
          var h = Vc(
            o,
            i
          );
          l && h && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), c > i ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = o; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < t.length; o++) e = t[o], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var iv = f && "documentMode" in document && 11 >= document.documentMode, Qr = null, Ki = null, Kn = null, Gi = !1;
  function Oc(e, t, o) {
    var i = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Gi || Qr == null || Qr !== Mo(i) || (i = Qr, "selectionStart" in i && Hi(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), Kn && Hn(Kn, i) || (Kn = i, i = Qo(Ki, "onSelect"), 0 < i.length && (t = new Vi("onSelect", "select", null, t, o), e.push({ event: t, listeners: i }), t.target = Qr)));
  }
  function Yo(e, t) {
    var o = {};
    return o[e.toLowerCase()] = t.toLowerCase(), o["Webkit" + e] = "webkit" + t, o["Moz" + e] = "moz" + t, o;
  }
  var Zr = { animationend: Yo("Animation", "AnimationEnd"), animationiteration: Yo("Animation", "AnimationIteration"), animationstart: Yo("Animation", "AnimationStart"), transitionend: Yo("Transition", "TransitionEnd") }, Yi = {}, Bc = {};
  f && (Bc = document.createElement("div").style, "AnimationEvent" in window || (delete Zr.animationend.animation, delete Zr.animationiteration.animation, delete Zr.animationstart.animation), "TransitionEvent" in window || delete Zr.transitionend.transition);
  function Xo(e) {
    if (Yi[e]) return Yi[e];
    if (!Zr[e]) return e;
    var t = Zr[e], o;
    for (o in t) if (t.hasOwnProperty(o) && o in Bc) return Yi[e] = t[o];
    return e;
  }
  var $c = Xo("animationend"), Uc = Xo("animationiteration"), Wc = Xo("animationstart"), Hc = Xo("transitionend"), Kc = /* @__PURE__ */ new Map(), Gc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ir(e, t) {
    Kc.set(e, t), p(t, [e]);
  }
  for (var Xi = 0; Xi < Gc.length; Xi++) {
    var qi = Gc[Xi], sv = qi.toLowerCase(), lv = qi[0].toUpperCase() + qi.slice(1);
    ir(sv, "on" + lv);
  }
  ir($c, "onAnimationEnd"), ir(Uc, "onAnimationIteration"), ir(Wc, "onAnimationStart"), ir("dblclick", "onDoubleClick"), ir("focusin", "onFocus"), ir("focusout", "onBlur"), ir(Hc, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), p("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), p("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), p("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), p("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Gn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), dv = new Set("cancel close invalid load scroll toggle".split(" ").concat(Gn));
  function Yc(e, t, o) {
    var i = e.type || "unknown-event";
    e.currentTarget = o, sg(i, t, void 0, e), e.currentTarget = null;
  }
  function Xc(e, t) {
    t = (t & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var i = e[o], l = i.event;
      i = i.listeners;
      e: {
        var c = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var b = i[h], _ = b.instance, j = b.currentTarget;
          if (b = b.listener, _ !== c && l.isPropagationStopped()) break e;
          Yc(l, b, j), c = _;
        }
        else for (h = 0; h < i.length; h++) {
          if (b = i[h], _ = b.instance, j = b.currentTarget, b = b.listener, _ !== c && l.isPropagationStopped()) break e;
          Yc(l, b, j), c = _;
        }
      }
    }
    if (Ao) throw e = Ei, Ao = !1, Ei = null, e;
  }
  function Te(e, t) {
    var o = t[os];
    o === void 0 && (o = t[os] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    o.has(i) || (qc(t, e, 2, !1), o.add(i));
  }
  function Qi(e, t, o) {
    var i = 0;
    t && (i |= 4), qc(o, e, i, t);
  }
  var qo = "_reactListening" + Math.random().toString(36).slice(2);
  function Yn(e) {
    if (!e[qo]) {
      e[qo] = !0, s.forEach(function(o) {
        o !== "selectionchange" && (dv.has(o) || Qi(o, !1, e), Qi(o, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[qo] || (t[qo] = !0, Qi("selectionchange", !1, t));
    }
  }
  function qc(e, t, o, i) {
    switch (wc(t)) {
      case 1:
        var l = kg;
        break;
      case 4:
        l = Sg;
        break;
      default:
        l = Ni;
    }
    o = l.bind(null, t, o, e), l = void 0, !Ti || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), i ? l !== void 0 ? e.addEventListener(t, o, { capture: !0, passive: l }) : e.addEventListener(t, o, !0) : l !== void 0 ? e.addEventListener(t, o, { passive: l }) : e.addEventListener(t, o, !1);
  }
  function Zi(e, t, o, i, l) {
    var c = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var h = i.tag;
      if (h === 3 || h === 4) {
        var b = i.stateNode.containerInfo;
        if (b === l || b.nodeType === 8 && b.parentNode === l) break;
        if (h === 4) for (h = i.return; h !== null; ) {
          var _ = h.tag;
          if ((_ === 3 || _ === 4) && (_ = h.stateNode.containerInfo, _ === l || _.nodeType === 8 && _.parentNode === l)) return;
          h = h.return;
        }
        for (; b !== null; ) {
          if (h = Er(b), h === null) return;
          if (_ = h.tag, _ === 5 || _ === 6) {
            i = c = h;
            continue e;
          }
          b = b.parentNode;
        }
      }
      i = i.return;
    }
    tc(function() {
      var j = c, F = ki(o), O = [];
      e: {
        var I = Kc.get(e);
        if (I !== void 0) {
          var Y = Vi, Q = e;
          switch (e) {
            case "keypress":
              if (Wo(o) === 0) break e;
            case "keydown":
            case "keyup":
              Y = Fg;
              break;
            case "focusin":
              Q = "focus", Y = Oi;
              break;
            case "focusout":
              Q = "blur", Y = Oi;
              break;
            case "beforeblur":
            case "afterblur":
              Y = Oi;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Y = _c;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = Eg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = $g;
              break;
            case $c:
            case Uc:
            case Wc:
              Y = Mg;
              break;
            case Hc:
              Y = Wg;
              break;
            case "scroll":
              Y = Cg;
              break;
            case "wheel":
              Y = Kg;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = Rg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Sc;
          }
          var ee = (t & 4) !== 0, De = !ee && e === "scroll", T = ee ? I !== null ? I + "Capture" : null : I;
          ee = [];
          for (var S = j, E; S !== null; ) {
            E = S;
            var H = E.stateNode;
            if (E.tag === 5 && H !== null && (E = H, T !== null && (H = Mn(S, T), H != null && ee.push(Xn(S, H, E)))), De) break;
            S = S.return;
          }
          0 < ee.length && (I = new Y(I, Q, null, o, F), O.push({ event: I, listeners: ee }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", I && o !== _i && (Q = o.relatedTarget || o.fromElement) && (Er(Q) || Q[Ht])) break e;
          if ((Y || I) && (I = F.window === F ? F : (I = F.ownerDocument) ? I.defaultView || I.parentWindow : window, Y ? (Q = o.relatedTarget || o.toElement, Y = j, Q = Q ? Er(Q) : null, Q !== null && (De = Tr(Q), Q !== De || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (Y = null, Q = j), Y !== Q)) {
            if (ee = _c, H = "onMouseLeave", T = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (ee = Sc, H = "onPointerLeave", T = "onPointerEnter", S = "pointer"), De = Y == null ? I : tn(Y), E = Q == null ? I : tn(Q), I = new ee(H, S + "leave", Y, o, F), I.target = De, I.relatedTarget = E, H = null, Er(F) === j && (ee = new ee(T, S + "enter", Q, o, F), ee.target = E, ee.relatedTarget = De, H = ee), De = H, Y && Q) t: {
              for (ee = Y, T = Q, S = 0, E = ee; E; E = Jr(E)) S++;
              for (E = 0, H = T; H; H = Jr(H)) E++;
              for (; 0 < S - E; ) ee = Jr(ee), S--;
              for (; 0 < E - S; ) T = Jr(T), E--;
              for (; S--; ) {
                if (ee === T || T !== null && ee === T.alternate) break t;
                ee = Jr(ee), T = Jr(T);
              }
              ee = null;
            }
            else ee = null;
            Y !== null && Qc(O, I, Y, ee, !1), Q !== null && De !== null && Qc(O, De, Q, ee, !0);
          }
        }
        e: {
          if (I = j ? tn(j) : window, Y = I.nodeName && I.nodeName.toLowerCase(), Y === "select" || Y === "input" && I.type === "file") var te = Jg;
          else if (Mc(I)) if (Rc) te = nv;
          else {
            te = tv;
            var re = ev;
          }
          else (Y = I.nodeName) && Y.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (te = rv);
          if (te && (te = te(e, j))) {
            zc(O, te, o, F);
            break e;
          }
          re && re(e, I, j), e === "focusout" && (re = I._wrapperState) && re.controlled && I.type === "number" && vi(I, "number", I.value);
        }
        switch (re = j ? tn(j) : window, e) {
          case "focusin":
            (Mc(re) || re.contentEditable === "true") && (Qr = re, Ki = j, Kn = null);
            break;
          case "focusout":
            Kn = Ki = Qr = null;
            break;
          case "mousedown":
            Gi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gi = !1, Oc(O, o, F);
            break;
          case "selectionchange":
            if (iv) break;
          case "keydown":
          case "keyup":
            Oc(O, o, F);
        }
        var ne;
        if ($i) e: {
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
        else qr ? Pc(e, o) && (le = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (le = "onCompositionStart");
        le && (Cc && o.locale !== "ko" && (qr || le !== "onCompositionStart" ? le === "onCompositionEnd" && qr && (ne = xc()) : (ar = F, Di = "value" in ar ? ar.value : ar.textContent, qr = !0)), re = Qo(j, le), 0 < re.length && (le = new kc(le, e, null, o, F), O.push({ event: le, listeners: re }), ne ? le.data = ne : (ne = jc(o), ne !== null && (le.data = ne)))), (ne = Yg ? Xg(e, o) : qg(e, o)) && (j = Qo(j, "onBeforeInput"), 0 < j.length && (F = new kc("onBeforeInput", "beforeinput", null, o, F), O.push({ event: F, listeners: j }), F.data = ne));
      }
      Xc(O, t);
    });
  }
  function Xn(e, t, o) {
    return { instance: e, listener: t, currentTarget: o };
  }
  function Qo(e, t) {
    for (var o = t + "Capture", i = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = Mn(e, o), c != null && i.unshift(Xn(e, c, l)), c = Mn(e, t), c != null && i.push(Xn(e, c, l))), e = e.return;
    }
    return i;
  }
  function Jr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Qc(e, t, o, i, l) {
    for (var c = t._reactName, h = []; o !== null && o !== i; ) {
      var b = o, _ = b.alternate, j = b.stateNode;
      if (_ !== null && _ === i) break;
      b.tag === 5 && j !== null && (b = j, l ? (_ = Mn(o, c), _ != null && h.unshift(Xn(o, _, b))) : l || (_ = Mn(o, c), _ != null && h.push(Xn(o, _, b)))), o = o.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var cv = /\r\n?/g, uv = /\u0000|\uFFFD/g;
  function Zc(e) {
    return (typeof e == "string" ? e : "" + e).replace(cv, `
`).replace(uv, "");
  }
  function Zo(e, t, o) {
    if (t = Zc(t), Zc(e) !== t && o) throw Error(a(425));
  }
  function Jo() {
  }
  var Ji = null, es = null;
  function ts(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var rs = typeof setTimeout == "function" ? setTimeout : void 0, pv = typeof clearTimeout == "function" ? clearTimeout : void 0, Jc = typeof Promise == "function" ? Promise : void 0, fv = typeof queueMicrotask == "function" ? queueMicrotask : typeof Jc < "u" ? function(e) {
    return Jc.resolve(null).then(e).catch(hv);
  } : rs;
  function hv(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ns(e, t) {
    var o = t, i = 0;
    do {
      var l = o.nextSibling;
      if (e.removeChild(o), l && l.nodeType === 8) if (o = l.data, o === "/$") {
        if (i === 0) {
          e.removeChild(l), Fn(t);
          return;
        }
        i--;
      } else o !== "$" && o !== "$?" && o !== "$!" || i++;
      o = l;
    } while (o);
    Fn(t);
  }
  function sr(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function eu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var o = e.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (t === 0) return e;
          t--;
        } else o === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var en = Math.random().toString(36).slice(2), Vt = "__reactFiber$" + en, qn = "__reactProps$" + en, Ht = "__reactContainer$" + en, os = "__reactEvents$" + en, mv = "__reactListeners$" + en, gv = "__reactHandles$" + en;
  function Er(e) {
    var t = e[Vt];
    if (t) return t;
    for (var o = e.parentNode; o; ) {
      if (t = o[Ht] || o[Vt]) {
        if (o = t.alternate, t.child !== null || o !== null && o.child !== null) for (e = eu(e); e !== null; ) {
          if (o = e[Vt]) return o;
          e = eu(e);
        }
        return t;
      }
      e = o, o = e.parentNode;
    }
    return null;
  }
  function Qn(e) {
    return e = e[Vt] || e[Ht], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function tn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function ea(e) {
    return e[qn] || null;
  }
  var as = [], rn = -1;
  function lr(e) {
    return { current: e };
  }
  function Ee(e) {
    0 > rn || (e.current = as[rn], as[rn] = null, rn--);
  }
  function Ce(e, t) {
    rn++, as[rn] = e.current, e.current = t;
  }
  var dr = {}, Xe = lr(dr), at = lr(!1), Pr = dr;
  function nn(e, t) {
    var o = e.type.contextTypes;
    if (!o) return dr;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in o) l[c] = t[c];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function it(e) {
    return e = e.childContextTypes, e != null;
  }
  function ta() {
    Ee(at), Ee(Xe);
  }
  function tu(e, t, o) {
    if (Xe.current !== dr) throw Error(a(168));
    Ce(Xe, t), Ce(at, o);
  }
  function ru(e, t, o) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return o;
    i = i.getChildContext();
    for (var l in i) if (!(l in t)) throw Error(a(108, Se(e) || "Unknown", l));
    return L({}, o, i);
  }
  function ra(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || dr, Pr = Xe.current, Ce(Xe, e), Ce(at, at.current), !0;
  }
  function nu(e, t, o) {
    var i = e.stateNode;
    if (!i) throw Error(a(169));
    o ? (e = ru(e, t, Pr), i.__reactInternalMemoizedMergedChildContext = e, Ee(at), Ee(Xe), Ce(Xe, e)) : Ee(at), Ce(at, o);
  }
  var Kt = null, na = !1, is = !1;
  function ou(e) {
    Kt === null ? Kt = [e] : Kt.push(e);
  }
  function vv(e) {
    na = !0, ou(e);
  }
  function cr() {
    if (!is && Kt !== null) {
      is = !0;
      var e = 0, t = we;
      try {
        var o = Kt;
        for (we = 1; e < o.length; e++) {
          var i = o[e];
          do
            i = i(!0);
          while (i !== null);
        }
        Kt = null, na = !1;
      } catch (l) {
        throw Kt !== null && (Kt = Kt.slice(e + 1)), ic(Pi, cr), l;
      } finally {
        we = t, is = !1;
      }
    }
    return null;
  }
  var on = [], an = 0, oa = null, aa = 0, vt = [], yt = 0, jr = null, Gt = 1, Yt = "";
  function Mr(e, t) {
    on[an++] = aa, on[an++] = oa, oa = e, aa = t;
  }
  function au(e, t, o) {
    vt[yt++] = Gt, vt[yt++] = Yt, vt[yt++] = jr, jr = e;
    var i = Gt;
    e = Yt;
    var l = 32 - Ct(i) - 1;
    i &= ~(1 << l), o += 1;
    var c = 32 - Ct(t) + l;
    if (30 < c) {
      var h = l - l % 5;
      c = (i & (1 << h) - 1).toString(32), i >>= h, l -= h, Gt = 1 << 32 - Ct(t) + l | o << l | i, Yt = c + e;
    } else Gt = 1 << c | o << l | i, Yt = e;
  }
  function ss(e) {
    e.return !== null && (Mr(e, 1), au(e, 1, 0));
  }
  function ls(e) {
    for (; e === oa; ) oa = on[--an], on[an] = null, aa = on[--an], on[an] = null;
    for (; e === jr; ) jr = vt[--yt], vt[yt] = null, Yt = vt[--yt], vt[yt] = null, Gt = vt[--yt], vt[yt] = null;
  }
  var ht = null, mt = null, Me = !1, Et = null;
  function iu(e, t) {
    var o = _t(5, null, null, 0);
    o.elementType = "DELETED", o.stateNode = t, o.return = e, t = e.deletions, t === null ? (e.deletions = [o], e.flags |= 16) : t.push(o);
  }
  function su(e, t) {
    switch (e.tag) {
      case 5:
        var o = e.type;
        return t = t.nodeType !== 1 || o.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ht = e, mt = sr(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ht = e, mt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (o = jr !== null ? { id: Gt, overflow: Yt } : null, e.memoizedState = { dehydrated: t, treeContext: o, retryLane: 1073741824 }, o = _t(18, null, null, 0), o.stateNode = t, o.return = e, e.child = o, ht = e, mt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ds(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function cs(e) {
    if (Me) {
      var t = mt;
      if (t) {
        var o = t;
        if (!su(e, t)) {
          if (ds(e)) throw Error(a(418));
          t = sr(o.nextSibling);
          var i = ht;
          t && su(e, t) ? iu(i, o) : (e.flags = e.flags & -4097 | 2, Me = !1, ht = e);
        }
      } else {
        if (ds(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, Me = !1, ht = e;
      }
    }
  }
  function lu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ht = e;
  }
  function ia(e) {
    if (e !== ht) return !1;
    if (!Me) return lu(e), Me = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ts(e.type, e.memoizedProps)), t && (t = mt)) {
      if (ds(e)) throw du(), Error(a(418));
      for (; t; ) iu(e, t), t = sr(t.nextSibling);
    }
    if (lu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var o = e.data;
            if (o === "/$") {
              if (t === 0) {
                mt = sr(e.nextSibling);
                break e;
              }
              t--;
            } else o !== "$" && o !== "$!" && o !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        mt = null;
      }
    } else mt = ht ? sr(e.stateNode.nextSibling) : null;
    return !0;
  }
  function du() {
    for (var e = mt; e; ) e = sr(e.nextSibling);
  }
  function sn() {
    mt = ht = null, Me = !1;
  }
  function us(e) {
    Et === null ? Et = [e] : Et.push(e);
  }
  var yv = $.ReactCurrentBatchConfig;
  function Zn(e, t, o) {
    if (e = o.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (o._owner) {
        if (o = o._owner, o) {
          if (o.tag !== 1) throw Error(a(309));
          var i = o.stateNode;
        }
        if (!i) throw Error(a(147, e));
        var l = i, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(h) {
          var b = l.refs;
          h === null ? delete b[c] : b[c] = h;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!o._owner) throw Error(a(290, e));
    }
    return e;
  }
  function sa(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function cu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function uu(e) {
    function t(T, S) {
      if (e) {
        var E = T.deletions;
        E === null ? (T.deletions = [S], T.flags |= 16) : E.push(S);
      }
    }
    function o(T, S) {
      if (!e) return null;
      for (; S !== null; ) t(T, S), S = S.sibling;
      return null;
    }
    function i(T, S) {
      for (T = /* @__PURE__ */ new Map(); S !== null; ) S.key !== null ? T.set(S.key, S) : T.set(S.index, S), S = S.sibling;
      return T;
    }
    function l(T, S) {
      return T = yr(T, S), T.index = 0, T.sibling = null, T;
    }
    function c(T, S, E) {
      return T.index = E, e ? (E = T.alternate, E !== null ? (E = E.index, E < S ? (T.flags |= 2, S) : E) : (T.flags |= 2, S)) : (T.flags |= 1048576, S);
    }
    function h(T) {
      return e && T.alternate === null && (T.flags |= 2), T;
    }
    function b(T, S, E, H) {
      return S === null || S.tag !== 6 ? (S = rl(E, T.mode, H), S.return = T, S) : (S = l(S, E), S.return = T, S);
    }
    function _(T, S, E, H) {
      var te = E.type;
      return te === J ? F(T, S, E.props.children, H, E.key) : S !== null && (S.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ce && cu(te) === S.type) ? (H = l(S, E.props), H.ref = Zn(T, S, E), H.return = T, H) : (H = za(E.type, E.key, E.props, null, T.mode, H), H.ref = Zn(T, S, E), H.return = T, H);
    }
    function j(T, S, E, H) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== E.containerInfo || S.stateNode.implementation !== E.implementation ? (S = nl(E, T.mode, H), S.return = T, S) : (S = l(S, E.children || []), S.return = T, S);
    }
    function F(T, S, E, H, te) {
      return S === null || S.tag !== 7 ? (S = Ir(E, T.mode, H, te), S.return = T, S) : (S = l(S, E), S.return = T, S);
    }
    function O(T, S, E) {
      if (typeof S == "string" && S !== "" || typeof S == "number") return S = rl("" + S, T.mode, E), S.return = T, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case X:
            return E = za(S.type, S.key, S.props, null, T.mode, E), E.ref = Zn(T, null, S), E.return = T, E;
          case oe:
            return S = nl(S, T.mode, E), S.return = T, S;
          case ce:
            var H = S._init;
            return O(T, H(S._payload), E);
        }
        if (En(S) || R(S)) return S = Ir(S, T.mode, E, null), S.return = T, S;
        sa(T, S);
      }
      return null;
    }
    function I(T, S, E, H) {
      var te = S !== null ? S.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return te !== null ? null : b(T, S, "" + E, H);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case X:
            return E.key === te ? _(T, S, E, H) : null;
          case oe:
            return E.key === te ? j(T, S, E, H) : null;
          case ce:
            return te = E._init, I(
              T,
              S,
              te(E._payload),
              H
            );
        }
        if (En(E) || R(E)) return te !== null ? null : F(T, S, E, H, null);
        sa(T, E);
      }
      return null;
    }
    function Y(T, S, E, H, te) {
      if (typeof H == "string" && H !== "" || typeof H == "number") return T = T.get(E) || null, b(S, T, "" + H, te);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case X:
            return T = T.get(H.key === null ? E : H.key) || null, _(S, T, H, te);
          case oe:
            return T = T.get(H.key === null ? E : H.key) || null, j(S, T, H, te);
          case ce:
            var re = H._init;
            return Y(T, S, E, re(H._payload), te);
        }
        if (En(H) || R(H)) return T = T.get(E) || null, F(S, T, H, te, null);
        sa(S, H);
      }
      return null;
    }
    function Q(T, S, E, H) {
      for (var te = null, re = null, ne = S, le = S = 0, We = null; ne !== null && le < E.length; le++) {
        ne.index > le ? (We = ne, ne = null) : We = ne.sibling;
        var ve = I(T, ne, E[le], H);
        if (ve === null) {
          ne === null && (ne = We);
          break;
        }
        e && ne && ve.alternate === null && t(T, ne), S = c(ve, S, le), re === null ? te = ve : re.sibling = ve, re = ve, ne = We;
      }
      if (le === E.length) return o(T, ne), Me && Mr(T, le), te;
      if (ne === null) {
        for (; le < E.length; le++) ne = O(T, E[le], H), ne !== null && (S = c(ne, S, le), re === null ? te = ne : re.sibling = ne, re = ne);
        return Me && Mr(T, le), te;
      }
      for (ne = i(T, ne); le < E.length; le++) We = Y(ne, T, le, E[le], H), We !== null && (e && We.alternate !== null && ne.delete(We.key === null ? le : We.key), S = c(We, S, le), re === null ? te = We : re.sibling = We, re = We);
      return e && ne.forEach(function(wr) {
        return t(T, wr);
      }), Me && Mr(T, le), te;
    }
    function ee(T, S, E, H) {
      var te = R(E);
      if (typeof te != "function") throw Error(a(150));
      if (E = te.call(E), E == null) throw Error(a(151));
      for (var re = te = null, ne = S, le = S = 0, We = null, ve = E.next(); ne !== null && !ve.done; le++, ve = E.next()) {
        ne.index > le ? (We = ne, ne = null) : We = ne.sibling;
        var wr = I(T, ne, ve.value, H);
        if (wr === null) {
          ne === null && (ne = We);
          break;
        }
        e && ne && wr.alternate === null && t(T, ne), S = c(wr, S, le), re === null ? te = wr : re.sibling = wr, re = wr, ne = We;
      }
      if (ve.done) return o(
        T,
        ne
      ), Me && Mr(T, le), te;
      if (ne === null) {
        for (; !ve.done; le++, ve = E.next()) ve = O(T, ve.value, H), ve !== null && (S = c(ve, S, le), re === null ? te = ve : re.sibling = ve, re = ve);
        return Me && Mr(T, le), te;
      }
      for (ne = i(T, ne); !ve.done; le++, ve = E.next()) ve = Y(ne, T, le, ve.value, H), ve !== null && (e && ve.alternate !== null && ne.delete(ve.key === null ? le : ve.key), S = c(ve, S, le), re === null ? te = ve : re.sibling = ve, re = ve);
      return e && ne.forEach(function(Qv) {
        return t(T, Qv);
      }), Me && Mr(T, le), te;
    }
    function De(T, S, E, H) {
      if (typeof E == "object" && E !== null && E.type === J && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case X:
            e: {
              for (var te = E.key, re = S; re !== null; ) {
                if (re.key === te) {
                  if (te = E.type, te === J) {
                    if (re.tag === 7) {
                      o(T, re.sibling), S = l(re, E.props.children), S.return = T, T = S;
                      break e;
                    }
                  } else if (re.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ce && cu(te) === re.type) {
                    o(T, re.sibling), S = l(re, E.props), S.ref = Zn(T, re, E), S.return = T, T = S;
                    break e;
                  }
                  o(T, re);
                  break;
                } else t(T, re);
                re = re.sibling;
              }
              E.type === J ? (S = Ir(E.props.children, T.mode, H, E.key), S.return = T, T = S) : (H = za(E.type, E.key, E.props, null, T.mode, H), H.ref = Zn(T, S, E), H.return = T, T = H);
            }
            return h(T);
          case oe:
            e: {
              for (re = E.key; S !== null; ) {
                if (S.key === re) if (S.tag === 4 && S.stateNode.containerInfo === E.containerInfo && S.stateNode.implementation === E.implementation) {
                  o(T, S.sibling), S = l(S, E.children || []), S.return = T, T = S;
                  break e;
                } else {
                  o(T, S);
                  break;
                }
                else t(T, S);
                S = S.sibling;
              }
              S = nl(E, T.mode, H), S.return = T, T = S;
            }
            return h(T);
          case ce:
            return re = E._init, De(T, S, re(E._payload), H);
        }
        if (En(E)) return Q(T, S, E, H);
        if (R(E)) return ee(T, S, E, H);
        sa(T, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, S !== null && S.tag === 6 ? (o(T, S.sibling), S = l(S, E), S.return = T, T = S) : (o(T, S), S = rl(E, T.mode, H), S.return = T, T = S), h(T)) : o(T, S);
    }
    return De;
  }
  var ln = uu(!0), pu = uu(!1), la = lr(null), da = null, dn = null, ps = null;
  function fs() {
    ps = dn = da = null;
  }
  function hs(e) {
    var t = la.current;
    Ee(la), e._currentValue = t;
  }
  function ms(e, t, o) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === o) break;
      e = e.return;
    }
  }
  function cn(e, t) {
    da = e, ps = dn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (st = !0), e.firstContext = null);
  }
  function wt(e) {
    var t = e._currentValue;
    if (ps !== e) if (e = { context: e, memoizedValue: t, next: null }, dn === null) {
      if (da === null) throw Error(a(308));
      dn = e, da.dependencies = { lanes: 0, firstContext: e };
    } else dn = dn.next = e;
    return t;
  }
  var zr = null;
  function gs(e) {
    zr === null ? zr = [e] : zr.push(e);
  }
  function fu(e, t, o, i) {
    var l = t.interleaved;
    return l === null ? (o.next = o, gs(t)) : (o.next = l.next, l.next = o), t.interleaved = o, Xt(e, i);
  }
  function Xt(e, t) {
    e.lanes |= t;
    var o = e.alternate;
    for (o !== null && (o.lanes |= t), o = e, e = e.return; e !== null; ) e.childLanes |= t, o = e.alternate, o !== null && (o.childLanes |= t), o = e, e = e.return;
    return o.tag === 3 ? o.stateNode : null;
  }
  var ur = !1;
  function vs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function hu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function qt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function pr(e, t, o) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (ge & 2) !== 0) {
      var l = i.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), i.pending = t, Xt(e, o);
    }
    return l = i.interleaved, l === null ? (t.next = t, gs(i)) : (t.next = l.next, l.next = t), i.interleaved = t, Xt(e, o);
  }
  function ca(e, t, o) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (o & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, o |= i, t.lanes = o, zi(e, o);
    }
  }
  function mu(e, t) {
    var o = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, o === i)) {
      var l = null, c = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var h = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
          c === null ? l = c = h : c = c.next = h, o = o.next;
        } while (o !== null);
        c === null ? l = c = t : c = c.next = t;
      } else l = c = t;
      o = { baseState: i.baseState, firstBaseUpdate: l, lastBaseUpdate: c, shared: i.shared, effects: i.effects }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = t : e.next = t, o.lastBaseUpdate = t;
  }
  function ua(e, t, o, i) {
    var l = e.updateQueue;
    ur = !1;
    var c = l.firstBaseUpdate, h = l.lastBaseUpdate, b = l.shared.pending;
    if (b !== null) {
      l.shared.pending = null;
      var _ = b, j = _.next;
      _.next = null, h === null ? c = j : h.next = j, h = _;
      var F = e.alternate;
      F !== null && (F = F.updateQueue, b = F.lastBaseUpdate, b !== h && (b === null ? F.firstBaseUpdate = j : b.next = j, F.lastBaseUpdate = _));
    }
    if (c !== null) {
      var O = l.baseState;
      h = 0, F = j = _ = null, b = c;
      do {
        var I = b.lane, Y = b.eventTime;
        if ((i & I) === I) {
          F !== null && (F = F.next = {
            eventTime: Y,
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          });
          e: {
            var Q = e, ee = b;
            switch (I = t, Y = o, ee.tag) {
              case 1:
                if (Q = ee.payload, typeof Q == "function") {
                  O = Q.call(Y, O, I);
                  break e;
                }
                O = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = ee.payload, I = typeof Q == "function" ? Q.call(Y, O, I) : Q, I == null) break e;
                O = L({}, O, I);
                break e;
              case 2:
                ur = !0;
            }
          }
          b.callback !== null && b.lane !== 0 && (e.flags |= 64, I = l.effects, I === null ? l.effects = [b] : I.push(b));
        } else Y = { eventTime: Y, lane: I, tag: b.tag, payload: b.payload, callback: b.callback, next: null }, F === null ? (j = F = Y, _ = O) : F = F.next = Y, h |= I;
        if (b = b.next, b === null) {
          if (b = l.shared.pending, b === null) break;
          I = b, b = I.next, I.next = null, l.lastBaseUpdate = I, l.shared.pending = null;
        }
      } while (!0);
      if (F === null && (_ = O), l.baseState = _, l.firstBaseUpdate = j, l.lastBaseUpdate = F, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      Nr |= h, e.lanes = h, e.memoizedState = O;
    }
  }
  function gu(e, t, o) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], l = i.callback;
      if (l !== null) {
        if (i.callback = null, i = o, typeof l != "function") throw Error(a(191, l));
        l.call(i);
      }
    }
  }
  var Jn = {}, It = lr(Jn), eo = lr(Jn), to = lr(Jn);
  function Rr(e) {
    if (e === Jn) throw Error(a(174));
    return e;
  }
  function ys(e, t) {
    switch (Ce(to, t), Ce(eo, e), Ce(It, Jn), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : wi(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = wi(t, e);
    }
    Ee(It), Ce(It, t);
  }
  function un() {
    Ee(It), Ee(eo), Ee(to);
  }
  function vu(e) {
    Rr(to.current);
    var t = Rr(It.current), o = wi(t, e.type);
    t !== o && (Ce(eo, e), Ce(It, o));
  }
  function ws(e) {
    eo.current === e && (Ee(It), Ee(eo));
  }
  var ze = lr(0);
  function pa(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var o = t.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || o.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var xs = [];
  function bs() {
    for (var e = 0; e < xs.length; e++) xs[e]._workInProgressVersionPrimary = null;
    xs.length = 0;
  }
  var fa = $.ReactCurrentDispatcher, _s = $.ReactCurrentBatchConfig, Ar = 0, Re = null, Fe = null, $e = null, ha = !1, ro = !1, no = 0, wv = 0;
  function qe() {
    throw Error(a(321));
  }
  function ks(e, t) {
    if (t === null) return !1;
    for (var o = 0; o < t.length && o < e.length; o++) if (!Tt(e[o], t[o])) return !1;
    return !0;
  }
  function Ss(e, t, o, i, l, c) {
    if (Ar = c, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fa.current = e === null || e.memoizedState === null ? kv : Sv, e = o(i, l), ro) {
      c = 0;
      do {
        if (ro = !1, no = 0, 25 <= c) throw Error(a(301));
        c += 1, $e = Fe = null, t.updateQueue = null, fa.current = Cv, e = o(i, l);
      } while (ro);
    }
    if (fa.current = va, t = Fe !== null && Fe.next !== null, Ar = 0, $e = Fe = Re = null, ha = !1, t) throw Error(a(300));
    return e;
  }
  function Cs() {
    var e = no !== 0;
    return no = 0, e;
  }
  function Ft() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return $e === null ? Re.memoizedState = $e = e : $e = $e.next = e, $e;
  }
  function xt() {
    if (Fe === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Fe.next;
    var t = $e === null ? Re.memoizedState : $e.next;
    if (t !== null) $e = t, Fe = e;
    else {
      if (e === null) throw Error(a(310));
      Fe = e, e = { memoizedState: Fe.memoizedState, baseState: Fe.baseState, baseQueue: Fe.baseQueue, queue: Fe.queue, next: null }, $e === null ? Re.memoizedState = $e = e : $e = $e.next = e;
    }
    return $e;
  }
  function oo(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ts(e) {
    var t = xt(), o = t.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = e;
    var i = Fe, l = i.baseQueue, c = o.pending;
    if (c !== null) {
      if (l !== null) {
        var h = l.next;
        l.next = c.next, c.next = h;
      }
      i.baseQueue = l = c, o.pending = null;
    }
    if (l !== null) {
      c = l.next, i = i.baseState;
      var b = h = null, _ = null, j = c;
      do {
        var F = j.lane;
        if ((Ar & F) === F) _ !== null && (_ = _.next = { lane: 0, action: j.action, hasEagerState: j.hasEagerState, eagerState: j.eagerState, next: null }), i = j.hasEagerState ? j.eagerState : e(i, j.action);
        else {
          var O = {
            lane: F,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          };
          _ === null ? (b = _ = O, h = i) : _ = _.next = O, Re.lanes |= F, Nr |= F;
        }
        j = j.next;
      } while (j !== null && j !== c);
      _ === null ? h = i : _.next = b, Tt(i, t.memoizedState) || (st = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = _, o.lastRenderedState = i;
    }
    if (e = o.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, Re.lanes |= c, Nr |= c, l = l.next;
      while (l !== e);
    } else l === null && (o.lanes = 0);
    return [t.memoizedState, o.dispatch];
  }
  function Es(e) {
    var t = xt(), o = t.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = e;
    var i = o.dispatch, l = o.pending, c = t.memoizedState;
    if (l !== null) {
      o.pending = null;
      var h = l = l.next;
      do
        c = e(c, h.action), h = h.next;
      while (h !== l);
      Tt(c, t.memoizedState) || (st = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), o.lastRenderedState = c;
    }
    return [c, i];
  }
  function yu() {
  }
  function wu(e, t) {
    var o = Re, i = xt(), l = t(), c = !Tt(i.memoizedState, l);
    if (c && (i.memoizedState = l, st = !0), i = i.queue, Ps(_u.bind(null, o, i, e), [e]), i.getSnapshot !== t || c || $e !== null && $e.memoizedState.tag & 1) {
      if (o.flags |= 2048, ao(9, bu.bind(null, o, i, l, t), void 0, null), Ue === null) throw Error(a(349));
      (Ar & 30) !== 0 || xu(o, t, l);
    }
    return l;
  }
  function xu(e, t, o) {
    e.flags |= 16384, e = { getSnapshot: t, value: o }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.stores = [e]) : (o = t.stores, o === null ? t.stores = [e] : o.push(e));
  }
  function bu(e, t, o, i) {
    t.value = o, t.getSnapshot = i, ku(t) && Su(e);
  }
  function _u(e, t, o) {
    return o(function() {
      ku(t) && Su(e);
    });
  }
  function ku(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var o = t();
      return !Tt(e, o);
    } catch {
      return !0;
    }
  }
  function Su(e) {
    var t = Xt(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function Cu(e) {
    var t = Ft();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: oo, lastRenderedState: e }, t.queue = e, e = e.dispatch = _v.bind(null, Re, e), [t.memoizedState, e];
  }
  function ao(e, t, o, i) {
    return e = { tag: e, create: t, destroy: o, deps: i, next: null }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.lastEffect = e.next = e) : (o = t.lastEffect, o === null ? t.lastEffect = e.next = e : (i = o.next, o.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function Tu() {
    return xt().memoizedState;
  }
  function ma(e, t, o, i) {
    var l = Ft();
    Re.flags |= e, l.memoizedState = ao(1 | t, o, void 0, i === void 0 ? null : i);
  }
  function ga(e, t, o, i) {
    var l = xt();
    i = i === void 0 ? null : i;
    var c = void 0;
    if (Fe !== null) {
      var h = Fe.memoizedState;
      if (c = h.destroy, i !== null && ks(i, h.deps)) {
        l.memoizedState = ao(t, o, c, i);
        return;
      }
    }
    Re.flags |= e, l.memoizedState = ao(1 | t, o, c, i);
  }
  function Eu(e, t) {
    return ma(8390656, 8, e, t);
  }
  function Ps(e, t) {
    return ga(2048, 8, e, t);
  }
  function Pu(e, t) {
    return ga(4, 2, e, t);
  }
  function ju(e, t) {
    return ga(4, 4, e, t);
  }
  function Mu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function zu(e, t, o) {
    return o = o != null ? o.concat([e]) : null, ga(4, 4, Mu.bind(null, t, e), o);
  }
  function js() {
  }
  function Ru(e, t) {
    var o = xt();
    t = t === void 0 ? null : t;
    var i = o.memoizedState;
    return i !== null && t !== null && ks(t, i[1]) ? i[0] : (o.memoizedState = [e, t], e);
  }
  function Au(e, t) {
    var o = xt();
    t = t === void 0 ? null : t;
    var i = o.memoizedState;
    return i !== null && t !== null && ks(t, i[1]) ? i[0] : (e = e(), o.memoizedState = [e, t], e);
  }
  function Nu(e, t, o) {
    return (Ar & 21) === 0 ? (e.baseState && (e.baseState = !1, st = !0), e.memoizedState = o) : (Tt(o, t) || (o = cc(), Re.lanes |= o, Nr |= o, e.baseState = !0), t);
  }
  function xv(e, t) {
    var o = we;
    we = o !== 0 && 4 > o ? o : 4, e(!0);
    var i = _s.transition;
    _s.transition = {};
    try {
      e(!1), t();
    } finally {
      we = o, _s.transition = i;
    }
  }
  function Lu() {
    return xt().memoizedState;
  }
  function bv(e, t, o) {
    var i = gr(e);
    if (o = { lane: i, action: o, hasEagerState: !1, eagerState: null, next: null }, Du(e)) Vu(t, o);
    else if (o = fu(e, t, o, i), o !== null) {
      var l = tt();
      zt(o, e, i, l), Iu(o, t, i);
    }
  }
  function _v(e, t, o) {
    var i = gr(e), l = { lane: i, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (Du(e)) Vu(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var h = t.lastRenderedState, b = c(h, o);
        if (l.hasEagerState = !0, l.eagerState = b, Tt(b, h)) {
          var _ = t.interleaved;
          _ === null ? (l.next = l, gs(t)) : (l.next = _.next, _.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      o = fu(e, t, l, i), o !== null && (l = tt(), zt(o, e, i, l), Iu(o, t, i));
    }
  }
  function Du(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function Vu(e, t) {
    ro = ha = !0;
    var o = e.pending;
    o === null ? t.next = t : (t.next = o.next, o.next = t), e.pending = t;
  }
  function Iu(e, t, o) {
    if ((o & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, o |= i, t.lanes = o, zi(e, o);
    }
  }
  var va = { readContext: wt, useCallback: qe, useContext: qe, useEffect: qe, useImperativeHandle: qe, useInsertionEffect: qe, useLayoutEffect: qe, useMemo: qe, useReducer: qe, useRef: qe, useState: qe, useDebugValue: qe, useDeferredValue: qe, useTransition: qe, useMutableSource: qe, useSyncExternalStore: qe, useId: qe, unstable_isNewReconciler: !1 }, kv = { readContext: wt, useCallback: function(e, t) {
    return Ft().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: wt, useEffect: Eu, useImperativeHandle: function(e, t, o) {
    return o = o != null ? o.concat([e]) : null, ma(
      4194308,
      4,
      Mu.bind(null, t, e),
      o
    );
  }, useLayoutEffect: function(e, t) {
    return ma(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ma(4, 2, e, t);
  }, useMemo: function(e, t) {
    var o = Ft();
    return t = t === void 0 ? null : t, e = e(), o.memoizedState = [e, t], e;
  }, useReducer: function(e, t, o) {
    var i = Ft();
    return t = o !== void 0 ? o(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = bv.bind(null, Re, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = Ft();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Cu, useDebugValue: js, useDeferredValue: function(e) {
    return Ft().memoizedState = e;
  }, useTransition: function() {
    var e = Cu(!1), t = e[0];
    return e = xv.bind(null, e[1]), Ft().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, o) {
    var i = Re, l = Ft();
    if (Me) {
      if (o === void 0) throw Error(a(407));
      o = o();
    } else {
      if (o = t(), Ue === null) throw Error(a(349));
      (Ar & 30) !== 0 || xu(i, t, o);
    }
    l.memoizedState = o;
    var c = { value: o, getSnapshot: t };
    return l.queue = c, Eu(_u.bind(
      null,
      i,
      c,
      e
    ), [e]), i.flags |= 2048, ao(9, bu.bind(null, i, c, o, t), void 0, null), o;
  }, useId: function() {
    var e = Ft(), t = Ue.identifierPrefix;
    if (Me) {
      var o = Yt, i = Gt;
      o = (i & ~(1 << 32 - Ct(i) - 1)).toString(32) + o, t = ":" + t + "R" + o, o = no++, 0 < o && (t += "H" + o.toString(32)), t += ":";
    } else o = wv++, t = ":" + t + "r" + o.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Sv = {
    readContext: wt,
    useCallback: Ru,
    useContext: wt,
    useEffect: Ps,
    useImperativeHandle: zu,
    useInsertionEffect: Pu,
    useLayoutEffect: ju,
    useMemo: Au,
    useReducer: Ts,
    useRef: Tu,
    useState: function() {
      return Ts(oo);
    },
    useDebugValue: js,
    useDeferredValue: function(e) {
      var t = xt();
      return Nu(t, Fe.memoizedState, e);
    },
    useTransition: function() {
      var e = Ts(oo)[0], t = xt().memoizedState;
      return [e, t];
    },
    useMutableSource: yu,
    useSyncExternalStore: wu,
    useId: Lu,
    unstable_isNewReconciler: !1
  }, Cv = { readContext: wt, useCallback: Ru, useContext: wt, useEffect: Ps, useImperativeHandle: zu, useInsertionEffect: Pu, useLayoutEffect: ju, useMemo: Au, useReducer: Es, useRef: Tu, useState: function() {
    return Es(oo);
  }, useDebugValue: js, useDeferredValue: function(e) {
    var t = xt();
    return Fe === null ? t.memoizedState = e : Nu(t, Fe.memoizedState, e);
  }, useTransition: function() {
    var e = Es(oo)[0], t = xt().memoizedState;
    return [e, t];
  }, useMutableSource: yu, useSyncExternalStore: wu, useId: Lu, unstable_isNewReconciler: !1 };
  function Pt(e, t) {
    if (e && e.defaultProps) {
      t = L({}, t), e = e.defaultProps;
      for (var o in e) t[o] === void 0 && (t[o] = e[o]);
      return t;
    }
    return t;
  }
  function Ms(e, t, o, i) {
    t = e.memoizedState, o = o(i, t), o = o == null ? t : L({}, t, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var ya = { isMounted: function(e) {
    return (e = e._reactInternals) ? Tr(e) === e : !1;
  }, enqueueSetState: function(e, t, o) {
    e = e._reactInternals;
    var i = tt(), l = gr(e), c = qt(i, l);
    c.payload = t, o != null && (c.callback = o), t = pr(e, c, l), t !== null && (zt(t, e, l, i), ca(t, e, l));
  }, enqueueReplaceState: function(e, t, o) {
    e = e._reactInternals;
    var i = tt(), l = gr(e), c = qt(i, l);
    c.tag = 1, c.payload = t, o != null && (c.callback = o), t = pr(e, c, l), t !== null && (zt(t, e, l, i), ca(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var o = tt(), i = gr(e), l = qt(o, i);
    l.tag = 2, t != null && (l.callback = t), t = pr(e, l, i), t !== null && (zt(t, e, i, o), ca(t, e, i));
  } };
  function Fu(e, t, o, i, l, c, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, c, h) : t.prototype && t.prototype.isPureReactComponent ? !Hn(o, i) || !Hn(l, c) : !0;
  }
  function Ou(e, t, o) {
    var i = !1, l = dr, c = t.contextType;
    return typeof c == "object" && c !== null ? c = wt(c) : (l = it(t) ? Pr : Xe.current, i = t.contextTypes, c = (i = i != null) ? nn(e, l) : dr), t = new t(o, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ya, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Bu(e, t, o, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(o, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(o, i), t.state !== e && ya.enqueueReplaceState(t, t.state, null);
  }
  function zs(e, t, o, i) {
    var l = e.stateNode;
    l.props = o, l.state = e.memoizedState, l.refs = {}, vs(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = wt(c) : (c = it(t) ? Pr : Xe.current, l.context = nn(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Ms(e, t, c, o), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ya.enqueueReplaceState(l, l.state, null), ua(e, o, l, i), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function pn(e, t) {
    try {
      var o = "", i = t;
      do
        o += fe(i), i = i.return;
      while (i);
      var l = o;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Rs(e, t, o) {
    return { value: e, source: null, stack: o ?? null, digest: t ?? null };
  }
  function As(e, t) {
    try {
      console.error(t.value);
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  var Tv = typeof WeakMap == "function" ? WeakMap : Map;
  function $u(e, t, o) {
    o = qt(-1, o), o.tag = 3, o.payload = { element: null };
    var i = t.value;
    return o.callback = function() {
      Ca || (Ca = !0, Ys = i), As(e, t);
    }, o;
  }
  function Uu(e, t, o) {
    o = qt(-1, o), o.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var l = t.value;
      o.payload = function() {
        return i(l);
      }, o.callback = function() {
        As(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (o.callback = function() {
      As(e, t), typeof i != "function" && (hr === null ? hr = /* @__PURE__ */ new Set([this]) : hr.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), o;
  }
  function Wu(e, t, o) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Tv();
      var l = /* @__PURE__ */ new Set();
      i.set(t, l);
    } else l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l));
    l.has(o) || (l.add(o), e = Ov.bind(null, e, t, o), t.then(e, e));
  }
  function Hu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ku(e, t, o, i, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (t = qt(-1, 1), t.tag = 2, pr(o, t, 1))), o.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Ev = $.ReactCurrentOwner, st = !1;
  function et(e, t, o, i) {
    t.child = e === null ? pu(t, null, o, i) : ln(t, e.child, o, i);
  }
  function Gu(e, t, o, i, l) {
    o = o.render;
    var c = t.ref;
    return cn(t, l), i = Ss(e, t, o, i, c, l), o = Cs(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Me && o && ss(t), t.flags |= 1, et(e, t, i, l), t.child);
  }
  function Yu(e, t, o, i, l) {
    if (e === null) {
      var c = o.type;
      return typeof c == "function" && !tl(c) && c.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (t.tag = 15, t.type = c, Xu(e, t, c, i, l)) : (e = za(o.type, null, i, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var h = c.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Hn, o(h, i) && e.ref === t.ref) return Qt(e, t, l);
    }
    return t.flags |= 1, e = yr(c, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Xu(e, t, o, i, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Hn(c, i) && e.ref === t.ref) if (st = !1, t.pendingProps = i = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (st = !0);
      else return t.lanes = e.lanes, Qt(e, t, l);
    }
    return Ns(e, t, o, i, l);
  }
  function qu(e, t, o) {
    var i = t.pendingProps, l = i.children, c = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ce(hn, gt), gt |= o;
    else {
      if ((o & 1073741824) === 0) return e = c !== null ? c.baseLanes | o : o, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ce(hn, gt), gt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = c !== null ? c.baseLanes : o, Ce(hn, gt), gt |= i;
    }
    else c !== null ? (i = c.baseLanes | o, t.memoizedState = null) : i = o, Ce(hn, gt), gt |= i;
    return et(e, t, l, o), t.child;
  }
  function Qu(e, t) {
    var o = t.ref;
    (e === null && o !== null || e !== null && e.ref !== o) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ns(e, t, o, i, l) {
    var c = it(o) ? Pr : Xe.current;
    return c = nn(t, c), cn(t, l), o = Ss(e, t, o, i, c, l), i = Cs(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Me && i && ss(t), t.flags |= 1, et(e, t, o, l), t.child);
  }
  function Zu(e, t, o, i, l) {
    if (it(o)) {
      var c = !0;
      ra(t);
    } else c = !1;
    if (cn(t, l), t.stateNode === null) xa(e, t), Ou(t, o, i), zs(t, o, i, l), i = !0;
    else if (e === null) {
      var h = t.stateNode, b = t.memoizedProps;
      h.props = b;
      var _ = h.context, j = o.contextType;
      typeof j == "object" && j !== null ? j = wt(j) : (j = it(o) ? Pr : Xe.current, j = nn(t, j));
      var F = o.getDerivedStateFromProps, O = typeof F == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      O || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (b !== i || _ !== j) && Bu(t, h, i, j), ur = !1;
      var I = t.memoizedState;
      h.state = I, ua(t, i, h, l), _ = t.memoizedState, b !== i || I !== _ || at.current || ur ? (typeof F == "function" && (Ms(t, o, F, i), _ = t.memoizedState), (b = ur || Fu(t, o, b, i, I, _, j)) ? (O || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = _), h.props = i, h.state = _, h.context = j, i = b) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, hu(e, t), b = t.memoizedProps, j = t.type === t.elementType ? b : Pt(t.type, b), h.props = j, O = t.pendingProps, I = h.context, _ = o.contextType, typeof _ == "object" && _ !== null ? _ = wt(_) : (_ = it(o) ? Pr : Xe.current, _ = nn(t, _));
      var Y = o.getDerivedStateFromProps;
      (F = typeof Y == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (b !== O || I !== _) && Bu(t, h, i, _), ur = !1, I = t.memoizedState, h.state = I, ua(t, i, h, l);
      var Q = t.memoizedState;
      b !== O || I !== Q || at.current || ur ? (typeof Y == "function" && (Ms(t, o, Y, i), Q = t.memoizedState), (j = ur || Fu(t, o, j, i, I, Q, _) || !1) ? (F || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, Q, _), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, Q, _)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = Q), h.props = i, h.state = Q, h.context = _, i = j) : (typeof h.componentDidUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return Ls(e, t, o, i, c, l);
  }
  function Ls(e, t, o, i, l, c) {
    Qu(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return l && nu(t, o, !1), Qt(e, t, c);
    i = t.stateNode, Ev.current = t;
    var b = h && typeof o.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = ln(t, e.child, null, c), t.child = ln(t, null, b, c)) : et(e, t, b, c), t.memoizedState = i.state, l && nu(t, o, !0), t.child;
  }
  function Ju(e) {
    var t = e.stateNode;
    t.pendingContext ? tu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && tu(e, t.context, !1), ys(e, t.containerInfo);
  }
  function ep(e, t, o, i, l) {
    return sn(), us(l), t.flags |= 256, et(e, t, o, i), t.child;
  }
  var Ds = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Vs(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function tp(e, t, o) {
    var i = t.pendingProps, l = ze.current, c = !1, h = (t.flags & 128) !== 0, b;
    if ((b = h) || (b = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), b ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ce(ze, l & 1), e === null)
      return cs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, c ? (i = t.mode, c = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = h) : c = Ra(h, i, 0, null), e = Ir(e, i, o, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Vs(o), t.memoizedState = Ds, e) : Is(t, h));
    if (l = e.memoizedState, l !== null && (b = l.dehydrated, b !== null)) return Pv(e, t, h, i, b, l, o);
    if (c) {
      c = i.fallback, h = t.mode, l = e.child, b = l.sibling;
      var _ = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== l ? (i = t.child, i.childLanes = 0, i.pendingProps = _, t.deletions = null) : (i = yr(l, _), i.subtreeFlags = l.subtreeFlags & 14680064), b !== null ? c = yr(b, c) : (c = Ir(c, h, o, null), c.flags |= 2), c.return = t, i.return = t, i.sibling = c, t.child = i, i = c, c = t.child, h = e.child.memoizedState, h = h === null ? Vs(o) : { baseLanes: h.baseLanes | o, cachePool: null, transitions: h.transitions }, c.memoizedState = h, c.childLanes = e.childLanes & ~o, t.memoizedState = Ds, i;
    }
    return c = e.child, e = c.sibling, i = yr(c, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = o), i.return = t, i.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function Is(e, t) {
    return t = Ra({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function wa(e, t, o, i) {
    return i !== null && us(i), ln(t, e.child, null, o), e = Is(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Pv(e, t, o, i, l, c, h) {
    if (o)
      return t.flags & 256 ? (t.flags &= -257, i = Rs(Error(a(422))), wa(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = i.fallback, l = t.mode, i = Ra({ mode: "visible", children: i.children }, l, 0, null), c = Ir(c, l, h, null), c.flags |= 2, i.return = t, c.return = t, i.sibling = c, t.child = i, (t.mode & 1) !== 0 && ln(t, e.child, null, h), t.child.memoizedState = Vs(h), t.memoizedState = Ds, c);
    if ((t.mode & 1) === 0) return wa(e, t, h, null);
    if (l.data === "$!") {
      if (i = l.nextSibling && l.nextSibling.dataset, i) var b = i.dgst;
      return i = b, c = Error(a(419)), i = Rs(c, i, void 0), wa(e, t, h, i);
    }
    if (b = (h & e.childLanes) !== 0, st || b) {
      if (i = Ue, i !== null) {
        switch (h & -h) {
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
        l = (l & (i.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, Xt(e, l), zt(i, e, l, -1));
      }
      return el(), i = Rs(Error(a(421))), wa(e, t, h, i);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Bv.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, mt = sr(l.nextSibling), ht = t, Me = !0, Et = null, e !== null && (vt[yt++] = Gt, vt[yt++] = Yt, vt[yt++] = jr, Gt = e.id, Yt = e.overflow, jr = t), t = Is(t, i.children), t.flags |= 4096, t);
  }
  function rp(e, t, o) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), ms(e.return, t, o);
  }
  function Fs(e, t, o, i, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: o, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = i, c.tail = o, c.tailMode = l);
  }
  function np(e, t, o) {
    var i = t.pendingProps, l = i.revealOrder, c = i.tail;
    if (et(e, t, i.children, o), i = ze.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && rp(e, o, t);
        else if (e.tag === 19) rp(e, o, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      i &= 1;
    }
    if (Ce(ze, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (o = t.child, l = null; o !== null; ) e = o.alternate, e !== null && pa(e) === null && (l = o), o = o.sibling;
        o = l, o === null ? (l = t.child, t.child = null) : (l = o.sibling, o.sibling = null), Fs(t, !1, l, o, c);
        break;
      case "backwards":
        for (o = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && pa(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = o, o = l, l = e;
        }
        Fs(t, !0, o, null, c);
        break;
      case "together":
        Fs(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function xa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Qt(e, t, o) {
    if (e !== null && (t.dependencies = e.dependencies), Nr |= t.lanes, (o & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, o = yr(e, e.pendingProps), t.child = o, o.return = t; e.sibling !== null; ) e = e.sibling, o = o.sibling = yr(e, e.pendingProps), o.return = t;
      o.sibling = null;
    }
    return t.child;
  }
  function jv(e, t, o) {
    switch (t.tag) {
      case 3:
        Ju(t), sn();
        break;
      case 5:
        vu(t);
        break;
      case 1:
        it(t.type) && ra(t);
        break;
      case 4:
        ys(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, l = t.memoizedProps.value;
        Ce(la, i._currentValue), i._currentValue = l;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (Ce(ze, ze.current & 1), t.flags |= 128, null) : (o & t.child.childLanes) !== 0 ? tp(e, t, o) : (Ce(ze, ze.current & 1), e = Qt(e, t, o), e !== null ? e.sibling : null);
        Ce(ze, ze.current & 1);
        break;
      case 19:
        if (i = (o & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return np(e, t, o);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ce(ze, ze.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, qu(e, t, o);
    }
    return Qt(e, t, o);
  }
  var op, Os, ap, ip;
  op = function(e, t) {
    for (var o = t.child; o !== null; ) {
      if (o.tag === 5 || o.tag === 6) e.appendChild(o.stateNode);
      else if (o.tag !== 4 && o.child !== null) {
        o.child.return = o, o = o.child;
        continue;
      }
      if (o === t) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === t) return;
        o = o.return;
      }
      o.sibling.return = o.return, o = o.sibling;
    }
  }, Os = function() {
  }, ap = function(e, t, o, i) {
    var l = e.memoizedProps;
    if (l !== i) {
      e = t.stateNode, Rr(It.current);
      var c = null;
      switch (o) {
        case "input":
          l = mi(e, l), i = mi(e, i), c = [];
          break;
        case "select":
          l = L({}, l, { value: void 0 }), i = L({}, i, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = yi(e, l), i = yi(e, i), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof i.onClick == "function" && (e.onclick = Jo);
      }
      xi(o, i);
      var h;
      o = null;
      for (j in l) if (!i.hasOwnProperty(j) && l.hasOwnProperty(j) && l[j] != null) if (j === "style") {
        var b = l[j];
        for (h in b) b.hasOwnProperty(h) && (o || (o = {}), o[h] = "");
      } else j !== "dangerouslySetInnerHTML" && j !== "children" && j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && j !== "autoFocus" && (d.hasOwnProperty(j) ? c || (c = []) : (c = c || []).push(j, null));
      for (j in i) {
        var _ = i[j];
        if (b = l != null ? l[j] : void 0, i.hasOwnProperty(j) && _ !== b && (_ != null || b != null)) if (j === "style") if (b) {
          for (h in b) !b.hasOwnProperty(h) || _ && _.hasOwnProperty(h) || (o || (o = {}), o[h] = "");
          for (h in _) _.hasOwnProperty(h) && b[h] !== _[h] && (o || (o = {}), o[h] = _[h]);
        } else o || (c || (c = []), c.push(
          j,
          o
        )), o = _;
        else j === "dangerouslySetInnerHTML" ? (_ = _ ? _.__html : void 0, b = b ? b.__html : void 0, _ != null && b !== _ && (c = c || []).push(j, _)) : j === "children" ? typeof _ != "string" && typeof _ != "number" || (c = c || []).push(j, "" + _) : j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && (d.hasOwnProperty(j) ? (_ != null && j === "onScroll" && Te("scroll", e), c || b === _ || (c = [])) : (c = c || []).push(j, _));
      }
      o && (c = c || []).push("style", o);
      var j = c;
      (t.updateQueue = j) && (t.flags |= 4);
    }
  }, ip = function(e, t, o, i) {
    o !== i && (t.flags |= 4);
  };
  function io(e, t) {
    if (!Me) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var o = null; t !== null; ) t.alternate !== null && (o = t), t = t.sibling;
        o === null ? e.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = e.tail;
        for (var i = null; o !== null; ) o.alternate !== null && (i = o), o = o.sibling;
        i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
    }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, o = 0, i = 0;
    if (t) for (var l = e.child; l !== null; ) o |= l.lanes | l.childLanes, i |= l.subtreeFlags & 14680064, i |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) o |= l.lanes | l.childLanes, i |= l.subtreeFlags, i |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= i, e.childLanes = o, t;
  }
  function Mv(e, t, o) {
    var i = t.pendingProps;
    switch (ls(t), t.tag) {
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
        return Qe(t), null;
      case 1:
        return it(t.type) && ta(), Qe(t), null;
      case 3:
        return i = t.stateNode, un(), Ee(at), Ee(Xe), bs(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (ia(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Et !== null && (Qs(Et), Et = null))), Os(e, t), Qe(t), null;
      case 5:
        ws(t);
        var l = Rr(to.current);
        if (o = t.type, e !== null && t.stateNode != null) ap(e, t, o, i, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(a(166));
            return Qe(t), null;
          }
          if (e = Rr(It.current), ia(t)) {
            i = t.stateNode, o = t.type;
            var c = t.memoizedProps;
            switch (i[Vt] = t, i[qn] = c, e = (t.mode & 1) !== 0, o) {
              case "dialog":
                Te("cancel", i), Te("close", i);
                break;
              case "iframe":
              case "object":
              case "embed":
                Te("load", i);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Gn.length; l++) Te(Gn[l], i);
                break;
              case "source":
                Te("error", i);
                break;
              case "img":
              case "image":
              case "link":
                Te(
                  "error",
                  i
                ), Te("load", i);
                break;
              case "details":
                Te("toggle", i);
                break;
              case "input":
                Od(i, c), Te("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!c.multiple }, Te("invalid", i);
                break;
              case "textarea":
                Ud(i, c), Te("invalid", i);
            }
            xi(o, c), l = null;
            for (var h in c) if (c.hasOwnProperty(h)) {
              var b = c[h];
              h === "children" ? typeof b == "string" ? i.textContent !== b && (c.suppressHydrationWarning !== !0 && Zo(i.textContent, b, e), l = ["children", b]) : typeof b == "number" && i.textContent !== "" + b && (c.suppressHydrationWarning !== !0 && Zo(
                i.textContent,
                b,
                e
              ), l = ["children", "" + b]) : d.hasOwnProperty(h) && b != null && h === "onScroll" && Te("scroll", i);
            }
            switch (o) {
              case "input":
                jo(i), $d(i, c, !0);
                break;
              case "textarea":
                jo(i), Hd(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (i.onclick = Jo);
            }
            i = l, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Kd(o)), e === "http://www.w3.org/1999/xhtml" ? o === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(o, { is: i.is }) : (e = h.createElement(o), o === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, o), e[Vt] = t, e[qn] = i, op(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = bi(o, i), o) {
                case "dialog":
                  Te("cancel", e), Te("close", e), l = i;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Te("load", e), l = i;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Gn.length; l++) Te(Gn[l], e);
                  l = i;
                  break;
                case "source":
                  Te("error", e), l = i;
                  break;
                case "img":
                case "image":
                case "link":
                  Te(
                    "error",
                    e
                  ), Te("load", e), l = i;
                  break;
                case "details":
                  Te("toggle", e), l = i;
                  break;
                case "input":
                  Od(e, i), l = mi(e, i), Te("invalid", e);
                  break;
                case "option":
                  l = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, l = L({}, i, { value: void 0 }), Te("invalid", e);
                  break;
                case "textarea":
                  Ud(e, i), l = yi(e, i), Te("invalid", e);
                  break;
                default:
                  l = i;
              }
              xi(o, l), b = l;
              for (c in b) if (b.hasOwnProperty(c)) {
                var _ = b[c];
                c === "style" ? Xd(e, _) : c === "dangerouslySetInnerHTML" ? (_ = _ ? _.__html : void 0, _ != null && Gd(e, _)) : c === "children" ? typeof _ == "string" ? (o !== "textarea" || _ !== "") && Pn(e, _) : typeof _ == "number" && Pn(e, "" + _) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? _ != null && c === "onScroll" && Te("scroll", e) : _ != null && U(e, c, _, h));
              }
              switch (o) {
                case "input":
                  jo(e), $d(e, i, !1);
                  break;
                case "textarea":
                  jo(e), Hd(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + ye(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, c = i.value, c != null ? Hr(e, !!i.multiple, c, !1) : i.defaultValue != null && Hr(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Jo);
              }
              switch (o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  i = !!i.autoFocus;
                  break e;
                case "img":
                  i = !0;
                  break e;
                default:
                  i = !1;
              }
            }
            i && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Qe(t), null;
      case 6:
        if (e && t.stateNode != null) ip(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(a(166));
          if (o = Rr(to.current), Rr(It.current), ia(t)) {
            if (i = t.stateNode, o = t.memoizedProps, i[Vt] = t, (c = i.nodeValue !== o) && (e = ht, e !== null)) switch (e.tag) {
              case 3:
                Zo(i.nodeValue, o, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Zo(i.nodeValue, o, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else i = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(i), i[Vt] = t, t.stateNode = i;
        }
        return Qe(t), null;
      case 13:
        if (Ee(ze), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Me && mt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) du(), sn(), t.flags |= 98560, c = !1;
          else if (c = ia(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(a(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(a(317));
              c[Vt] = t;
            } else sn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), c = !1;
          } else Et !== null && (Qs(Et), Et = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = o, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ze.current & 1) !== 0 ? Oe === 0 && (Oe = 3) : el())), t.updateQueue !== null && (t.flags |= 4), Qe(t), null);
      case 4:
        return un(), Os(e, t), e === null && Yn(t.stateNode.containerInfo), Qe(t), null;
      case 10:
        return hs(t.type._context), Qe(t), null;
      case 17:
        return it(t.type) && ta(), Qe(t), null;
      case 19:
        if (Ee(ze), c = t.memoizedState, c === null) return Qe(t), null;
        if (i = (t.flags & 128) !== 0, h = c.rendering, h === null) if (i) io(c, !1);
        else {
          if (Oe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = pa(e), h !== null) {
              for (t.flags |= 128, io(c, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = o, o = t.child; o !== null; ) c = o, e = i, c.flags &= 14680066, h = c.alternate, h === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = h.childLanes, c.lanes = h.lanes, c.child = h.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = h.memoizedProps, c.memoizedState = h.memoizedState, c.updateQueue = h.updateQueue, c.type = h.type, e = h.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), o = o.sibling;
              return Ce(ze, ze.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && Le() > mn && (t.flags |= 128, i = !0, io(c, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = pa(h), e !== null) {
            if (t.flags |= 128, i = !0, o = e.updateQueue, o !== null && (t.updateQueue = o, t.flags |= 4), io(c, !0), c.tail === null && c.tailMode === "hidden" && !h.alternate && !Me) return Qe(t), null;
          } else 2 * Le() - c.renderingStartTime > mn && o !== 1073741824 && (t.flags |= 128, i = !0, io(c, !1), t.lanes = 4194304);
          c.isBackwards ? (h.sibling = t.child, t.child = h) : (o = c.last, o !== null ? o.sibling = h : t.child = h, c.last = h);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = Le(), t.sibling = null, o = ze.current, Ce(ze, i ? o & 1 | 2 : o & 1), t) : (Qe(t), null);
      case 22:
      case 23:
        return Js(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (gt & 1073741824) !== 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function zv(e, t) {
    switch (ls(t), t.tag) {
      case 1:
        return it(t.type) && ta(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return un(), Ee(at), Ee(Xe), bs(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ws(t), null;
      case 13:
        if (Ee(ze), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          sn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ee(ze), null;
      case 4:
        return un(), null;
      case 10:
        return hs(t.type._context), null;
      case 22:
      case 23:
        return Js(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ba = !1, Ze = !1, Rv = typeof WeakSet == "function" ? WeakSet : Set, q = null;
  function fn(e, t) {
    var o = e.ref;
    if (o !== null) if (typeof o == "function") try {
      o(null);
    } catch (i) {
      Ne(e, t, i);
    }
    else o.current = null;
  }
  function Bs(e, t, o) {
    try {
      o();
    } catch (i) {
      Ne(e, t, i);
    }
  }
  var sp = !1;
  function Av(e, t) {
    if (Ji = Bo, e = Fc(), Hi(e)) {
      if ("selectionStart" in e) var o = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        o = (o = e.ownerDocument) && o.defaultView || window;
        var i = o.getSelection && o.getSelection();
        if (i && i.rangeCount !== 0) {
          o = i.anchorNode;
          var l = i.anchorOffset, c = i.focusNode;
          i = i.focusOffset;
          try {
            o.nodeType, c.nodeType;
          } catch {
            o = null;
            break e;
          }
          var h = 0, b = -1, _ = -1, j = 0, F = 0, O = e, I = null;
          t: for (; ; ) {
            for (var Y; O !== o || l !== 0 && O.nodeType !== 3 || (b = h + l), O !== c || i !== 0 && O.nodeType !== 3 || (_ = h + i), O.nodeType === 3 && (h += O.nodeValue.length), (Y = O.firstChild) !== null; )
              I = O, O = Y;
            for (; ; ) {
              if (O === e) break t;
              if (I === o && ++j === l && (b = h), I === c && ++F === i && (_ = h), (Y = O.nextSibling) !== null) break;
              O = I, I = O.parentNode;
            }
            O = Y;
          }
          o = b === -1 || _ === -1 ? null : { start: b, end: _ };
        } else o = null;
      }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (es = { focusedElem: e, selectionRange: o }, Bo = !1, q = t; q !== null; ) if (t = q, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, q = e;
    else for (; q !== null; ) {
      t = q;
      try {
        var Q = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Q !== null) {
              var ee = Q.memoizedProps, De = Q.memoizedState, T = t.stateNode, S = T.getSnapshotBeforeUpdate(t.elementType === t.type ? ee : Pt(t.type, ee), De);
              T.__reactInternalSnapshotBeforeUpdate = S;
            }
            break;
          case 3:
            var E = t.stateNode.containerInfo;
            E.nodeType === 1 ? E.textContent = "" : E.nodeType === 9 && E.documentElement && E.removeChild(E.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(a(163));
        }
      } catch (H) {
        Ne(t, t.return, H);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, q = e;
        break;
      }
      q = t.return;
    }
    return Q = sp, sp = !1, Q;
  }
  function so(e, t, o) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var l = i = i.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && Bs(t, o, c);
        }
        l = l.next;
      } while (l !== i);
    }
  }
  function _a(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var o = t = t.next;
      do {
        if ((o.tag & e) === e) {
          var i = o.create;
          o.destroy = i();
        }
        o = o.next;
      } while (o !== t);
    }
  }
  function $s(e) {
    var t = e.ref;
    if (t !== null) {
      var o = e.stateNode;
      switch (e.tag) {
        case 5:
          e = o;
          break;
        default:
          e = o;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function lp(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, lp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Vt], delete t[qn], delete t[os], delete t[mv], delete t[gv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function dp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function cp(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || dp(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Us(e, t, o) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? o.nodeType === 8 ? o.parentNode.insertBefore(e, t) : o.insertBefore(e, t) : (o.nodeType === 8 ? (t = o.parentNode, t.insertBefore(e, o)) : (t = o, t.appendChild(e)), o = o._reactRootContainer, o != null || t.onclick !== null || (t.onclick = Jo));
    else if (i !== 4 && (e = e.child, e !== null)) for (Us(e, t, o), e = e.sibling; e !== null; ) Us(e, t, o), e = e.sibling;
  }
  function Ws(e, t, o) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? o.insertBefore(e, t) : o.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (Ws(e, t, o), e = e.sibling; e !== null; ) Ws(e, t, o), e = e.sibling;
  }
  var He = null, jt = !1;
  function fr(e, t, o) {
    for (o = o.child; o !== null; ) up(e, t, o), o = o.sibling;
  }
  function up(e, t, o) {
    if (Dt && typeof Dt.onCommitFiberUnmount == "function") try {
      Dt.onCommitFiberUnmount(Lo, o);
    } catch {
    }
    switch (o.tag) {
      case 5:
        Ze || fn(o, t);
      case 6:
        var i = He, l = jt;
        He = null, fr(e, t, o), He = i, jt = l, He !== null && (jt ? (e = He, o = o.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(o) : e.removeChild(o)) : He.removeChild(o.stateNode));
        break;
      case 18:
        He !== null && (jt ? (e = He, o = o.stateNode, e.nodeType === 8 ? ns(e.parentNode, o) : e.nodeType === 1 && ns(e, o), Fn(e)) : ns(He, o.stateNode));
        break;
      case 4:
        i = He, l = jt, He = o.stateNode.containerInfo, jt = !0, fr(e, t, o), He = i, jt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (i = o.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          l = i = i.next;
          do {
            var c = l, h = c.destroy;
            c = c.tag, h !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Bs(o, t, h), l = l.next;
          } while (l !== i);
        }
        fr(e, t, o);
        break;
      case 1:
        if (!Ze && (fn(o, t), i = o.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = o.memoizedProps, i.state = o.memoizedState, i.componentWillUnmount();
        } catch (b) {
          Ne(o, t, b);
        }
        fr(e, t, o);
        break;
      case 21:
        fr(e, t, o);
        break;
      case 22:
        o.mode & 1 ? (Ze = (i = Ze) || o.memoizedState !== null, fr(e, t, o), Ze = i) : fr(e, t, o);
        break;
      default:
        fr(e, t, o);
    }
  }
  function pp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var o = e.stateNode;
      o === null && (o = e.stateNode = new Rv()), t.forEach(function(i) {
        var l = $v.bind(null, e, i);
        o.has(i) || (o.add(i), i.then(l, l));
      });
    }
  }
  function Mt(e, t) {
    var o = t.deletions;
    if (o !== null) for (var i = 0; i < o.length; i++) {
      var l = o[i];
      try {
        var c = e, h = t, b = h;
        e: for (; b !== null; ) {
          switch (b.tag) {
            case 5:
              He = b.stateNode, jt = !1;
              break e;
            case 3:
              He = b.stateNode.containerInfo, jt = !0;
              break e;
            case 4:
              He = b.stateNode.containerInfo, jt = !0;
              break e;
          }
          b = b.return;
        }
        if (He === null) throw Error(a(160));
        up(c, h, l), He = null, jt = !1;
        var _ = l.alternate;
        _ !== null && (_.return = null), l.return = null;
      } catch (j) {
        Ne(l, t, j);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) fp(t, e), t = t.sibling;
  }
  function fp(e, t) {
    var o = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Mt(t, e), Ot(e), i & 4) {
          try {
            so(3, e, e.return), _a(3, e);
          } catch (ee) {
            Ne(e, e.return, ee);
          }
          try {
            so(5, e, e.return);
          } catch (ee) {
            Ne(e, e.return, ee);
          }
        }
        break;
      case 1:
        Mt(t, e), Ot(e), i & 512 && o !== null && fn(o, o.return);
        break;
      case 5:
        if (Mt(t, e), Ot(e), i & 512 && o !== null && fn(o, o.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Pn(l, "");
          } catch (ee) {
            Ne(e, e.return, ee);
          }
        }
        if (i & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, h = o !== null ? o.memoizedProps : c, b = e.type, _ = e.updateQueue;
          if (e.updateQueue = null, _ !== null) try {
            b === "input" && c.type === "radio" && c.name != null && Bd(l, c), bi(b, h);
            var j = bi(b, c);
            for (h = 0; h < _.length; h += 2) {
              var F = _[h], O = _[h + 1];
              F === "style" ? Xd(l, O) : F === "dangerouslySetInnerHTML" ? Gd(l, O) : F === "children" ? Pn(l, O) : U(l, F, O, j);
            }
            switch (b) {
              case "input":
                gi(l, c);
                break;
              case "textarea":
                Wd(l, c);
                break;
              case "select":
                var I = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var Y = c.value;
                Y != null ? Hr(l, !!c.multiple, Y, !1) : I !== !!c.multiple && (c.defaultValue != null ? Hr(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Hr(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[qn] = c;
          } catch (ee) {
            Ne(e, e.return, ee);
          }
        }
        break;
      case 6:
        if (Mt(t, e), Ot(e), i & 4) {
          if (e.stateNode === null) throw Error(a(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (ee) {
            Ne(e, e.return, ee);
          }
        }
        break;
      case 3:
        if (Mt(t, e), Ot(e), i & 4 && o !== null && o.memoizedState.isDehydrated) try {
          Fn(t.containerInfo);
        } catch (ee) {
          Ne(e, e.return, ee);
        }
        break;
      case 4:
        Mt(t, e), Ot(e);
        break;
      case 13:
        Mt(t, e), Ot(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (Gs = Le())), i & 4 && pp(e);
        break;
      case 22:
        if (F = o !== null && o.memoizedState !== null, e.mode & 1 ? (Ze = (j = Ze) || F, Mt(t, e), Ze = j) : Mt(t, e), Ot(e), i & 8192) {
          if (j = e.memoizedState !== null, (e.stateNode.isHidden = j) && !F && (e.mode & 1) !== 0) for (q = e, F = e.child; F !== null; ) {
            for (O = q = F; q !== null; ) {
              switch (I = q, Y = I.child, I.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  so(4, I, I.return);
                  break;
                case 1:
                  fn(I, I.return);
                  var Q = I.stateNode;
                  if (typeof Q.componentWillUnmount == "function") {
                    i = I, o = I.return;
                    try {
                      t = i, Q.props = t.memoizedProps, Q.state = t.memoizedState, Q.componentWillUnmount();
                    } catch (ee) {
                      Ne(i, o, ee);
                    }
                  }
                  break;
                case 5:
                  fn(I, I.return);
                  break;
                case 22:
                  if (I.memoizedState !== null) {
                    gp(O);
                    continue;
                  }
              }
              Y !== null ? (Y.return = I, q = Y) : gp(O);
            }
            F = F.sibling;
          }
          e: for (F = null, O = e; ; ) {
            if (O.tag === 5) {
              if (F === null) {
                F = O;
                try {
                  l = O.stateNode, j ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (b = O.stateNode, _ = O.memoizedProps.style, h = _ != null && _.hasOwnProperty("display") ? _.display : null, b.style.display = Yd("display", h));
                } catch (ee) {
                  Ne(e, e.return, ee);
                }
              }
            } else if (O.tag === 6) {
              if (F === null) try {
                O.stateNode.nodeValue = j ? "" : O.memoizedProps;
              } catch (ee) {
                Ne(e, e.return, ee);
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
        Mt(t, e), Ot(e), i & 4 && pp(e);
        break;
      case 21:
        break;
      default:
        Mt(
          t,
          e
        ), Ot(e);
    }
  }
  function Ot(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var o = e.return; o !== null; ) {
            if (dp(o)) {
              var i = o;
              break e;
            }
            o = o.return;
          }
          throw Error(a(160));
        }
        switch (i.tag) {
          case 5:
            var l = i.stateNode;
            i.flags & 32 && (Pn(l, ""), i.flags &= -33);
            var c = cp(e);
            Ws(e, c, l);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, b = cp(e);
            Us(e, b, h);
            break;
          default:
            throw Error(a(161));
        }
      } catch (_) {
        Ne(e, e.return, _);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Nv(e, t, o) {
    q = e, hp(e);
  }
  function hp(e, t, o) {
    for (var i = (e.mode & 1) !== 0; q !== null; ) {
      var l = q, c = l.child;
      if (l.tag === 22 && i) {
        var h = l.memoizedState !== null || ba;
        if (!h) {
          var b = l.alternate, _ = b !== null && b.memoizedState !== null || Ze;
          b = ba;
          var j = Ze;
          if (ba = h, (Ze = _) && !j) for (q = l; q !== null; ) h = q, _ = h.child, h.tag === 22 && h.memoizedState !== null ? vp(l) : _ !== null ? (_.return = h, q = _) : vp(l);
          for (; c !== null; ) q = c, hp(c), c = c.sibling;
          q = l, ba = b, Ze = j;
        }
        mp(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, q = c) : mp(e);
    }
  }
  function mp(e) {
    for (; q !== null; ) {
      var t = q;
      if ((t.flags & 8772) !== 0) {
        var o = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ze || _a(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !Ze) if (o === null) i.componentDidMount();
              else {
                var l = t.elementType === t.type ? o.memoizedProps : Pt(t.type, o.memoizedProps);
                i.componentDidUpdate(l, o.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && gu(t, c, i);
              break;
            case 3:
              var h = t.updateQueue;
              if (h !== null) {
                if (o = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    o = t.child.stateNode;
                    break;
                  case 1:
                    o = t.child.stateNode;
                }
                gu(t, h, o);
              }
              break;
            case 5:
              var b = t.stateNode;
              if (o === null && t.flags & 4) {
                o = b;
                var _ = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    _.autoFocus && o.focus();
                    break;
                  case "img":
                    _.src && (o.src = _.src);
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
              if (t.memoizedState === null) {
                var j = t.alternate;
                if (j !== null) {
                  var F = j.memoizedState;
                  if (F !== null) {
                    var O = F.dehydrated;
                    O !== null && Fn(O);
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
              throw Error(a(163));
          }
          Ze || t.flags & 512 && $s(t);
        } catch (I) {
          Ne(t, t.return, I);
        }
      }
      if (t === e) {
        q = null;
        break;
      }
      if (o = t.sibling, o !== null) {
        o.return = t.return, q = o;
        break;
      }
      q = t.return;
    }
  }
  function gp(e) {
    for (; q !== null; ) {
      var t = q;
      if (t === e) {
        q = null;
        break;
      }
      var o = t.sibling;
      if (o !== null) {
        o.return = t.return, q = o;
        break;
      }
      q = t.return;
    }
  }
  function vp(e) {
    for (; q !== null; ) {
      var t = q;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var o = t.return;
            try {
              _a(4, t);
            } catch (_) {
              Ne(t, o, _);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var l = t.return;
              try {
                i.componentDidMount();
              } catch (_) {
                Ne(t, l, _);
              }
            }
            var c = t.return;
            try {
              $s(t);
            } catch (_) {
              Ne(t, c, _);
            }
            break;
          case 5:
            var h = t.return;
            try {
              $s(t);
            } catch (_) {
              Ne(t, h, _);
            }
        }
      } catch (_) {
        Ne(t, t.return, _);
      }
      if (t === e) {
        q = null;
        break;
      }
      var b = t.sibling;
      if (b !== null) {
        b.return = t.return, q = b;
        break;
      }
      q = t.return;
    }
  }
  var Lv = Math.ceil, ka = $.ReactCurrentDispatcher, Hs = $.ReactCurrentOwner, bt = $.ReactCurrentBatchConfig, ge = 0, Ue = null, Ve = null, Ke = 0, gt = 0, hn = lr(0), Oe = 0, lo = null, Nr = 0, Sa = 0, Ks = 0, co = null, lt = null, Gs = 0, mn = 1 / 0, Zt = null, Ca = !1, Ys = null, hr = null, Ta = !1, mr = null, Ea = 0, uo = 0, Xs = null, Pa = -1, ja = 0;
  function tt() {
    return (ge & 6) !== 0 ? Le() : Pa !== -1 ? Pa : Pa = Le();
  }
  function gr(e) {
    return (e.mode & 1) === 0 ? 1 : (ge & 2) !== 0 && Ke !== 0 ? Ke & -Ke : yv.transition !== null ? (ja === 0 && (ja = cc()), ja) : (e = we, e !== 0 || (e = window.event, e = e === void 0 ? 16 : wc(e.type)), e);
  }
  function zt(e, t, o, i) {
    if (50 < uo) throw uo = 0, Xs = null, Error(a(185));
    Nn(e, o, i), ((ge & 2) === 0 || e !== Ue) && (e === Ue && ((ge & 2) === 0 && (Sa |= o), Oe === 4 && vr(e, Ke)), dt(e, i), o === 1 && ge === 0 && (t.mode & 1) === 0 && (mn = Le() + 500, na && cr()));
  }
  function dt(e, t) {
    var o = e.callbackNode;
    yg(e, t);
    var i = Io(e, e === Ue ? Ke : 0);
    if (i === 0) o !== null && sc(o), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (o != null && sc(o), t === 1) e.tag === 0 ? vv(wp.bind(null, e)) : ou(wp.bind(null, e)), fv(function() {
        (ge & 6) === 0 && cr();
      }), o = null;
      else {
        switch (uc(i)) {
          case 1:
            o = Pi;
            break;
          case 4:
            o = lc;
            break;
          case 16:
            o = No;
            break;
          case 536870912:
            o = dc;
            break;
          default:
            o = No;
        }
        o = Ep(o, yp.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = o;
    }
  }
  function yp(e, t) {
    if (Pa = -1, ja = 0, (ge & 6) !== 0) throw Error(a(327));
    var o = e.callbackNode;
    if (gn() && e.callbackNode !== o) return null;
    var i = Io(e, e === Ue ? Ke : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = Ma(e, i);
    else {
      t = i;
      var l = ge;
      ge |= 2;
      var c = bp();
      (Ue !== e || Ke !== t) && (Zt = null, mn = Le() + 500, Dr(e, t));
      do
        try {
          Iv();
          break;
        } catch (b) {
          xp(e, b);
        }
      while (!0);
      fs(), ka.current = c, ge = l, Ve !== null ? t = 0 : (Ue = null, Ke = 0, t = Oe);
    }
    if (t !== 0) {
      if (t === 2 && (l = ji(e), l !== 0 && (i = l, t = qs(e, l))), t === 1) throw o = lo, Dr(e, 0), vr(e, i), dt(e, Le()), o;
      if (t === 6) vr(e, i);
      else {
        if (l = e.current.alternate, (i & 30) === 0 && !Dv(l) && (t = Ma(e, i), t === 2 && (c = ji(e), c !== 0 && (i = c, t = qs(e, c))), t === 1)) throw o = lo, Dr(e, 0), vr(e, i), dt(e, Le()), o;
        switch (e.finishedWork = l, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            Vr(e, lt, Zt);
            break;
          case 3:
            if (vr(e, i), (i & 130023424) === i && (t = Gs + 500 - Le(), 10 < t)) {
              if (Io(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & i) !== i) {
                tt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = rs(Vr.bind(null, e, lt, Zt), t);
              break;
            }
            Vr(e, lt, Zt);
            break;
          case 4:
            if (vr(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, l = -1; 0 < i; ) {
              var h = 31 - Ct(i);
              c = 1 << h, h = t[h], h > l && (l = h), i &= ~c;
            }
            if (i = l, i = Le() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Lv(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = rs(Vr.bind(null, e, lt, Zt), i);
              break;
            }
            Vr(e, lt, Zt);
            break;
          case 5:
            Vr(e, lt, Zt);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return dt(e, Le()), e.callbackNode === o ? yp.bind(null, e) : null;
  }
  function qs(e, t) {
    var o = co;
    return e.current.memoizedState.isDehydrated && (Dr(e, t).flags |= 256), e = Ma(e, t), e !== 2 && (t = lt, lt = o, t !== null && Qs(t)), e;
  }
  function Qs(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function Dv(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var o = t.updateQueue;
        if (o !== null && (o = o.stores, o !== null)) for (var i = 0; i < o.length; i++) {
          var l = o[i], c = l.getSnapshot;
          l = l.value;
          try {
            if (!Tt(c(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (o = t.child, t.subtreeFlags & 16384 && o !== null) o.return = t, t = o;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function vr(e, t) {
    for (t &= ~Ks, t &= ~Sa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var o = 31 - Ct(t), i = 1 << o;
      e[o] = -1, t &= ~i;
    }
  }
  function wp(e) {
    if ((ge & 6) !== 0) throw Error(a(327));
    gn();
    var t = Io(e, 0);
    if ((t & 1) === 0) return dt(e, Le()), null;
    var o = Ma(e, t);
    if (e.tag !== 0 && o === 2) {
      var i = ji(e);
      i !== 0 && (t = i, o = qs(e, i));
    }
    if (o === 1) throw o = lo, Dr(e, 0), vr(e, t), dt(e, Le()), o;
    if (o === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Vr(e, lt, Zt), dt(e, Le()), null;
  }
  function Zs(e, t) {
    var o = ge;
    ge |= 1;
    try {
      return e(t);
    } finally {
      ge = o, ge === 0 && (mn = Le() + 500, na && cr());
    }
  }
  function Lr(e) {
    mr !== null && mr.tag === 0 && (ge & 6) === 0 && gn();
    var t = ge;
    ge |= 1;
    var o = bt.transition, i = we;
    try {
      if (bt.transition = null, we = 1, e) return e();
    } finally {
      we = i, bt.transition = o, ge = t, (ge & 6) === 0 && cr();
    }
  }
  function Js() {
    gt = hn.current, Ee(hn);
  }
  function Dr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var o = e.timeoutHandle;
    if (o !== -1 && (e.timeoutHandle = -1, pv(o)), Ve !== null) for (o = Ve.return; o !== null; ) {
      var i = o;
      switch (ls(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && ta();
          break;
        case 3:
          un(), Ee(at), Ee(Xe), bs();
          break;
        case 5:
          ws(i);
          break;
        case 4:
          un();
          break;
        case 13:
          Ee(ze);
          break;
        case 19:
          Ee(ze);
          break;
        case 10:
          hs(i.type._context);
          break;
        case 22:
        case 23:
          Js();
      }
      o = o.return;
    }
    if (Ue = e, Ve = e = yr(e.current, null), Ke = gt = t, Oe = 0, lo = null, Ks = Sa = Nr = 0, lt = co = null, zr !== null) {
      for (t = 0; t < zr.length; t++) if (o = zr[t], i = o.interleaved, i !== null) {
        o.interleaved = null;
        var l = i.next, c = o.pending;
        if (c !== null) {
          var h = c.next;
          c.next = l, i.next = h;
        }
        o.pending = i;
      }
      zr = null;
    }
    return e;
  }
  function xp(e, t) {
    do {
      var o = Ve;
      try {
        if (fs(), fa.current = va, ha) {
          for (var i = Re.memoizedState; i !== null; ) {
            var l = i.queue;
            l !== null && (l.pending = null), i = i.next;
          }
          ha = !1;
        }
        if (Ar = 0, $e = Fe = Re = null, ro = !1, no = 0, Hs.current = null, o === null || o.return === null) {
          Oe = 1, lo = t, Ve = null;
          break;
        }
        e: {
          var c = e, h = o.return, b = o, _ = t;
          if (t = Ke, b.flags |= 32768, _ !== null && typeof _ == "object" && typeof _.then == "function") {
            var j = _, F = b, O = F.tag;
            if ((F.mode & 1) === 0 && (O === 0 || O === 11 || O === 15)) {
              var I = F.alternate;
              I ? (F.updateQueue = I.updateQueue, F.memoizedState = I.memoizedState, F.lanes = I.lanes) : (F.updateQueue = null, F.memoizedState = null);
            }
            var Y = Hu(h);
            if (Y !== null) {
              Y.flags &= -257, Ku(Y, h, b, c, t), Y.mode & 1 && Wu(c, j, t), t = Y, _ = j;
              var Q = t.updateQueue;
              if (Q === null) {
                var ee = /* @__PURE__ */ new Set();
                ee.add(_), t.updateQueue = ee;
              } else Q.add(_);
              break e;
            } else {
              if ((t & 1) === 0) {
                Wu(c, j, t), el();
                break e;
              }
              _ = Error(a(426));
            }
          } else if (Me && b.mode & 1) {
            var De = Hu(h);
            if (De !== null) {
              (De.flags & 65536) === 0 && (De.flags |= 256), Ku(De, h, b, c, t), us(pn(_, b));
              break e;
            }
          }
          c = _ = pn(_, b), Oe !== 4 && (Oe = 2), co === null ? co = [c] : co.push(c), c = h;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var T = $u(c, _, t);
                mu(c, T);
                break e;
              case 1:
                b = _;
                var S = c.type, E = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof S.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (hr === null || !hr.has(E)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var H = Uu(c, b, t);
                  mu(c, H);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        kp(o);
      } catch (te) {
        t = te, Ve === o && o !== null && (Ve = o = o.return);
        continue;
      }
      break;
    } while (!0);
  }
  function bp() {
    var e = ka.current;
    return ka.current = va, e === null ? va : e;
  }
  function el() {
    (Oe === 0 || Oe === 3 || Oe === 2) && (Oe = 4), Ue === null || (Nr & 268435455) === 0 && (Sa & 268435455) === 0 || vr(Ue, Ke);
  }
  function Ma(e, t) {
    var o = ge;
    ge |= 2;
    var i = bp();
    (Ue !== e || Ke !== t) && (Zt = null, Dr(e, t));
    do
      try {
        Vv();
        break;
      } catch (l) {
        xp(e, l);
      }
    while (!0);
    if (fs(), ge = o, ka.current = i, Ve !== null) throw Error(a(261));
    return Ue = null, Ke = 0, Oe;
  }
  function Vv() {
    for (; Ve !== null; ) _p(Ve);
  }
  function Iv() {
    for (; Ve !== null && !dg(); ) _p(Ve);
  }
  function _p(e) {
    var t = Tp(e.alternate, e, gt);
    e.memoizedProps = e.pendingProps, t === null ? kp(e) : Ve = t, Hs.current = null;
  }
  function kp(e) {
    var t = e;
    do {
      var o = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (o = Mv(o, t, gt), o !== null) {
          Ve = o;
          return;
        }
      } else {
        if (o = zv(o, t), o !== null) {
          o.flags &= 32767, Ve = o;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Oe = 6, Ve = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ve = t;
        return;
      }
      Ve = t = e;
    } while (t !== null);
    Oe === 0 && (Oe = 5);
  }
  function Vr(e, t, o) {
    var i = we, l = bt.transition;
    try {
      bt.transition = null, we = 1, Fv(e, t, o, i);
    } finally {
      bt.transition = l, we = i;
    }
    return null;
  }
  function Fv(e, t, o, i) {
    do
      gn();
    while (mr !== null);
    if ((ge & 6) !== 0) throw Error(a(327));
    o = e.finishedWork;
    var l = e.finishedLanes;
    if (o === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, o === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = o.lanes | o.childLanes;
    if (wg(e, c), e === Ue && (Ve = Ue = null, Ke = 0), (o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0 || Ta || (Ta = !0, Ep(No, function() {
      return gn(), null;
    })), c = (o.flags & 15990) !== 0, (o.subtreeFlags & 15990) !== 0 || c) {
      c = bt.transition, bt.transition = null;
      var h = we;
      we = 1;
      var b = ge;
      ge |= 4, Hs.current = null, Av(e, o), fp(o, e), av(es), Bo = !!Ji, es = Ji = null, e.current = o, Nv(o), cg(), ge = b, we = h, bt.transition = c;
    } else e.current = o;
    if (Ta && (Ta = !1, mr = e, Ea = l), c = e.pendingLanes, c === 0 && (hr = null), fg(o.stateNode), dt(e, Le()), t !== null) for (i = e.onRecoverableError, o = 0; o < t.length; o++) l = t[o], i(l.value, { componentStack: l.stack, digest: l.digest });
    if (Ca) throw Ca = !1, e = Ys, Ys = null, e;
    return (Ea & 1) !== 0 && e.tag !== 0 && gn(), c = e.pendingLanes, (c & 1) !== 0 ? e === Xs ? uo++ : (uo = 0, Xs = e) : uo = 0, cr(), null;
  }
  function gn() {
    if (mr !== null) {
      var e = uc(Ea), t = bt.transition, o = we;
      try {
        if (bt.transition = null, we = 16 > e ? 16 : e, mr === null) var i = !1;
        else {
          if (e = mr, mr = null, Ea = 0, (ge & 6) !== 0) throw Error(a(331));
          var l = ge;
          for (ge |= 4, q = e.current; q !== null; ) {
            var c = q, h = c.child;
            if ((q.flags & 16) !== 0) {
              var b = c.deletions;
              if (b !== null) {
                for (var _ = 0; _ < b.length; _++) {
                  var j = b[_];
                  for (q = j; q !== null; ) {
                    var F = q;
                    switch (F.tag) {
                      case 0:
                      case 11:
                      case 15:
                        so(8, F, c);
                    }
                    var O = F.child;
                    if (O !== null) O.return = F, q = O;
                    else for (; q !== null; ) {
                      F = q;
                      var I = F.sibling, Y = F.return;
                      if (lp(F), F === j) {
                        q = null;
                        break;
                      }
                      if (I !== null) {
                        I.return = Y, q = I;
                        break;
                      }
                      q = Y;
                    }
                  }
                }
                var Q = c.alternate;
                if (Q !== null) {
                  var ee = Q.child;
                  if (ee !== null) {
                    Q.child = null;
                    do {
                      var De = ee.sibling;
                      ee.sibling = null, ee = De;
                    } while (ee !== null);
                  }
                }
                q = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && h !== null) h.return = c, q = h;
            else e: for (; q !== null; ) {
              if (c = q, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  so(9, c, c.return);
              }
              var T = c.sibling;
              if (T !== null) {
                T.return = c.return, q = T;
                break e;
              }
              q = c.return;
            }
          }
          var S = e.current;
          for (q = S; q !== null; ) {
            h = q;
            var E = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && E !== null) E.return = h, q = E;
            else e: for (h = S; q !== null; ) {
              if (b = q, (b.flags & 2048) !== 0) try {
                switch (b.tag) {
                  case 0:
                  case 11:
                  case 15:
                    _a(9, b);
                }
              } catch (te) {
                Ne(b, b.return, te);
              }
              if (b === h) {
                q = null;
                break e;
              }
              var H = b.sibling;
              if (H !== null) {
                H.return = b.return, q = H;
                break e;
              }
              q = b.return;
            }
          }
          if (ge = l, cr(), Dt && typeof Dt.onPostCommitFiberRoot == "function") try {
            Dt.onPostCommitFiberRoot(Lo, e);
          } catch {
          }
          i = !0;
        }
        return i;
      } finally {
        we = o, bt.transition = t;
      }
    }
    return !1;
  }
  function Sp(e, t, o) {
    t = pn(o, t), t = $u(e, t, 1), e = pr(e, t, 1), t = tt(), e !== null && (Nn(e, 1, t), dt(e, t));
  }
  function Ne(e, t, o) {
    if (e.tag === 3) Sp(e, e, o);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Sp(t, e, o);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (hr === null || !hr.has(i))) {
          e = pn(o, e), e = Uu(t, e, 1), t = pr(t, e, 1), e = tt(), t !== null && (Nn(t, 1, e), dt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ov(e, t, o) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = tt(), e.pingedLanes |= e.suspendedLanes & o, Ue === e && (Ke & o) === o && (Oe === 4 || Oe === 3 && (Ke & 130023424) === Ke && 500 > Le() - Gs ? Dr(e, 0) : Ks |= o), dt(e, t);
  }
  function Cp(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Vo, Vo <<= 1, (Vo & 130023424) === 0 && (Vo = 4194304)));
    var o = tt();
    e = Xt(e, t), e !== null && (Nn(e, t, o), dt(e, o));
  }
  function Bv(e) {
    var t = e.memoizedState, o = 0;
    t !== null && (o = t.retryLane), Cp(e, o);
  }
  function $v(e, t) {
    var o = 0;
    switch (e.tag) {
      case 13:
        var i = e.stateNode, l = e.memoizedState;
        l !== null && (o = l.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    i !== null && i.delete(t), Cp(e, o);
  }
  var Tp;
  Tp = function(e, t, o) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || at.current) st = !0;
    else {
      if ((e.lanes & o) === 0 && (t.flags & 128) === 0) return st = !1, jv(e, t, o);
      st = (e.flags & 131072) !== 0;
    }
    else st = !1, Me && (t.flags & 1048576) !== 0 && au(t, aa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        xa(e, t), e = t.pendingProps;
        var l = nn(t, Xe.current);
        cn(t, o), l = Ss(null, t, i, e, l, o);
        var c = Cs();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, it(i) ? (c = !0, ra(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, vs(t), l.updater = ya, t.stateNode = l, l._reactInternals = t, zs(t, i, e, o), t = Ls(null, t, i, !0, c, o)) : (t.tag = 0, Me && c && ss(t), et(null, t, l, o), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (xa(e, t), e = t.pendingProps, l = i._init, i = l(i._payload), t.type = i, l = t.tag = Wv(i), e = Pt(i, e), l) {
            case 0:
              t = Ns(null, t, i, e, o);
              break e;
            case 1:
              t = Zu(null, t, i, e, o);
              break e;
            case 11:
              t = Gu(null, t, i, e, o);
              break e;
            case 14:
              t = Yu(null, t, i, Pt(i.type, e), o);
              break e;
          }
          throw Error(a(
            306,
            i,
            ""
          ));
        }
        return t;
      case 0:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Pt(i, l), Ns(e, t, i, l, o);
      case 1:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Pt(i, l), Zu(e, t, i, l, o);
      case 3:
        e: {
          if (Ju(t), e === null) throw Error(a(387));
          i = t.pendingProps, c = t.memoizedState, l = c.element, hu(e, t), ua(t, i, null, o);
          var h = t.memoizedState;
          if (i = h.element, c.isDehydrated) if (c = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = pn(Error(a(423)), t), t = ep(e, t, i, o, l);
            break e;
          } else if (i !== l) {
            l = pn(Error(a(424)), t), t = ep(e, t, i, o, l);
            break e;
          } else for (mt = sr(t.stateNode.containerInfo.firstChild), ht = t, Me = !0, Et = null, o = pu(t, null, i, o), t.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (sn(), i === l) {
              t = Qt(e, t, o);
              break e;
            }
            et(e, t, i, o);
          }
          t = t.child;
        }
        return t;
      case 5:
        return vu(t), e === null && cs(t), i = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, h = l.children, ts(i, l) ? h = null : c !== null && ts(i, c) && (t.flags |= 32), Qu(e, t), et(e, t, h, o), t.child;
      case 6:
        return e === null && cs(t), null;
      case 13:
        return tp(e, t, o);
      case 4:
        return ys(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = ln(t, null, i, o) : et(e, t, i, o), t.child;
      case 11:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Pt(i, l), Gu(e, t, i, l, o);
      case 7:
        return et(e, t, t.pendingProps, o), t.child;
      case 8:
        return et(e, t, t.pendingProps.children, o), t.child;
      case 12:
        return et(e, t, t.pendingProps.children, o), t.child;
      case 10:
        e: {
          if (i = t.type._context, l = t.pendingProps, c = t.memoizedProps, h = l.value, Ce(la, i._currentValue), i._currentValue = h, c !== null) if (Tt(c.value, h)) {
            if (c.children === l.children && !at.current) {
              t = Qt(e, t, o);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var b = c.dependencies;
            if (b !== null) {
              h = c.child;
              for (var _ = b.firstContext; _ !== null; ) {
                if (_.context === i) {
                  if (c.tag === 1) {
                    _ = qt(-1, o & -o), _.tag = 2;
                    var j = c.updateQueue;
                    if (j !== null) {
                      j = j.shared;
                      var F = j.pending;
                      F === null ? _.next = _ : (_.next = F.next, F.next = _), j.pending = _;
                    }
                  }
                  c.lanes |= o, _ = c.alternate, _ !== null && (_.lanes |= o), ms(
                    c.return,
                    o,
                    t
                  ), b.lanes |= o;
                  break;
                }
                _ = _.next;
              }
            } else if (c.tag === 10) h = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (h = c.return, h === null) throw Error(a(341));
              h.lanes |= o, b = h.alternate, b !== null && (b.lanes |= o), ms(h, o, t), h = c.sibling;
            } else h = c.child;
            if (h !== null) h.return = c;
            else for (h = c; h !== null; ) {
              if (h === t) {
                h = null;
                break;
              }
              if (c = h.sibling, c !== null) {
                c.return = h.return, h = c;
                break;
              }
              h = h.return;
            }
            c = h;
          }
          et(e, t, l.children, o), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, i = t.pendingProps.children, cn(t, o), l = wt(l), i = i(l), t.flags |= 1, et(e, t, i, o), t.child;
      case 14:
        return i = t.type, l = Pt(i, t.pendingProps), l = Pt(i.type, l), Yu(e, t, i, l, o);
      case 15:
        return Xu(e, t, t.type, t.pendingProps, o);
      case 17:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Pt(i, l), xa(e, t), t.tag = 1, it(i) ? (e = !0, ra(t)) : e = !1, cn(t, o), Ou(t, i, l), zs(t, i, l, o), Ls(null, t, i, !0, e, o);
      case 19:
        return np(e, t, o);
      case 22:
        return qu(e, t, o);
    }
    throw Error(a(156, t.tag));
  };
  function Ep(e, t) {
    return ic(e, t);
  }
  function Uv(e, t, o, i) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function _t(e, t, o, i) {
    return new Uv(e, t, o, i);
  }
  function tl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Wv(e) {
    if (typeof e == "function") return tl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === se) return 11;
      if (e === Pe) return 14;
    }
    return 2;
  }
  function yr(e, t) {
    var o = e.alternate;
    return o === null ? (o = _t(e.tag, t, e.key, e.mode), o.elementType = e.elementType, o.type = e.type, o.stateNode = e.stateNode, o.alternate = e, e.alternate = o) : (o.pendingProps = t, o.type = e.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = e.flags & 14680064, o.childLanes = e.childLanes, o.lanes = e.lanes, o.child = e.child, o.memoizedProps = e.memoizedProps, o.memoizedState = e.memoizedState, o.updateQueue = e.updateQueue, t = e.dependencies, o.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, o.sibling = e.sibling, o.index = e.index, o.ref = e.ref, o;
  }
  function za(e, t, o, i, l, c) {
    var h = 2;
    if (i = e, typeof e == "function") tl(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case J:
        return Ir(o.children, l, c, t);
      case V:
        h = 8, l |= 8;
        break;
      case G:
        return e = _t(12, o, t, l | 2), e.elementType = G, e.lanes = c, e;
      case pe:
        return e = _t(13, o, t, l), e.elementType = pe, e.lanes = c, e;
      case ae:
        return e = _t(19, o, t, l), e.elementType = ae, e.lanes = c, e;
      case be:
        return Ra(o, l, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case B:
            h = 10;
            break e;
          case ue:
            h = 9;
            break e;
          case se:
            h = 11;
            break e;
          case Pe:
            h = 14;
            break e;
          case ce:
            h = 16, i = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = _t(h, o, t, l), t.elementType = e, t.type = i, t.lanes = c, t;
  }
  function Ir(e, t, o, i) {
    return e = _t(7, e, i, t), e.lanes = o, e;
  }
  function Ra(e, t, o, i) {
    return e = _t(22, e, i, t), e.elementType = be, e.lanes = o, e.stateNode = { isHidden: !1 }, e;
  }
  function rl(e, t, o) {
    return e = _t(6, e, null, t), e.lanes = o, e;
  }
  function nl(e, t, o) {
    return t = _t(4, e.children !== null ? e.children : [], e.key, t), t.lanes = o, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Hv(e, t, o, i, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Mi(0), this.expirationTimes = Mi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Mi(0), this.identifierPrefix = i, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ol(e, t, o, i, l, c, h, b, _) {
    return e = new Hv(e, t, o, b, _), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = _t(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: i, isDehydrated: o, cache: null, transitions: null, pendingSuspenseBoundaries: null }, vs(c), e;
  }
  function Kv(e, t, o) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: oe, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: o };
  }
  function Pp(e) {
    if (!e) return dr;
    e = e._reactInternals;
    e: {
      if (Tr(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (it(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var o = e.type;
      if (it(o)) return ru(e, o, t);
    }
    return t;
  }
  function jp(e, t, o, i, l, c, h, b, _) {
    return e = ol(o, i, !0, e, l, c, h, b, _), e.context = Pp(null), o = e.current, i = tt(), l = gr(o), c = qt(i, l), c.callback = t ?? null, pr(o, c, l), e.current.lanes = l, Nn(e, l, i), dt(e, i), e;
  }
  function Aa(e, t, o, i) {
    var l = t.current, c = tt(), h = gr(l);
    return o = Pp(o), t.context === null ? t.context = o : t.pendingContext = o, t = qt(c, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = pr(l, t, h), e !== null && (zt(e, l, h, c), ca(e, l, h)), h;
  }
  function Na(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Mp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < t ? o : t;
    }
  }
  function al(e, t) {
    Mp(e, t), (e = e.alternate) && Mp(e, t);
  }
  function Gv() {
    return null;
  }
  var zp = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function il(e) {
    this._internalRoot = e;
  }
  La.prototype.render = il.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Aa(e, t, null, null);
  }, La.prototype.unmount = il.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Lr(function() {
        Aa(null, e, null, null);
      }), t[Ht] = null;
    }
  };
  function La(e) {
    this._internalRoot = e;
  }
  La.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = hc();
      e = { blockedOn: null, target: e, priority: t };
      for (var o = 0; o < or.length && t !== 0 && t < or[o].priority; o++) ;
      or.splice(o, 0, e), o === 0 && vc(e);
    }
  };
  function sl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Da(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Rp() {
  }
  function Yv(e, t, o, i, l) {
    if (l) {
      if (typeof i == "function") {
        var c = i;
        i = function() {
          var j = Na(h);
          c.call(j);
        };
      }
      var h = jp(t, i, e, 0, null, !1, !1, "", Rp);
      return e._reactRootContainer = h, e[Ht] = h.current, Yn(e.nodeType === 8 ? e.parentNode : e), Lr(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof i == "function") {
      var b = i;
      i = function() {
        var j = Na(_);
        b.call(j);
      };
    }
    var _ = ol(e, 0, !1, null, null, !1, !1, "", Rp);
    return e._reactRootContainer = _, e[Ht] = _.current, Yn(e.nodeType === 8 ? e.parentNode : e), Lr(function() {
      Aa(t, _, o, i);
    }), _;
  }
  function Va(e, t, o, i, l) {
    var c = o._reactRootContainer;
    if (c) {
      var h = c;
      if (typeof l == "function") {
        var b = l;
        l = function() {
          var _ = Na(h);
          b.call(_);
        };
      }
      Aa(t, h, e, l);
    } else h = Yv(o, t, e, l, i);
    return Na(h);
  }
  pc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var o = An(t.pendingLanes);
          o !== 0 && (zi(t, o | 1), dt(t, Le()), (ge & 6) === 0 && (mn = Le() + 500, cr()));
        }
        break;
      case 13:
        Lr(function() {
          var i = Xt(e, 1);
          if (i !== null) {
            var l = tt();
            zt(i, e, 1, l);
          }
        }), al(e, 1);
    }
  }, Ri = function(e) {
    if (e.tag === 13) {
      var t = Xt(e, 134217728);
      if (t !== null) {
        var o = tt();
        zt(t, e, 134217728, o);
      }
      al(e, 134217728);
    }
  }, fc = function(e) {
    if (e.tag === 13) {
      var t = gr(e), o = Xt(e, t);
      if (o !== null) {
        var i = tt();
        zt(o, e, t, i);
      }
      al(e, t);
    }
  }, hc = function() {
    return we;
  }, mc = function(e, t) {
    var o = we;
    try {
      return we = e, t();
    } finally {
      we = o;
    }
  }, Si = function(e, t, o) {
    switch (t) {
      case "input":
        if (gi(e, o), t = o.name, o.type === "radio" && t != null) {
          for (o = e; o.parentNode; ) o = o.parentNode;
          for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < o.length; t++) {
            var i = o[t];
            if (i !== e && i.form === e.form) {
              var l = ea(i);
              if (!l) throw Error(a(90));
              Fd(i), gi(i, l);
            }
          }
        }
        break;
      case "textarea":
        Wd(e, o);
        break;
      case "select":
        t = o.value, t != null && Hr(e, !!o.multiple, t, !1);
    }
  }, Jd = Zs, ec = Lr;
  var Xv = { usingClientEntryPoint: !1, Events: [Qn, tn, ea, Qd, Zd, Zs] }, po = { findFiberByHostInstance: Er, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, qv = { bundleType: po.bundleType, version: po.version, rendererPackageName: po.rendererPackageName, rendererConfig: po.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: $.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = oc(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: po.findFiberByHostInstance || Gv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ia = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ia.isDisabled && Ia.supportsFiber) try {
      Lo = Ia.inject(qv), Dt = Ia;
    } catch {
    }
  }
  return ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xv, ct.createPortal = function(e, t) {
    var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!sl(t)) throw Error(a(200));
    return Kv(e, t, null, o);
  }, ct.createRoot = function(e, t) {
    if (!sl(e)) throw Error(a(299));
    var o = !1, i = "", l = zp;
    return t != null && (t.unstable_strictMode === !0 && (o = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ol(e, 1, !1, null, null, o, !1, i, l), e[Ht] = t.current, Yn(e.nodeType === 8 ? e.parentNode : e), new il(t);
  }, ct.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = oc(t), e = e === null ? null : e.stateNode, e;
  }, ct.flushSync = function(e) {
    return Lr(e);
  }, ct.hydrate = function(e, t, o) {
    if (!Da(t)) throw Error(a(200));
    return Va(null, e, t, !0, o);
  }, ct.hydrateRoot = function(e, t, o) {
    if (!sl(e)) throw Error(a(405));
    var i = o != null && o.hydratedSources || null, l = !1, c = "", h = zp;
    if (o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (c = o.identifierPrefix), o.onRecoverableError !== void 0 && (h = o.onRecoverableError)), t = jp(t, null, e, 1, o ?? null, l, !1, c, h), e[Ht] = t.current, Yn(e), i) for (e = 0; e < i.length; e++) o = i[e], l = o._getVersion, l = l(o._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [o, l] : t.mutableSourceEagerHydrationData.push(
      o,
      l
    );
    return new La(t);
  }, ct.render = function(e, t, o) {
    if (!Da(t)) throw Error(a(200));
    return Va(null, e, t, !1, o);
  }, ct.unmountComponentAtNode = function(e) {
    if (!Da(e)) throw Error(a(40));
    return e._reactRootContainer ? (Lr(function() {
      Va(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ht] = null;
      });
    }), !0) : !1;
  }, ct.unstable_batchedUpdates = Zs, ct.unstable_renderSubtreeIntoContainer = function(e, t, o, i) {
    if (!Da(o)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Va(e, t, o, !1, i);
  }, ct.version = "18.3.1-next-f1338f8080-20240426", ct;
}
var Op;
function oy() {
  if (Op) return cl.exports;
  Op = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (n) {
        console.error(n);
      }
  }
  return r(), cl.exports = ny(), cl.exports;
}
var Bp;
function ay() {
  if (Bp) return Fa;
  Bp = 1;
  var r = oy();
  return Fa.createRoot = r.createRoot, Fa.hydrateRoot = r.hydrateRoot, Fa;
}
var iy = ay(), N = od();
const ad = N.createContext({});
function id(r) {
  const n = N.useRef(null);
  return n.current === null && (n.current = r()), n.current;
}
const sy = typeof window < "u", sd = sy ? N.useLayoutEffect : N.useEffect, ci = /* @__PURE__ */ N.createContext(null);
function ld(r, n) {
  r.indexOf(n) === -1 && r.push(n);
}
function Ja(r, n) {
  const a = r.indexOf(n);
  a > -1 && r.splice(a, 1);
}
const Wt = (r, n, a) => a > n ? n : a < r ? r : a;
function $p(r, n) {
  return n ? `${r}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${n}` : r;
}
let So = () => {
}, _r = () => {
};
var uh;
typeof process < "u" && ((uh = process.env) == null ? void 0 : uh.NODE_ENV) !== "production" && (So = (r, n, a) => {
  !r && typeof console < "u" && console.warn($p(n, a));
}, _r = (r, n, a) => {
  if (!r)
    throw new Error($p(n, a));
});
const kr = {}, ph = (r) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r), fh = (r) => typeof r == "object" && r !== null, hh = (r) => /^0[^.\s]+$/u.test(r);
// @__NO_SIDE_EFFECTS__
function mh(r) {
  let n;
  return () => (n === void 0 && (n = r()), n);
}
const St = /* @__NO_SIDE_EFFECTS__ */ (r) => r, Co = (...r) => r.reduce((n, a) => (s) => a(n(s))), xo = /* @__NO_SIDE_EFFECTS__ */ (r, n, a) => {
  const s = n - r;
  return s ? (a - r) / s : 1;
};
class dd {
  constructor() {
    this.subscriptions = [];
  }
  add(n) {
    return ld(this.subscriptions, n), () => Ja(this.subscriptions, n);
  }
  notify(n, a, s) {
    const d = this.subscriptions.length;
    if (d)
      if (d === 1)
        this.subscriptions[0](n, a, s);
      else
        for (let p = 0; p < d; p++) {
          const u = this.subscriptions[p];
          u && u(n, a, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const ut = /* @__NO_SIDE_EFFECTS__ */ (r) => r * 1e3, kt = /* @__NO_SIDE_EFFECTS__ */ (r) => r / 1e3, gh = /* @__NO_SIDE_EFFECTS__ */ (r, n) => n ? r * (1e3 / n) : 0, vh = (r, n, a) => (((1 - 3 * a + 3 * n) * r + (3 * a - 6 * n)) * r + 3 * n) * r, ly = 1e-7, dy = 12;
function cy(r, n, a, s, d) {
  let p, u, f = 0;
  do
    u = n + (a - n) / 2, p = vh(u, s, d) - r, p > 0 ? a = u : n = u;
  while (Math.abs(p) > ly && ++f < dy);
  return u;
}
// @__NO_SIDE_EFFECTS__
function To(r, n, a, s) {
  if (r === n && a === s)
    return St;
  const d = (p) => cy(p, 0, 1, r, a);
  return (p) => p === 0 || p === 1 ? p : vh(d(p), n, s);
}
const yh = /* @__NO_SIDE_EFFECTS__ */ (r) => (n) => n <= 0.5 ? r(2 * n) / 2 : (2 - r(2 * (1 - n))) / 2, wh = /* @__NO_SIDE_EFFECTS__ */ (r) => (n) => 1 - r(1 - n), xh = /* @__PURE__ */ To(0.33, 1.53, 0.69, 0.99), cd = /* @__PURE__ */ wh(xh), bh = /* @__PURE__ */ yh(cd), _h = (r) => r >= 1 ? 1 : (r *= 2) < 1 ? 0.5 * cd(r) : 0.5 * (2 - Math.pow(2, -10 * (r - 1))), ud = (r) => 1 - Math.sin(Math.acos(r)), kh = /* @__PURE__ */ wh(ud), Sh = /* @__PURE__ */ yh(ud), uy = /* @__PURE__ */ To(0.42, 0, 1, 1), py = /* @__PURE__ */ To(0, 0, 0.58, 1), Ch = /* @__PURE__ */ To(0.42, 0, 0.58, 1), fy = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] != "number", Th = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] == "number", Up = {
  linear: St,
  easeIn: uy,
  easeInOut: Ch,
  easeOut: py,
  circIn: ud,
  circInOut: Sh,
  circOut: kh,
  backIn: cd,
  backInOut: bh,
  backOut: xh,
  anticipate: _h
}, hy = (r) => typeof r == "string", Wp = (r) => {
  if (/* @__PURE__ */ Th(r)) {
    _r(r.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [n, a, s, d] = r;
    return /* @__PURE__ */ To(n, a, s, d);
  } else if (hy(r))
    return _r(Up[r] !== void 0, `Invalid easing type '${r}'`, "invalid-easing-type"), Up[r];
  return r;
}, Oa = [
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
function my(r) {
  let n = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), s = !1, d = !1;
  const p = /* @__PURE__ */ new WeakSet();
  let u = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function f(v) {
    p.has(v) && (m.schedule(v), r()), v(u);
  }
  const m = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (v, y = !1, w = !1) => {
      const C = w && s ? n : a;
      return y && p.add(v), C.add(v), v;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (v) => {
      a.delete(v), p.delete(v);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (v) => {
      if (u = v, s) {
        d = !0;
        return;
      }
      s = !0;
      const y = n;
      n = a, a = y, n.forEach(f), n.clear(), s = !1, d && (d = !1, m.process(v));
    }
  };
  return m;
}
const gy = 40;
function Eh(r, n) {
  let a = !1, s = !0;
  const d = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, p = () => a = !0, u = Oa.reduce((U, $) => (U[$] = my(p), U), {}), { setup: f, read: m, resolveKeyframes: v, preUpdate: y, update: w, preRender: x, render: C, postRender: P } = u, z = () => {
    const U = kr.useManualTiming, $ = U ? d.timestamp : performance.now();
    a = !1, U || (d.delta = s ? 1e3 / 60 : Math.max(Math.min($ - d.timestamp, gy), 1)), d.timestamp = $, d.isProcessing = !0, f.process(d), m.process(d), v.process(d), y.process(d), w.process(d), x.process(d), C.process(d), P.process(d), d.isProcessing = !1, a && n && (s = !1, r(z));
  }, M = () => {
    a = !0, s = !0, d.isProcessing || r(z);
  };
  return { schedule: Oa.reduce((U, $) => {
    const X = u[$];
    return U[$] = (oe, J = !1, V = !1) => (a || M(), X.schedule(oe, J, V)), U;
  }, {}), cancel: (U) => {
    for (let $ = 0; $ < Oa.length; $++)
      u[Oa[$]].cancel(U);
  }, state: d, steps: u };
}
const { schedule: ke, cancel: Sr, state: Ge, steps: fl } = /* @__PURE__ */ Eh(typeof requestAnimationFrame < "u" ? requestAnimationFrame : St, !0);
let Ha;
function vy() {
  Ha = void 0;
}
const nt = {
  now: () => (Ha === void 0 && nt.set(Ge.isProcessing || kr.useManualTiming ? Ge.timestamp : performance.now()), Ha),
  set: (r) => {
    Ha = r, queueMicrotask(vy);
  }
}, Ph = (r) => (n) => typeof n == "string" && n.startsWith(r), jh = /* @__PURE__ */ Ph("--"), yy = /* @__PURE__ */ Ph("var(--"), pd = (r) => yy(r) ? wy.test(r.split("/*")[0].trim()) : !1, wy = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Hp(r) {
  return typeof r != "string" ? !1 : r.split("/*")[0].includes("var(--");
}
const Sn = {
  test: (r) => typeof r == "number",
  parse: parseFloat,
  transform: (r) => r
}, bo = {
  ...Sn,
  transform: (r) => Wt(0, 1, r)
}, Ba = {
  ...Sn,
  default: 1
}, go = (r) => Math.round(r * 1e5) / 1e5, fd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function xy(r) {
  return r == null;
}
const by = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, hd = (r, n) => (a) => !!(typeof a == "string" && by.test(a) && a.startsWith(r) || n && !xy(a) && Object.prototype.hasOwnProperty.call(a, n)), Mh = (r, n, a) => (s) => {
  if (typeof s != "string")
    return s;
  const [d, p, u, f] = s.match(fd);
  return {
    [r]: parseFloat(d),
    [n]: parseFloat(p),
    [a]: parseFloat(u),
    alpha: f !== void 0 ? parseFloat(f) : 1
  };
}, _y = (r) => Wt(0, 255, r), hl = {
  ...Sn,
  transform: (r) => Math.round(_y(r))
}, Br = {
  test: /* @__PURE__ */ hd("rgb", "red"),
  parse: /* @__PURE__ */ Mh("red", "green", "blue"),
  transform: ({ red: r, green: n, blue: a, alpha: s = 1 }) => "rgba(" + hl.transform(r) + ", " + hl.transform(n) + ", " + hl.transform(a) + ", " + go(bo.transform(s)) + ")"
};
function ky(r) {
  let n = "", a = "", s = "", d = "";
  return r.length > 5 ? (n = r.substring(1, 3), a = r.substring(3, 5), s = r.substring(5, 7), d = r.substring(7, 9)) : (n = r.substring(1, 2), a = r.substring(2, 3), s = r.substring(3, 4), d = r.substring(4, 5), n += n, a += a, s += s, d += d), {
    red: parseInt(n, 16),
    green: parseInt(a, 16),
    blue: parseInt(s, 16),
    alpha: d ? parseInt(d, 16) / 255 : 1
  };
}
const Ml = {
  test: /* @__PURE__ */ hd("#"),
  parse: ky,
  transform: Br.transform
}, Eo = /* @__NO_SIDE_EFFECTS__ */ (r) => ({
  test: (n) => typeof n == "string" && n.endsWith(r) && n.split(" ").length === 1,
  parse: parseFloat,
  transform: (n) => `${n}${r}`
}), er = /* @__PURE__ */ Eo("deg"), Ut = /* @__PURE__ */ Eo("%"), Z = /* @__PURE__ */ Eo("px"), Sy = /* @__PURE__ */ Eo("vh"), Cy = /* @__PURE__ */ Eo("vw"), Kp = {
  ...Ut,
  parse: (r) => Ut.parse(r) / 100,
  transform: (r) => Ut.transform(r * 100)
}, yn = {
  test: /* @__PURE__ */ hd("hsl", "hue"),
  parse: /* @__PURE__ */ Mh("hue", "saturation", "lightness"),
  transform: ({ hue: r, saturation: n, lightness: a, alpha: s = 1 }) => "hsla(" + Math.round(r) + ", " + Ut.transform(go(n)) + ", " + Ut.transform(go(a)) + ", " + go(bo.transform(s)) + ")"
}, Ie = {
  test: (r) => Br.test(r) || Ml.test(r) || yn.test(r),
  parse: (r) => Br.test(r) ? Br.parse(r) : yn.test(r) ? yn.parse(r) : Ml.parse(r),
  transform: (r) => typeof r == "string" ? r : r.hasOwnProperty("red") ? Br.transform(r) : yn.transform(r),
  getAnimatableNone: (r) => {
    const n = Ie.parse(r);
    return n.alpha = 0, Ie.transform(n);
  }
}, Ty = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Ey(r) {
  var n, a;
  return isNaN(r) && typeof r == "string" && (((n = r.match(fd)) == null ? void 0 : n.length) || 0) + (((a = r.match(Ty)) == null ? void 0 : a.length) || 0) > 0;
}
const zh = "number", Rh = "color", Py = "var", jy = "var(", Gp = "${}", My = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function _n(r) {
  const n = r.toString(), a = [], s = {
    color: [],
    number: [],
    var: []
  }, d = [];
  let p = 0;
  const f = n.replace(My, (m) => (Ie.test(m) ? (s.color.push(p), d.push(Rh), a.push(Ie.parse(m))) : m.startsWith(jy) ? (s.var.push(p), d.push(Py), a.push(m)) : (s.number.push(p), d.push(zh), a.push(parseFloat(m))), ++p, Gp)).split(Gp);
  return { values: a, split: f, indexes: s, types: d };
}
function zy(r) {
  return _n(r).values;
}
function Ah({ split: r, types: n }) {
  const a = r.length;
  return (s) => {
    let d = "";
    for (let p = 0; p < a; p++)
      if (d += r[p], s[p] !== void 0) {
        const u = n[p];
        u === zh ? d += go(s[p]) : u === Rh ? d += Ie.transform(s[p]) : d += s[p];
      }
    return d;
  };
}
function Ry(r) {
  return Ah(_n(r));
}
const Ay = (r) => typeof r == "number" ? 0 : Ie.test(r) ? Ie.getAnimatableNone(r) : r, Ny = (r, n) => typeof r == "number" ? n != null && n.trim().endsWith("/") ? r : 0 : Ay(r);
function Ly(r) {
  const n = _n(r);
  return Ah(n)(n.values.map((s, d) => Ny(s, n.split[d])));
}
const Lt = {
  test: Ey,
  parse: zy,
  createTransformer: Ry,
  getAnimatableNone: Ly
};
function ml(r, n, a) {
  return a < 0 && (a += 1), a > 1 && (a -= 1), a < 1 / 6 ? r + (n - r) * 6 * a : a < 1 / 2 ? n : a < 2 / 3 ? r + (n - r) * (2 / 3 - a) * 6 : r;
}
function Dy({ hue: r, saturation: n, lightness: a, alpha: s }) {
  r /= 360, n /= 100, a /= 100;
  let d = 0, p = 0, u = 0;
  if (!n)
    d = p = u = a;
  else {
    const f = a < 0.5 ? a * (1 + n) : a + n - a * n, m = 2 * a - f;
    d = ml(m, f, r + 1 / 3), p = ml(m, f, r), u = ml(m, f, r - 1 / 3);
  }
  return {
    red: Math.round(d * 255),
    green: Math.round(p * 255),
    blue: Math.round(u * 255),
    alpha: s
  };
}
function ei(r, n) {
  return (a) => a > 0 ? n : r;
}
const _e = (r, n, a) => r + (n - r) * a, gl = (r, n, a) => {
  const s = r * r, d = a * (n * n - s) + s;
  return d < 0 ? 0 : Math.sqrt(d);
}, Vy = [Ml, Br, yn], Iy = (r) => Vy.find((n) => n.test(r));
function Yp(r) {
  const n = Iy(r);
  if (So(!!n, `'${r}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !n)
    return !1;
  let a = n.parse(r);
  return n === yn && (a = Dy(a)), a;
}
const Xp = (r, n) => {
  const a = Yp(r), s = Yp(n);
  if (!a || !s)
    return ei(r, n);
  const d = { ...a };
  return (p) => (d.red = gl(a.red, s.red, p), d.green = gl(a.green, s.green, p), d.blue = gl(a.blue, s.blue, p), d.alpha = _e(a.alpha, s.alpha, p), Br.transform(d));
}, zl = /* @__PURE__ */ new Set(["none", "hidden"]);
function Fy(r, n) {
  return zl.has(r) ? (a) => a <= 0 ? r : n : (a) => a >= 1 ? n : r;
}
function Oy(r, n) {
  return (a) => _e(r, n, a);
}
function md(r) {
  return typeof r == "number" ? Oy : typeof r == "string" ? pd(r) ? ei : Ie.test(r) ? Xp : Uy : Array.isArray(r) ? Nh : typeof r == "object" ? Ie.test(r) ? Xp : By : ei;
}
function Nh(r, n) {
  const a = [...r], s = a.length, d = r.map((p, u) => md(p)(p, n[u]));
  return (p) => {
    for (let u = 0; u < s; u++)
      a[u] = d[u](p);
    return a;
  };
}
function By(r, n) {
  const a = { ...r, ...n }, s = {};
  for (const d in a)
    r[d] !== void 0 && n[d] !== void 0 && (s[d] = md(r[d])(r[d], n[d]));
  return (d) => {
    for (const p in s)
      a[p] = s[p](d);
    return a;
  };
}
function $y(r, n) {
  const a = [], s = { color: 0, var: 0, number: 0 };
  for (let d = 0; d < n.values.length; d++) {
    const p = n.types[d], u = r.indexes[p][s[p]], f = r.values[u] ?? 0;
    a[d] = f, s[p]++;
  }
  return a;
}
const Uy = (r, n) => {
  const a = Lt.createTransformer(n), s = _n(r), d = _n(n);
  return s.indexes.var.length === d.indexes.var.length && s.indexes.color.length === d.indexes.color.length && s.indexes.number.length >= d.indexes.number.length ? zl.has(r) && !d.values.length || zl.has(n) && !s.values.length ? Fy(r, n) : Co(Nh($y(s, d), d.values), a) : (So(!0, `Complex values '${r}' and '${n}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), ei(r, n));
};
function Lh(r, n, a) {
  return typeof r == "number" && typeof n == "number" && typeof a == "number" ? _e(r, n, a) : md(r)(r, n);
}
const Wy = (r) => {
  const n = ({ timestamp: a }) => r(a);
  return {
    start: (a = !0) => ke.update(n, a),
    stop: () => Sr(n),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ge.isProcessing ? Ge.timestamp : nt.now()
  };
}, Dh = (r, n, a = 10) => {
  let s = "";
  const d = Math.max(Math.round(n / a), 2);
  for (let p = 0; p < d; p++)
    s += Math.round(r(p / (d - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, ti = 2e4;
function gd(r) {
  let n = 0;
  const a = 50;
  let s = r.next(n);
  for (; !s.done && n < ti; )
    n += a, s = r.next(n);
  return n >= ti ? 1 / 0 : n;
}
function Hy(r, n = 100, a) {
  const s = a({ ...r, keyframes: [0, n] }), d = Math.min(gd(s), ti);
  return {
    type: "keyframes",
    ease: (p) => s.next(d * p).value / n,
    duration: /* @__PURE__ */ kt(d)
  };
}
const Ae = {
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
function Rl(r, n) {
  return r * Math.sqrt(1 - n * n);
}
const Ky = 12;
function Gy(r, n, a) {
  let s = a;
  for (let d = 1; d < Ky; d++)
    s = s - r(s) / n(s);
  return s;
}
const vl = 1e-3;
function Yy({ duration: r = Ae.duration, bounce: n = Ae.bounce, velocity: a = Ae.velocity, mass: s = Ae.mass }) {
  let d, p;
  So(r <= /* @__PURE__ */ ut(Ae.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let u = 1 - n;
  u = Wt(Ae.minDamping, Ae.maxDamping, u), r = Wt(Ae.minDuration, Ae.maxDuration, /* @__PURE__ */ kt(r)), u < 1 ? (d = (v) => {
    const y = v * u, w = y * r, x = y - a, C = Rl(v, u), P = Math.exp(-w);
    return vl - x / C * P;
  }, p = (v) => {
    const w = v * u * r, x = w * a + a, C = Math.pow(u, 2) * Math.pow(v, 2) * r, P = Math.exp(-w), z = Rl(Math.pow(v, 2), u);
    return (-d(v) + vl > 0 ? -1 : 1) * ((x - C) * P) / z;
  }) : (d = (v) => {
    const y = Math.exp(-v * r), w = (v - a) * r + 1;
    return -vl + y * w;
  }, p = (v) => {
    const y = Math.exp(-v * r), w = (a - v) * (r * r);
    return y * w;
  });
  const f = 5 / r, m = Gy(d, p, f);
  if (r = /* @__PURE__ */ ut(r), isNaN(m))
    return {
      stiffness: Ae.stiffness,
      damping: Ae.damping,
      duration: r
    };
  {
    const v = Math.pow(m, 2) * s;
    return {
      stiffness: v,
      damping: u * 2 * Math.sqrt(s * v),
      duration: r
    };
  }
}
const Xy = ["duration", "bounce"], qy = ["stiffness", "damping", "mass"];
function qp(r, n) {
  return n.some((a) => r[a] !== void 0);
}
function Qy(r) {
  let n = {
    velocity: Ae.velocity,
    stiffness: Ae.stiffness,
    damping: Ae.damping,
    mass: Ae.mass,
    isResolvedFromDuration: !1,
    ...r
  };
  if (!qp(r, qy) && qp(r, Xy))
    if (n.velocity = 0, r.visualDuration) {
      const a = r.visualDuration, s = 2 * Math.PI / (a * 1.2), d = s * s, p = 2 * Wt(0.05, 1, 1 - (r.bounce || 0)) * Math.sqrt(d);
      n = {
        ...n,
        mass: Ae.mass,
        stiffness: d,
        damping: p
      };
    } else {
      const a = Yy({ ...r, velocity: 0 });
      n = {
        ...n,
        ...a,
        mass: Ae.mass
      }, n.isResolvedFromDuration = !0;
    }
  return n;
}
function ri(r = Ae.visualDuration, n = Ae.bounce) {
  const a = typeof r != "object" ? {
    visualDuration: r,
    keyframes: [0, 1],
    bounce: n
  } : r;
  let { restSpeed: s, restDelta: d } = a;
  const p = a.keyframes[0], u = a.keyframes[a.keyframes.length - 1], f = { done: !1, value: p }, { stiffness: m, damping: v, mass: y, duration: w, velocity: x, isResolvedFromDuration: C } = Qy({
    ...a,
    velocity: -/* @__PURE__ */ kt(a.velocity || 0)
  }), P = x || 0, z = v / (2 * Math.sqrt(m * y)), M = u - p, D = /* @__PURE__ */ kt(Math.sqrt(m / y)), K = Math.abs(M) < 5;
  s || (s = K ? Ae.restSpeed.granular : Ae.restSpeed.default), d || (d = K ? Ae.restDelta.granular : Ae.restDelta.default);
  let U, $, X, oe, J, V;
  if (z < 1)
    X = Rl(D, z), oe = (P + z * D * M) / X, U = (B) => {
      const ue = Math.exp(-z * D * B);
      return u - ue * (oe * Math.sin(X * B) + M * Math.cos(X * B));
    }, J = z * D * oe + M * X, V = z * D * M - oe * X, $ = (B) => Math.exp(-z * D * B) * (J * Math.sin(X * B) + V * Math.cos(X * B));
  else if (z === 1) {
    U = (ue) => u - Math.exp(-D * ue) * (M + (P + D * M) * ue);
    const B = P + D * M;
    $ = (ue) => Math.exp(-D * ue) * (D * B * ue - P);
  } else {
    const B = D * Math.sqrt(z * z - 1);
    U = (ae) => {
      const Pe = Math.exp(-z * D * ae), ce = Math.min(B * ae, 300);
      return u - Pe * ((P + z * D * M) * Math.sinh(ce) + B * M * Math.cosh(ce)) / B;
    };
    const ue = (P + z * D * M) / B, se = z * D * ue - M * B, pe = z * D * M - ue * B;
    $ = (ae) => {
      const Pe = Math.exp(-z * D * ae), ce = Math.min(B * ae, 300);
      return Pe * (se * Math.sinh(ce) + pe * Math.cosh(ce));
    };
  }
  const G = {
    calculatedDuration: C && w || null,
    velocity: (B) => /* @__PURE__ */ ut($(B)),
    next: (B) => {
      if (!C && z < 1) {
        const se = Math.exp(-z * D * B), pe = Math.sin(X * B), ae = Math.cos(X * B), Pe = u - se * (oe * pe + M * ae), ce = /* @__PURE__ */ ut(se * (J * pe + V * ae));
        return f.done = Math.abs(ce) <= s && Math.abs(u - Pe) <= d, f.value = f.done ? u : Pe, f;
      }
      const ue = U(B);
      if (C)
        f.done = B >= w;
      else {
        const se = /* @__PURE__ */ ut($(B));
        f.done = Math.abs(se) <= s && Math.abs(u - ue) <= d;
      }
      return f.value = f.done ? u : ue, f;
    },
    toString: () => {
      const B = Math.min(gd(G), ti), ue = Dh((se) => G.next(B * se).value, B, 30);
      return B + "ms " + ue;
    },
    toTransition: () => {
    }
  };
  return G;
}
ri.applyToOptions = (r) => {
  const n = Hy(r, 100, ri);
  return r.ease = n.ease, r.duration = /* @__PURE__ */ ut(n.duration), r.type = "keyframes", r;
};
const Zy = 5;
function Vh(r, n, a) {
  const s = Math.max(n - Zy, 0);
  return /* @__PURE__ */ gh(a - r(s), n - s);
}
function Al({ keyframes: r, velocity: n = 0, power: a = 0.8, timeConstant: s = 325, bounceDamping: d = 10, bounceStiffness: p = 500, modifyTarget: u, min: f, max: m, restDelta: v = 0.5, restSpeed: y }) {
  const w = r[0], x = {
    done: !1,
    value: w
  }, C = (V) => f !== void 0 && V < f || m !== void 0 && V > m, P = (V) => f === void 0 ? m : m === void 0 || Math.abs(f - V) < Math.abs(m - V) ? f : m;
  let z = a * n;
  const M = w + z, D = u === void 0 ? M : u(M);
  D !== M && (z = D - w);
  const K = (V) => -z * Math.exp(-V / s), U = (V) => D + K(V), $ = (V) => {
    const G = K(V), B = U(V);
    x.done = Math.abs(G) <= v, x.value = x.done ? D : B;
  };
  let X, oe;
  const J = (V) => {
    C(x.value) && (X = V, oe = ri({
      keyframes: [x.value, P(x.value)],
      velocity: Vh(U, V, x.value),
      // TODO: This should be passing * 1000
      damping: d,
      stiffness: p,
      restDelta: v,
      restSpeed: y
    }));
  };
  return J(0), {
    calculatedDuration: null,
    next: (V) => {
      let G = !1;
      return !oe && X === void 0 && (G = !0, $(V), J(V)), X !== void 0 && V >= X ? oe.next(V - X) : (!G && $(V), x);
    }
  };
}
function Jy(r, n, a) {
  const s = [], d = a || kr.mix || Lh, p = r.length - 1;
  for (let u = 0; u < p; u++) {
    let f = d(r[u], r[u + 1]);
    if (n) {
      const m = Array.isArray(n) ? n[u] || St : n;
      f = Co(m, f);
    }
    s.push(f);
  }
  return s;
}
function e0(r, n, { clamp: a = !0, ease: s, mixer: d } = {}) {
  const p = r.length;
  if (_r(p === n.length, "Both input and output ranges must be the same length", "range-length"), p === 1)
    return () => n[0];
  if (p === 2 && n[0] === n[1])
    return () => n[1];
  const u = r[0] === r[1];
  r[0] > r[p - 1] && (r = [...r].reverse(), n = [...n].reverse());
  const f = Jy(n, s, d), m = f.length, v = (y) => {
    if (u && y < r[0])
      return n[0];
    let w = 0;
    if (m > 1)
      for (; w < r.length - 2 && !(y < r[w + 1]); w++)
        ;
    const x = /* @__PURE__ */ xo(r[w], r[w + 1], y);
    return f[w](x);
  };
  return a ? (y) => v(Wt(r[0], r[p - 1], y)) : v;
}
function t0(r, n) {
  const a = r[r.length - 1];
  for (let s = 1; s <= n; s++) {
    const d = /* @__PURE__ */ xo(0, n, s);
    r.push(_e(a, 1, d));
  }
}
function r0(r) {
  const n = [0];
  return t0(n, r.length - 1), n;
}
function n0(r, n) {
  return r.map((a) => a * n);
}
function o0(r, n) {
  return r.map(() => n || Ch).splice(0, r.length - 1);
}
function vo({ duration: r = 300, keyframes: n, times: a, ease: s = "easeInOut" }) {
  const d = /* @__PURE__ */ fy(s) ? s.map(Wp) : Wp(s), p = {
    done: !1,
    value: n[0]
  }, u = n0(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    a && a.length === n.length ? a : r0(n),
    r
  ), f = e0(u, n, {
    ease: Array.isArray(d) ? d : o0(n, d)
  });
  return {
    calculatedDuration: r,
    next: (m) => (p.value = f(m), p.done = m >= r, p)
  };
}
const a0 = (r) => r !== null;
function ui(r, { repeat: n, repeatType: a = "loop" }, s, d = 1) {
  const p = r.filter(a0), f = d < 0 || n && a !== "loop" && n % 2 === 1 ? 0 : p.length - 1;
  return !f || s === void 0 ? p[f] : s;
}
const i0 = {
  decay: Al,
  inertia: Al,
  tween: vo,
  keyframes: vo,
  spring: ri
};
function Ih(r) {
  typeof r.type == "string" && (r.type = i0[r.type]);
}
class vd {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((n) => {
      this.resolve = n;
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
  then(n, a) {
    return this.finished.then(n, a);
  }
}
const s0 = (r) => r / 100;
class ni extends vd {
  constructor(n) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var s, d;
      const { motionValue: a } = this.options;
      a && a.updatedAt !== nt.now() && this.tick(nt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (d = (s = this.options).onStop) == null || d.call(s));
    }, this.options = n, this.initAnimation(), this.play(), n.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: n } = this;
    Ih(n);
    const { type: a = vo, repeat: s = 0, repeatDelay: d = 0, repeatType: p, velocity: u = 0 } = n;
    let { keyframes: f } = n;
    const m = a || vo;
    m !== vo && typeof f[0] != "number" && (this.mixKeyframes = Co(s0, Lh(f[0], f[1])), f = [0, 100]);
    const v = m({ ...n, keyframes: f });
    p === "mirror" && (this.mirroredGenerator = m({
      ...n,
      keyframes: [...f].reverse(),
      velocity: -u
    })), v.calculatedDuration === null && (v.calculatedDuration = gd(v));
    const { calculatedDuration: y } = v;
    this.calculatedDuration = y, this.resolvedDuration = y + d, this.totalDuration = this.resolvedDuration * (s + 1) - d, this.generator = v;
  }
  updateTime(n) {
    const a = Math.round(n - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = a;
  }
  tick(n, a = !1) {
    const { generator: s, totalDuration: d, mixKeyframes: p, mirroredGenerator: u, resolvedDuration: f, calculatedDuration: m } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: v = 0, keyframes: y, repeat: w, repeatType: x, repeatDelay: C, type: P, onUpdate: z, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, n) : this.speed < 0 && (this.startTime = Math.min(n - d / this.speed, this.startTime)), a ? this.currentTime = n : this.updateTime(n);
    const D = this.currentTime - v * (this.playbackSpeed >= 0 ? 1 : -1), K = this.playbackSpeed >= 0 ? D < 0 : D > d;
    this.currentTime = Math.max(D, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = d);
    let U = this.currentTime, $ = s;
    if (w) {
      const V = Math.min(this.currentTime, d) / f;
      let G = Math.floor(V), B = V % 1;
      !B && V >= 1 && (B = 1), B === 1 && G--, G = Math.min(G, w + 1), !!(G % 2) && (x === "reverse" ? (B = 1 - B, C && (B -= C / f)) : x === "mirror" && ($ = u)), U = Wt(0, 1, B) * f;
    }
    let X;
    K ? (this.delayState.value = y[0], X = this.delayState) : X = $.next(U), p && !K && (X.value = p(X.value));
    let { done: oe } = X;
    !K && m !== null && (oe = this.playbackSpeed >= 0 ? this.currentTime >= d : this.currentTime <= 0);
    const J = this.holdTime === null && (this.state === "finished" || this.state === "running" && oe);
    return J && P !== Al && (X.value = ui(y, this.options, M, this.speed)), z && z(X.value), J && this.finish(), X;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(n, a) {
    return this.finished.then(n, a);
  }
  get duration() {
    return /* @__PURE__ */ kt(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: n = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ kt(n);
  }
  get time() {
    return /* @__PURE__ */ kt(this.currentTime);
  }
  set time(n) {
    n = /* @__PURE__ */ ut(n), this.currentTime = n, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = n : this.driver && (this.startTime = this.driver.now() - n / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = n, this.tick(n));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const n = this.currentTime;
    if (n <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(n);
    const a = this.generator.next(n).value;
    return Vh((s) => this.generator.next(s).value, n, a);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(n) {
    const a = this.playbackSpeed !== n;
    a && this.driver && this.updateTime(nt.now()), this.playbackSpeed = n, a && this.driver && (this.time = /* @__PURE__ */ kt(this.currentTime));
  }
  play() {
    var d, p;
    if (this.isStopped)
      return;
    const { driver: n = Wy, startTime: a } = this.options;
    this.driver || (this.driver = n((u) => this.tick(u))), (p = (d = this.options).onPlay) == null || p.call(d);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = a ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(nt.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var n, a;
    this.notifyFinished(), this.teardown(), this.state = "finished", (a = (n = this.options).onComplete) == null || a.call(n);
  }
  cancel() {
    var n, a;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (a = (n = this.options).onCancel) == null || a.call(n);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(n) {
    return this.startTime = 0, this.tick(n, !0);
  }
  attachTimeline(n) {
    var a;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (a = this.driver) == null || a.stop(), n.observe(this);
  }
}
function l0(r) {
  for (let n = 1; n < r.length; n++)
    r[n] ?? (r[n] = r[n - 1]);
}
const $r = (r) => r * 180 / Math.PI, Nl = (r) => {
  const n = $r(Math.atan2(r[1], r[0]));
  return Ll(n);
}, d0 = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (r) => (Math.abs(r[0]) + Math.abs(r[3])) / 2,
  rotate: Nl,
  rotateZ: Nl,
  skewX: (r) => $r(Math.atan(r[1])),
  skewY: (r) => $r(Math.atan(r[2])),
  skew: (r) => (Math.abs(r[1]) + Math.abs(r[2])) / 2
}, Ll = (r) => (r = r % 360, r < 0 && (r += 360), r), Qp = Nl, Zp = (r) => Math.sqrt(r[0] * r[0] + r[1] * r[1]), Jp = (r) => Math.sqrt(r[4] * r[4] + r[5] * r[5]), c0 = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Zp,
  scaleY: Jp,
  scale: (r) => (Zp(r) + Jp(r)) / 2,
  rotateX: (r) => Ll($r(Math.atan2(r[6], r[5]))),
  rotateY: (r) => Ll($r(Math.atan2(-r[2], r[0]))),
  rotateZ: Qp,
  rotate: Qp,
  skewX: (r) => $r(Math.atan(r[4])),
  skewY: (r) => $r(Math.atan(r[1])),
  skew: (r) => (Math.abs(r[1]) + Math.abs(r[4])) / 2
};
function Dl(r) {
  return r.includes("scale") ? 1 : 0;
}
function Vl(r, n) {
  if (!r || r === "none")
    return Dl(n);
  const a = r.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, d;
  if (a)
    s = c0, d = a;
  else {
    const f = r.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = d0, d = f;
  }
  if (!d)
    return Dl(n);
  const p = s[n], u = d[1].split(",").map(p0);
  return typeof p == "function" ? p(u) : u[p];
}
const u0 = (r, n) => {
  const { transform: a = "none" } = getComputedStyle(r);
  return Vl(a, n);
};
function p0(r) {
  return parseFloat(r.trim());
}
const Cn = [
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
], Tn = /* @__PURE__ */ new Set([...Cn, "pathRotation"]), ef = (r) => r === Sn || r === Z, f0 = /* @__PURE__ */ new Set(["x", "y", "z"]), h0 = Cn.filter((r) => !f0.has(r));
function m0(r) {
  const n = [];
  return h0.forEach((a) => {
    const s = r.getValue(a);
    s !== void 0 && (n.push([a, s.get()]), s.set(a.startsWith("scale") ? 1 : 0));
  }), n;
}
const br = {
  // Dimensions
  width: ({ x: r }, { paddingLeft: n = "0", paddingRight: a = "0", boxSizing: s }) => {
    const d = r.max - r.min;
    return s === "border-box" ? d : d - parseFloat(n) - parseFloat(a);
  },
  height: ({ y: r }, { paddingTop: n = "0", paddingBottom: a = "0", boxSizing: s }) => {
    const d = r.max - r.min;
    return s === "border-box" ? d : d - parseFloat(n) - parseFloat(a);
  },
  top: (r, { top: n }) => parseFloat(n),
  left: (r, { left: n }) => parseFloat(n),
  bottom: ({ y: r }, { top: n }) => parseFloat(n) + (r.max - r.min),
  right: ({ x: r }, { left: n }) => parseFloat(n) + (r.max - r.min),
  // Transform
  x: (r, { transform: n }) => Vl(n, "x"),
  y: (r, { transform: n }) => Vl(n, "y")
};
br.translateX = br.x;
br.translateY = br.y;
const Ur = /* @__PURE__ */ new Set();
let Il = !1, Fl = !1, Ol = !1;
function Fh() {
  if (Fl) {
    const r = Array.from(Ur).filter((s) => s.needsMeasurement), n = new Set(r.map((s) => s.element)), a = /* @__PURE__ */ new Map();
    n.forEach((s) => {
      const d = m0(s);
      d.length && (a.set(s, d), s.render());
    }), r.forEach((s) => s.measureInitialState()), n.forEach((s) => {
      s.render();
      const d = a.get(s);
      d && d.forEach(([p, u]) => {
        var f;
        (f = s.getValue(p)) == null || f.set(u);
      });
    }), r.forEach((s) => s.measureEndState()), r.forEach((s) => {
      s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
    });
  }
  Fl = !1, Il = !1, Ur.forEach((r) => r.complete(Ol)), Ur.clear();
}
function Oh() {
  Ur.forEach((r) => {
    r.readKeyframes(), r.needsMeasurement && (Fl = !0);
  });
}
function g0() {
  Ol = !0, Oh(), Fh(), Ol = !1;
}
class yd {
  constructor(n, a, s, d, p, u = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...n], this.onComplete = a, this.name = s, this.motionValue = d, this.element = p, this.isAsync = u;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Ur.add(this), Il || (Il = !0, ke.read(Oh), ke.resolveKeyframes(Fh))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, name: a, element: s, motionValue: d } = this;
    if (n[0] === null) {
      const p = d == null ? void 0 : d.get(), u = n[n.length - 1];
      if (p !== void 0)
        n[0] = p;
      else if (s && a) {
        const f = s.readValue(a, u);
        f != null && (n[0] = f);
      }
      n[0] === void 0 && (n[0] = u), d && p === void 0 && d.set(n[0]);
    }
    l0(n);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(n = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, n), Ur.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Ur.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const v0 = (r) => r.startsWith("--");
function Bh(r, n, a) {
  v0(n) ? r.style.setProperty(n, a) : r.style[n] = a;
}
const y0 = {};
function $h(r, n) {
  const a = /* @__PURE__ */ mh(r);
  return () => y0[n] ?? a();
}
const w0 = /* @__PURE__ */ $h(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Uh = /* @__PURE__ */ $h(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), mo = ([r, n, a, s]) => `cubic-bezier(${r}, ${n}, ${a}, ${s})`, tf = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ mo([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ mo([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ mo([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ mo([0.33, 1.53, 0.69, 0.99])
};
function Wh(r, n) {
  if (r)
    return typeof r == "function" ? Uh() ? Dh(r, n) : "ease-out" : /* @__PURE__ */ Th(r) ? mo(r) : Array.isArray(r) ? r.map((a) => Wh(a, n) || tf.easeOut) : tf[r];
}
function x0(r, n, a, { delay: s = 0, duration: d = 300, repeat: p = 0, repeatType: u = "loop", ease: f = "easeOut", times: m } = {}, v = void 0) {
  const y = {
    [n]: a
  };
  m && (y.offset = m);
  const w = Wh(f, d);
  Array.isArray(w) && (y.easing = w);
  const x = {
    delay: s,
    duration: d,
    easing: Array.isArray(w) ? "linear" : w,
    fill: "both",
    iterations: p + 1,
    direction: u === "reverse" ? "alternate" : "normal"
  };
  return v && (x.pseudoElement = v), r.animate(y, x);
}
function Hh(r) {
  return typeof r == "function" && "applyToOptions" in r;
}
function b0({ type: r, ...n }) {
  return Hh(r) && Uh() ? r.applyToOptions(n) : (n.duration ?? (n.duration = 300), n.ease ?? (n.ease = "easeOut"), n);
}
class Kh extends vd {
  constructor(n) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !n)
      return;
    const { element: a, name: s, keyframes: d, pseudoElement: p, allowFlatten: u = !1, finalKeyframe: f, onComplete: m } = n;
    this.isPseudoElement = !!p, this.allowFlatten = u, this.options = n, _r(typeof n.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const v = b0(n);
    this.animation = x0(a, s, d, v, p), v.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !p) {
        const y = ui(d, this.options, f, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), Bh(a, s, y), this.animation.cancel();
      }
      m == null || m(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var n, a;
    (a = (n = this.animation).finish) == null || a.call(n);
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
    const { state: n } = this;
    n === "idle" || n === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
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
    var a, s, d;
    const n = (a = this.options) == null ? void 0 : a.element;
    !this.isPseudoElement && (n != null && n.isConnected) && ((d = (s = this.animation).commitStyles) == null || d.call(s));
  }
  get duration() {
    var a, s;
    const n = ((s = (a = this.animation.effect) == null ? void 0 : a.getComputedTiming) == null ? void 0 : s.call(a).duration) || 0;
    return /* @__PURE__ */ kt(Number(n));
  }
  get iterationDuration() {
    const { delay: n = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ kt(n);
  }
  get time() {
    return /* @__PURE__ */ kt(Number(this.animation.currentTime) || 0);
  }
  set time(n) {
    const a = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ut(n), a && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(n) {
    n < 0 && (this.finishedTime = null), this.animation.playbackRate = n;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(n) {
    this.manualStartTime = this.animation.startTime = n;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: n, rangeStart: a, rangeEnd: s, observe: d }) {
    var p;
    return this.allowFlatten && ((p = this.animation.effect) == null || p.updateTiming({ easing: "linear" })), this.animation.onfinish = null, n && w0() ? (this.animation.timeline = n, a && (this.animation.rangeStart = a), s && (this.animation.rangeEnd = s), St) : d(this);
  }
}
const Gh = {
  anticipate: _h,
  backInOut: bh,
  circInOut: Sh
};
function _0(r) {
  return r in Gh;
}
function k0(r) {
  typeof r.ease == "string" && _0(r.ease) && (r.ease = Gh[r.ease]);
}
const yl = 10;
class S0 extends Kh {
  constructor(n) {
    k0(n), Ih(n), super(n), n.startTime !== void 0 && n.autoplay !== !1 && (this.startTime = n.startTime), this.options = n;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(n) {
    const { motionValue: a, onUpdate: s, onComplete: d, element: p, ...u } = this.options;
    if (!a)
      return;
    if (n !== void 0) {
      a.set(n);
      return;
    }
    const f = new ni({
      ...u,
      autoplay: !1
    }), m = Math.max(yl, nt.now() - this.startTime), v = Wt(0, yl, m - yl), y = f.sample(m).value, { name: w } = this.options;
    p && w && Bh(p, w, y), a.setWithVelocity(f.sample(Math.max(0, m - v)).value, y, v), f.stop();
  }
}
const rf = (r, n) => n === "zIndex" ? !1 : !!(typeof r == "number" || Array.isArray(r) || typeof r == "string" && // It's animatable if we have a string
(Lt.test(r) || r === "0") && // And it contains numbers and/or colors
!r.startsWith("url("));
function C0(r) {
  const n = r[0];
  if (r.length === 1)
    return !0;
  for (let a = 0; a < r.length; a++)
    if (r[a] !== n)
      return !0;
}
function T0(r, n, a, s) {
  const d = r[0];
  if (d === null)
    return !1;
  if (n === "display" || n === "visibility")
    return !0;
  const p = r[r.length - 1], u = rf(d, n), f = rf(p, n);
  return So(u === f, `You are trying to animate ${n} from "${d}" to "${p}". "${u ? p : d}" is not an animatable value.`, "value-not-animatable"), !u || !f ? !1 : C0(r) || (a === "spring" || Hh(a)) && s;
}
function Bl(r) {
  r.duration = 0, r.type = "keyframes";
}
const Yh = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), E0 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function P0(r) {
  for (let n = 0; n < r.length; n++)
    if (typeof r[n] == "string" && E0.test(r[n]))
      return !0;
  return !1;
}
const j0 = /* @__PURE__ */ new Set([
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
]), M0 = /* @__PURE__ */ mh(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function z0(r) {
  var w;
  const { motionValue: n, name: a, repeatDelay: s, repeatType: d, damping: p, type: u, keyframes: f } = r, m = (w = n == null ? void 0 : n.owner) == null ? void 0 : w.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: v, transformTemplate: y } = n.owner.getProps();
  return M0() && a && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Yh.has(a) || j0.has(a) && P0(f)) && (a !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !v && !s && d !== "mirror" && p !== 0 && u !== "inertia";
}
const R0 = 40;
class A0 extends vd {
  constructor({ autoplay: n = !0, delay: a = 0, type: s = "keyframes", repeat: d = 0, repeatDelay: p = 0, repeatType: u = "loop", keyframes: f, name: m, motionValue: v, element: y, ...w }) {
    var P;
    super(), this.stop = () => {
      var z, M;
      this._animation && (this._animation.stop(), (z = this.stopTimeline) == null || z.call(this)), (M = this.keyframeResolver) == null || M.cancel();
    }, this.createdAt = nt.now();
    const x = {
      autoplay: n,
      delay: a,
      type: s,
      repeat: d,
      repeatDelay: p,
      repeatType: u,
      name: m,
      motionValue: v,
      element: y,
      ...w
    }, C = (y == null ? void 0 : y.KeyframeResolver) || yd;
    this.keyframeResolver = new C(f, (z, M, D) => this.onKeyframesResolved(z, M, x, !D), m, v, y), (P = this.keyframeResolver) == null || P.scheduleResolve();
  }
  onKeyframesResolved(n, a, s, d) {
    var D, K;
    this.keyframeResolver = void 0;
    const { name: p, type: u, velocity: f, delay: m, isHandoff: v, onUpdate: y } = s;
    this.resolvedAt = nt.now();
    let w = !0;
    T0(n, p, u, f) || (w = !1, (kr.instantAnimations || !m) && (y == null || y(ui(n, s, a))), n[0] = n[n.length - 1], Bl(s), s.repeat = 0);
    const C = {
      startTime: d ? this.resolvedAt ? this.resolvedAt - this.createdAt > R0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: a,
      ...s,
      keyframes: n
    }, P = w && !v && z0(C), z = (K = (D = C.motionValue) == null ? void 0 : D.owner) == null ? void 0 : K.current;
    let M;
    if (P)
      try {
        M = new S0({
          ...C,
          element: z
        });
      } catch {
        M = new ni(C);
      }
    else
      M = new ni(C);
    M.finished.then(() => {
      this.notifyFinished();
    }).catch(St), this.pendingTimeline && (this.stopTimeline = M.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = M;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(n, a) {
    return this.finished.finally(n).then(() => {
    });
  }
  get animation() {
    var n;
    return this._animation || ((n = this.keyframeResolver) == null || n.resume(), g0()), this._animation;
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
  set time(n) {
    this.animation.time = n;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(n) {
    this.animation.speed = n;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(n) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(n) : this.pendingTimeline = n, () => this.stop();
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
    var n;
    this._animation && this.animation.cancel(), (n = this.keyframeResolver) == null || n.cancel();
  }
}
function Xh(r, n, a, s = 0, d = 1) {
  const p = Array.from(r).sort((v, y) => v.sortNodePosition(y)).indexOf(n), u = r.size, f = (u - 1) * s;
  return typeof a == "function" ? a(p, u) : d === 1 ? p * s : f - p * s;
}
const nf = 30, N0 = (r) => !isNaN(parseFloat(r));
class L0 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(n, a = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      var p;
      const d = nt.now();
      if (this.updatedAt !== d && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && ((p = this.events.change) == null || p.notify(this.current), this.dependents))
        for (const u of this.dependents)
          u.dirty();
    }, this.hasAnimated = !1, this.setCurrent(n), this.owner = a.owner;
  }
  setCurrent(n) {
    this.current = n, this.updatedAt = nt.now(), this.canTrackVelocity === null && n !== void 0 && (this.canTrackVelocity = N0(this.current));
  }
  setPrevFrameValue(n = this.current) {
    this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt;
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
  onChange(n) {
    return this.on("change", n);
  }
  on(n, a) {
    this.events[n] || (this.events[n] = new dd());
    const s = this.events[n].add(a);
    return n === "change" ? () => {
      s(), ke.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : s;
  }
  clearListeners() {
    for (const n in this.events)
      this.events[n].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(n, a) {
    this.passiveEffect = n, this.stopPassiveEffect = a;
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
  set(n) {
    this.passiveEffect ? this.passiveEffect(n, this.updateAndNotify) : this.updateAndNotify(n);
  }
  setWithVelocity(n, a, s) {
    this.set(a), this.prev = void 0, this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(n, a = !0) {
    this.updateAndNotify(n), this.prev = n, this.prevUpdatedAt = this.prevFrameValue = void 0, a && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var n;
    (n = this.events.change) == null || n.notify(this.current);
  }
  addDependent(n) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(n);
  }
  removeDependent(n) {
    this.dependents && this.dependents.delete(n);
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
    const n = nt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || n - this.updatedAt > nf)
      return 0;
    const a = Math.min(this.updatedAt - this.prevUpdatedAt, nf);
    return /* @__PURE__ */ gh(parseFloat(this.current) - parseFloat(this.prevFrameValue), a);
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
  start(n) {
    return this.stop(), new Promise((a) => {
      this.hasAnimated = !0, this.animation = n(a), this.events.animationStart && this.events.animationStart.notify();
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
    var n, a;
    (n = this.dependents) == null || n.clear(), (a = this.events.destroy) == null || a.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function kn(r, n) {
  return new L0(r, n);
}
function qh(r, n) {
  if (r != null && r.inherit && n) {
    const { inherit: a, ...s } = r;
    return { ...n, ...s };
  }
  return r;
}
function wd(r, n) {
  const a = (r == null ? void 0 : r[n]) ?? (r == null ? void 0 : r.default) ?? r;
  return a !== r ? qh(a, r) : a;
}
const D0 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, V0 = (r) => ({
  type: "spring",
  stiffness: 550,
  damping: r === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), I0 = {
  type: "keyframes",
  duration: 0.8
}, F0 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, O0 = (r, { keyframes: n }) => n.length > 2 ? I0 : Tn.has(r) ? r.startsWith("scale") ? V0(n[1]) : D0 : F0, B0 = /* @__PURE__ */ new Set([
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
function $0(r) {
  for (const n in r)
    if (!B0.has(n))
      return !0;
  return !1;
}
const xd = (r, n, a, s = {}, d, p) => (u) => {
  const f = wd(s, r) || {}, m = f.delay || s.delay || 0;
  let { elapsed: v = 0 } = s;
  v = v - /* @__PURE__ */ ut(m);
  const y = {
    keyframes: Array.isArray(a) ? a : [null, a],
    ease: "easeOut",
    velocity: n.getVelocity(),
    ...f,
    delay: -v,
    onUpdate: (x) => {
      n.set(x), f.onUpdate && f.onUpdate(x);
    },
    onComplete: () => {
      u(), f.onComplete && f.onComplete();
    },
    name: r,
    motionValue: n,
    element: p ? void 0 : d
  };
  $0(f) || Object.assign(y, O0(r, y)), y.duration && (y.duration = /* @__PURE__ */ ut(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ ut(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let w = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (Bl(y), y.delay === 0 && (w = !0)), (kr.instantAnimations || kr.skipAnimations || d != null && d.shouldSkipAnimations || f.skipAnimations) && (w = !0, Bl(y), y.delay = 0), y.allowFlatten = !f.type && !f.ease, w && !p && n.get() !== void 0) {
    const x = ui(y.keyframes, f);
    if (x !== void 0) {
      ke.update(() => {
        y.onUpdate(x), y.onComplete();
      });
      return;
    }
  }
  return f.isSync ? new ni(y) : new A0(y);
}, U0 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function W0(r) {
  const n = U0.exec(r);
  if (!n)
    return [,];
  const [, a, s, d] = n;
  return [`--${a ?? s}`, d];
}
const H0 = 4;
function Qh(r, n, a = 1) {
  _r(a <= H0, `Max CSS variable fallback depth detected in property "${r}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, d] = W0(r);
  if (!s)
    return;
  const p = window.getComputedStyle(n).getPropertyValue(s);
  if (p) {
    const u = p.trim();
    return ph(u) ? parseFloat(u) : u;
  }
  return pd(d) ? Qh(d, n, a + 1) : d;
}
function of(r) {
  const n = [{}, {}];
  return r == null || r.values.forEach((a, s) => {
    n[0][s] = a.get(), n[1][s] = a.getVelocity();
  }), n;
}
function bd(r, n, a, s) {
  if (typeof n == "function") {
    const [d, p] = of(s);
    n = n(a !== void 0 ? a : r.custom, d, p);
  }
  if (typeof n == "string" && (n = r.variants && r.variants[n]), typeof n == "function") {
    const [d, p] = of(s);
    n = n(a !== void 0 ? a : r.custom, d, p);
  }
  return n;
}
function Wr(r, n, a) {
  const s = r.getProps();
  return bd(s, n, a !== void 0 ? a : s.custom, r);
}
const Zh = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Cn
]), $l = (r) => Array.isArray(r);
function K0(r, n, a) {
  r.hasValue(n) ? r.getValue(n).set(a) : r.addValue(n, kn(a));
}
function G0(r) {
  return $l(r) ? r[r.length - 1] || 0 : r;
}
function Y0(r, n) {
  const a = Wr(r, n);
  let { transitionEnd: s = {}, transition: d = {}, ...p } = a || {};
  p = { ...p, ...s };
  for (const u in p) {
    const f = G0(p[u]);
    K0(r, u, f);
  }
}
const Ye = (r) => !!(r && r.getVelocity);
function X0(r) {
  return !!(Ye(r) && r.add);
}
function Ul(r, n) {
  const a = r.getValue("willChange");
  if (X0(a))
    return a.add(n);
  if (!a && kr.WillChange) {
    const s = new kr.WillChange("auto");
    r.addValue("willChange", s), s.add(n);
  }
}
function _d(r) {
  return r.replace(/([A-Z])/g, (n) => `-${n.toLowerCase()}`);
}
const q0 = "framerAppearId", Jh = "data-" + _d(q0);
function em(r) {
  return r.props[Jh];
}
function Q0({ protectedKeys: r, needsAnimating: n }, a) {
  const s = r.hasOwnProperty(a) && n[a] !== !0;
  return n[a] = !1, s;
}
function tm(r, n, { delay: a = 0, transitionOverride: s, type: d } = {}) {
  let { transition: p, transitionEnd: u, ...f } = n;
  const m = r.getDefaultTransition();
  p = p ? qh(p, m) : m;
  const v = p == null ? void 0 : p.reduceMotion, y = p == null ? void 0 : p.skipAnimations;
  s && (p = s);
  const w = [], x = d && r.animationState && r.animationState.getState()[d], C = p == null ? void 0 : p.path;
  C && C.animateVisualElement(r, f, p, a, w);
  for (const P in f) {
    const z = r.getValue(P, r.latestValues[P] ?? null), M = f[P];
    if (M === void 0 || x && Q0(x, P))
      continue;
    const D = {
      delay: a,
      ...wd(p || {}, P)
    };
    y && (D.skipAnimations = !0);
    const K = z.get();
    if (K !== void 0 && !z.isAnimating() && !Array.isArray(M) && M === K && !D.velocity) {
      ke.update(() => z.set(M));
      continue;
    }
    let U = !1;
    if (window.MotionHandoffAnimation) {
      const oe = em(r);
      if (oe) {
        const J = window.MotionHandoffAnimation(oe, P, ke);
        J !== null && (D.startTime = J, U = !0);
      }
    }
    Ul(r, P);
    const $ = v ?? r.shouldReduceMotion;
    z.start(xd(P, z, M, $ && Zh.has(P) ? { type: !1 } : D, r, U));
    const X = z.animation;
    X && w.push(X);
  }
  if (u) {
    const P = () => ke.update(() => {
      u && Y0(r, u);
    });
    w.length ? Promise.all(w).then(P) : P();
  }
  return w;
}
function Wl(r, n, a = {}) {
  var m;
  const s = Wr(r, n, a.type === "exit" ? (m = r.presenceContext) == null ? void 0 : m.custom : void 0);
  let { transition: d = r.getDefaultTransition() || {} } = s || {};
  a.transitionOverride && (d = a.transitionOverride);
  const p = s ? () => Promise.all(tm(r, s, a)) : () => Promise.resolve(), u = r.variantChildren && r.variantChildren.size ? (v = 0) => {
    const { delayChildren: y = 0, staggerChildren: w, staggerDirection: x } = d;
    return Z0(r, n, v, y, w, x, a);
  } : () => Promise.resolve(), { when: f } = d;
  if (f) {
    const [v, y] = f === "beforeChildren" ? [p, u] : [u, p];
    return v().then(() => y());
  } else
    return Promise.all([p(), u(a.delay)]);
}
function Z0(r, n, a = 0, s = 0, d = 0, p = 1, u) {
  const f = [];
  for (const m of r.variantChildren)
    m.notify("AnimationStart", n), f.push(Wl(m, n, {
      ...u,
      delay: a + (typeof s == "function" ? 0 : s) + Xh(r.variantChildren, m, s, d, p)
    }).then(() => m.notify("AnimationComplete", n)));
  return Promise.all(f);
}
function J0(r, n, a = {}) {
  r.notify("AnimationStart", n);
  let s;
  if (Array.isArray(n)) {
    const d = n.map((p) => Wl(r, p, a));
    s = Promise.all(d);
  } else if (typeof n == "string")
    s = Wl(r, n, a);
  else {
    const d = typeof n == "function" ? Wr(r, n, a.custom) : n;
    s = Promise.all(tm(r, d, a));
  }
  return s.then(() => {
    r.notify("AnimationComplete", n);
  });
}
const ew = {
  test: (r) => r === "auto",
  parse: (r) => r
}, rm = (r) => (n) => n.test(r), nm = [Sn, Z, Ut, er, Cy, Sy, ew], af = (r) => nm.find(rm(r));
function tw(r) {
  return typeof r == "number" ? r === 0 : r !== null ? r === "none" || r === "0" || hh(r) : !0;
}
const rw = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function nw(r) {
  const [n, a] = r.slice(0, -1).split("(");
  if (n === "drop-shadow")
    return r;
  const [s] = a.match(fd) || [];
  if (!s)
    return r;
  const d = a.replace(s, "");
  let p = rw.has(n) ? 1 : 0;
  return s !== a && (p *= 100), n + "(" + p + d + ")";
}
const ow = /\b([a-z-]*)\(.*?\)/gu, Hl = {
  ...Lt,
  getAnimatableNone: (r) => {
    const n = r.match(ow);
    return n ? n.map(nw).join(" ") : r;
  }
}, Kl = {
  ...Lt,
  getAnimatableNone: (r) => {
    const n = Lt.parse(r);
    return Lt.createTransformer(r)(n.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, sf = {
  ...Sn,
  transform: Math.round
}, aw = {
  rotate: er,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: er,
  rotateX: er,
  rotateY: er,
  rotateZ: er,
  scale: Ba,
  scaleX: Ba,
  scaleY: Ba,
  scaleZ: Ba,
  skew: er,
  skewX: er,
  skewY: er,
  distance: Z,
  translateX: Z,
  translateY: Z,
  translateZ: Z,
  x: Z,
  y: Z,
  z: Z,
  perspective: Z,
  transformPerspective: Z,
  opacity: bo,
  originX: Kp,
  originY: Kp,
  originZ: Z
}, oi = {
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
  ...aw,
  zIndex: sf,
  // SVG
  fillOpacity: bo,
  strokeOpacity: bo,
  numOctaves: sf
}, iw = {
  ...oi,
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
  filter: Hl,
  WebkitFilter: Hl,
  mask: Kl,
  WebkitMask: Kl
}, om = (r) => iw[r], sw = /* @__PURE__ */ new Set([Hl, Kl]);
function am(r, n) {
  let a = om(r);
  return sw.has(a) || (a = Lt), a.getAnimatableNone ? a.getAnimatableNone(n) : void 0;
}
const lw = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function dw(r, n, a) {
  let s = 0, d;
  for (; s < r.length && !d; ) {
    const p = r[s];
    typeof p == "string" && !lw.has(p) && _n(p).values.length && (d = r[s]), s++;
  }
  if (d && a)
    for (const p of n)
      r[p] = am(a, d);
}
class cw extends yd {
  constructor(n, a, s, d, p) {
    super(n, a, s, d, p, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, element: a, name: s } = this;
    if (!a || !a.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < n.length; y++) {
      let w = n[y];
      if (typeof w == "string" && (w = w.trim(), pd(w))) {
        const x = Qh(w, a.current);
        x !== void 0 && (n[y] = x), y === n.length - 1 && (this.finalKeyframe = w);
      }
    }
    if (this.resolveNoneKeyframes(), !Zh.has(s) || n.length !== 2)
      return;
    const [d, p] = n, u = af(d), f = af(p), m = Hp(d), v = Hp(p);
    if (m !== v && br[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (u !== f)
      if (ef(u) && ef(f))
        for (let y = 0; y < n.length; y++) {
          const w = n[y];
          typeof w == "string" && (n[y] = parseFloat(w));
        }
      else br[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: n, name: a } = this, s = [];
    for (let d = 0; d < n.length; d++)
      (n[d] === null || tw(n[d])) && s.push(d);
    s.length && dw(n, s, a);
  }
  measureInitialState() {
    const { element: n, unresolvedKeyframes: a, name: s } = this;
    if (!n || !n.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = br[s](n.measureViewportBox(), window.getComputedStyle(n.current)), a[0] = this.measuredOrigin;
    const d = a[a.length - 1];
    d !== void 0 && n.getValue(s, d).jump(d, !1);
  }
  measureEndState() {
    var f;
    const { element: n, name: a, unresolvedKeyframes: s } = this;
    if (!n || !n.current)
      return;
    const d = n.getValue(a);
    d && d.jump(this.measuredOrigin, !1);
    const p = s.length - 1, u = s[p];
    s[p] = br[a](n.measureViewportBox(), window.getComputedStyle(n.current)), u !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = u), (f = this.removedTransforms) != null && f.length && this.removedTransforms.forEach(([m, v]) => {
      n.getValue(m).set(v);
    }), this.resolveNoneKeyframes();
  }
}
const kd = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Sd(r, n, a) {
  if (r == null)
    return [];
  if (r instanceof EventTarget)
    return [r];
  if (typeof r == "string") {
    const d = document.querySelectorAll(r);
    return d ? Array.from(d) : [];
  }
  return Array.from(r).filter((s) => s != null);
}
const Gl = (r, n) => n && typeof r == "number" ? n.transform(r) : r;
function Ka(r) {
  return fh(r) && "offsetHeight" in r && !("ownerSVGElement" in r);
}
const { schedule: Cd } = /* @__PURE__ */ Eh(queueMicrotask, !1), Nt = {
  x: !1,
  y: !1
};
function im() {
  return Nt.x || Nt.y;
}
function uw(r) {
  return r === "x" || r === "y" ? Nt[r] ? null : (Nt[r] = !0, () => {
    Nt[r] = !1;
  }) : Nt.x || Nt.y ? null : (Nt.x = Nt.y = !0, () => {
    Nt.x = Nt.y = !1;
  });
}
function sm(r, n) {
  const a = Sd(r), s = new AbortController(), d = {
    passive: !0,
    ...n,
    signal: s.signal
  };
  return [a, d, () => s.abort()];
}
function pw(r) {
  return !(r.pointerType === "touch" || im());
}
function fw(r, n, a = {}) {
  const [s, d, p] = sm(r, a);
  return s.forEach((u) => {
    let f = !1, m = !1, v;
    const y = () => {
      u.removeEventListener("pointerleave", P);
    }, w = (M) => {
      v && (v(M), v = void 0), y();
    }, x = (M) => {
      f = !1, window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", x), m && (m = !1, w(M));
    }, C = () => {
      f = !0, window.addEventListener("pointerup", x, d), window.addEventListener("pointercancel", x, d);
    }, P = (M) => {
      if (M.pointerType !== "touch") {
        if (f) {
          m = !0;
          return;
        }
        w(M);
      }
    }, z = (M) => {
      if (!pw(M))
        return;
      m = !1;
      const D = n(u, M);
      typeof D == "function" && (v = D, u.addEventListener("pointerleave", P, d));
    };
    u.addEventListener("pointerenter", z, d), u.addEventListener("pointerdown", C, d);
  }), p;
}
const lm = (r, n) => n ? r === n ? !0 : lm(r, n.parentElement) : !1, Td = (r) => r.pointerType === "mouse" ? typeof r.button != "number" || r.button <= 0 : r.isPrimary !== !1, hw = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function mw(r) {
  return hw.has(r.tagName) || r.isContentEditable === !0;
}
const gw = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function vw(r) {
  return gw.has(r.tagName) || r.isContentEditable === !0;
}
const Ga = /* @__PURE__ */ new WeakSet();
function lf(r) {
  return (n) => {
    n.key === "Enter" && r(n);
  };
}
function wl(r, n) {
  r.dispatchEvent(new PointerEvent("pointer" + n, { isPrimary: !0, bubbles: !0 }));
}
const yw = (r, n) => {
  const a = r.currentTarget;
  if (!a)
    return;
  const s = lf(() => {
    if (Ga.has(a))
      return;
    wl(a, "down");
    const d = lf(() => {
      wl(a, "up");
    }), p = () => wl(a, "cancel");
    a.addEventListener("keyup", d, n), a.addEventListener("blur", p, n);
  });
  a.addEventListener("keydown", s, n), a.addEventListener("blur", () => a.removeEventListener("keydown", s), n);
};
function df(r) {
  return Td(r) && !im();
}
const cf = /* @__PURE__ */ new WeakSet();
function ww(r, n, a = {}) {
  const [s, d, p] = sm(r, a), u = (f) => {
    const m = f.currentTarget;
    if (!df(f) || cf.has(f))
      return;
    Ga.add(m), a.stopPropagation && cf.add(f);
    const v = n(m, f), y = { ...d, capture: !0 }, w = (P, z) => {
      window.removeEventListener("pointerup", x, y), window.removeEventListener("pointercancel", C, y), Ga.has(m) && Ga.delete(m), df(P) && typeof v == "function" && v(P, { success: z });
    }, x = (P) => {
      w(P, m === window || m === document || a.useGlobalTarget || lm(m, P.target));
    }, C = (P) => {
      w(P, !1);
    };
    window.addEventListener("pointerup", x, y), window.addEventListener("pointercancel", C, y);
  };
  return s.forEach((f) => {
    (a.useGlobalTarget ? window : f).addEventListener("pointerdown", u, d), Ka(f) && (f.addEventListener("focus", (v) => yw(v, d)), !mw(f) && !f.hasAttribute("tabindex") && (f.tabIndex = 0));
  }), p;
}
function Ed(r) {
  return fh(r) && "ownerSVGElement" in r;
}
const Ya = /* @__PURE__ */ new WeakMap();
let xr;
const dm = (r, n, a) => (s, d) => d && d[0] ? d[0][r + "Size"] : Ed(s) && "getBBox" in s ? s.getBBox()[n] : s[a], xw = /* @__PURE__ */ dm("inline", "width", "offsetWidth"), bw = /* @__PURE__ */ dm("block", "height", "offsetHeight");
function _w({ target: r, borderBoxSize: n }) {
  var a;
  (a = Ya.get(r)) == null || a.forEach((s) => {
    s(r, {
      get width() {
        return xw(r, n);
      },
      get height() {
        return bw(r, n);
      }
    });
  });
}
function kw(r) {
  r.forEach(_w);
}
function Sw() {
  typeof ResizeObserver > "u" || (xr = new ResizeObserver(kw));
}
function Cw(r, n) {
  xr || Sw();
  const a = Sd(r);
  return a.forEach((s) => {
    let d = Ya.get(s);
    d || (d = /* @__PURE__ */ new Set(), Ya.set(s, d)), d.add(n), xr == null || xr.observe(s);
  }), () => {
    a.forEach((s) => {
      const d = Ya.get(s);
      d == null || d.delete(n), d != null && d.size || xr == null || xr.unobserve(s);
    });
  };
}
const Xa = /* @__PURE__ */ new Set();
let wn;
function Tw() {
  wn = () => {
    const r = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Xa.forEach((n) => n(r));
  }, window.addEventListener("resize", wn);
}
function Ew(r) {
  return Xa.add(r), wn || Tw(), () => {
    Xa.delete(r), !Xa.size && typeof wn == "function" && (window.removeEventListener("resize", wn), wn = void 0);
  };
}
function uf(r, n) {
  return typeof r == "function" ? Ew(r) : Cw(r, n);
}
function Pw(r) {
  return Ed(r) && r.tagName === "svg";
}
const jw = [...nm, Ie, Lt], Mw = (r) => jw.find(rm(r)), pf = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), xn = () => ({
  x: pf(),
  y: pf()
}), ff = () => ({ min: 0, max: 0 }), Be = () => ({
  x: ff(),
  y: ff()
}), zw = /* @__PURE__ */ new WeakMap();
function pi(r) {
  return r !== null && typeof r == "object" && typeof r.start == "function";
}
function _o(r) {
  return typeof r == "string" || Array.isArray(r);
}
const Pd = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], jd = ["initial", ...Pd];
function fi(r) {
  return pi(r.animate) || jd.some((n) => _o(r[n]));
}
function cm(r) {
  return !!(fi(r) || r.variants);
}
function Rw(r, n, a) {
  for (const s in n) {
    const d = n[s], p = a[s];
    if (Ye(d))
      r.addValue(s, d);
    else if (Ye(p))
      r.addValue(s, kn(d, { owner: r }));
    else if (p !== d)
      if (r.hasValue(s)) {
        const u = r.getValue(s);
        u.liveStyle === !0 ? u.jump(d) : u.hasAnimated || u.set(d);
      } else {
        const u = r.getStaticValue(s);
        r.addValue(s, kn(u !== void 0 ? u : d, { owner: r }));
      }
  }
  for (const s in a)
    n[s] === void 0 && r.removeValue(s);
  return n;
}
const ai = { current: null }, Md = { current: !1 }, Aw = typeof window < "u";
function um() {
  if (Md.current = !0, !!Aw)
    if (window.matchMedia) {
      const r = window.matchMedia("(prefers-reduced-motion)"), n = () => ai.current = r.matches;
      r.addEventListener("change", n), n();
    } else
      ai.current = !1;
}
const hf = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let ii = {};
function pm(r) {
  ii = r;
}
function Nw() {
  return ii;
}
class Lw {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(n, a, s) {
    return {};
  }
  constructor({ parent: n, props: a, presenceContext: s, reducedMotionConfig: d, skipAnimations: p, blockInitialAnimation: u, visualState: f }, m = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = yd, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const C = nt.now();
      this.renderScheduledAt < C && (this.renderScheduledAt = C, ke.render(this.render, !1, !0));
    };
    const { latestValues: v, renderState: y } = f;
    this.latestValues = v, this.baseTarget = { ...v }, this.initialValues = a.initial ? { ...v } : {}, this.renderState = y, this.parent = n, this.props = a, this.presenceContext = s, this.depth = n ? n.depth + 1 : 0, this.reducedMotionConfig = d, this.skipAnimationsConfig = p, this.options = m, this.blockInitialAnimation = !!u, this.isControllingVariants = fi(a), this.isVariantNode = cm(a), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(n && n.current);
    const { willChange: w, ...x } = this.scrapeMotionValuesFromProps(a, {}, this);
    for (const C in x) {
      const P = x[C];
      v[C] !== void 0 && Ye(P) && P.set(v[C]);
    }
  }
  mount(n) {
    var a, s;
    if (this.hasBeenMounted)
      for (const d in this.initialValues)
        (a = this.values.get(d)) == null || a.jump(this.initialValues[d]), this.latestValues[d] = this.initialValues[d];
    this.current = n, zw.set(n, this), this.projection && !this.projection.instance && this.projection.mount(n), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((d, p) => this.bindToMotionValue(p, d)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Md.current || um(), this.shouldReduceMotion = ai.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (s = this.parent) == null || s.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var n;
    this.projection && this.projection.unmount(), Sr(this.notifyUpdate), Sr(this.render), this.valueSubscriptions.forEach((a) => a()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (n = this.parent) == null || n.removeChild(this);
    for (const a in this.events)
      this.events[a].clear();
    for (const a in this.features) {
      const s = this.features[a];
      s && (s.unmount(), s.isMounted = !1);
    }
    this.current = null;
  }
  addChild(n) {
    this.children.add(n), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(n);
  }
  removeChild(n) {
    this.children.delete(n), this.enteringChildren && this.enteringChildren.delete(n);
  }
  bindToMotionValue(n, a) {
    if (this.valueSubscriptions.has(n) && this.valueSubscriptions.get(n)(), a.accelerate && Yh.has(n) && this.current instanceof HTMLElement) {
      const { factory: u, keyframes: f, times: m, ease: v, duration: y } = a.accelerate, w = new Kh({
        element: this.current,
        name: n,
        keyframes: f,
        times: m,
        ease: v,
        duration: /* @__PURE__ */ ut(y)
      }), x = u(w);
      this.valueSubscriptions.set(n, () => {
        x(), w.cancel();
      });
      return;
    }
    const s = Tn.has(n);
    s && this.onBindTransform && this.onBindTransform();
    const d = a.on("change", (u) => {
      this.latestValues[n] = u, this.props.onUpdate && ke.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let p;
    typeof window < "u" && window.MotionCheckAppearSync && (p = window.MotionCheckAppearSync(this, n, a)), this.valueSubscriptions.set(n, () => {
      d(), p && p();
    });
  }
  sortNodePosition(n) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== n.type ? 0 : this.sortInstanceNodePosition(this.current, n.current);
  }
  updateFeatures() {
    let n = "animation";
    for (n in ii) {
      const a = ii[n];
      if (!a)
        continue;
      const { isEnabled: s, Feature: d } = a;
      if (!this.features[n] && d && s(this.props) && (this.features[n] = new d(this)), this.features[n]) {
        const p = this.features[n];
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
  getStaticValue(n) {
    return this.latestValues[n];
  }
  setStaticValue(n, a) {
    this.latestValues[n] = a;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(n, a) {
    (n.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = n, this.prevPresenceContext = this.presenceContext, this.presenceContext = a;
    for (let s = 0; s < hf.length; s++) {
      const d = hf[s];
      this.propEventSubscriptions[d] && (this.propEventSubscriptions[d](), delete this.propEventSubscriptions[d]);
      const p = "on" + d, u = n[p];
      u && (this.propEventSubscriptions[d] = this.on(d, u));
    }
    this.prevMotionValues = Rw(this, this.scrapeMotionValuesFromProps(n, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(n) {
    return this.props.variants ? this.props.variants[n] : void 0;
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
  addVariantChild(n) {
    const a = this.getClosestVariantNode();
    if (a)
      return a.variantChildren && a.variantChildren.add(n), () => a.variantChildren.delete(n);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(n, a) {
    const s = this.values.get(n);
    a !== s && (s && this.removeValue(n), this.bindToMotionValue(n, a), this.values.set(n, a), this.latestValues[n] = a.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(n) {
    this.values.delete(n);
    const a = this.valueSubscriptions.get(n);
    a && (a(), this.valueSubscriptions.delete(n)), delete this.latestValues[n], this.removeValueFromRenderState(n, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(n) {
    return this.values.has(n);
  }
  getValue(n, a) {
    if (this.props.values && this.props.values[n])
      return this.props.values[n];
    let s = this.values.get(n);
    return s === void 0 && a !== void 0 && (s = kn(a === null ? void 0 : a, { owner: this }), this.addValue(n, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(n, a) {
    let s = this.latestValues[n] !== void 0 || !this.current ? this.latestValues[n] : this.getBaseTargetFromProps(this.props, n) ?? this.readValueFromInstance(this.current, n, this.options);
    return s != null && (typeof s == "string" && (ph(s) || hh(s)) ? s = parseFloat(s) : !Mw(s) && Lt.test(a) && (s = am(n, a)), this.setBaseTarget(n, Ye(s) ? s.get() : s)), Ye(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(n, a) {
    this.baseTarget[n] = a;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(n) {
    var p;
    const { initial: a } = this.props;
    let s;
    if (typeof a == "string" || typeof a == "object") {
      const u = bd(this.props, a, (p = this.presenceContext) == null ? void 0 : p.custom);
      u && (s = u[n]);
    }
    if (a && s !== void 0)
      return s;
    const d = this.getBaseTargetFromProps(this.props, n);
    return d !== void 0 && !Ye(d) ? d : this.initialValues[n] !== void 0 && s === void 0 ? void 0 : this.baseTarget[n];
  }
  on(n, a) {
    return this.events[n] || (this.events[n] = new dd()), this.events[n].add(a);
  }
  notify(n, ...a) {
    this.events[n] && this.events[n].notify(...a);
  }
  scheduleRenderMicrotask() {
    Cd.render(this.render);
  }
}
class fm extends Lw {
  constructor() {
    super(...arguments), this.KeyframeResolver = cw;
  }
  sortInstanceNodePosition(n, a) {
    return n.compareDocumentPosition(a) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(n, a) {
    const s = n.style;
    return s ? s[a] : void 0;
  }
  removeValueFromRenderState(n, { vars: a, style: s }) {
    delete a[n], delete s[n];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: n } = this.props;
    Ye(n) && (this.childSubscription = n.on("change", (a) => {
      this.current && (this.current.textContent = `${a}`);
    }));
  }
}
class Cr {
  constructor(n) {
    this.isMounted = !1, this.node = n;
  }
  update() {
  }
}
function hm({ top: r, left: n, right: a, bottom: s }) {
  return {
    x: { min: n, max: a },
    y: { min: r, max: s }
  };
}
function Dw({ x: r, y: n }) {
  return { top: n.min, right: r.max, bottom: n.max, left: r.min };
}
function Vw(r, n) {
  if (!n)
    return r;
  const a = n({ x: r.left, y: r.top }), s = n({ x: r.right, y: r.bottom });
  return {
    top: a.y,
    left: a.x,
    bottom: s.y,
    right: s.x
  };
}
function xl(r) {
  return r === void 0 || r === 1;
}
function Yl({ scale: r, scaleX: n, scaleY: a }) {
  return !xl(r) || !xl(n) || !xl(a);
}
function Or(r) {
  return Yl(r) || mm(r) || r.z || r.rotate || r.rotateX || r.rotateY || r.skewX || r.skewY;
}
function mm(r) {
  return mf(r.x) || mf(r.y);
}
function mf(r) {
  return r && r !== "0%";
}
function si(r, n, a) {
  const s = r - a, d = n * s;
  return a + d;
}
function gf(r, n, a, s, d) {
  return d !== void 0 && (r = si(r, d, s)), si(r, a, s) + n;
}
function Xl(r, n = 0, a = 1, s, d) {
  r.min = gf(r.min, n, a, s, d), r.max = gf(r.max, n, a, s, d);
}
function gm(r, { x: n, y: a }) {
  Xl(r.x, n.translate, n.scale, n.originPoint), Xl(r.y, a.translate, a.scale, a.originPoint);
}
const vf = 0.999999999999, yf = 1.0000000000001;
function Iw(r, n, a, s = !1) {
  var f;
  const d = a.length;
  if (!d)
    return;
  n.x = n.y = 1;
  let p, u;
  for (let m = 0; m < d; m++) {
    p = a[m], u = p.projectionDelta;
    const { visualElement: v } = p.options;
    v && v.props.style && v.props.style.display === "contents" || (s && p.options.layoutScroll && p.scroll && p !== p.root && ($t(r.x, -p.scroll.offset.x), $t(r.y, -p.scroll.offset.y)), u && (n.x *= u.x.scale, n.y *= u.y.scale, gm(r, u)), s && Or(p.latestValues) && qa(r, p.latestValues, (f = p.layout) == null ? void 0 : f.layoutBox));
  }
  n.x < yf && n.x > vf && (n.x = 1), n.y < yf && n.y > vf && (n.y = 1);
}
function $t(r, n) {
  r.min += n, r.max += n;
}
function wf(r, n, a, s, d = 0.5) {
  const p = _e(r.min, r.max, d);
  Xl(r, n, a, p, s);
}
function xf(r, n) {
  return typeof r == "string" ? parseFloat(r) / 100 * (n.max - n.min) : r;
}
function qa(r, n, a) {
  const s = a ?? r;
  wf(r.x, xf(n.x, s.x), n.scaleX, n.scale, n.originX), wf(r.y, xf(n.y, s.y), n.scaleY, n.scale, n.originY);
}
function vm(r, n) {
  return hm(Vw(r.getBoundingClientRect(), n));
}
function Fw(r, n, a) {
  const s = vm(r, a), { scroll: d } = n;
  return d && ($t(s.x, d.offset.x), $t(s.y, d.offset.y)), s;
}
const Ow = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Bw = Cn.length;
function $w(r, n, a) {
  let s = "", d = !0;
  for (let u = 0; u < Bw; u++) {
    const f = Cn[u], m = r[f];
    if (m === void 0)
      continue;
    let v = !0;
    if (typeof m == "number")
      v = m === (f.startsWith("scale") ? 1 : 0);
    else {
      const y = parseFloat(m);
      v = f.startsWith("scale") ? y === 1 : y === 0;
    }
    if (!v || a) {
      const y = Gl(m, oi[f]);
      if (!v) {
        d = !1;
        const w = Ow[f] || f;
        s += `${w}(${y}) `;
      }
      a && (n[f] = y);
    }
  }
  const p = r.pathRotation;
  return p && (d = !1, s += `rotate(${Gl(p, oi.pathRotation)}) `), s = s.trim(), a ? s = a(n, d ? "" : s) : d && (s = "none"), s;
}
function zd(r, n, a) {
  const { style: s, vars: d, transformOrigin: p } = r;
  let u = !1, f = !1;
  for (const m in n) {
    const v = n[m];
    if (Tn.has(m)) {
      u = !0;
      continue;
    } else if (jh(m)) {
      d[m] = v;
      continue;
    } else {
      const y = Gl(v, oi[m]);
      m.startsWith("origin") ? (f = !0, p[m] = y) : s[m] = y;
    }
  }
  if (n.transform || (u || a ? s.transform = $w(n, r.transform, a) : s.transform && (s.transform = "none")), f) {
    const { originX: m = "50%", originY: v = "50%", originZ: y = 0 } = p;
    s.transformOrigin = `${m} ${v} ${y}`;
  }
}
function ym(r, { style: n, vars: a }, s, d) {
  const p = r.style;
  let u;
  for (u in n)
    p[u] = n[u];
  d == null || d.applyProjectionStyles(p, s);
  for (u in a)
    p.setProperty(u, a[u]);
}
function bf(r, n) {
  return n.max === n.min ? 0 : r / (n.max - n.min) * 100;
}
const ho = {
  correct: (r, n) => {
    if (!n.target)
      return r;
    if (typeof r == "string")
      if (Z.test(r))
        r = parseFloat(r);
      else
        return r;
    const a = bf(r, n.target.x), s = bf(r, n.target.y);
    return `${a}% ${s}%`;
  }
}, Uw = {
  correct: (r, { treeScale: n, projectionDelta: a }) => {
    const s = r, d = Lt.parse(r);
    if (d.length > 5)
      return s;
    const p = Lt.createTransformer(r), u = typeof d[0] != "number" ? 1 : 0, f = a.x.scale * n.x, m = a.y.scale * n.y;
    d[0 + u] /= f, d[1 + u] /= m;
    const v = _e(f, m, 0.5);
    return typeof d[2 + u] == "number" && (d[2 + u] /= v), typeof d[3 + u] == "number" && (d[3 + u] /= v), p(d);
  }
}, ql = {
  borderRadius: {
    ...ho,
    applyTo: [...kd]
  },
  borderTopLeftRadius: ho,
  borderTopRightRadius: ho,
  borderBottomLeftRadius: ho,
  borderBottomRightRadius: ho,
  boxShadow: Uw
};
function wm(r, { layout: n, layoutId: a }) {
  return Tn.has(r) || r.startsWith("origin") || (n || a !== void 0) && (!!ql[r] || r === "opacity");
}
function Rd(r, n, a) {
  var u;
  const s = r.style, d = n == null ? void 0 : n.style, p = {};
  if (!s)
    return p;
  for (const f in s)
    (Ye(s[f]) || d && Ye(d[f]) || wm(f, r) || ((u = a == null ? void 0 : a.getValue(f)) == null ? void 0 : u.liveStyle) !== void 0) && (p[f] = s[f]);
  return p;
}
function Ww(r) {
  return window.getComputedStyle(r);
}
class Hw extends fm {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = ym;
  }
  mount(n) {
    _r(!!n.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(n);
  }
  readValueFromInstance(n, a) {
    var s;
    if (Tn.has(a))
      return (s = this.projection) != null && s.isProjecting ? Dl(a) : u0(n, a);
    {
      const d = Ww(n), p = (jh(a) ? d.getPropertyValue(a) : d[a]) || 0;
      return typeof p == "string" ? p.trim() : p;
    }
  }
  measureInstanceViewportBox(n, { transformPagePoint: a }) {
    return vm(n, a);
  }
  build(n, a, s) {
    zd(n, a, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(n, a, s) {
    return Rd(n, a, s);
  }
}
const Kw = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Gw = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Yw(r, n, a = 1, s = 0, d = !0) {
  r.pathLength = 1;
  const p = d ? Kw : Gw;
  r[p.offset] = `${-s}`, r[p.array] = `${n} ${a}`;
}
const Xw = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function xm(r, {
  attrX: n,
  attrY: a,
  attrScale: s,
  pathLength: d,
  pathSpacing: p = 1,
  pathOffset: u = 0,
  // This is object creation, which we try to avoid per-frame.
  ...f
}, m, v, y) {
  if (zd(r, f, v), m) {
    r.style.viewBox && (r.attrs.viewBox = r.style.viewBox);
    return;
  }
  r.attrs = r.style, r.style = {};
  const { attrs: w, style: x } = r;
  w.transform && (x.transform = w.transform, delete w.transform), (x.transform || w.transformOrigin) && (x.transformOrigin = w.transformOrigin ?? "50% 50%", delete w.transformOrigin), x.transform && (x.transformBox = (y == null ? void 0 : y.transformBox) ?? "fill-box", delete w.transformBox);
  for (const C of Xw)
    w[C] !== void 0 && (x[C] = w[C], delete w[C]);
  n !== void 0 && (w.x = n), a !== void 0 && (w.y = a), s !== void 0 && (w.scale = s), d !== void 0 && Yw(w, d, p, u, !1);
}
const bm = /* @__PURE__ */ new Set([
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
]), _m = (r) => typeof r == "string" && r.toLowerCase() === "svg";
function qw(r, n, a, s) {
  ym(r, n, void 0, s);
  for (const d in n.attrs)
    r.setAttribute(bm.has(d) ? d : _d(d), n.attrs[d]);
}
function km(r, n, a) {
  const s = Rd(r, n, a);
  for (const d in r)
    if (Ye(r[d]) || Ye(n[d])) {
      const p = Cn.indexOf(d) !== -1 ? "attr" + d.charAt(0).toUpperCase() + d.substring(1) : d;
      s[p] = r[d];
    }
  return s;
}
class Qw extends fm {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Be;
  }
  getBaseTargetFromProps(n, a) {
    return n[a];
  }
  readValueFromInstance(n, a) {
    if (Tn.has(a)) {
      const s = om(a);
      return s && s.default || 0;
    }
    return a = bm.has(a) ? a : _d(a), n.getAttribute(a);
  }
  scrapeMotionValuesFromProps(n, a, s) {
    return km(n, a, s);
  }
  build(n, a, s) {
    xm(n, a, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(n, a, s, d) {
    qw(n, a, s, d);
  }
  mount(n) {
    this.isSVGTag = _m(n.tagName), super.mount(n);
  }
}
const Zw = jd.length;
function Sm(r) {
  if (!r)
    return;
  if (!r.isControllingVariants) {
    const a = r.parent ? Sm(r.parent) || {} : {};
    return r.props.initial !== void 0 && (a.initial = r.props.initial), a;
  }
  const n = {};
  for (let a = 0; a < Zw; a++) {
    const s = jd[a], d = r.props[s];
    (_o(d) || d === !1) && (n[s] = d);
  }
  return n;
}
function Cm(r, n) {
  if (!Array.isArray(n))
    return !1;
  const a = n.length;
  if (a !== r.length)
    return !1;
  for (let s = 0; s < a; s++)
    if (n[s] !== r[s])
      return !1;
  return !0;
}
const Jw = [...Pd].reverse(), ex = Pd.length;
function tx(r) {
  return (n) => Promise.all(n.map(({ animation: a, options: s }) => J0(r, a, s)));
}
function rx(r) {
  let n = tx(r), a = _f(), s = !0, d = !1;
  const p = (v) => (y, w) => {
    var C;
    const x = Wr(r, w, v === "exit" ? (C = r.presenceContext) == null ? void 0 : C.custom : void 0);
    if (x) {
      const { transition: P, transitionEnd: z, ...M } = x;
      y = { ...y, ...M, ...z };
    }
    return y;
  };
  function u(v) {
    n = v(r);
  }
  function f(v) {
    const { props: y } = r, w = Sm(r.parent) || {}, x = [], C = /* @__PURE__ */ new Set();
    let P = {}, z = 1 / 0;
    for (let D = 0; D < ex; D++) {
      const K = Jw[D], U = a[K], $ = y[K] !== void 0 ? y[K] : w[K], X = _o($), oe = K === v ? U.isActive : null;
      oe === !1 && (z = D);
      let J = $ === w[K] && $ !== y[K] && X;
      if (J && (s || d) && r.manuallyAnimateOnMount && (J = !1), U.protectedKeys = { ...P }, // If it isn't active and hasn't *just* been set as inactive
      !U.isActive && oe === null || // If we didn't and don't have any defined prop for this animation type
      !$ && !U.prevProp || // Or if the prop doesn't define an animation
      pi($) || typeof $ == "boolean")
        continue;
      if (K === "exit" && U.isActive && oe !== !0) {
        U.prevResolvedValues && (P = {
          ...P,
          ...U.prevResolvedValues
        });
        continue;
      }
      const V = nx(U.prevProp, $);
      let G = V || // If we're making this variant active, we want to always make it active
      K === v && U.isActive && !J && X || // If we removed a higher-priority variant (i is in reverse order)
      D > z && X, B = !1;
      const ue = Array.isArray($) ? $ : [$];
      let se = ue.reduce(p(K), {});
      oe === !1 && (se = {});
      const { prevResolvedValues: pe = {} } = U, ae = {
        ...pe,
        ...se
      }, Pe = (W) => {
        G = !0, C.has(W) && (B = !0, C.delete(W)), U.needsAnimating[W] = !0;
        const R = r.getValue(W);
        R && (R.liveStyle = !1);
      };
      for (const W in ae) {
        const R = se[W], L = pe[W];
        if (P.hasOwnProperty(W))
          continue;
        let k = !1;
        $l(R) && $l(L) ? k = !Cm(R, L) || V : k = R !== L, k ? R != null ? Pe(W) : C.add(W) : R !== void 0 && C.has(W) ? Pe(W) : U.protectedKeys[W] = !0;
      }
      U.prevProp = $, U.prevResolvedValues = se, U.isActive && (P = { ...P, ...se }), (s || d) && r.blockInitialAnimation && (G = !1);
      const ce = J && V;
      G && (!ce || B) && x.push(...ue.map((W) => {
        const R = { type: K };
        if (typeof W == "string" && (s || d) && !ce && r.manuallyAnimateOnMount && r.parent) {
          const { parent: L } = r, k = Wr(L, W);
          if (L.enteringChildren && k) {
            const { delayChildren: A } = k.transition || {};
            R.delay = Xh(L.enteringChildren, r, A);
          }
        }
        return {
          animation: W,
          options: R
        };
      }));
    }
    if (C.size) {
      const D = {};
      if (typeof y.initial != "boolean") {
        const K = Wr(r, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        K && K.transition && (D.transition = K.transition);
      }
      C.forEach((K) => {
        const U = r.getBaseTarget(K), $ = r.getValue(K);
        $ && ($.liveStyle = !0), D[K] = U ?? null;
      }), x.push({ animation: D });
    }
    let M = !!x.length;
    return s && (y.initial === !1 || y.initial === y.animate) && !r.manuallyAnimateOnMount && (M = !1), s = !1, d = !1, M ? n(x) : Promise.resolve();
  }
  function m(v, y) {
    var x;
    if (a[v].isActive === y)
      return Promise.resolve();
    (x = r.variantChildren) == null || x.forEach((C) => {
      var P;
      return (P = C.animationState) == null ? void 0 : P.setActive(v, y);
    }), a[v].isActive = y;
    const w = f(v);
    for (const C in a)
      a[C].protectedKeys = {};
    return w;
  }
  return {
    animateChanges: f,
    setActive: m,
    setAnimateFunction: u,
    getState: () => a,
    reset: () => {
      a = _f(), d = !0;
    }
  };
}
function nx(r, n) {
  return typeof n == "string" ? n !== r : Array.isArray(n) ? !Cm(n, r) : !1;
}
function Fr(r = !1) {
  return {
    isActive: r,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function _f() {
  return {
    animate: Fr(!0),
    whileInView: Fr(),
    whileHover: Fr(),
    whileTap: Fr(),
    whileDrag: Fr(),
    whileFocus: Fr(),
    exit: Fr()
  };
}
function Ql(r, n) {
  r.min = n.min, r.max = n.max;
}
function Rt(r, n) {
  Ql(r.x, n.x), Ql(r.y, n.y);
}
function kf(r, n) {
  r.translate = n.translate, r.scale = n.scale, r.originPoint = n.originPoint, r.origin = n.origin;
}
const Tm = 1e-4, ox = 1 - Tm, ax = 1 + Tm, Em = 0.01, ix = 0 - Em, sx = 0 + Em;
function ot(r) {
  return r.max - r.min;
}
function lx(r, n, a) {
  return Math.abs(r - n) <= a;
}
function Sf(r, n, a, s = 0.5) {
  r.origin = s, r.originPoint = _e(n.min, n.max, r.origin), r.scale = ot(a) / ot(n), r.translate = _e(a.min, a.max, r.origin) - r.originPoint, (r.scale >= ox && r.scale <= ax || isNaN(r.scale)) && (r.scale = 1), (r.translate >= ix && r.translate <= sx || isNaN(r.translate)) && (r.translate = 0);
}
function yo(r, n, a, s) {
  Sf(r.x, n.x, a.x, s ? s.originX : void 0), Sf(r.y, n.y, a.y, s ? s.originY : void 0);
}
function Cf(r, n, a, s = 0) {
  const d = s ? _e(a.min, a.max, s) : a.min;
  r.min = d + n.min, r.max = r.min + ot(n);
}
function dx(r, n, a, s) {
  Cf(r.x, n.x, a.x, s == null ? void 0 : s.x), Cf(r.y, n.y, a.y, s == null ? void 0 : s.y);
}
function Tf(r, n, a, s = 0) {
  const d = s ? _e(a.min, a.max, s) : a.min;
  r.min = n.min - d, r.max = r.min + ot(n);
}
function li(r, n, a, s) {
  Tf(r.x, n.x, a.x, s == null ? void 0 : s.x), Tf(r.y, n.y, a.y, s == null ? void 0 : s.y);
}
function Ef(r, n, a, s, d) {
  return r -= n, r = si(r, 1 / a, s), d !== void 0 && (r = si(r, 1 / d, s)), r;
}
function cx(r, n = 0, a = 1, s = 0.5, d, p = r, u = r) {
  if (Ut.test(n) && (n = parseFloat(n), n = _e(u.min, u.max, n / 100) - u.min), typeof n != "number")
    return;
  let f = _e(p.min, p.max, s);
  r === p && (f -= n), r.min = Ef(r.min, n, a, f, d), r.max = Ef(r.max, n, a, f, d);
}
function Pf(r, n, [a, s, d], p, u) {
  cx(r, n[a], n[s], n[d], n.scale, p, u);
}
const ux = ["x", "scaleX", "originX"], px = ["y", "scaleY", "originY"];
function jf(r, n, a, s) {
  Pf(r.x, n, ux, a ? a.x : void 0, s ? s.x : void 0), Pf(r.y, n, px, a ? a.y : void 0, s ? s.y : void 0);
}
function Mf(r) {
  return r.translate === 0 && r.scale === 1;
}
function Pm(r) {
  return Mf(r.x) && Mf(r.y);
}
function zf(r, n) {
  return r.min === n.min && r.max === n.max;
}
function fx(r, n) {
  return zf(r.x, n.x) && zf(r.y, n.y);
}
function Rf(r, n) {
  return Math.round(r.min) === Math.round(n.min) && Math.round(r.max) === Math.round(n.max);
}
function jm(r, n) {
  return Rf(r.x, n.x) && Rf(r.y, n.y);
}
function Af(r) {
  return ot(r.x) / ot(r.y);
}
function Nf(r, n) {
  return r.translate === n.translate && r.scale === n.scale && r.originPoint === n.originPoint;
}
function Bt(r) {
  return [r("x"), r("y")];
}
function hx(r, n, a) {
  let s = "";
  const d = r.x.translate / n.x, p = r.y.translate / n.y, u = (a == null ? void 0 : a.z) || 0;
  if ((d || p || u) && (s = `translate3d(${d}px, ${p}px, ${u}px) `), (n.x !== 1 || n.y !== 1) && (s += `scale(${1 / n.x}, ${1 / n.y}) `), a) {
    const { transformPerspective: v, rotate: y, pathRotation: w, rotateX: x, rotateY: C, skewX: P, skewY: z } = a;
    v && (s = `perspective(${v}px) ${s}`), y && (s += `rotate(${y}deg) `), w && (s += `rotate(${w}deg) `), x && (s += `rotateX(${x}deg) `), C && (s += `rotateY(${C}deg) `), P && (s += `skewX(${P}deg) `), z && (s += `skewY(${z}deg) `);
  }
  const f = r.x.scale * n.x, m = r.y.scale * n.y;
  return (f !== 1 || m !== 1) && (s += `scale(${f}, ${m})`), s || "none";
}
const mx = kd.length, Lf = (r) => typeof r == "string" ? parseFloat(r) : r, Df = (r) => typeof r == "number" || Z.test(r);
function gx(r, n, a, s, d, p) {
  d ? (r.opacity = _e(0, a.opacity ?? 1, vx(s)), r.opacityExit = _e(n.opacity ?? 1, 0, yx(s))) : p && (r.opacity = _e(n.opacity ?? 1, a.opacity ?? 1, s));
  for (let u = 0; u < mx; u++) {
    const f = kd[u];
    let m = Vf(n, f), v = Vf(a, f);
    if (m === void 0 && v === void 0)
      continue;
    m || (m = 0), v || (v = 0), m === 0 || v === 0 || Df(m) === Df(v) ? (r[f] = Math.max(_e(Lf(m), Lf(v), s), 0), (Ut.test(v) || Ut.test(m)) && (r[f] += "%")) : r[f] = v;
  }
  (n.rotate || a.rotate) && (r.rotate = _e(n.rotate || 0, a.rotate || 0, s));
}
function Vf(r, n) {
  return r[n] !== void 0 ? r[n] : r.borderRadius;
}
const vx = /* @__PURE__ */ Mm(0, 0.5, kh), yx = /* @__PURE__ */ Mm(0.5, 0.95, St);
function Mm(r, n, a) {
  return (s) => s < r ? 0 : s > n ? 1 : a(/* @__PURE__ */ xo(r, n, s));
}
function wx(r, n, a) {
  const s = Ye(r) ? r : kn(r);
  return s.start(xd("", s, n, a)), s.animation;
}
function ko(r, n, a, s = { passive: !0 }) {
  return r.addEventListener(n, a, s), () => r.removeEventListener(n, a, s);
}
const xx = (r, n) => r.depth - n.depth;
class bx {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(n) {
    ld(this.children, n), this.isDirty = !0;
  }
  remove(n) {
    Ja(this.children, n), this.isDirty = !0;
  }
  forEach(n) {
    this.isDirty && this.children.sort(xx), this.isDirty = !1, this.children.forEach(n);
  }
}
function _x(r, n) {
  const a = nt.now(), s = ({ timestamp: d }) => {
    const p = d - a;
    p >= n && (Sr(s), r(p - n));
  };
  return ke.setup(s, !0), () => Sr(s);
}
function Qa(r) {
  return Ye(r) ? r.get() : r;
}
class kx {
  constructor() {
    this.members = [];
  }
  add(n) {
    ld(this.members, n);
    for (let a = this.members.length - 1; a >= 0; a--) {
      const s = this.members[a];
      if (s === n || s === this.lead || s === this.prevLead)
        continue;
      const d = s.instance;
      (!d || d.isConnected === !1) && !s.snapshot && (Ja(this.members, s), s.unmount());
    }
    n.scheduleRender();
  }
  remove(n) {
    if (Ja(this.members, n), n === this.prevLead && (this.prevLead = void 0), n === this.lead) {
      const a = this.members[this.members.length - 1];
      a && this.promote(a);
    }
  }
  relegate(n) {
    var a;
    for (let s = this.members.indexOf(n) - 1; s >= 0; s--) {
      const d = this.members[s];
      if (d.isPresent !== !1 && ((a = d.instance) == null ? void 0 : a.isConnected) !== !1)
        return this.promote(d), !0;
    }
    return !1;
  }
  promote(n, a) {
    var d;
    const s = this.lead;
    if (n !== s && (this.prevLead = s, this.lead = n, n.show(), s)) {
      s.updateSnapshot(), n.scheduleRender();
      const { layoutDependency: p } = s.options, { layoutDependency: u } = n.options;
      (p === void 0 || p !== u) && (n.resumeFrom = s, a && (s.preserveOpacity = !0), s.snapshot && (n.snapshot = s.snapshot, n.snapshot.latestValues = s.animationValues || s.latestValues), (d = n.root) != null && d.isUpdating && (n.isLayoutDirty = !0)), n.options.crossfade === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((n) => {
      var a, s, d, p, u;
      (s = (a = n.options).onExitComplete) == null || s.call(a), (u = (d = n.resumingFrom) == null ? void 0 : (p = d.options).onExitComplete) == null || u.call(p);
    });
  }
  scheduleRender() {
    this.members.forEach((n) => n.instance && n.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var n;
    (n = this.lead) != null && n.snapshot && (this.lead.snapshot = void 0);
  }
}
const Za = {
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
}, bl = ["", "X", "Y", "Z"], Sx = 1e3;
let Cx = 0;
function _l(r, n, a, s) {
  const { latestValues: d } = n;
  d[r] && (a[r] = d[r], n.setStaticValue(r, 0), s && (s[r] = 0));
}
function zm(r) {
  if (r.hasCheckedOptimisedAppear = !0, r.root === r)
    return;
  const { visualElement: n } = r.options;
  if (!n)
    return;
  const a = em(n);
  if (window.MotionHasOptimisedAnimation(a, "transform")) {
    const { layout: d, layoutId: p } = r.options;
    window.MotionCancelOptimisedAnimation(a, "transform", ke, !(d || p));
  }
  const { parent: s } = r;
  s && !s.hasCheckedOptimisedAppear && zm(s);
}
function Rm({ attachResizeListener: r, defaultParent: n, measureScroll: a, checkIsScrollRoot: s, resetTransform: d }) {
  return class {
    constructor(u = {}, f = n == null ? void 0 : n()) {
      this.id = Cx++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(Px), this.nodes.forEach(Nx), this.nodes.forEach(Lx), this.nodes.forEach(jx);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = u, this.root = f ? f.root || f : this, this.path = f ? [...f.path, f] : [], this.parent = f, this.depth = f ? f.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new bx());
    }
    addEventListener(u, f) {
      return this.eventHandlers.has(u) || this.eventHandlers.set(u, new dd()), this.eventHandlers.get(u).add(f);
    }
    notifyListeners(u, ...f) {
      const m = this.eventHandlers.get(u);
      m && m.notify(...f);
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
      this.isSVG = Ed(u) && !Pw(u), this.instance = u;
      const { layoutId: f, layout: m, visualElement: v } = this.options;
      if (v && !v.current && v.mount(u), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || f) && (this.isLayoutDirty = !0), r) {
        let y, w = 0;
        const x = () => this.root.updateBlockedByResize = !1;
        ke.read(() => {
          w = window.innerWidth;
        }), r(u, () => {
          const C = window.innerWidth;
          C !== w && (w = C, this.root.updateBlockedByResize = !0, y && y(), y = _x(x, 250), Za.hasAnimatedSinceResize && (Za.hasAnimatedSinceResize = !1, this.nodes.forEach(Of)));
        });
      }
      f && this.root.registerSharedNode(f, this), this.options.animate !== !1 && v && (f || m) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: w, hasRelativeLayoutChanged: x, layout: C }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const P = this.options.transition || v.getDefaultTransition() || Ox, { onLayoutAnimationStart: z, onLayoutAnimationComplete: M } = v.getProps(), D = !this.targetLayout || !jm(this.targetLayout, C), K = !w && x;
        if (this.options.layoutRoot || this.resumeFrom || K || w && (D || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const U = {
            ...wd(P, "layout"),
            onPlay: z,
            onComplete: M
          };
          (v.shouldReduceMotion || this.options.layoutRoot) && (U.delay = 0, U.type = !1), this.startAnimation(U), this.setAnimationOrigin(y, K, U.path);
        } else
          w || Of(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = C;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const u = this.getStack();
      u && u.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Sr(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Dx), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && zm(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const w = this.path[y];
        w.shouldResetTransform = !0, (typeof w.latestValues.x == "string" || typeof w.latestValues.y == "string") && (w.isLayoutDirty = !0), w.updateScroll("snapshot"), w.options.layoutRoot && w.willUpdate(!1);
      }
      const { layoutId: f, layout: m } = this.options;
      if (f === void 0 && !m)
        return;
      const v = this.getTransformTemplate();
      this.prevTransformTemplateValue = v ? v(this.latestValues, "") : void 0, this.updateSnapshot(), u && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const m = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(zx), this.nodes.forEach(If);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Ff);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Rx), this.nodes.forEach(Ax), this.nodes.forEach(Tx), this.nodes.forEach(Ex)) : this.nodes.forEach(Ff), this.clearAllSnapshots();
      const f = nt.now();
      Ge.delta = Wt(0, 1e3 / 60, f - Ge.timestamp), Ge.timestamp = f, Ge.isProcessing = !0, fl.update.process(Ge), fl.preRender.process(Ge), fl.render.process(Ge), Ge.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Cd.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(Mx), this.sharedNodes.forEach(Vx);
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
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !ot(this.snapshot.measuredBox.x) && !ot(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const u = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Be()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: f } = this.options;
      f && f.notify("LayoutMeasure", this.layout.layoutBox, u ? u.layoutBox : void 0);
    }
    updateScroll(u = "measure") {
      let f = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === u && (f = !1), f && this.instance) {
        const m = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: u,
          isRoot: m,
          offset: a(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : m
        };
      }
    }
    resetTransform() {
      if (!d)
        return;
      const u = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, f = this.projectionDelta && !Pm(this.projectionDelta), m = this.getTransformTemplate(), v = m ? m(this.latestValues, "") : void 0, y = v !== this.prevTransformTemplateValue;
      u && this.instance && (f || Or(this.latestValues) || y) && (d(this.instance, v), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(u = !0) {
      const f = this.measurePageBox();
      let m = this.removeElementScroll(f);
      return u && (m = this.removeTransform(m)), Bx(m), {
        animationId: this.root.animationId,
        measuredBox: f,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var v;
      const { visualElement: u } = this.options;
      if (!u)
        return Be();
      const f = u.measureViewportBox();
      if (!(((v = this.scroll) == null ? void 0 : v.wasRoot) || this.path.some($x))) {
        const { scroll: y } = this.root;
        y && ($t(f.x, y.offset.x), $t(f.y, y.offset.y));
      }
      return f;
    }
    removeElementScroll(u) {
      var m;
      const f = Be();
      if (Rt(f, u), (m = this.scroll) != null && m.wasRoot)
        return f;
      for (let v = 0; v < this.path.length; v++) {
        const y = this.path[v], { scroll: w, options: x } = y;
        y !== this.root && w && x.layoutScroll && (w.wasRoot && Rt(f, u), $t(f.x, w.offset.x), $t(f.y, w.offset.y));
      }
      return f;
    }
    applyTransform(u, f = !1, m) {
      var y, w;
      const v = m || Be();
      Rt(v, u);
      for (let x = 0; x < this.path.length; x++) {
        const C = this.path[x];
        !f && C.options.layoutScroll && C.scroll && C !== C.root && ($t(v.x, -C.scroll.offset.x), $t(v.y, -C.scroll.offset.y)), Or(C.latestValues) && qa(v, C.latestValues, (y = C.layout) == null ? void 0 : y.layoutBox);
      }
      return Or(this.latestValues) && qa(v, this.latestValues, (w = this.layout) == null ? void 0 : w.layoutBox), v;
    }
    removeTransform(u) {
      var m;
      const f = Be();
      Rt(f, u);
      for (let v = 0; v < this.path.length; v++) {
        const y = this.path[v];
        if (!Or(y.latestValues))
          continue;
        let w;
        y.instance && (Yl(y.latestValues) && y.updateSnapshot(), w = Be(), Rt(w, y.measurePageBox())), jf(f, y.latestValues, (m = y.snapshot) == null ? void 0 : m.layoutBox, w);
      }
      return Or(this.latestValues) && jf(f, this.latestValues), f;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ge.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(u = !1) {
      var C;
      const f = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = f.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = f.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = f.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== f;
      if (!(u || m && this.isSharedProjectionDirty || this.isProjectionDirty || (C = this.parent) != null && C.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: y, layoutId: w } = this.options;
      if (!this.layout || !(y || w))
        return;
      this.resolvedRelativeTargetAt = Ge.timestamp;
      const x = this.getClosestProjectingParent();
      x && this.linkedParentVersion !== x.layoutVersion && !x.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && x && x.layout ? this.createRelativeTarget(x, this.layout.layoutBox, x.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Be(), this.targetWithTransforms = Be()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), dx(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Rt(this.target, this.layout.layoutBox), gm(this.target, this.targetDelta)) : Rt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && x && !!x.resumingFrom == !!this.resumingFrom && !x.options.layoutScroll && x.target && this.animationProgress !== 1 ? this.createRelativeTarget(x, this.target, x.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Yl(this.parent.latestValues) || mm(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(u, f, m) {
      this.relativeParent = u, this.linkedParentVersion = u.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Be(), this.relativeTargetOrigin = Be(), li(this.relativeTargetOrigin, f, m, this.options.layoutAnchor || void 0), Rt(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var P;
      const u = this.getLead(), f = !!this.resumingFrom || this !== u;
      let m = !0;
      if ((this.isProjectionDirty || (P = this.parent) != null && P.isProjectionDirty) && (m = !1), f && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === Ge.timestamp && (m = !1), m)
        return;
      const { layout: v, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(v || y))
        return;
      Rt(this.layoutCorrected, this.layout.layoutBox);
      const w = this.treeScale.x, x = this.treeScale.y;
      Iw(this.layoutCorrected, this.treeScale, this.path, f), u.layout && !u.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (u.target = u.layout.layoutBox, u.targetWithTransforms = Be());
      const { target: C } = u;
      if (!C) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (kf(this.prevProjectionDelta.x, this.projectionDelta.x), kf(this.prevProjectionDelta.y, this.projectionDelta.y)), yo(this.projectionDelta, this.layoutCorrected, C, this.latestValues), (this.treeScale.x !== w || this.treeScale.y !== x || !Nf(this.projectionDelta.x, this.prevProjectionDelta.x) || !Nf(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", C));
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
        const m = this.getStack();
        m && m.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = xn(), this.projectionDelta = xn(), this.projectionDeltaWithTransform = xn();
    }
    setAnimationOrigin(u, f = !1, m) {
      const v = this.snapshot, y = v ? v.latestValues : {}, w = { ...this.latestValues }, x = xn();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !f;
      const C = Be(), P = v ? v.source : void 0, z = this.layout ? this.layout.source : void 0, M = P !== z, D = this.getStack(), K = !D || D.members.length <= 1, U = !!(M && !K && this.options.crossfade === !0 && !this.path.some(Fx));
      this.animationProgress = 0;
      let $;
      const X = m == null ? void 0 : m.interpolateProjection(u);
      this.mixTargetDelta = (oe) => {
        const J = oe / 1e3, V = X == null ? void 0 : X(J);
        V ? (x.x.translate = V.x, x.x.scale = _e(u.x.scale, 1, J), x.x.origin = u.x.origin, x.x.originPoint = u.x.originPoint, x.y.translate = V.y, x.y.scale = _e(u.y.scale, 1, J), x.y.origin = u.y.origin, x.y.originPoint = u.y.originPoint) : (Bf(x.x, u.x, J), Bf(x.y, u.y, J)), this.setTargetDelta(x), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (li(C, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Ix(this.relativeTarget, this.relativeTargetOrigin, C, J), $ && fx(this.relativeTarget, $) && (this.isProjectionDirty = !1), $ || ($ = Be()), Rt($, this.relativeTarget)), M && (this.animationValues = w, gx(w, y, this.latestValues, J, U, K)), V && V.rotate !== void 0 && (this.animationValues || (this.animationValues = w), this.animationValues.pathRotation = V.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = J;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(u) {
      var f, m, v;
      this.notifyListeners("animationStart"), (f = this.currentAnimation) == null || f.stop(), (v = (m = this.resumingFrom) == null ? void 0 : m.currentAnimation) == null || v.stop(), this.pendingAnimation && (Sr(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ke.update(() => {
        Za.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = kn(0)), this.motionValue.jump(0, !1), this.currentAnimation = wx(this.motionValue, [0, 1e3], {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Sx), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const u = this.getLead();
      let { targetWithTransforms: f, target: m, layout: v, latestValues: y } = u;
      if (!(!f || !m || !v)) {
        if (this !== u && this.layout && v && Am(this.options.animationType, this.layout.layoutBox, v.layoutBox)) {
          m = this.target || Be();
          const w = ot(this.layout.layoutBox.x);
          m.x.min = u.target.x.min, m.x.max = m.x.min + w;
          const x = ot(this.layout.layoutBox.y);
          m.y.min = u.target.y.min, m.y.max = m.y.min + x;
        }
        Rt(f, m), qa(f, y), yo(this.projectionDeltaWithTransform, this.layoutCorrected, f, y);
      }
    }
    registerSharedNode(u, f) {
      this.sharedNodes.has(u) || this.sharedNodes.set(u, new kx()), this.sharedNodes.get(u).add(f);
      const v = f.options.initialPromotionConfig;
      f.promote({
        transition: v ? v.transition : void 0,
        preserveFollowOpacity: v && v.shouldPreserveFollowOpacity ? v.shouldPreserveFollowOpacity(f) : void 0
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
    promote({ needsReset: u, transition: f, preserveFollowOpacity: m } = {}) {
      const v = this.getStack();
      v && v.promote(this, m), u && (this.projectionDelta = void 0, this.needsReset = !0), f && this.setOptions({ transition: f });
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
      const { latestValues: m } = u;
      if ((m.z || m.rotate || m.rotateX || m.rotateY || m.rotateZ || m.skewX || m.skewY) && (f = !0), !f)
        return;
      const v = {};
      m.z && _l("z", u, v, this.animationValues);
      for (let y = 0; y < bl.length; y++)
        _l(`rotate${bl[y]}`, u, v, this.animationValues), _l(`skew${bl[y]}`, u, v, this.animationValues);
      u.render();
      for (const y in v)
        u.setStaticValue(y, v[y]), this.animationValues && (this.animationValues[y] = v[y]);
      u.scheduleRender();
    }
    applyProjectionStyles(u, f) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        u.visibility = "hidden";
        return;
      }
      const m = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, u.visibility = "", u.opacity = "", u.pointerEvents = Qa(f == null ? void 0 : f.pointerEvents) || "", u.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const v = this.getLead();
      if (!this.projectionDelta || !this.layout || !v.target) {
        this.options.layoutId && (u.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, u.pointerEvents = Qa(f == null ? void 0 : f.pointerEvents) || ""), this.hasProjected && !Or(this.latestValues) && (u.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      u.visibility = "";
      const y = v.animationValues || v.latestValues;
      this.applyTransformsToTarget();
      let w = hx(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (w = m(y, w)), u.transform = w;
      const { x, y: C } = this.projectionDelta;
      u.transformOrigin = `${x.origin * 100}% ${C.origin * 100}% 0`, v.animationValues ? u.opacity = v === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : u.opacity = v === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const P in ql) {
        if (y[P] === void 0)
          continue;
        const { correct: z, applyTo: M, isCSSVariable: D } = ql[P], K = w === "none" ? y[P] : z(y[P], v);
        if (M) {
          const U = M.length;
          for (let $ = 0; $ < U; $++)
            u[M[$]] = K;
        } else
          D ? this.options.visualElement.renderState.vars[P] = K : u[P] = K;
      }
      this.options.layoutId && (u.pointerEvents = v === this ? Qa(f == null ? void 0 : f.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((u) => {
        var f;
        return (f = u.currentAnimation) == null ? void 0 : f.stop();
      }), this.root.nodes.forEach(If), this.root.sharedNodes.clear();
    }
  };
}
function Tx(r) {
  r.updateLayout();
}
function Ex(r) {
  var a;
  const n = ((a = r.resumeFrom) == null ? void 0 : a.snapshot) || r.snapshot;
  if (r.isLead() && r.layout && n && r.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: d } = r.layout, { animationType: p } = r.options, u = n.source !== r.layout.source;
    if (p === "size")
      Bt((w) => {
        const x = u ? n.measuredBox[w] : n.layoutBox[w], C = ot(x);
        x.min = s[w].min, x.max = x.min + C;
      });
    else if (p === "x" || p === "y") {
      const w = p === "x" ? "y" : "x";
      Ql(u ? n.measuredBox[w] : n.layoutBox[w], s[w]);
    } else Am(p, n.layoutBox, s) && Bt((w) => {
      const x = u ? n.measuredBox[w] : n.layoutBox[w], C = ot(s[w]);
      x.max = x.min + C, r.relativeTarget && !r.currentAnimation && (r.isProjectionDirty = !0, r.relativeTarget[w].max = r.relativeTarget[w].min + C);
    });
    const f = xn();
    yo(f, s, n.layoutBox);
    const m = xn();
    u ? yo(m, r.applyTransform(d, !0), n.measuredBox) : yo(m, s, n.layoutBox);
    const v = !Pm(f);
    let y = !1;
    if (!r.resumeFrom) {
      const w = r.getClosestProjectingParent();
      if (w && !w.resumeFrom) {
        const { snapshot: x, layout: C } = w;
        if (x && C) {
          const P = r.options.layoutAnchor || void 0, z = Be();
          li(z, n.layoutBox, x.layoutBox, P);
          const M = Be();
          li(M, s, C.layoutBox, P), jm(z, M) || (y = !0), w.options.layoutRoot && (r.relativeTarget = M, r.relativeTargetOrigin = z, r.relativeParent = w);
        }
      }
    }
    r.notifyListeners("didUpdate", {
      layout: s,
      snapshot: n,
      delta: m,
      layoutDelta: f,
      hasLayoutChanged: v,
      hasRelativeLayoutChanged: y
    });
  } else if (r.isLead()) {
    const { onExitComplete: s } = r.options;
    s && s();
  }
  r.options.transition = void 0;
}
function Px(r) {
  r.parent && (r.isProjecting() || (r.isProjectionDirty = r.parent.isProjectionDirty), r.isSharedProjectionDirty || (r.isSharedProjectionDirty = !!(r.isProjectionDirty || r.parent.isProjectionDirty || r.parent.isSharedProjectionDirty)), r.isTransformDirty || (r.isTransformDirty = r.parent.isTransformDirty));
}
function jx(r) {
  r.isProjectionDirty = r.isSharedProjectionDirty = r.isTransformDirty = !1;
}
function Mx(r) {
  r.clearSnapshot();
}
function If(r) {
  r.clearMeasurements();
}
function zx(r) {
  r.isLayoutDirty = !0, r.updateLayout();
}
function Ff(r) {
  r.isLayoutDirty = !1;
}
function Rx(r) {
  r.isAnimationBlocked && r.layout && !r.isLayoutDirty && (r.snapshot = r.layout, r.isLayoutDirty = !0);
}
function Ax(r) {
  const { visualElement: n } = r.options;
  n && n.getProps().onBeforeLayoutMeasure && n.notify("BeforeLayoutMeasure"), r.resetTransform();
}
function Of(r) {
  r.finishAnimation(), r.targetDelta = r.relativeTarget = r.target = void 0, r.isProjectionDirty = !0;
}
function Nx(r) {
  r.resolveTargetDelta();
}
function Lx(r) {
  r.calcProjection();
}
function Dx(r) {
  r.resetSkewAndRotation();
}
function Vx(r) {
  r.removeLeadSnapshot();
}
function Bf(r, n, a) {
  r.translate = _e(n.translate, 0, a), r.scale = _e(n.scale, 1, a), r.origin = n.origin, r.originPoint = n.originPoint;
}
function $f(r, n, a, s) {
  r.min = _e(n.min, a.min, s), r.max = _e(n.max, a.max, s);
}
function Ix(r, n, a, s) {
  $f(r.x, n.x, a.x, s), $f(r.y, n.y, a.y, s);
}
function Fx(r) {
  return r.animationValues && r.animationValues.opacityExit !== void 0;
}
const Ox = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Uf = (r) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(r), Wf = Uf("applewebkit/") && !Uf("chrome/") ? Math.round : St;
function Hf(r) {
  r.min = Wf(r.min), r.max = Wf(r.max);
}
function Bx(r) {
  Hf(r.x), Hf(r.y);
}
function Am(r, n, a) {
  return r === "position" || r === "preserve-aspect" && !lx(Af(n), Af(a), 0.2);
}
function $x(r) {
  var n;
  return r !== r.root && ((n = r.scroll) == null ? void 0 : n.wasRoot);
}
const Ux = Rm({
  attachResizeListener: (r, n) => ko(r, "resize", n),
  measureScroll: () => {
    var r, n;
    return {
      x: document.documentElement.scrollLeft || ((r = document.body) == null ? void 0 : r.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((n = document.body) == null ? void 0 : n.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), kl = {
  current: void 0
}, Nm = Rm({
  measureScroll: (r) => ({
    x: r.scrollLeft,
    y: r.scrollTop
  }),
  defaultParent: () => {
    if (!kl.current) {
      const r = new Ux({});
      r.mount(window), r.setOptions({ layoutScroll: !0 }), kl.current = r;
    }
    return kl.current;
  },
  resetTransform: (r, n) => {
    r.style.transform = n !== void 0 ? n : "none";
  },
  checkIsScrollRoot: (r) => window.getComputedStyle(r).position === "fixed"
}), Ad = N.createContext({
  transformPagePoint: (r) => r,
  isStatic: !1,
  reducedMotion: "never"
});
function Kf(r, n) {
  if (typeof r == "function")
    return r(n);
  r != null && (r.current = n);
}
function Wx(...r) {
  return (n) => {
    let a = !1;
    const s = r.map((d) => {
      const p = Kf(d, n);
      return !a && typeof p == "function" && (a = !0), p;
    });
    if (a)
      return () => {
        for (let d = 0; d < s.length; d++) {
          const p = s[d];
          typeof p == "function" ? p() : Kf(r[d], null);
        }
      };
  };
}
function Hx(...r) {
  return N.useCallback(Wx(...r), r);
}
class Kx extends N.Component {
  getSnapshotBeforeUpdate(n) {
    const a = this.props.childRef.current;
    if (Ka(a) && n.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = a.offsetParent, d = Ka(s) && s.offsetWidth || 0, p = Ka(s) && s.offsetHeight || 0, u = getComputedStyle(a), f = this.props.sizeRef.current;
      f.height = parseFloat(u.height), f.width = parseFloat(u.width), f.top = a.offsetTop, f.left = a.offsetLeft, f.right = d - f.width - f.left, f.bottom = p - f.height - f.top, f.direction = u.direction;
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
function Gx({ children: r, isPresent: n, anchorX: a, anchorY: s, root: d, pop: p }) {
  var x;
  const u = N.useId(), f = N.useRef(null), m = N.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: v } = N.useContext(Ad), y = p !== !1 ? ((x = r.props) == null ? void 0 : x.ref) ?? (r == null ? void 0 : r.ref) : void 0, w = Hx(f, y);
  return N.useInsertionEffect(() => {
    const { width: C, height: P, top: z, left: M, right: D, bottom: K, direction: U } = m.current;
    if (n || p === !1 || !f.current || !C || !P)
      return;
    const $ = U === "rtl", X = a === "left" ? $ ? `right: ${D}` : `left: ${M}` : $ ? `left: ${M}` : `right: ${D}`, oe = s === "bottom" ? `bottom: ${K}` : `top: ${z}`;
    f.current.dataset.motionPopId = u;
    const J = document.createElement("style");
    v && (J.nonce = v);
    const V = d ?? document.head;
    return V.appendChild(J), J.sheet && J.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${C}px !important;
            height: ${P}px !important;
            ${X}px !important;
            ${oe}px !important;
          }
        `), () => {
      var G;
      (G = f.current) == null || G.removeAttribute("data-motion-pop-id"), V.contains(J) && V.removeChild(J);
    };
  }, [n]), g.jsx(Kx, { isPresent: n, childRef: f, sizeRef: m, pop: p, children: p === !1 ? r : N.cloneElement(r, { ref: w }) });
}
const Yx = ({ children: r, initial: n, isPresent: a, onExitComplete: s, custom: d, presenceAffectsLayout: p, mode: u, anchorX: f, anchorY: m, root: v }) => {
  const y = id(Xx), w = N.useId(), x = N.useRef(a), C = N.useRef(s);
  sd(() => {
    x.current = a, C.current = s;
  });
  let P = !0, z = N.useMemo(() => (P = !1, {
    id: w,
    initial: n,
    isPresent: a,
    custom: d,
    onExitComplete: (M) => {
      y.set(M, !0);
      for (const D of y.values())
        if (!D)
          return;
      s && s();
    },
    register: (M) => (y.set(M, !1), () => {
      var D;
      y.delete(M), !x.current && !y.size && ((D = C.current) == null || D.call(C));
    })
  }), [a, y, s]);
  return p && P && (z = { ...z }), N.useMemo(() => {
    y.forEach((M, D) => y.set(D, !1));
  }, [a]), N.useEffect(() => {
    !a && !y.size && s && s();
  }, [a]), r = g.jsx(Gx, { pop: u === "popLayout", isPresent: a, anchorX: f, anchorY: m, root: v, children: r }), g.jsx(ci.Provider, { value: z, children: r });
};
function Xx() {
  return /* @__PURE__ */ new Map();
}
function Lm(r = !0) {
  const n = N.useContext(ci);
  if (n === null)
    return [!0, null];
  const { isPresent: a, onExitComplete: s, register: d } = n, p = N.useId();
  N.useEffect(() => {
    if (r)
      return d(p);
  }, [r]);
  const u = N.useCallback(() => r && s && s(p), [p, s, r]);
  return !a && s ? [!1, u] : [!0];
}
const $a = (r) => r.key || "";
function Gf(r) {
  const n = [];
  return N.Children.forEach(r, (a) => {
    N.isValidElement(a) && n.push(a);
  }), n;
}
const qx = ({ children: r, custom: n, initial: a = !0, onExitComplete: s, presenceAffectsLayout: d = !0, mode: p = "sync", propagate: u = !1, anchorX: f = "left", anchorY: m = "top", root: v }) => {
  const [y, w] = Lm(u), x = N.useMemo(() => Gf(r), [r]), C = u && !y ? [] : x.map($a), P = N.useRef(!0), z = N.useRef(x), M = id(() => /* @__PURE__ */ new Map()), D = N.useRef(/* @__PURE__ */ new Set()), [K, U] = N.useState(x), [$, X] = N.useState(x);
  sd(() => {
    P.current = !1, z.current = x;
    for (let V = 0; V < $.length; V++) {
      const G = $a($[V]);
      C.includes(G) ? (M.delete(G), D.current.delete(G)) : M.get(G) !== !0 && M.set(G, !1);
    }
  }, [$, C.length, C.join("-")]);
  const oe = [];
  if (x !== K) {
    let V = [...x];
    for (let G = 0; G < $.length; G++) {
      const B = $[G], ue = $a(B);
      C.includes(ue) || (V.splice(G, 0, B), oe.push(B));
    }
    return p === "wait" && oe.length && (V = oe), X(Gf(V)), U(x), null;
  }
  const { forceRender: J } = N.useContext(ad);
  return g.jsx(g.Fragment, { children: $.map((V) => {
    const G = $a(V), B = u && !y ? !1 : x === $ || C.includes(G), ue = () => {
      if (D.current.has(G))
        return;
      if (M.has(G))
        D.current.add(G), M.set(G, !0);
      else
        return;
      let se = !0;
      M.forEach((pe) => {
        pe || (se = !1);
      }), se && (J == null || J(), X(z.current), u && (w == null || w()), s && s());
    };
    return g.jsx(Yx, { isPresent: B, initial: !P.current || a ? void 0 : !1, custom: n, presenceAffectsLayout: d, mode: p, root: v, onExitComplete: B ? void 0 : ue, anchorX: f, anchorY: m, children: V }, G);
  }) });
}, Dm = N.createContext({ strict: !1 }), Yf = {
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
let Xf = !1;
function Qx() {
  if (Xf)
    return;
  const r = {};
  for (const n in Yf)
    r[n] = {
      isEnabled: (a) => Yf[n].some((s) => !!a[s])
    };
  pm(r), Xf = !0;
}
function Vm() {
  return Qx(), Nw();
}
function Zx(r) {
  const n = Vm();
  for (const a in r)
    n[a] = {
      ...n[a],
      ...r[a]
    };
  pm(n);
}
const Jx = /* @__PURE__ */ new Set([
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
function di(r) {
  return r.startsWith("while") || r.startsWith("drag") && r !== "draggable" || r.startsWith("layout") || r.startsWith("onTap") || r.startsWith("onPan") || r.startsWith("onLayout") || Jx.has(r);
}
let Im = (r) => !di(r);
function eb(r) {
  typeof r == "function" && (Im = (n) => n.startsWith("on") ? !di(n) : r(n));
}
try {
  eb(require("@emotion/is-prop-valid").default);
} catch {
}
function tb(r, n, a) {
  const s = {};
  for (const d in r)
    d === "values" && typeof r.values == "object" || Ye(r[d]) || (Im(d) || a === !0 && di(d) || !n && !di(d) || // If trying to use native HTML drag events, forward drag listeners
    r.draggable && d.startsWith("onDrag")) && (s[d] = r[d]);
  return s;
}
const hi = /* @__PURE__ */ N.createContext({});
function rb(r, n) {
  if (fi(r)) {
    const { initial: a, animate: s } = r;
    return {
      initial: a === !1 || _o(a) ? a : void 0,
      animate: _o(s) ? s : void 0
    };
  }
  return r.inherit !== !1 ? n : {};
}
function nb(r) {
  const { initial: n, animate: a } = rb(r, N.useContext(hi));
  return N.useMemo(() => ({ initial: n, animate: a }), [qf(n), qf(a)]);
}
function qf(r) {
  return Array.isArray(r) ? r.join(" ") : r;
}
const Nd = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Fm(r, n, a) {
  for (const s in n)
    !Ye(n[s]) && !wm(s, a) && (r[s] = n[s]);
}
function ob({ transformTemplate: r }, n) {
  return N.useMemo(() => {
    const a = Nd();
    return zd(a, n, r), Object.assign({}, a.vars, a.style);
  }, [n]);
}
function ab(r, n) {
  const a = r.style || {}, s = {};
  return Fm(s, a, r), Object.assign(s, ob(r, n)), s;
}
function ib(r, n) {
  const a = {}, s = ab(r, n);
  return r.drag && r.dragListener !== !1 && (a.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = r.drag === !0 ? "none" : `pan-${r.drag === "x" ? "y" : "x"}`), r.tabIndex === void 0 && (r.onTap || r.onTapStart || r.whileTap) && (a.tabIndex = 0), a.style = s, a;
}
const Om = () => ({
  ...Nd(),
  attrs: {}
});
function sb(r, n, a, s) {
  const d = N.useMemo(() => {
    const p = Om();
    return xm(p, n, _m(s), r.transformTemplate, r.style), {
      ...p.attrs,
      style: { ...p.style }
    };
  }, [n]);
  if (r.style) {
    const p = {};
    Fm(p, r.style, r), d.style = { ...p, ...d.style };
  }
  return d;
}
const lb = [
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
function Ld(r) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof r != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    r.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(lb.indexOf(r) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(r))
    )
  );
}
function db(r, n, a, { latestValues: s }, d, p = !1, u) {
  const m = (u ?? Ld(r) ? sb : ib)(n, s, d, r), v = tb(n, typeof r == "string", p), y = r !== N.Fragment ? { ...v, ...m, ref: a } : {}, { children: w } = n, x = N.useMemo(() => Ye(w) ? w.get() : w, [w]);
  return N.createElement(r, {
    ...y,
    children: x
  });
}
function cb({ scrapeMotionValuesFromProps: r, createRenderState: n }, a, s, d) {
  return {
    latestValues: ub(a, s, d, r),
    renderState: n()
  };
}
function ub(r, n, a, s) {
  const d = {}, p = s(r, {});
  for (const x in p)
    d[x] = Qa(p[x]);
  let { initial: u, animate: f } = r;
  const m = fi(r), v = cm(r);
  n && v && !m && r.inherit !== !1 && (u === void 0 && (u = n.initial), f === void 0 && (f = n.animate));
  let y = a ? a.initial === !1 : !1;
  y = y || u === !1;
  const w = y ? f : u;
  if (w && typeof w != "boolean" && !pi(w)) {
    const x = Array.isArray(w) ? w : [w];
    for (let C = 0; C < x.length; C++) {
      const P = bd(r, x[C]);
      if (P) {
        const { transitionEnd: z, transition: M, ...D } = P;
        for (const K in D) {
          let U = D[K];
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
const Bm = (r) => (n, a) => {
  const s = N.useContext(hi), d = N.useContext(ci), p = () => cb(r, n, s, d);
  return a ? p() : id(p);
}, pb = /* @__PURE__ */ Bm({
  scrapeMotionValuesFromProps: Rd,
  createRenderState: Nd
}), fb = /* @__PURE__ */ Bm({
  scrapeMotionValuesFromProps: km,
  createRenderState: Om
}), hb = Symbol.for("motionComponentSymbol");
function mb(r, n, a) {
  const s = N.useRef(a);
  N.useInsertionEffect(() => {
    s.current = a;
  });
  const d = N.useRef(null);
  return N.useCallback((p) => {
    var f;
    p && ((f = r.onMount) == null || f.call(r, p)), n && (p ? n.mount(p) : n.unmount());
    const u = s.current;
    if (typeof u == "function")
      if (p) {
        const m = u(p);
        typeof m == "function" && (d.current = m);
      } else d.current ? (d.current(), d.current = null) : u(p);
    else u && (u.current = p);
  }, [n]);
}
const $m = N.createContext({});
function vn(r) {
  return r && typeof r == "object" && Object.prototype.hasOwnProperty.call(r, "current");
}
function gb(r, n, a, s, d, p) {
  var U, $;
  const { visualElement: u } = N.useContext(hi), f = N.useContext(Dm), m = N.useContext(ci), v = N.useContext(Ad), y = v.reducedMotion, w = v.skipAnimations, x = N.useRef(null), C = N.useRef(!1);
  s = s || f.renderer, !x.current && s && (x.current = s(r, {
    visualState: n,
    parent: u,
    props: a,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: w,
    isSVG: p
  }), C.current && x.current && (x.current.manuallyAnimateOnMount = !0));
  const P = x.current, z = N.useContext($m);
  P && !P.projection && d && (P.type === "html" || P.type === "svg") && vb(x.current, a, d, z);
  const M = N.useRef(!1);
  N.useInsertionEffect(() => {
    P && M.current && P.update(a, m);
  });
  const D = a[Jh], K = N.useRef(!!D && typeof window < "u" && !((U = window.MotionHandoffIsComplete) != null && U.call(window, D)) && (($ = window.MotionHasOptimisedAnimation) == null ? void 0 : $.call(window, D)));
  return sd(() => {
    C.current = !0, P && (M.current = !0, window.MotionIsMounted = !0, P.updateFeatures(), P.scheduleRenderMicrotask(), K.current && P.animationState && P.animationState.animateChanges());
  }), N.useEffect(() => {
    P && (!K.current && P.animationState && P.animationState.animateChanges(), K.current && (queueMicrotask(() => {
      var X;
      (X = window.MotionHandoffMarkAsComplete) == null || X.call(window, D);
    }), K.current = !1), P.enteringChildren = void 0);
  }), P;
}
function vb(r, n, a, s) {
  const { layoutId: d, layout: p, drag: u, dragConstraints: f, layoutScroll: m, layoutRoot: v, layoutAnchor: y, layoutCrossfade: w } = n;
  r.projection = new a(r.latestValues, n["data-framer-portal-id"] ? void 0 : Um(r.parent)), r.projection.setOptions({
    layoutId: d,
    layout: p,
    alwaysMeasureLayout: !!u || f && vn(f),
    visualElement: r,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof p == "string" ? p : "both",
    initialPromotionConfig: s,
    crossfade: w,
    layoutScroll: m,
    layoutRoot: v,
    layoutAnchor: y
  });
}
function Um(r) {
  if (r)
    return r.options.allowProjection !== !1 ? r.projection : Um(r.parent);
}
function Sl(r, { forwardMotionProps: n = !1, type: a } = {}, s, d) {
  s && Zx(s);
  const p = a ? a === "svg" : Ld(r), u = p ? fb : pb;
  function f(v, y) {
    let w;
    const x = {
      ...N.useContext(Ad),
      ...v,
      layoutId: yb(v)
    }, { isStatic: C } = x, P = nb(v), z = u(v, C);
    if (!C && typeof window < "u") {
      wb();
      const M = xb(x);
      w = M.MeasureLayout, P.visualElement = gb(r, z, x, d, M.ProjectionNode, p);
    }
    return g.jsxs(hi.Provider, { value: P, children: [w && P.visualElement ? g.jsx(w, { visualElement: P.visualElement, ...x }) : null, db(r, v, mb(z, P.visualElement, y), z, C, n, p)] });
  }
  f.displayName = `motion.${typeof r == "string" ? r : `create(${r.displayName ?? r.name ?? ""})`}`;
  const m = N.forwardRef(f);
  return m[hb] = r, m;
}
function yb({ layoutId: r }) {
  const n = N.useContext(ad).id;
  return n && r !== void 0 ? n + "-" + r : r;
}
function wb(r, n) {
  N.useContext(Dm).strict;
}
function xb(r) {
  const n = Vm(), { drag: a, layout: s } = n;
  if (!a && !s)
    return {};
  const d = { ...a, ...s };
  return {
    MeasureLayout: a != null && a.isEnabled(r) || s != null && s.isEnabled(r) ? d.MeasureLayout : void 0,
    ProjectionNode: d.ProjectionNode
  };
}
function bb(r, n) {
  if (typeof Proxy > "u")
    return Sl;
  const a = /* @__PURE__ */ new Map(), s = (p, u) => Sl(p, u, r, n), d = (p, u) => s(p, u);
  return new Proxy(d, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (p, u) => u === "create" ? s : (a.has(u) || a.set(u, Sl(u, void 0, r, n)), a.get(u))
  });
}
const _b = (r, n) => n.isSVG ?? Ld(r) ? new Qw(n) : new Hw(n, {
  allowProjection: r !== N.Fragment
});
class kb extends Cr {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(n) {
    super(n), n.animationState || (n.animationState = rx(n));
  }
  updateAnimationControlsSubscription() {
    const { animate: n } = this.node.getProps();
    pi(n) && (this.unmountControls = n.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: n } = this.node.getProps(), { animate: a } = this.node.prevProps || {};
    n !== a && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var n;
    this.node.animationState.reset(), (n = this.unmountControls) == null || n.call(this);
  }
}
let Sb = 0;
class Cb extends Cr {
  constructor() {
    super(...arguments), this.id = Sb++, this.isExitComplete = !1;
  }
  update() {
    var p;
    if (!this.node.presenceContext)
      return;
    const { isPresent: n, onExitComplete: a } = this.node.presenceContext, { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || n === s)
      return;
    if (n && s === !1) {
      if (this.isExitComplete) {
        const { initial: u, custom: f } = this.node.getProps();
        if (typeof u == "string" || typeof u == "object" && u !== null && !Array.isArray(u)) {
          const m = Wr(this.node, u, f);
          if (m) {
            const { transition: v, transitionEnd: y, ...w } = m;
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
    const d = this.node.animationState.setActive("exit", !n);
    a && !n && d.then(() => {
      this.isExitComplete = !0, a(this.id);
    });
  }
  mount() {
    const { register: n, onExitComplete: a } = this.node.presenceContext || {};
    a && a(this.id), n && (this.unmount = n(this.id));
  }
  unmount() {
  }
}
const Tb = {
  animation: {
    Feature: kb
  },
  exit: {
    Feature: Cb
  }
};
function Po(r) {
  return {
    point: {
      x: r.pageX,
      y: r.pageY
    }
  };
}
const Eb = (r) => (n) => Td(n) && r(n, Po(n));
function wo(r, n, a, s) {
  return ko(r, n, Eb(a), s);
}
const Wm = ({ current: r }) => r ? r.ownerDocument.defaultView : null, Qf = (r, n) => Math.abs(r - n);
function Pb(r, n) {
  const a = Qf(r.x, n.x), s = Qf(r.y, n.y);
  return Math.sqrt(a ** 2 + s ** 2);
}
const Zf = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Hm {
  constructor(n, a, { transformPagePoint: s, contextWindow: d = window, dragSnapToOrigin: p = !1, distanceThreshold: u = 3, element: f } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (P) => {
      this.handleScroll(P.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ua(this.lastRawMoveEventInfo, this.transformPagePoint));
      const P = Cl(this.lastMoveEventInfo, this.history), z = this.startEvent !== null, M = Pb(P.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!z && !M)
        return;
      const { point: D } = P, { timestamp: K } = Ge;
      this.history.push({ ...D, timestamp: K });
      const { onStart: U, onMove: $ } = this.handlers;
      z || (U && U(this.lastMoveEvent, P), this.startEvent = this.lastMoveEvent), $ && $(this.lastMoveEvent, P);
    }, this.handlePointerMove = (P, z) => {
      this.lastMoveEvent = P, this.lastRawMoveEventInfo = z, this.lastMoveEventInfo = Ua(z, this.transformPagePoint), ke.update(this.updatePoint, !0);
    }, this.handlePointerUp = (P, z) => {
      this.end();
      const { onEnd: M, onSessionEnd: D, resumeAnimation: K } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && K && K(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const U = Cl(P.type === "pointercancel" ? this.lastMoveEventInfo : Ua(z, this.transformPagePoint), this.history);
      this.startEvent && M && M(P, U), D && D(P, U);
    }, !Td(n))
      return;
    this.dragSnapToOrigin = p, this.handlers = a, this.transformPagePoint = s, this.distanceThreshold = u, this.contextWindow = d || window;
    const m = Po(n), v = Ua(m, this.transformPagePoint), { point: y } = v, { timestamp: w } = Ge;
    this.history = [{ ...y, timestamp: w }];
    const { onSessionStart: x } = a;
    x && x(n, Cl(v, this.history));
    const C = { passive: !0, capture: !0 };
    this.removeListeners = Co(wo(this.contextWindow, "pointermove", this.handlePointerMove, C), wo(this.contextWindow, "pointerup", this.handlePointerUp, C), wo(this.contextWindow, "pointercancel", this.handlePointerUp, C)), f && this.startScrollTracking(f);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(n) {
    let a = n.parentElement;
    for (; a; ) {
      const s = getComputedStyle(a);
      (Zf.has(s.overflowX) || Zf.has(s.overflowY)) && this.scrollPositions.set(a, {
        x: a.scrollLeft,
        y: a.scrollTop
      }), a = a.parentElement;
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
  handleScroll(n) {
    const a = this.scrollPositions.get(n);
    if (!a)
      return;
    const s = n === window, d = s ? { x: window.scrollX, y: window.scrollY } : {
      x: n.scrollLeft,
      y: n.scrollTop
    }, p = { x: d.x - a.x, y: d.y - a.y };
    p.x === 0 && p.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += p.x, this.lastMoveEventInfo.point.y += p.y) : this.history.length > 0 && (this.history[0].x -= p.x, this.history[0].y -= p.y), this.scrollPositions.set(n, d), ke.update(this.updatePoint, !0));
  }
  updateHandlers(n) {
    this.handlers = n;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Sr(this.updatePoint);
  }
}
function Ua(r, n) {
  return n ? { point: n(r.point) } : r;
}
function Jf(r, n) {
  return { x: r.x - n.x, y: r.y - n.y };
}
function Cl({ point: r }, n) {
  return {
    point: r,
    delta: Jf(r, Km(n)),
    offset: Jf(r, jb(n)),
    velocity: Mb(n, 0.1)
  };
}
function jb(r) {
  return r[0];
}
function Km(r) {
  return r[r.length - 1];
}
function Mb(r, n) {
  if (r.length < 2)
    return { x: 0, y: 0 };
  let a = r.length - 1, s = null;
  const d = Km(r);
  for (; a >= 0 && (s = r[a], !(d.timestamp - s.timestamp > /* @__PURE__ */ ut(n))); )
    a--;
  if (!s)
    return { x: 0, y: 0 };
  s === r[0] && r.length > 2 && d.timestamp - s.timestamp > /* @__PURE__ */ ut(n) * 2 && (s = r[1]);
  const p = /* @__PURE__ */ kt(d.timestamp - s.timestamp);
  if (p === 0)
    return { x: 0, y: 0 };
  const u = {
    x: (d.x - s.x) / p,
    y: (d.y - s.y) / p
  };
  return u.x === 1 / 0 && (u.x = 0), u.y === 1 / 0 && (u.y = 0), u;
}
function zb(r, { min: n, max: a }, s) {
  return n !== void 0 && r < n ? r = s ? _e(n, r, s.min) : Math.max(r, n) : a !== void 0 && r > a && (r = s ? _e(a, r, s.max) : Math.min(r, a)), r;
}
function eh(r, n, a) {
  return {
    min: n !== void 0 ? r.min + n : void 0,
    max: a !== void 0 ? r.max + a - (r.max - r.min) : void 0
  };
}
function Rb(r, { top: n, left: a, bottom: s, right: d }) {
  return {
    x: eh(r.x, a, d),
    y: eh(r.y, n, s)
  };
}
function th(r, n) {
  let a = n.min - r.min, s = n.max - r.max;
  return n.max - n.min < r.max - r.min && ([a, s] = [s, a]), { min: a, max: s };
}
function Ab(r, n) {
  return {
    x: th(r.x, n.x),
    y: th(r.y, n.y)
  };
}
function Nb(r, n) {
  let a = 0.5;
  const s = ot(r), d = ot(n);
  return d > s ? a = /* @__PURE__ */ xo(n.min, n.max - s, r.min) : s > d && (a = /* @__PURE__ */ xo(r.min, r.max - d, n.min)), Wt(0, 1, a);
}
function Lb(r, n) {
  const a = {};
  return n.min !== void 0 && (a.min = n.min - r.min), n.max !== void 0 && (a.max = n.max - r.min), a;
}
const Zl = 0.35;
function Db(r = Zl) {
  return r === !1 ? r = 0 : r === !0 && (r = Zl), {
    x: rh(r, "left", "right"),
    y: rh(r, "top", "bottom")
  };
}
function rh(r, n, a) {
  return {
    min: nh(r, n),
    max: nh(r, a)
  };
}
function nh(r, n) {
  return typeof r == "number" ? r : r[n] || 0;
}
const Vb = /* @__PURE__ */ new WeakMap();
class Ib {
  constructor(n) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Be(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = n;
  }
  start(n, { snapToCursor: a = !1, distanceThreshold: s } = {}) {
    const { presenceContext: d } = this.visualElement;
    if (d && d.isPresent === !1)
      return;
    const p = (w) => {
      a && this.snapToCursor(Po(w).point), this.stopAnimation();
    }, u = (w, x) => {
      const { drag: C, dragPropagation: P, onDragStart: z } = this.getProps();
      if (C && !P && (this.openDragLock && this.openDragLock(), this.openDragLock = uw(C), !this.openDragLock))
        return;
      this.latestPointerEvent = w, this.latestPanInfo = x, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Bt((D) => {
        let K = this.getAxisMotionValue(D).get() || 0;
        if (Ut.test(K)) {
          const { projection: U } = this.visualElement;
          if (U && U.layout) {
            const $ = U.layout.layoutBox[D];
            $ && (K = ot($) * (parseFloat(K) / 100));
          }
        }
        this.originPoint[D] = K;
      }), z && ke.update(() => z(w, x), !1, !0), Ul(this.visualElement, "transform");
      const { animationState: M } = this.visualElement;
      M && M.setActive("whileDrag", !0);
    }, f = (w, x) => {
      this.latestPointerEvent = w, this.latestPanInfo = x;
      const { dragPropagation: C, dragDirectionLock: P, onDirectionLock: z, onDrag: M } = this.getProps();
      if (!C && !this.openDragLock)
        return;
      const { offset: D } = x;
      if (P && this.currentDirection === null) {
        this.currentDirection = Ob(D), this.currentDirection !== null && z && z(this.currentDirection);
        return;
      }
      this.updateAxis("x", x.point, D), this.updateAxis("y", x.point, D), this.visualElement.render(), M && ke.update(() => M(w, x), !1, !0);
    }, m = (w, x) => {
      this.latestPointerEvent = w, this.latestPanInfo = x, this.stop(w, x), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, v = () => {
      const { dragSnapToOrigin: w } = this.getProps();
      (w || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new Hm(n, {
      onSessionStart: p,
      onStart: u,
      onMove: f,
      onSessionEnd: m,
      resumeAnimation: v
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: s,
      contextWindow: Wm(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(n, a) {
    const s = n || this.latestPointerEvent, d = a || this.latestPanInfo, p = this.isDragging;
    if (this.cancel(), !p || !d || !s)
      return;
    const { velocity: u } = d;
    this.startAnimation(u);
    const { onDragEnd: f } = this.getProps();
    f && ke.postRender(() => f(s, d));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: n, animationState: a } = this.visualElement;
    n && (n.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: s } = this.getProps();
    !s && this.openDragLock && (this.openDragLock(), this.openDragLock = null), a && a.setActive("whileDrag", !1);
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
  updateAxis(n, a, s) {
    const { drag: d } = this.getProps();
    if (!s || !Wa(n, d, this.currentDirection))
      return;
    const p = this.getAxisMotionValue(n);
    let u = this.originPoint[n] + s[n];
    this.constraints && this.constraints[n] && (u = zb(u, this.constraints[n], this.elastic[n])), p.set(u);
  }
  resolveConstraints() {
    var p;
    const { dragConstraints: n, dragElastic: a } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (p = this.visualElement.projection) == null ? void 0 : p.layout, d = this.constraints;
    n && vn(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && s ? this.constraints = Rb(s.layoutBox, n) : this.constraints = !1, this.elastic = Db(a), d !== this.constraints && !vn(n) && s && this.constraints && !this.hasMutatedConstraints && Bt((u) => {
      this.constraints !== !1 && this.getAxisMotionValue(u) && (this.constraints[u] = Lb(s.layoutBox[u], this.constraints[u]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: n, onMeasureDragConstraints: a } = this.getProps();
    if (!n || !vn(n))
      return !1;
    const s = n.current;
    _r(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: d } = this.visualElement;
    if (!d || !d.layout)
      return !1;
    d.root && (d.root.scroll = void 0, d.root.updateScroll());
    const p = Fw(s, d.root, this.visualElement.getTransformPagePoint());
    let u = Ab(d.layout.layoutBox, p);
    if (a) {
      const f = a(Dw(u));
      this.hasMutatedConstraints = !!f, f && (u = hm(f));
    }
    return u;
  }
  startAnimation(n) {
    const { drag: a, dragMomentum: s, dragElastic: d, dragTransition: p, dragSnapToOrigin: u, onDragTransitionEnd: f } = this.getProps(), m = this.constraints || {}, v = Bt((y) => {
      if (!Wa(y, a, this.currentDirection))
        return;
      let w = m && m[y] || {};
      (u === !0 || u === y) && (w = { min: 0, max: 0 });
      const x = d ? 200 : 1e6, C = d ? 40 : 1e7, P = {
        type: "inertia",
        velocity: s ? n[y] : 0,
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
    return Promise.all(v).then(f);
  }
  startAxisValueAnimation(n, a) {
    const s = this.getAxisMotionValue(n);
    return Ul(this.visualElement, n), s.start(xd(n, s, 0, a, this.visualElement, !1));
  }
  stopAnimation() {
    Bt((n) => this.getAxisMotionValue(n).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(n) {
    const a = `_drag${n.toUpperCase()}`, d = this.visualElement.getProps()[a];
    return d || this.visualElement.getValue(n, this.visualElement.latestValues[n] ?? 0);
  }
  snapToCursor(n) {
    Bt((a) => {
      const { drag: s } = this.getProps();
      if (!Wa(a, s, this.currentDirection))
        return;
      const { projection: d } = this.visualElement, p = this.getAxisMotionValue(a);
      if (d && d.layout) {
        const { min: u, max: f } = d.layout.layoutBox[a], m = p.get() || 0;
        p.set(n[a] - _e(u, f, 0.5) + m);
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
    const { drag: n, dragConstraints: a } = this.getProps(), { projection: s } = this.visualElement;
    if (!vn(a) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const d = { x: 0, y: 0 };
    Bt((u) => {
      const f = this.getAxisMotionValue(u);
      if (f && this.constraints !== !1) {
        const m = f.get();
        d[u] = Nb({ min: m, max: m }, this.constraints[u]);
      }
    });
    const { transformTemplate: p } = this.visualElement.getProps();
    this.visualElement.current.style.transform = p ? p({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), Bt((u) => {
      if (!Wa(u, n, null))
        return;
      const f = this.getAxisMotionValue(u), { min: m, max: v } = this.constraints[u];
      f.set(_e(m, v, d[u]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    Vb.set(this.visualElement, this);
    const n = this.visualElement.current, a = wo(n, "pointerdown", (v) => {
      const { drag: y, dragListener: w = !0 } = this.getProps(), x = v.target, C = x !== n && vw(x);
      y && w && !C && this.start(v);
    });
    let s;
    const d = () => {
      const { dragConstraints: v } = this.getProps();
      vn(v) && v.current && (this.constraints = this.resolveRefConstraints(), s || (s = Fb(n, v.current, () => this.scalePositionWithinConstraints())));
    }, { projection: p } = this.visualElement, u = p.addEventListener("measure", d);
    p && !p.layout && (p.root && p.root.updateScroll(), p.updateLayout()), ke.read(d);
    const f = ko(window, "resize", () => this.scalePositionWithinConstraints()), m = p.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: y }) => {
      this.isDragging && y && (Bt((w) => {
        const x = this.getAxisMotionValue(w);
        x && (this.originPoint[w] += v[w].translate, x.set(x.get() + v[w].translate));
      }), this.visualElement.render());
    }));
    return () => {
      f(), a(), u(), m && m(), s && s();
    };
  }
  getProps() {
    const n = this.visualElement.getProps(), { drag: a = !1, dragDirectionLock: s = !1, dragPropagation: d = !1, dragConstraints: p = !1, dragElastic: u = Zl, dragMomentum: f = !0 } = n;
    return {
      ...n,
      drag: a,
      dragDirectionLock: s,
      dragPropagation: d,
      dragConstraints: p,
      dragElastic: u,
      dragMomentum: f
    };
  }
}
function oh(r) {
  let n = !0;
  return () => {
    if (n) {
      n = !1;
      return;
    }
    r();
  };
}
function Fb(r, n, a) {
  const s = uf(r, oh(a)), d = uf(n, oh(a));
  return () => {
    s(), d();
  };
}
function Wa(r, n, a) {
  return (n === !0 || n === r) && (a === null || a === r);
}
function Ob(r, n = 10) {
  let a = null;
  return Math.abs(r.y) > n ? a = "y" : Math.abs(r.x) > n && (a = "x"), a;
}
class Bb extends Cr {
  constructor(n) {
    super(n), this.removeGroupControls = St, this.removeListeners = St, this.controls = new Ib(n);
  }
  mount() {
    const { dragControls: n } = this.node.getProps();
    n && (this.removeGroupControls = n.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || St;
  }
  update() {
    const { dragControls: n } = this.node.getProps(), { dragControls: a } = this.node.prevProps || {};
    n !== a && (this.removeGroupControls(), n && (this.removeGroupControls = n.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Tl = (r) => (n, a) => {
  r && ke.update(() => r(n, a), !1, !0);
};
class $b extends Cr {
  constructor() {
    super(...arguments), this.removePointerDownListener = St;
  }
  onPointerDown(n) {
    this.session = new Hm(n, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Wm(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: n, onPanStart: a, onPan: s, onPanEnd: d } = this.node.getProps();
    return {
      onSessionStart: Tl(n),
      onStart: Tl(a),
      onMove: Tl(s),
      onEnd: (p, u) => {
        delete this.session, d && ke.postRender(() => d(p, u));
      }
    };
  }
  mount() {
    this.removePointerDownListener = wo(this.node.current, "pointerdown", (n) => this.onPointerDown(n));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let El = !1;
class Ub extends N.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: n, layoutGroup: a, switchLayoutGroup: s, layoutId: d } = this.props, { projection: p } = n;
    p && (a.group && a.group.add(p), s && s.register && d && s.register(p), El && p.root.didUpdate(), p.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), p.setOptions({
      ...p.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Za.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(n) {
    const { layoutDependency: a, visualElement: s, drag: d, isPresent: p } = this.props, { projection: u } = s;
    return u && (u.isPresent = p, n.layoutDependency !== a && u.setOptions({
      ...u.options,
      layoutDependency: a
    }), El = !0, d || n.layoutDependency !== a || a === void 0 || n.isPresent !== p ? u.willUpdate() : this.safeToRemove(), n.isPresent !== p && (p ? u.promote() : u.relegate() || ke.postRender(() => {
      const f = u.getStack();
      (!f || !f.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: n, layoutAnchor: a } = this.props, { projection: s } = n;
    s && (s.options.layoutAnchor = a, s.root.didUpdate(), Cd.postRender(() => {
      !s.currentAnimation && s.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: n, layoutGroup: a, switchLayoutGroup: s } = this.props, { projection: d } = n;
    El = !0, d && (d.scheduleCheckAfterUnmount(), a && a.group && a.group.remove(d), s && s.deregister && s.deregister(d));
  }
  safeToRemove() {
    const { safeToRemove: n } = this.props;
    n && n();
  }
  render() {
    return null;
  }
}
function Gm(r) {
  const [n, a] = Lm(), s = N.useContext(ad);
  return g.jsx(Ub, { ...r, layoutGroup: s, switchLayoutGroup: N.useContext($m), isPresent: n, safeToRemove: a });
}
const Wb = {
  pan: {
    Feature: $b
  },
  drag: {
    Feature: Bb,
    ProjectionNode: Nm,
    MeasureLayout: Gm
  }
};
function ah(r, n, a) {
  const { props: s } = r;
  r.animationState && s.whileHover && r.animationState.setActive("whileHover", a === "Start");
  const d = "onHover" + a, p = s[d];
  p && ke.postRender(() => p(n, Po(n)));
}
class Hb extends Cr {
  mount() {
    const { current: n } = this.node;
    n && (this.unmount = fw(n, (a, s) => (ah(this.node, s, "Start"), (d) => ah(this.node, d, "End"))));
  }
  unmount() {
  }
}
class Kb extends Cr {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let n = !1;
    try {
      n = this.node.current.matches(":focus-visible");
    } catch {
      n = !0;
    }
    !n || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = Co(ko(this.node.current, "focus", () => this.onFocus()), ko(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function ih(r, n, a) {
  const { props: s } = r;
  if (r.current instanceof HTMLButtonElement && r.current.disabled)
    return;
  r.animationState && s.whileTap && r.animationState.setActive("whileTap", a === "Start");
  const d = "onTap" + (a === "End" ? "" : a), p = s[d];
  p && ke.postRender(() => p(n, Po(n)));
}
class Gb extends Cr {
  mount() {
    const { current: n } = this.node;
    if (!n)
      return;
    const { globalTapTarget: a, propagate: s } = this.node.props;
    this.unmount = ww(n, (d, p) => (ih(this.node, p, "Start"), (u, { success: f }) => ih(this.node, u, f ? "End" : "Cancel")), {
      useGlobalTarget: a,
      stopPropagation: (s == null ? void 0 : s.tap) === !1
    });
  }
  unmount() {
  }
}
const Jl = /* @__PURE__ */ new WeakMap(), Pl = /* @__PURE__ */ new WeakMap(), Yb = (r) => {
  const n = Jl.get(r.target);
  n && n(r);
}, Xb = (r) => {
  r.forEach(Yb);
};
function qb({ root: r, ...n }) {
  const a = r || document;
  Pl.has(a) || Pl.set(a, {});
  const s = Pl.get(a), d = JSON.stringify(n);
  return s[d] || (s[d] = new IntersectionObserver(Xb, { root: r, ...n })), s[d];
}
function Qb(r, n, a) {
  const s = qb(n);
  return Jl.set(r, a), s.observe(r), () => {
    Jl.delete(r), s.unobserve(r);
  };
}
const Zb = {
  some: 0,
  all: 1
};
class Jb extends Cr {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var m;
    (m = this.stopObserver) == null || m.call(this);
    const { viewport: n = {} } = this.node.getProps(), { root: a, margin: s, amount: d = "some", once: p } = n, u = {
      root: a ? a.current : void 0,
      rootMargin: s,
      threshold: typeof d == "number" ? d : Zb[d]
    }, f = (v) => {
      const { isIntersecting: y } = v;
      if (this.isInView === y || (this.isInView = y, p && !y && this.hasEnteredView))
        return;
      y && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", y);
      const { onViewportEnter: w, onViewportLeave: x } = this.node.getProps(), C = y ? w : x;
      C && C(v);
    };
    this.stopObserver = Qb(this.node.current, u, f);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: n, prevProps: a } = this.node;
    ["amount", "margin", "root"].some(e1(n, a)) && this.startObserver();
  }
  unmount() {
    var n;
    (n = this.stopObserver) == null || n.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function e1({ viewport: r = {} }, { viewport: n = {} } = {}) {
  return (a) => r[a] !== n[a];
}
const t1 = {
  inView: {
    Feature: Jb
  },
  tap: {
    Feature: Gb
  },
  focus: {
    Feature: Kb
  },
  hover: {
    Feature: Hb
  }
}, r1 = {
  layout: {
    ProjectionNode: Nm,
    MeasureLayout: Gm
  }
}, n1 = {
  ...Tb,
  ...t1,
  ...Wb,
  ...r1
}, Je = /* @__PURE__ */ bb(n1, _b);
function Dd() {
  !Md.current && um();
  const [r] = N.useState(ai.current);
  return r;
}
const o1 = {
  some: 0,
  all: 1
};
function a1(r, n, { root: a, margin: s, amount: d = "some" } = {}) {
  const p = Sd(r), u = /* @__PURE__ */ new WeakMap(), f = (v) => {
    v.forEach((y) => {
      const w = u.get(y.target);
      if (y.isIntersecting !== !!w)
        if (y.isIntersecting) {
          const x = n(y.target, y);
          typeof x == "function" ? u.set(y.target, x) : m.unobserve(y.target);
        } else typeof w == "function" && (w(y), u.delete(y.target));
    });
  }, m = new IntersectionObserver(f, {
    root: a,
    rootMargin: s,
    threshold: typeof d == "number" ? d : o1[d]
  });
  return p.forEach((v) => m.observe(v)), () => m.disconnect();
}
function sh(r, { root: n, margin: a, amount: s, once: d = !1, initial: p = !1 } = {}) {
  const [u, f] = N.useState(p);
  return N.useEffect(() => {
    if (!r.current || d && u)
      return;
    const m = () => (f(!0), d ? void 0 : () => f(!1)), v = {
      root: n && n.current || void 0,
      margin: a,
      amount: s
    };
    return a1(r.current, m, v);
  }, [n, r, a, d, s]), u;
}
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i1 = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ym = (...r) => r.filter((n, a, s) => !!n && n.trim() !== "" && s.indexOf(n) === a).join(" ").trim();
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var s1 = {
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
const l1 = N.forwardRef(
  ({
    color: r = "currentColor",
    size: n = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: s,
    className: d = "",
    children: p,
    iconNode: u,
    ...f
  }, m) => N.createElement(
    "svg",
    {
      ref: m,
      ...s1,
      width: n,
      height: n,
      stroke: r,
      strokeWidth: s ? Number(a) * 24 / Number(n) : a,
      className: Ym("lucide", d),
      ...f
    },
    [
      ...u.map(([v, y]) => N.createElement(v, y)),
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
const xe = (r, n) => {
  const a = N.forwardRef(
    ({ className: s, ...d }, p) => N.createElement(l1, {
      ref: p,
      iconNode: n,
      className: Ym(`lucide-${i1(r)}`, s),
      ...d
    })
  );
  return a.displayName = `${r}`, a;
};
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d1 = xe("Activity", [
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
const c1 = xe("ArrowDownToLine", [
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
const u1 = xe("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = xe("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vd = xe("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f1 = xe("Asterisk", [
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
const h1 = xe("BookOpen", [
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
const ed = xe("CalendarDays", [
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
const bn = xe("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Id = xe("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m1 = xe("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g1 = xe("Clock3", [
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
const Xm = xe("FileText", [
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
const y1 = xe("HeartPulse", [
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
const w1 = xe("LayoutDashboard", [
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
const x1 = xe("Maximize2", [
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
const qm = xe("Pause", [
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
const Qm = xe("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b1 = xe("Plus", [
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
const rd = xe("Wallet", [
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
function jl(r, n, a, s = !1) {
  const d = P1.map((u, f) => ({
    ...u,
    value: r[f],
    x: 12 + f * 116,
    y: 232 - (r[f] - n) / (a - n) * 208
  })), p = d.reduce((u, f, m) => {
    if (m === 0) return `M${f.x} ${f.y}`;
    const v = d[m - 1];
    if (s) return `${u} H${(v.x + f.x) / 2} V${f.y} H${f.x}`;
    const y = (v.x + f.x) / 2;
    return `${u} C${y} ${v.y} ${y} ${f.y} ${f.x} ${f.y}`;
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
    format: (r) => `${r}/10`,
    ...jl([3, 7, 4, 8, 5, 6, 4], 0, 10)
  },
  asthma: {
    name: "Asthma",
    title: "Peak flow · L/min",
    metric: "Peak flow",
    included: { heading: "Asthma", text: "Peak flow, inhaler use and triggers" },
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (r) => `${r} L/min`,
    ...jl([360, 390, 350, 420, 400, 440, 410], 200, 600)
  },
  epilepsy: {
    name: "Epilepsy",
    title: "Seizure entries · per day",
    metric: "Seizures recorded",
    included: { heading: "Seizures", text: "Type, duration and recovery" },
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (r) => `${r} ${r === 1 ? "seizure" : "seizures"}`,
    ...jl([0, 1, 0, 2, 1, 0, 1], 0, 4, !0)
  }
}, M1 = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" }, nd = [0.42, 0, 0.58, 1], lh = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 }
}, Jt = {
  hidden: { opacity: 0 },
  visible: (r) => ({
    opacity: 1,
    transition: { delay: Math.max(0, r), duration: r < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }
  })
}, z1 = {
  hidden: { opacity: 0 },
  visible: (r) => ({
    opacity: 1,
    transition: { delay: r ? 0 : 0.55, duration: r ? 0 : 0.95, ease: nd }
  })
};
function R1({ onPreview: r }) {
  const [n, a] = N.useState("pain"), [s, d] = N.useState(!0), [p, u] = N.useState(null), [f, m] = N.useState(null), v = N.useRef(null), y = sh(v, { once: !0, amount: 0.4 }), w = sh(v, { amount: 0.25 }), x = Dd(), [C, P] = N.useState(() => !x), [z, M] = N.useState(!1), [D, K] = N.useState(!1), [U, $] = N.useState(() => document.visibilityState === "visible");
  N.useEffect(() => {
    const ce = () => $(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", ce), () => document.removeEventListener("visibilitychange", ce);
  }, []), N.useEffect(() => {
    if (!C || !w || !U || z || D) return;
    const ce = window.setTimeout(() => {
      u(null), m(null), a((be) => M1[be]);
    }, 7e3);
    return () => window.clearTimeout(ce);
  }, [n, C, w, U, z, D]);
  function X(ce) {
    u(null), m(null), a(ce);
  }
  const oe = y || x ? "visible" : "hidden", J = {
    pathLength: { delay: x ? 0 : 0.08, duration: x ? 0 : 1.8, ease: nd },
    opacity: { duration: x ? 0 : 0.42, ease: nd }
  }, V = N.useId().replace(/:/g, ""), G = j1[n], B = G.points, ue = G.path, se = p ?? f, pe = se ? B[se] : null, ae = pe ?? B.sat, Pe = `${ae.day} · ${G.metric}: ${G.format(ae.value)}`;
  return /* @__PURE__ */ g.jsxs(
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
        /* @__PURE__ */ g.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute left-ds-xl right-ds-xl top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" }),
        /* @__PURE__ */ g.jsxs("div", { className: "grid items-center gap-ds-lg p-ds-md sm:gap-ds-lg sm:p-ds-lg md:p-ds-lg lg:grid-cols-[1fr_1.1fr] lg:gap-ds-xl lg:px-ds-xl lg:py-ds-lg", children: [
          /* @__PURE__ */ g.jsxs("div", { className: "@container min-w-0", children: [
            /* @__PURE__ */ g.jsxs("p", { className: "type-caption mb-ds-md flex items-center gap-ds-sm text-secondary-foreground/70 sm:mb-ds-lg", children: [
              /* @__PURE__ */ g.jsx(d1, { "aria-hidden": "true", className: "size-4 shrink-0 text-primary" }),
              "CONDITION BY CONDITION. DAY BY DAY."
            ] }),
            /* @__PURE__ */ g.jsxs("h3", { id: `${V}-heading`, className: "type-heading text-secondary-foreground max-sm:text-[length:calc(var(--text-heading)*8/11)] sm:whitespace-nowrap sm:text-[length:min(var(--text-heading),7cqi)]", children: [
              "Track each condition ",
              /* @__PURE__ */ g.jsx("span", { className: "text-primary", children: "in detail." })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { role: "group", "aria-label": "Choose a condition to explore", className: "mt-ds-lg grid w-full max-w-full grid-cols-3 gap-ds-xs rounded-lg border border-secondary-foreground/20 bg-secondary/50 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_4%,transparent),transparent)] p-ds-xs shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_50%,transparent),0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_6%,transparent)] sm:mt-ds-lg sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ g.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": n === "pain",
                  onClick: () => X("pain"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Pain & CRPS"
                }
              ),
              /* @__PURE__ */ g.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": n === "asthma",
                  onClick: () => X("asthma"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Asthma"
                }
              ),
              /* @__PURE__ */ g.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": n === "epilepsy",
                  onClick: () => X("epilepsy"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Epilepsy"
                }
              )
            ] }),
            /* @__PURE__ */ g.jsx("div", { id: `${V}-included`, hidden: !s, className: "mt-ds-md min-h-[3.25rem]", children: /* @__PURE__ */ g.jsx(qx, { mode: "wait", initial: !1, children: /* @__PURE__ */ g.jsxs(
              Je.div,
              {
                "aria-live": "polite",
                initial: x ? !1 : { opacity: 0, y: 6 },
                animate: { opacity: 1, y: 0 },
                exit: x ? { opacity: 0 } : { opacity: 0, y: -6 },
                transition: { duration: x ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
                className: "flex items-start gap-ds-sm",
                children: [
                  /* @__PURE__ */ g.jsx("span", { className: "mt-px flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true", className: "size-4" }) }),
                  /* @__PURE__ */ g.jsxs("div", { children: [
                    /* @__PURE__ */ g.jsx("p", { className: "type-label text-secondary-foreground", children: G.included.heading }),
                    /* @__PURE__ */ g.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: G.included.text })
                  ] })
                ]
              },
              n
            ) }) }),
            /* @__PURE__ */ g.jsxs("div", { className: "mt-ds-lg flex flex-col items-stretch gap-ds-sm sm:mt-ds-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ g.jsxs("button", { type: "button", onClick: r, className: "group/preview ds-button ds-button-primary min-h-11 w-full gap-ds-sm whitespace-normal border-primary bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_30%,transparent),transparent_75%)] px-ds-md py-ds-md shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-lg)_color-mix(in_srgb,var(--primary)_16%,transparent)] transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out sm:w-auto sm:gap-ds-md sm:whitespace-nowrap sm:px-ds-lg hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_70%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_22%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: [
                "Explore symptom tracking ",
                /* @__PURE__ */ g.jsxs("span", { "aria-hidden": "true", className: "relative flex size-4 shrink-0 items-center justify-center", children: [
                  /* @__PURE__ */ g.jsx("span", { className: "pointer-events-none absolute -inset-ds-sm rounded-full border border-primary-foreground/25 bg-primary-foreground/12 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_35%,transparent)] transition-colors duration-300 group-hover/preview:border-primary-foreground/40 group-hover/preview:bg-primary-foreground/20 group-focus-visible/preview:border-primary-foreground/40 group-focus-visible/preview:bg-primary-foreground/20 motion-reduce:transition-none" }),
                  /* @__PURE__ */ g.jsx(Vd, { className: "relative size-4 transition-transform duration-300 ease-out group-hover/preview:-translate-y-px group-hover/preview:translate-x-px group-focus-visible/preview:-translate-y-px group-focus-visible/preview:translate-x-px motion-reduce:transform-none motion-reduce:translate-none motion-reduce:transition-none", strokeWidth: 2.25 })
                ] })
              ] }),
              /* @__PURE__ */ g.jsxs(
                "button",
                {
                  type: "button",
                  "aria-expanded": s,
                  "aria-controls": `${V}-included`,
                  onClick: () => d(!s),
                  className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary",
                  children: [
                    "What’s included",
                    /* @__PURE__ */ g.jsx(Id, { "aria-hidden": "true", "data-expanded": s, className: "size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs("figure", { ref: v, className: "relative min-w-0 rounded-lg border border-secondary-foreground/10 bg-secondary/35 p-ds-md md:p-ds-lg", children: [
            /* @__PURE__ */ g.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm", children: [
              /* @__PURE__ */ g.jsxs("p", { className: "type-label flex items-center gap-ds-sm text-secondary-foreground", children: [
                /* @__PURE__ */ g.jsx("span", { "aria-hidden": "true", className: "size-2 rounded-full bg-primary" }),
                /* @__PURE__ */ g.jsx("span", { children: G.title })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-ds-xs", children: [
                /* @__PURE__ */ g.jsx("span", { className: "type-caption rounded-full border border-secondary-foreground/15 px-ds-sm py-ds-xs text-secondary-foreground/65", children: "Example data" }),
                /* @__PURE__ */ g.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => P((ce) => !ce),
                    "aria-label": C ? "Pause automatic condition cycling" : "Start automatic condition cycling",
                    title: C ? "Pause cycling · pauses while exploring" : "Start cycling",
                    className: "ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary",
                    children: C ? /* @__PURE__ */ g.jsx(qm, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ g.jsx(Qm, { "aria-hidden": "true", className: "size-4" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { className: "relative mt-ds-md max-sm:pt-ds-md", children: [
              /* @__PURE__ */ g.jsxs("div", { className: "relative", onKeyDown: (ce) => {
                ce.key === "Escape" && (u(null), m(null));
              }, children: [
                /* @__PURE__ */ g.jsxs(Je.svg, { initial: x ? !1 : "hidden", animate: oe, viewBox: "0 0 720 250", role: "img", "aria-labelledby": `${V}-chart-title ${V}-chart-desc`, className: "block h-auto w-full overflow-visible", children: [
                  /* @__PURE__ */ g.jsx("title", { id: `${V}-chart-title`, children: `${G.name}: example entries from Monday to Sunday` }),
                  /* @__PURE__ */ g.jsx("desc", { id: `${V}-chart-desc`, children: `${G.description} These are example data, not medical advice or predicted outcomes.` }),
                  /* @__PURE__ */ g.jsxs("defs", { children: [
                    /* @__PURE__ */ g.jsxs("linearGradient", { id: `${V}-area`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                      /* @__PURE__ */ g.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.18" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "65%", stopColor: "var(--primary)", stopOpacity: "0.05" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ g.jsxs("linearGradient", { id: `${V}-grid`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ g.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "12%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "88%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ g.jsxs("linearGradient", { id: `${V}-vertical-grid`, x1: "0", y1: "24", x2: "0", y2: "232", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ g.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "45%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.04" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ g.jsxs("linearGradient", { id: `${V}-line`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ g.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.65" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "48%", stopColor: "var(--primary)", stopOpacity: "0.9" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "84%", stopColor: "var(--primary)" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.85" })
                    ] }),
                    /* @__PURE__ */ g.jsxs("linearGradient", { id: `${V}-guide`, x1: "0", y1: ae.y, x2: "0", y2: "250", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ g.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.03" })
                    ] }),
                    /* @__PURE__ */ g.jsxs("radialGradient", { id: `${V}-point-halo`, children: [
                      /* @__PURE__ */ g.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.25" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "55%", stopColor: "var(--primary)", stopOpacity: "0.1" }),
                      /* @__PURE__ */ g.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ g.jsx("filter", { id: `${V}-line-glow`, x: "-10%", y: "-25%", width: "120%", height: "150%", colorInterpolationFilters: "sRGB", children: /* @__PURE__ */ g.jsx("feGaussianBlur", { stdDeviation: "3.5" }) })
                  ] }),
                  /* @__PURE__ */ g.jsx("g", { stroke: `url(#${V}-grid)`, strokeWidth: "1", fill: "none", children: /* @__PURE__ */ g.jsx("path", { d: "M12 48H708 M12 116H708 M12 184H708" }) }),
                  /* @__PURE__ */ g.jsx("path", { d: "M128 24V232 M244 24V232 M360 24V232 M476 24V232 M592 24V232", stroke: `url(#${V}-vertical-grid)`, strokeWidth: "1", fill: "none" }),
                  /* @__PURE__ */ g.jsx(Je.path, { variants: z1, custom: !!x, d: `${ue} L708 232 L12 232Z`, fill: `url(#${V}-area)` }),
                  /* @__PURE__ */ g.jsx(Je.path, { variants: Jt, custom: x ? -1 : 1.4, d: `M${ae.x} ${ae.y}V250`, stroke: `url(#${V}-guide)`, strokeWidth: "1" }),
                  /* @__PURE__ */ g.jsx(Je.path, { variants: lh, transition: J, d: ue, fill: "none", stroke: "var(--primary)", strokeOpacity: "0.28", strokeWidth: "7", strokeLinecap: "round", filter: `url(#${V}-line-glow)` }),
                  /* @__PURE__ */ g.jsx(Je.path, { variants: lh, transition: J, d: ue, fill: "none", stroke: `url(#${V}-line)`, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }),
                  /* @__PURE__ */ g.jsxs("g", { fill: "var(--secondary)", stroke: "var(--primary)", strokeWidth: "2", strokeOpacity: "0.8", children: [
                    /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.08, cx: "12", cy: B.mon.y, r: "4" }),
                    /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.52, cx: "128", cy: B.tue.y, r: "4" }),
                    /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.78, cx: "244", cy: B.wed.y, r: "4" }),
                    /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.98, cx: "360", cy: B.thu.y, r: "4" }),
                    /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 1.18, cx: "476", cy: B.fri.y, r: "4" }),
                    /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 1.4, cx: "592", cy: B.sat.y, r: "4" }),
                    /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 1.82, cx: "708", cy: B.sun.y, r: "4" })
                  ] }),
                  /* @__PURE__ */ g.jsxs(Je.g, { variants: Jt, custom: x ? -1 : 1.4, children: [
                    /* @__PURE__ */ g.jsx("circle", { cx: ae.x, cy: ae.y, r: "30", fill: `url(#${V}-point-halo)` }),
                    /* @__PURE__ */ g.jsx("circle", { cx: ae.x, cy: ae.y, r: "14", fill: "var(--primary)", fillOpacity: "0.05", stroke: "var(--primary)", strokeOpacity: "0.3", strokeWidth: "1" }),
                    /* @__PURE__ */ g.jsx("circle", { cx: ae.x, cy: ae.y, r: "7", fill: "var(--primary)", stroke: "var(--secondary)", strokeWidth: "3" }),
                    /* @__PURE__ */ g.jsx("circle", { cx: ae.x, cy: ae.y, r: "2", fill: "var(--secondary-foreground)", fillOpacity: "0.9" })
                  ] })
                ] }, n),
                /* @__PURE__ */ g.jsxs("div", { role: "group", "aria-label": `${G.name}: explore example entries`, className: "pointer-events-none absolute inset-0", children: [
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Monday, ${G.metric}: ${G.format(B.mon.value)}, example entry`,
                      "aria-describedby": se === "mon" ? `${V}-point-tooltip` : void 0,
                      "data-active": se === "mon",
                      onPointerEnter: () => u("mon"),
                      onPointerLeave: () => u(null),
                      onFocus: () => m("mon"),
                      onBlur: () => m(null),
                      onClick: () => m("mon"),
                      style: { left: `${B.mon.x / 720 * 100}%`, top: `${B.mon.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Tuesday, ${G.metric}: ${G.format(B.tue.value)}, example entry`,
                      "aria-describedby": se === "tue" ? `${V}-point-tooltip` : void 0,
                      "data-active": se === "tue",
                      onPointerEnter: () => u("tue"),
                      onPointerLeave: () => u(null),
                      onFocus: () => m("tue"),
                      onBlur: () => m(null),
                      onClick: () => m("tue"),
                      style: { left: `${B.tue.x / 720 * 100}%`, top: `${B.tue.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Wednesday, ${G.metric}: ${G.format(B.wed.value)}, example entry`,
                      "aria-describedby": se === "wed" ? `${V}-point-tooltip` : void 0,
                      "data-active": se === "wed",
                      onPointerEnter: () => u("wed"),
                      onPointerLeave: () => u(null),
                      onFocus: () => m("wed"),
                      onBlur: () => m(null),
                      onClick: () => m("wed"),
                      style: { left: `${B.wed.x / 720 * 100}%`, top: `${B.wed.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Thursday, ${G.metric}: ${G.format(B.thu.value)}, example entry`,
                      "aria-describedby": se === "thu" ? `${V}-point-tooltip` : void 0,
                      "data-active": se === "thu",
                      onPointerEnter: () => u("thu"),
                      onPointerLeave: () => u(null),
                      onFocus: () => m("thu"),
                      onBlur: () => m(null),
                      onClick: () => m("thu"),
                      style: { left: `${B.thu.x / 720 * 100}%`, top: `${B.thu.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Friday, ${G.metric}: ${G.format(B.fri.value)}, example entry`,
                      "aria-describedby": se === "fri" ? `${V}-point-tooltip` : void 0,
                      "data-active": se === "fri",
                      onPointerEnter: () => u("fri"),
                      onPointerLeave: () => u(null),
                      onFocus: () => m("fri"),
                      onBlur: () => m(null),
                      onClick: () => m("fri"),
                      style: { left: `${B.fri.x / 720 * 100}%`, top: `${B.fri.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Saturday, ${G.metric}: ${G.format(B.sat.value)}, example entry`,
                      "aria-describedby": se === "sat" ? `${V}-point-tooltip` : void 0,
                      "data-active": se === "sat",
                      onPointerEnter: () => u("sat"),
                      onPointerLeave: () => u(null),
                      onFocus: () => m("sat"),
                      onBlur: () => m(null),
                      onClick: () => m("sat"),
                      style: { left: `${B.sat.x / 720 * 100}%`, top: `${B.sat.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Sunday, ${G.metric}: ${G.format(B.sun.value)}, example entry`,
                      "aria-describedby": se === "sun" ? `${V}-point-tooltip` : void 0,
                      "data-active": se === "sun",
                      onPointerEnter: () => u("sun"),
                      onPointerLeave: () => u(null),
                      onFocus: () => m("sun"),
                      onBlur: () => m(null),
                      onClick: () => m("sun"),
                      style: { left: `${B.sun.x / 720 * 100}%`, top: `${B.sun.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  )
                ] }),
                /* @__PURE__ */ g.jsxs(
                  "div",
                  {
                    id: `${V}-point-tooltip`,
                    role: "tooltip",
                    "aria-hidden": !pe,
                    "data-open": !!pe,
                    style: { left: `clamp(var(--ds-space-3xl), ${((pe == null ? void 0 : pe.x) ?? 360) / 720 * 100}%, calc(100% - var(--ds-space-3xl)))`, top: `${((pe == null ? void 0 : pe.y) ?? 125) / 250 * 100}%` },
                    className: "pointer-events-none absolute z-10 -mt-ds-lg w-max -translate-x-1/2 -translate-y-full rounded-md border border-primary/25 bg-secondary px-ds-md py-ds-sm opacity-0 shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_40%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_8%,transparent)] transition-opacity duration-150 data-[open=true]:opacity-100 motion-reduce:transition-none",
                    children: [
                      /* @__PURE__ */ g.jsx("p", { className: "type-label text-primary", children: (pe == null ? void 0 : pe.day) ?? "Monday" }),
                      /* @__PURE__ */ g.jsx("p", { className: "type-caption text-secondary-foreground/70", children: pe ? `${G.metric}: ${G.format(pe.value)}` : "Example entry" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsxs("div", { "aria-hidden": "true", className: "flex justify-between px-ds-xs", children: [
                /* @__PURE__ */ g.jsx("span", { "data-active": ae.key === "mon", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Mon" }),
                /* @__PURE__ */ g.jsx("span", { "data-active": ae.key === "tue", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Tue" }),
                /* @__PURE__ */ g.jsx("span", { "data-active": ae.key === "wed", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Wed" }),
                /* @__PURE__ */ g.jsx("span", { "data-active": ae.key === "thu", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Thu" }),
                /* @__PURE__ */ g.jsx("span", { "data-active": ae.key === "fri", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Fri" }),
                /* @__PURE__ */ g.jsx("span", { "data-active": ae.key === "sat", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sat" }),
                /* @__PURE__ */ g.jsx("span", { "data-active": ae.key === "sun", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sun" })
              ] })
            ] }),
            /* @__PURE__ */ g.jsxs("figcaption", { className: "mt-ds-md flex flex-col justify-between gap-ds-sm border-t border-secondary-foreground/10 pt-ds-md sm:mt-ds-lg sm:flex-row sm:items-center sm:gap-ds-md", children: [
              /* @__PURE__ */ g.jsxs("div", { "aria-live": "polite", "aria-atomic": "true", children: [
                /* @__PURE__ */ g.jsx("p", { className: "type-label text-secondary-foreground", children: G.name }),
                /* @__PURE__ */ g.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: Pe })
              ] }),
              /* @__PURE__ */ g.jsxs("p", { className: "type-caption flex shrink-0 items-center gap-ds-sm text-primary", children: [
                /* @__PURE__ */ g.jsx(f1, { "aria-hidden": "true", className: "size-5" }),
                "Every entry adds context"
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
const A1 = {
  hidden: { opacity: 0, y: "var(--ds-space-lg)" },
  visible: { opacity: 1, y: 0 }
}, N1 = {
  hidden: { opacity: 0, y: "var(--ds-space-sm)" },
  visible: { opacity: 1, y: 0 }
};
function Zm() {
  const r = Dd(), [n, a] = N.useState(
    () => typeof window < "u" && window.matchMedia("(max-width: 639px)").matches
  );
  return N.useEffect(() => {
    const s = window.matchMedia("(max-width: 639px)"), d = () => a(s.matches);
    return d(), s.addEventListener("change", d), () => s.removeEventListener("change", d);
  }, []), {
    variants: n ? N1 : A1,
    initial: r ? !1 : "hidden",
    animate: r ? "visible" : void 0,
    whileInView: "visible",
    viewport: { once: !0, amount: 0.06 },
    transition: {
      duration: r ? 0 : n ? 0.48 : 0.72,
      ease: [0.16, 1, 0.3, 1]
    }
  };
}
function L1(r) {
  const n = r === "week" ? "12-18 August 2026" : "1-30 August 2026", a = (v) => v.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"), s = (v, y, w, x = 11) => `BT /F1 ${x} Tf ${y} ${w} Td (${a(v)}) Tj ET`, d = [
    s("WELLNEST / HEALTH SUMMARY", 48, 782, 12),
    s("Your health story, ready to share.", 48, 733, 24),
    s("EXAMPLE DATA ONLY - Not a medical record or medical advice.", 48, 704, 10),
    "0.8 G 48 684 m 547 684 l S 0 G",
    s(`Report period: ${n}`, 48, 654, 12),
    s("Illustrative symptom record", 48, 610, 16),
    s("Sample entries use a self-reported scale from 0 to 10.", 48, 586),
    s("Date                 Symptom level       Example note", 48, 551),
    s("12 August            6 / 10              Morning check-in", 48, 526),
    s("14 August            4 / 10              Added a sleep note", 48, 501),
    s("16 August            7 / 10              Noted an afternoon flare", 48, 476),
    s("18 August            5 / 10              Prepared appointment questions", 48, 451),
    s("Medication and everyday-care notes", 48, 399, 16),
    s("Example: Daily medication recorded as prescribed.", 48, 373),
    s("Example: GP review on 20 August at 10:30 am.", 48, 349),
    s("Questions for the next appointment", 48, 297, 16),
    s("- Which changes would be useful to keep recording?", 48, 270),
    s("- What should I bring to the next review?", 48, 246),
    "0.8 G 48 100 m 547 100 l S 0 G",
    s("This sample demonstrates a dated, printable summary. No personal data is included.", 48, 78, 9),
    s("WellNest / Illustrative report / Page 1 of 1", 48, 59, 9)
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
  p.forEach((v, y) => {
    f.push(u.length), u += `${y + 1} 0 obj
${v}
endobj
`;
  });
  const m = u.length;
  return u += `xref
0 ${p.length + 1}
0000000000 65535 f 
`, f.slice(1).forEach((v) => {
    u += `${String(v).padStart(10, "0")} 00000 n 
`;
  }), u += `trailer
<< /Size ${p.length + 1} /Root 1 0 R >>
startxref
${m}
%%EOF`, new Blob([u], { type: "application/pdf" });
}
function Jm({ kind: r }) {
  const n = r === "report", a = n ? "#25855e" : "#e0ff95";
  return /* @__PURE__ */ g.jsxs("svg", { "aria-hidden": "true", className: "card-art", viewBox: "0 0 212 150", fill: "none", children: [
    /* @__PURE__ */ g.jsxs("defs", { children: [
      /* @__PURE__ */ g.jsxs("linearGradient", { id: r + "-paper", x2: ".4", y2: "1", children: [
        /* @__PURE__ */ g.jsx("stop", { stopColor: "#fff" }),
        /* @__PURE__ */ g.jsx("stop", { offset: "1", stopColor: "#e3f4e6" })
      ] }),
      /* @__PURE__ */ g.jsxs("linearGradient", { id: r + "-lime", x2: ".7", y2: "1", children: [
        /* @__PURE__ */ g.jsx("stop", { stopColor: "#eeffbc" }),
        /* @__PURE__ */ g.jsx("stop", { offset: "1", stopColor: "#b4ec66" })
      ] })
    ] }),
    /* @__PURE__ */ g.jsxs("g", { stroke: a, opacity: ".2", transform: "rotate(-22 110 78)", children: [
      /* @__PURE__ */ g.jsx("ellipse", { cx: "110", cy: "78", rx: "112", ry: "51" }),
      /* @__PURE__ */ g.jsx("ellipse", { cx: "110", cy: "78", rx: "129", ry: "66" }),
      /* @__PURE__ */ g.jsx("ellipse", { cx: "110", cy: "78", rx: "147", ry: "81" })
    ] }),
    /* @__PURE__ */ g.jsx("path", { fill: a, d: "M28 32q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M177 12q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M35 114q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7" }),
    n ? /* @__PURE__ */ g.jsxs("g", { className: "paper-shadow", children: [
      /* @__PURE__ */ g.jsx("rect", { x: "56", y: "22", width: "91", height: "113", rx: "11", fill: "#57aa83", transform: "rotate(-14 101 78)" }),
      /* @__PURE__ */ g.jsx("rect", { x: "65", y: "20", width: "91", height: "114", rx: "10", fill: "url(#report-lime)", transform: "rotate(-4 110 77)" }),
      /* @__PURE__ */ g.jsxs("g", { transform: "rotate(10 118 76)", children: [
        /* @__PURE__ */ g.jsx("rect", { x: "73", y: "13", width: "90", height: "117", rx: "10", fill: "#b5d7c4" }),
        /* @__PURE__ */ g.jsx("rect", { x: "73", y: "10", width: "90", height: "117", rx: "10", fill: "url(#report-paper)", stroke: "#fff", strokeWidth: "2" }),
        /* @__PURE__ */ g.jsx("path", { d: "M89 29h12m-6-6v12", stroke: "#218361", strokeWidth: "5", strokeLinecap: "round" }),
        /* @__PURE__ */ g.jsx("path", { d: "M112 27h35", stroke: "#225b49", strokeWidth: "5", strokeLinecap: "round" }),
        /* @__PURE__ */ g.jsx("path", { d: "M112 36h23M88 94h58m-58 10h38", stroke: "#afcfc0", strokeWidth: "4", strokeLinecap: "round" }),
        /* @__PURE__ */ g.jsx("path", { d: "M87 71l14-9 11 6 19-20 15 9v24H87Z", fill: "#c6f18d" }),
        /* @__PURE__ */ g.jsx("path", { d: "M87 71l14-9 11 6 19-20 15 9", stroke: "#1b8566", strokeWidth: "3.5", strokeLinejoin: "round", strokeLinecap: "round" })
      ] }),
      /* @__PURE__ */ g.jsx("circle", { cx: "158", cy: "109", r: "25", fill: "#15523f", stroke: "#f3ffe8", strokeWidth: "3" }),
      /* @__PURE__ */ g.jsx("path", { d: "M147 109l7 7 15-16", stroke: "#dfff94", strokeWidth: "5", strokeLinecap: "round", strokeLinejoin: "round" })
    ] }) : /* @__PURE__ */ g.jsxs("g", { className: "paper-shadow", children: [
      /* @__PURE__ */ g.jsxs("g", { transform: "rotate(-9 107 79)", children: [
        /* @__PURE__ */ g.jsx("rect", { x: "47", y: "35", width: "119", height: "95", rx: "14", fill: "#8cbaa8" }),
        /* @__PURE__ */ g.jsx("rect", { x: "47", y: "31", width: "119", height: "95", rx: "14", fill: "#c1dfd2" }),
        /* @__PURE__ */ g.jsx("rect", { x: "47", y: "26", width: "119", height: "95", rx: "14", fill: "url(#calendar-paper)" }),
        /* @__PURE__ */ g.jsx("path", { d: "M47 55V39q0-14 14-14h91q14 0 14 14v16Z", fill: "url(#calendar-lime)" }),
        [72, 141].map((s) => /* @__PURE__ */ g.jsxs("g", { children: [
          /* @__PURE__ */ g.jsx("circle", { cx: s, cy: "39", r: "7", fill: "#4c896a" }),
          /* @__PURE__ */ g.jsx("path", { d: `M${s} 38V17`, stroke: "#fff", strokeWidth: "7", strokeLinecap: "round" })
        ] }, s)),
        Array.from({ length: 15 }, (s, d) => /* @__PURE__ */ g.jsx("rect", { x: 62 + d % 5 * 19, y: 65 + Math.floor(d / 5) * 17, width: "11", height: "9", rx: "3", fill: "#b9d6ca" }, d)),
        /* @__PURE__ */ g.jsx("circle", { cx: "86", cy: "87", r: "12", fill: "#186149" }),
        /* @__PURE__ */ g.jsx("path", { d: "M81 87l3 3 7-7", stroke: "#dcfa97", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round" })
      ] }),
      /* @__PURE__ */ g.jsxs("g", { transform: "rotate(-42 152 108)", children: [
        /* @__PURE__ */ g.jsx("rect", { x: "116", y: "94", width: "73", height: "33", rx: "16.5", fill: "#78b995" }),
        /* @__PURE__ */ g.jsx("rect", { x: "116", y: "90", width: "73", height: "33", rx: "16.5", fill: "url(#calendar-lime)" }),
        /* @__PURE__ */ g.jsx("path", { d: "M153 90h19.5a16.5 16.5 0 0 1 0 33H153Z", fill: "#2ca57a" }),
        /* @__PURE__ */ g.jsx("path", { d: "M126 101q3-5 10-5h29", stroke: "#fff", strokeWidth: "4", strokeLinecap: "round", opacity: ".65" })
      ] })
    ] })
  ] });
}
const D1 = {
  week: [6, 6.5, 4, 5, 7, 4.5, 5],
  month: [3, 3.5, 5, 4, 4.5, 6, 4.5, 4, 5, 5.5, 5, 6, 6.5, 4, 5, 7, 4.5, 5, 4, 3, 3.5, 4, 6, 5.5, 4.5, 4, 5, 4, 3, 4]
};
function V1({ range: r }) {
  const n = r === "week", a = D1[r], s = (m) => 100 * m / (a.length - 1), d = (m) => 100 - m * 10, p = a.indexOf(Math.max(...a)), u = n ? [12, 13, 14, 15, 16, 17, 18] : [1, 6, 11, 16, 21, 26, 30], f = a.reduce((m, v, y) => {
    if (!y) return `M0 ${d(v)}`;
    const w = (s(y) + s(y - 1)) / 2;
    return m + ` C${w} ${d(a[y - 1])} ${w} ${d(v)} ${s(y)} ${d(v)}`;
  }, "");
  return /* @__PURE__ */ g.jsxs("div", { className: "trend", role: "img", "aria-label": `Example symptom levels from ${u[0]} to ${u[6]} August. Highest level 7 out of 10 on 16 August.`, children: [
    /* @__PURE__ */ g.jsxs("div", { className: "plot", children: [
      /* @__PURE__ */ g.jsxs("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: [
        /* @__PURE__ */ g.jsx("defs", { children: /* @__PURE__ */ g.jsxs("linearGradient", { id: "records-chart-fill", x2: "0", y2: "1", children: [
          /* @__PURE__ */ g.jsx("stop", { stopColor: "#42c68c", stopOpacity: ".55" }),
          /* @__PURE__ */ g.jsx("stop", { offset: "1", stopColor: "#d4ff95", stopOpacity: ".12" })
        ] }) }),
        /* @__PURE__ */ g.jsx("path", { d: "M0 15H100M0 40H100M0 65H100M0 90H100", stroke: "#d9e7df", strokeDasharray: "4 4", vectorEffect: "non-scaling-stroke" }),
        /* @__PURE__ */ g.jsx("path", { d: f + " V100 H0Z", fill: "url(#records-chart-fill)" }),
        /* @__PURE__ */ g.jsx("path", { d: f, fill: "none", stroke: "#10835e", strokeWidth: "3.5", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" })
      ] }),
      a.map((m, v) => (n || v === p) && /* @__PURE__ */ g.jsx("span", { className: v === p ? "point peak" : "point", style: { left: s(v) + "%", top: d(m) + "%" }, children: v === p && /* @__PURE__ */ g.jsxs("b", { children: [
        m,
        "/10"
      ] }) }, v))
    ] }),
    /* @__PURE__ */ g.jsx("div", { className: "dates", children: u.map((m) => /* @__PURE__ */ g.jsx("span", { style: { left: s(m - u[0]) + "%" }, children: m }, m)) })
  ] });
}
function I1() {
  const r = Zm(), [n, a] = N.useState("week"), [s, d] = N.useState("");
  return N.useEffect(() => {
    const p = URL.createObjectURL(L1(n));
    return d(p), () => URL.revokeObjectURL(p);
  }, [n]), /* @__PURE__ */ g.jsxs(Je.article, { ...r, "aria-labelledby": "records-card-title", className: "records-care-card report", children: [
    /* @__PURE__ */ g.jsxs("header", { children: [
      /* @__PURE__ */ g.jsx(Jm, { kind: "report" }),
      /* @__PURE__ */ g.jsxs("h3", { id: "records-card-title", children: [
        "Your records,",
        /* @__PURE__ */ g.jsx("br", {}),
        /* @__PURE__ */ g.jsx("span", { children: "ready to share." })
      ] }),
      /* @__PURE__ */ g.jsx("ul", { "aria-label": "Report features", children: ["Dated PDFs", "Print or share", "Doctor-ready"].map((p) => /* @__PURE__ */ g.jsxs("li", { children: [
        /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }),
        p
      ] }, p)) })
    ] }),
    /* @__PURE__ */ g.jsxs("figure", { className: "demo", children: [
      /* @__PURE__ */ g.jsxs("div", { className: "demo-heading", children: [
        /* @__PURE__ */ g.jsxs("div", { children: [
          /* @__PURE__ */ g.jsx("h4", { children: "Your symptom history" }),
          /* @__PURE__ */ g.jsx("p", { "aria-live": "polite", children: n === "week" ? "12–18 August 2026" : "1–30 August 2026" })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { role: "group", "aria-label": "Example report period", className: "switcher", children: [
          /* @__PURE__ */ g.jsx("button", { type: "button", "aria-pressed": n === "week", onClick: () => a("week"), children: "7 days" }),
          /* @__PURE__ */ g.jsx("button", { type: "button", "aria-pressed": n === "month", onClick: () => a("month"), children: "30 days" })
        ] })
      ] }),
      /* @__PURE__ */ g.jsx(V1, { range: n }),
      /* @__PURE__ */ g.jsxs("figcaption", { children: [
        /* @__PURE__ */ g.jsxs("span", { children: [
          /* @__PURE__ */ g.jsx(Xm, { "aria-hidden": "true" }),
          "Example report"
        ] }),
        /* @__PURE__ */ g.jsxs("strong", { children: [
          /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }),
          "Appointment ready"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ g.jsxs("footer", { children: [
      /* @__PURE__ */ g.jsxs("a", { href: s || void 0, target: "_blank", rel: "noopener noreferrer", className: "action", children: [
        "View sample report (PDF)",
        /* @__PURE__ */ g.jsx(Vd, { "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ g.jsx("a", { href: s || void 0, download: "wellnest-example-report.pdf", "aria-label": "Download the example health report as a PDF", title: "Download sample PDF", className: "download", children: /* @__PURE__ */ g.jsx(c1, { "aria-hidden": "true" }) }),
      /* @__PURE__ */ g.jsxs("details", { children: [
        /* @__PURE__ */ g.jsxs("summary", { children: [
          "What’s included",
          /* @__PURE__ */ g.jsx(Id, { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ g.jsx("p", { children: "Turn your daily notes into clear, dated reports. Walk into your next appointment feeling prepared, not put on the spot. Bring together symptom history, medication notes and questions for your care team." })
      ] })
    ] })
  ] });
}
function F1({ onPreview: r }) {
  const n = Zm(), [a, s] = N.useState("medications"), [d, p] = N.useState(!1), u = Dd(), [f, m] = N.useState(!1), [v, y] = N.useState(!1);
  N.useEffect(() => {
    if (u || f || v) return;
    const x = window.setTimeout(() => {
      document.visibilityState === "visible" && s((C) => C === "medications" ? "appointments" : C === "appointments" ? "costs" : "medications");
    }, 5e3);
    return () => window.clearTimeout(x);
  }, [a, u, f, v]);
  const w = (x) => {
    var M;
    const C = ["medications", "appointments", "costs"], P = C.indexOf(a);
    let z = P;
    if (x.key === "ArrowRight") z = (P + 1) % C.length;
    else if (x.key === "ArrowLeft") z = (P + C.length - 1) % C.length;
    else if (x.key === "Home") z = 0;
    else if (x.key === "End") z = C.length - 1;
    else return;
    x.preventDefault(), s(C[z]), (M = x.currentTarget.querySelectorAll('[role="tab"]')[z]) == null || M.focus();
  };
  return /* @__PURE__ */ g.jsxs(
    Je.article,
    {
      ...n,
      onPointerEnter: (x) => {
        x.pointerType !== "touch" && m(!0);
      },
      onPointerLeave: () => m(!1),
      onFocusCapture: () => y(!0),
      onBlurCapture: (x) => {
        x.currentTarget.contains(x.relatedTarget) || y(!1);
      },
      "aria-labelledby": "care-card-title",
      className: "records-care-card care",
      children: [
        /* @__PURE__ */ g.jsxs("header", { children: [
          /* @__PURE__ */ g.jsx(Jm, { kind: "calendar" }),
          /* @__PURE__ */ g.jsxs("h3", { id: "care-card-title", children: [
            "Medications, appointments ",
            /* @__PURE__ */ g.jsx("br", {}),
            "and ",
            /* @__PURE__ */ g.jsx("span", { children: "health costs." })
          ] }),
          /* @__PURE__ */ g.jsx("ul", { "aria-label": "Everyday care features", children: ["Daily routines", "eScripts & refills", "Exercise log"].map((x) => /* @__PURE__ */ g.jsxs("li", { children: [
            /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }),
            x
          ] }, x)) })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "demo", children: [
          /* @__PURE__ */ g.jsxs("div", { className: "demo-heading", children: [
            /* @__PURE__ */ g.jsx("h4", { children: "Your day at a glance" }),
            /* @__PURE__ */ g.jsx("span", { children: "Example data only" })
          ] }),
          /* @__PURE__ */ g.jsx("div", { role: "tablist", "aria-label": "Explore everyday care", onKeyDown: w, className: "switcher", children: ["medications", "appointments", "costs"].map((x, C) => /* @__PURE__ */ g.jsx(
            "button",
            {
              id: `care-${x}-tab`,
              type: "button",
              role: "tab",
              tabIndex: a === x ? 0 : -1,
              "aria-selected": a === x,
              "aria-controls": `care-${x}-panel`,
              onClick: () => s(x),
              children: ["Medications", "Appointments", "Health costs"][C]
            },
            x
          )) }),
          /* @__PURE__ */ g.jsxs("div", { className: "care-panels", children: [
            /* @__PURE__ */ g.jsxs("div", { id: "care-medications-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-medications-tab", hidden: a !== "medications", children: [
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(td, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Daily medication" }),
                  /* @__PURE__ */ g.jsx("p", { children: "As prescribed · 8:00 am" })
                ] }),
                /* @__PURE__ */ g.jsx("button", { type: "button", "aria-label": d ? "Reset the example medication entry" : "Mark the example medication as taken", "aria-pressed": d, onClick: () => p(!d), children: d ? /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }) : /* @__PURE__ */ g.jsx(b1, { "aria-hidden": "true" }) })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(_1, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "eScripts & refills" }),
                  /* @__PURE__ */ g.jsx("p", { children: "QR codes and refill notes, together." })
                ] })
              ] }),
              /* @__PURE__ */ g.jsxs("p", { "aria-live": "polite", children: [
                /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }),
                d ? "Example dose recorded. Nothing is stored." : "Try marking the example dose as taken."
              ] })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { id: "care-appointments-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-appointments-tab", hidden: a !== "appointments", children: [
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(ed, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "GP review" }),
                  /* @__PURE__ */ g.jsx("p", { children: "20 Aug · 10:30 am" })
                ] }),
                /* @__PURE__ */ g.jsx(g1, { "aria-hidden": "true" })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(Xm, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Ready for your visit" }),
                  /* @__PURE__ */ g.jsx("p", { children: "Symptom notes and questions to bring." })
                ] })
              ] }),
              /* @__PURE__ */ g.jsxs("p", { children: [
                /* @__PURE__ */ g.jsx(ed, { "aria-hidden": "true" }),
                "A little less to keep in your head."
              ] })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { id: "care-costs-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-costs-tab", hidden: a !== "costs", children: [
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(rd, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Appointment expense" }),
                  /* @__PURE__ */ g.jsx("p", { children: "20 Aug · Example entry" })
                ] }),
                /* @__PURE__ */ g.jsx("strong", { children: "$45.00" })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(td, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Pharmacy expense" }),
                  /* @__PURE__ */ g.jsx("p", { children: "18 Aug · Example entry" })
                ] }),
                /* @__PURE__ */ g.jsx("strong", { children: "$12.50" })
              ] }),
              /* @__PURE__ */ g.jsxs("p", { children: [
                /* @__PURE__ */ g.jsx(rd, { "aria-hidden": "true" }),
                "Example total · $57.50 AUD"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ g.jsxs("footer", { children: [
          /* @__PURE__ */ g.jsxs("button", { type: "button", onClick: r, className: "action", children: [
            "Try the free diary",
            /* @__PURE__ */ g.jsx(Vd, { "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ g.jsxs("details", { children: [
            /* @__PURE__ */ g.jsxs("summary", { children: [
              "What’s included",
              /* @__PURE__ */ g.jsx(Id, { "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ g.jsxs("ul", { children: [
              /* @__PURE__ */ g.jsx("li", { children: "Medications — doses, times and side effects." }),
              /* @__PURE__ */ g.jsx("li", { children: "Pharmacy — refills and eScript QR codes." }),
              /* @__PURE__ */ g.jsx("li", { children: "Everyday care — appointments, exercise and expenses." })
            ] }),
            /* @__PURE__ */ g.jsx("p", { children: "Example data only. No personal health information." })
          ] })
        ] })
      ]
    }
  );
}
const At = typeof location < "u" && location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", rt = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: w1,
    className: "tour-dashboard",
    description: "Your health records, together in one overview.",
    src: At + "/landing/product-tour/dashboard.webp"
  },
  {
    id: "chronic-pain",
    label: "Chronic Pain",
    icon: y1,
    className: "tour-chronic-pain",
    description: "Pain entries, flares and the details you want to remember.",
    src: At + "/landing/product-tour/chronic-pain.webp"
  },
  {
    id: "asthma",
    label: "Asthma",
    icon: C1,
    className: "tour-asthma",
    description: "Keep peak flow readings and asthma notes in one place.",
    src: At + "/landing/product-tour/asthma.webp"
  },
  {
    id: "epilepsy",
    label: "Epilepsy",
    icon: E1,
    className: "tour-epilepsy",
    description: "Seizure events, warning signs, duration and recovery.",
    src: At + "/landing/product-tour/epilepsy.webp"
  },
  {
    id: "medications",
    label: "Medications",
    icon: td,
    className: "tour-medications",
    description: "A clearer view of medications, schedules and dose records.",
    src: At + "/landing/product-tour/medications.webp"
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: ed,
    className: "tour-appointments",
    description: "Keep appointments and the notes that go with them together.",
    src: At + "/landing/product-tour/appointments.webp"
  },
  {
    id: "care-circle",
    label: "Care Circle",
    icon: S1,
    className: "tour-care-circle",
    description: "Keep the people involved in your care close at hand.",
    src: At + "/landing/product-tour/care-circle.webp"
  },
  {
    id: "exercises",
    label: "Exercises",
    icon: v1,
    className: "tour-exercises",
    description: "A place for your exercise routines and activity records.",
    src: At + "/landing/product-tour/exercises.webp"
  },
  {
    id: "reflection",
    label: "Reflection",
    icon: h1,
    className: "tour-reflection",
    description: "Make space for personal reflections and everyday observations.",
    src: At + "/landing/product-tour/reflection.webp"
  },
  {
    id: "expenses",
    label: "Expenses",
    icon: rd,
    className: "tour-expenses",
    description: "Keep health-related expenses organised in one place.",
    src: At + "/landing/product-tour/expenses.webp"
  },
  {
    id: "emergency-plan",
    label: "Emergency Plan",
    icon: k1,
    className: "tour-emergency-plan",
    description: "Keep important care instructions and emergency details together.",
    src: At + "/landing/product-tour/emergency-plan.webp"
  }
];
function eg({ initialSlide: r = 0, onExpand: n, onClose: a }) {
  const s = N.useId(), d = N.useRef(null), p = N.useRef(null), u = N.useRef([]), f = N.useRef(null), m = N.useRef(1e4), [v, y] = N.useState(r), [w, x] = N.useState(() => !(typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)), [C, P] = N.useState(!1), [z, M] = N.useState(!1), [D, K] = N.useState(!1), [U, $] = N.useState(!0), [X, oe] = N.useState(!1), [J, V] = N.useState(!1), [G, B] = N.useState({}), ue = rt[v], se = ue.icon, pe = w && C && !z && !D && U && !J;
  N.useEffect(() => {
    const R = window.matchMedia("(max-width: 1023px)"), L = window.matchMedia("(prefers-reduced-motion: reduce)"), k = () => oe(R.matches), A = () => {
      V(L.matches), L.matches && x(!1);
    }, ie = () => $(document.visibilityState === "visible");
    k(), A(), ie(), document.addEventListener("visibilitychange", ie), R.addEventListener("change", k), L.addEventListener("change", A);
    const de = new IntersectionObserver(([fe]) => P(fe.isIntersecting), { threshold: 0.25 });
    return d.current && de.observe(d.current), () => {
      R.removeEventListener("change", k), L.removeEventListener("change", A), document.removeEventListener("visibilitychange", ie), de.disconnect();
    };
  }, []), N.useEffect(() => {
    m.current = 1e4;
  }, [v, w]), N.useEffect(() => {
    if (!pe) return;
    const R = performance.now(), L = window.setTimeout(() => {
      y((k) => (k + 1) % rt.length);
    }, m.current);
    return () => {
      window.clearTimeout(L), m.current = Math.max(0, m.current - (performance.now() - R));
    };
  }, [v, w, pe]), N.useEffect(() => {
    const R = p.current, L = u.current[v];
    X && R && L && R.scrollTo({ left: L.offsetLeft - R.offsetLeft - (R.clientWidth - L.clientWidth) / 2, behavior: J ? "instant" : "smooth" });
  }, [v, X, J]);
  const ae = (R) => {
    y((R + rt.length) % rt.length), x(!1);
  }, Pe = (R) => {
    if (R.touches.length !== 1) {
      f.current = null;
      return;
    }
    const L = R.touches[0];
    f.current = { x: L.clientX, y: L.clientY, time: performance.now() };
  }, ce = (R) => {
    const L = f.current;
    if (!L) return;
    if (R.touches.length !== 1) {
      f.current = null;
      return;
    }
    const k = R.touches[0], A = Math.abs(k.clientX - L.x), ie = Math.abs(k.clientY - L.y);
    ie > 12 && ie > A && (f.current = null);
  }, be = (R) => {
    const L = f.current;
    if (f.current = null, !L || R.touches.length || !R.changedTouches.length) return;
    const k = R.changedTouches[0], A = k.clientX - L.x, ie = k.clientY - L.y, de = Math.max(1, performance.now() - L.time), fe = Math.abs(A), me = Math.min(64, R.currentTarget.clientWidth * 0.16);
    fe > Math.abs(ie) * 1.4 && (fe > me || fe > 28 && fe / de > 0.4) && ae(v + (A < 0 ? 1 : -1));
  }, W = (R, L) => {
    var A;
    let k = L;
    if (R.key === "ArrowDown" || R.key === "ArrowRight") k = (L + 1) % rt.length;
    else if (R.key === "ArrowUp" || R.key === "ArrowLeft") k = (L - 1 + rt.length) % rt.length;
    else if (R.key === "Home") k = 0;
    else if (R.key === "End") k = rt.length - 1;
    else return;
    R.preventDefault(), ae(k), (A = u.current[k]) == null || A.focus({ preventScroll: !0 });
  };
  return /* @__PURE__ */ g.jsxs("section", { ref: d, "aria-labelledby": `${s}-title`, "data-expanded": !!a, className: "relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-xl border border-ring/15 bg-card shadow-[0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_3%,transparent),0_var(--ds-space-xl)_var(--ds-space-3xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_17%,transparent)] data-[expanded=true]:max-w-none", children: [
    /* @__PURE__ */ g.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_90%_0%,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_65%)]" }),
    /* @__PURE__ */ g.jsxs("header", { className: "flex flex-col items-start justify-between gap-ds-md p-ds-md sm:flex-row sm:flex-wrap sm:items-center lg:gap-ds-lg lg:p-ds-lg", children: [
      /* @__PURE__ */ g.jsxs("div", { children: [
        /* @__PURE__ */ g.jsxs("p", { className: "type-caption mb-ds-sm flex items-center gap-ds-sm font-semibold uppercase text-muted-foreground", children: [
          /* @__PURE__ */ g.jsx("span", { "aria-hidden": "true", className: "size-1.5 rounded-full bg-ring" }),
          "Product tour"
        ] }),
        /* @__PURE__ */ g.jsx("h2", { id: `${s}-title`, className: "type-heading text-pretty text-foreground", children: "Take a look inside." }),
        /* @__PURE__ */ g.jsx("p", { className: "type-caption mt-ds-sm text-muted-foreground", children: "Explore WellNest at your own pace." })
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: "flex w-full items-center justify-between gap-ds-sm sm:w-auto sm:justify-start", children: [
        /* @__PURE__ */ g.jsx("button", { type: "button", onClick: () => ae(v - 1), "aria-label": "Previous screenshot", className: "ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ g.jsx(u1, { className: "size-4", "aria-hidden": "true" }) }),
        /* @__PURE__ */ g.jsx("output", { "aria-label": "Current slide", "aria-live": w ? "off" : "polite", className: "type-caption min-w-16 text-center tabular-nums text-muted-foreground", children: `${String(v + 1).padStart(2, "0")} / ${rt.length}` }),
        /* @__PURE__ */ g.jsx("button", { type: "button", onClick: () => ae(v + 1), "aria-label": "Next screenshot", className: "ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ g.jsx(p1, { className: "size-4", "aria-hidden": "true" }) }),
        a && /* @__PURE__ */ g.jsx("button", { type: "button", autoFocus: !0, onClick: a, "aria-label": "Close product tour", className: "ds-button ds-button-secondary ml-ds-sm size-11 border-border bg-background p-ds-sm text-foreground hover:bg-muted motion-reduce:transition-none", children: /* @__PURE__ */ g.jsx(T1, { className: "size-5", "aria-hidden": "true" }) })
      ] })
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "ds-tabs grid gap-0 lg:grid-cols-[224px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]", children: [
      /* @__PURE__ */ g.jsxs("aside", { className: "flex min-w-0 flex-col px-ds-md pb-ds-sm md:px-ds-lg md:pb-ds-md lg:pb-ds-xl", children: [
        /* @__PURE__ */ g.jsx("p", { className: "type-caption mb-ds-sm hidden px-ds-sm font-semibold uppercase text-muted-foreground lg:block", children: "Explore" }),
        /* @__PURE__ */ g.jsx("div", { ref: p, role: "tablist", "aria-label": "WellNest product screens", "aria-orientation": X ? "horizontal" : "vertical", className: "ds-tab-list relative snap-x snap-proximity scroll-px-ds-xs flex-row gap-ds-xs overflow-x-auto overscroll-x-contain border-0 p-ds-xs [scrollbar-width:none] lg:snap-none lg:flex-col lg:overflow-x-visible lg:p-0", children: rt.map((R, L) => {
          const k = R.icon;
          return /* @__PURE__ */ g.jsxs("button", { ref: (A) => {
            u.current[L] = A;
          }, id: `${s}-tab-${R.id}`, role: "tab", type: "button", "aria-selected": v === L, "aria-controls": `${s}-panel`, tabIndex: v === L ? 0 : -1, onClick: () => ae(L), onKeyDown: (A) => W(A, L), className: `ds-tab group relative flex min-h-11 shrink-0 snap-center items-center gap-ds-sm whitespace-nowrap rounded-md border-0 bg-transparent px-ds-md py-ds-sm text-left text-muted-foreground shadow-none transition-[background-color,color,box-shadow] duration-300 hover:bg-background hover:text-foreground hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ring)_12%,transparent)] active:bg-muted aria-selected:bg-secondary aria-selected:bg-[linear-gradient(115deg,color-mix(in_srgb,var(--ring)_40%,var(--secondary)),var(--secondary))] aria-selected:text-secondary-foreground aria-selected:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--primary)_20%,transparent),0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_12%,transparent)] focus-visible:outline-ring lg:gap-ds-md motion-reduce:transition-none ${R.className}`, children: [
            /* @__PURE__ */ g.jsx(k, { className: "size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-ring group-aria-selected:text-primary motion-reduce:transition-none", strokeWidth: 1.6, "aria-hidden": "true" }),
            /* @__PURE__ */ g.jsx("span", { className: "type-label font-medium group-aria-selected:font-semibold", children: R.label }),
            /* @__PURE__ */ g.jsx(m1, { className: "ml-auto hidden size-3.5 shrink-0 text-primary opacity-0 transition-opacity duration-300 group-aria-selected:opacity-100 lg:block motion-reduce:transition-none", "aria-hidden": "true" })
          ] }, R.id);
        }) }),
        /* @__PURE__ */ g.jsx("p", { className: "type-caption mt-auto hidden px-ds-sm pt-ds-xl text-muted-foreground/75 lg:block", children: "No sign-up needed." })
      ] }),
      /* @__PURE__ */ g.jsx("div", { className: "min-w-0 px-ds-sm pb-ds-sm md:px-ds-md md:pb-ds-md lg:pl-0", children: /* @__PURE__ */ g.jsxs("section", { id: `${s}-panel`, role: "tabpanel", "aria-labelledby": `${s}-tab-${ue.id}`, tabIndex: 0, onFocusCapture: () => K(!0), onBlurCapture: (R) => {
        R.currentTarget.contains(R.relatedTarget) || K(!1);
      }, onKeyDown: (R) => {
        R.target === R.currentTarget && (R.key === "ArrowRight" || R.key === "ArrowLeft") && (R.preventDefault(), ae(v + (R.key === "ArrowRight" ? 1 : -1)));
      }, className: "ds-tab-panel relative isolate overflow-hidden rounded-lg border border-secondary-foreground/10 bg-secondary p-ds-sm text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-ds-md", children: [
        /* @__PURE__ */ g.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_70%)]" }),
        /* @__PURE__ */ g.jsxs("div", { onPointerEnter: (R) => {
          R.pointerType === "mouse" && M(!0);
        }, onPointerLeave: (R) => {
          R.pointerType === "mouse" && M(!1);
        }, onTouchStart: Pe, onTouchMove: ce, onTouchEnd: be, onTouchCancel: () => {
          f.current = null;
        }, className: "relative isolate aspect-[4/3] w-full touch-pan-y touch-pinch-zoom select-none overflow-hidden rounded-md border border-secondary-foreground/10 bg-secondary shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_color-mix(in_srgb,var(--secondary)_65%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_4%,transparent)] sm:aspect-[3/2] lg:aspect-[16/10]", children: [
          rt.map((R, L) => {
            const k = L === v, A = G[R.id], ie = k || L === (v + 1) % rt.length || !!A;
            return /* @__PURE__ */ g.jsxs("figure", { "aria-hidden": !k, "data-active": k, className: `pointer-events-none absolute inset-0 m-0 opacity-0 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[active=true]:z-10 data-[active=true]:opacity-100 sm:duration-700 sm:motion-safe:translate-y-ds-xs sm:motion-safe:scale-[1.018] sm:motion-safe:blur-[1px] sm:motion-safe:data-[active=true]:translate-y-0 sm:motion-safe:data-[active=true]:scale-100 sm:motion-safe:data-[active=true]:blur-none motion-reduce:transition-none lg:duration-1000 ${R.className}-preview`, children: [
              k && A !== "loaded" && /* @__PURE__ */ g.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center p-ds-lg", children: /* @__PURE__ */ g.jsx("p", { role: "status", className: "type-caption text-center text-secondary-foreground/75", children: A === "error" ? "Screenshot unavailable. Please try again later." : "Loading screenshot…" }) }),
              ie && R.src && A !== "error" && /* @__PURE__ */ g.jsx("img", { src: R.src, alt: `WellNest ${R.label} screenshot`, width: 1600, height: 1e3, decoding: "async", loading: k ? "eager" : "lazy", "data-loaded": A === "loaded", onLoad: () => B((de) => ({ ...de, [R.id]: "loaded" })), onError: (de) => {
                de.currentTarget.hidden = !0, B((fe) => ({ ...fe, [R.id]: "error" }));
              }, className: "absolute inset-0 h-full w-full object-contain object-center opacity-0 transition-opacity duration-300 ease-out data-[loaded=true]:opacity-100 sm:duration-700 motion-reduce:transition-none lg:object-top" })
            ] }, R.id);
          }),
          /* @__PURE__ */ g.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-inset ring-secondary-foreground/5" })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col items-start justify-between gap-ds-sm px-ds-sm pb-ds-xs pt-ds-md sm:flex-row sm:items-center sm:gap-ds-md md:px-0 lg:flex-wrap", children: [
          /* @__PURE__ */ g.jsxs("div", { "aria-live": w ? "off" : "polite", "aria-atomic": "true", className: "min-w-0", children: [
            /* @__PURE__ */ g.jsxs("h3", { className: "type-body flex items-center gap-ds-sm font-semibold text-secondary-foreground", children: [
              /* @__PURE__ */ g.jsx(se, { className: "size-4 text-primary", strokeWidth: 1.6, "aria-hidden": "true" }),
              ue.label
            ] }),
            /* @__PURE__ */ g.jsx("p", { className: "type-caption mt-ds-xs min-h-[3lh] max-w-lg text-pretty text-secondary-foreground/75 sm:min-h-0", children: ue.description })
          ] }),
          n && /* @__PURE__ */ g.jsxs("button", { type: "button", onClick: () => {
            x(!1), n(v);
          }, className: "ds-button ds-button-secondary min-h-11 w-full shrink-0 gap-ds-sm border-secondary-foreground/20 px-ds-md text-secondary-foreground hover:border-primary/40 hover:bg-secondary-foreground/10 hover:text-secondary-foreground focus-visible:outline-primary sm:w-auto motion-reduce:transform-none motion-reduce:transition-none", children: [
            "Expand view",
            /* @__PURE__ */ g.jsx(x1, { className: "size-3.5", "aria-hidden": "true" })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ g.jsxs("footer", { className: "grid grid-cols-[minmax(0,1fr)_auto] items-center justify-between gap-ds-sm border-t border-border/75 px-ds-md py-ds-sm sm:flex sm:flex-wrap sm:gap-ds-md lg:px-ds-lg", children: [
      /* @__PURE__ */ g.jsx("p", { className: "type-caption text-muted-foreground", children: "Provided screenshots · Non-interactive previews" }),
      /* @__PURE__ */ g.jsx("div", { role: "progressbar", "aria-label": "Product tour slide progress", "aria-valuemin": 1, "aria-valuemax": rt.length, "aria-valuenow": v + 1, "aria-valuetext": `${v + 1} of ${rt.length}: ${ue.label}`, className: "order-last col-span-2 flex w-full items-center gap-ds-xs pb-ds-xs sm:order-none sm:max-w-xs sm:flex-1 sm:pb-0", children: rt.map((R, L) => /* @__PURE__ */ g.jsx("span", { "data-complete": L < v, className: `relative h-0.5 min-w-0 flex-1 overflow-hidden rounded-full bg-border transition-colors duration-300 data-[complete=true]:bg-ring/35 motion-reduce:transition-none ${R.className}-progress`, children: L === v && /* @__PURE__ */ g.jsx("span", { "data-playing": w, "data-running": pe, className: "wellnest-tour-progress-fill pointer-events-none absolute inset-0 origin-left rounded-full bg-ring" }, `${v}-${w}`) }, R.id)) }),
      /* @__PURE__ */ g.jsxs("button", { type: "button", disabled: J, "aria-pressed": w, onClick: () => x((R) => !R), className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-muted-foreground hover:text-foreground aria-pressed:text-foreground motion-reduce:transition-none", children: [
        w ? /* @__PURE__ */ g.jsx(qm, { className: "size-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ g.jsx(Qm, { className: "size-3.5", "aria-hidden": "true" }),
        J ? "Manual tour" : w ? "Pause tour" : "Play tour"
      ] })
    ] })
  ] });
}
function O1({ onClose: r, initialSlide: n = 0 }) {
  const a = N.useRef(null);
  return N.useEffect(() => {
    var p, u;
    const s = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    (p = a.current) != null && p.open || (u = a.current) == null || u.showModal();
    const d = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = d, s == null || s.focus({ preventScroll: !0 });
    };
  }, []), /* @__PURE__ */ g.jsx(
    "dialog",
    {
      ref: a,
      "aria-label": "WellNest product tour",
      onClose: r,
      onCancel: (s) => {
        s.preventDefault(), r();
      },
      onClick: (s) => {
        s.target === s.currentTarget && r();
      },
      className: "fixed inset-0 m-auto max-h-[94dvh] w-[96%] max-w-[1600px] overflow-y-auto rounded-xl border-0 bg-card p-0 font-body text-foreground shadow-2xl backdrop:bg-secondary/75 backdrop:backdrop-blur-md",
      children: /* @__PURE__ */ g.jsx(eg, { initialSlide: n, onClose: r })
    }
  );
}
function B1() {
  const [r, n] = N.useState(null);
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(eg, { onExpand: n }),
    r !== null && /* @__PURE__ */ g.jsx(O1, { initialSlide: r, onClose: () => n(null) })
  ] });
}
const $1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.top-0{top:0}.right-ds-xl{right:var(--ds-space-xl)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-auto{margin-top:auto}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-md{margin-bottom:var(--ds-space-md)}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring,.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-pretty{text-wrap:pretty}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-muted:active{background-color:var(--muted)}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:order-none{order:0}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:rounded-full{border-radius:9999px}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pb-0{padding-bottom:0}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:whitespace-nowrap{white-space:nowrap}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', U1 = ".wellnest-tour-progress-fill[data-playing=true]{animation:wellnest-tour-progress 10s linear both;animation-play-state:paused}.wellnest-tour-progress-fill[data-playing=true][data-running=true]{animation-play-state:running}@keyframes wellnest-tour-progress{0%{transform:scaleX(0)}to{transform:scaleX(1)}}@media(prefers-reduced-motion:reduce){.wellnest-tour-progress-fill[data-playing=true]{animation:none}}", W1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.top-0{top:0}.right-ds-xl{right:var(--ds-space-xl)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-auto{margin-top:auto}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-md{margin-bottom:var(--ds-space-md)}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring,.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-pretty{text-wrap:pretty}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-muted:active{background-color:var(--muted)}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:order-none{order:0}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:rounded-full{border-radius:9999px}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pb-0{padding-bottom:0}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:whitespace-nowrap{white-space:nowrap}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', H1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.top-0{top:0}.right-ds-xl{right:var(--ds-space-xl)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-auto{margin-top:auto}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-md{margin-bottom:var(--ds-space-md)}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring,.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-pretty{text-wrap:pretty}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-muted:active{background-color:var(--muted)}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:order-none{order:0}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:inline-flex{display:inline-flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:rounded-full{border-radius:9999px}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pb-0{padding-bottom:0}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:whitespace-nowrap{white-space:nowrap}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', K1 = '.wn-cc-root{container-type:inline-size}.records-care-card{--gap: clamp(14px, 3cqw, 24px);--soft: #436757;--accent: #16704e;--line: #18573830;--wash: #eef6ec;--label: clamp(13px, 2.5cqw, 16px);--small: clamp(12px, 2.35cqw, 14px);display:flex;flex-direction:column;gap:var(--gap);padding:clamp(16px,4.4cqw,36px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:clamp(20px,4cqw,30px);background:radial-gradient(ellipse at 100% 0%,#d4fd96,transparent 58%),linear-gradient(140deg,#f7fff0,#e3f4e8);color:#103b30;box-shadow:0 14px 36px -24px #0a442740;font-size:var(--small);line-height:1.35}.care{--accent: #dcfa97;--soft: #d3e9df;--line: #c1ffe02e;--wash: #0b3029;color:#fff;background:radial-gradient(ellipse at 95% 0%,#28795b,transparent 60%),linear-gradient(135deg,#103e34,#092a25)}header{position:relative}.card-art{position:absolute;z-index:-1;top:-2.4cqw;right:-1.8cqw;width:27cqw;max-width:238px;overflow:visible;pointer-events:none}.paper-shadow{filter:drop-shadow(0 7px 6px #0e362939)}h3{font-size:clamp(24px,5.38cqw,46px);font-weight:800;line-height:1.06;letter-spacing:-.035em}.care h3{font-size:min(5.12cqw,43.8px);line-height:1.114}h3 span{color:var(--accent)}header ul,header li,figcaption,figcaption>*,.demo-heading,.entry,.entry button,[role=tabpanel]>p,.action,.download,summary{display:flex;align-items:center;gap:6px}header ul{margin-top:clamp(12px,2.4cqw,20px);gap:6px clamp(10px,3cqw,24px);flex-wrap:wrap;color:var(--soft);font-weight:550}header li svg{width:1.18em;height:1.18em;padding:2px;border-radius:50%;background:var(--accent);color:#fff;stroke-width:3}.care header li svg{color:#103b30}button,summary{cursor:pointer}button,a,summary{touch-action:manipulation}:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.demo{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(14px,3.2cqw,24px);border-radius:18px;background:#fff;border:1px solid #16422c1c;box-shadow:0 8px 20px -12px #123a3033}.care .demo{gap:12px;background:#ffffff0d;border-color:var(--line)}.demo-heading,figcaption{justify-content:space-between;color:var(--soft)}h4{font-weight:750;font-size:clamp(17px,3.4cqw,23px);letter-spacing:-.025em;color:#113e31}.care h4{color:#fff}.switcher{display:flex;border-radius:32px;padding:4px;background:var(--wash)}.switcher button{flex:1;font-weight:650;font-size:clamp(13px,2.5cqw,15px);min-height:38px;border-radius:inherit;color:var(--soft);white-space:nowrap}.report .switcher button{padding-inline:clamp(10px,2.8cqw,22px)}.switcher button:hover:where(:not([aria-pressed=true],[aria-selected=true])){background:var(--line)}.switcher [aria-pressed=true]{color:#fff;background:#123f32}.switcher [aria-selected=true]{color:#0e372b;background:var(--accent)}.switcher :is([aria-selected=true],[aria-pressed=true]):hover{filter:brightness(.96)}.trend{display:flex;flex-direction:column;flex:1;margin:10px 10px 14px;min-height:164px;color:var(--soft)}.plot{position:relative;flex:1}.plot svg{width:100%;height:100%;position:absolute;top:0;right:0;bottom:0;left:0;overflow:visible}.point{position:absolute;transform:translate(-50%,-50%);width:11px;height:11px;border:2.5px solid #10835e;background:#fff;border-radius:50%}.peak{width:15px;height:15px;background:#dcfa97;box-shadow:0 0 0 5px #ace7875c}.peak b{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translate(-50%);border-radius:8px;padding:3px 9px;font-size:13px;background:#134635;color:#fff}.dates{position:relative;height:1.4em;margin-top:4px;font-variant-numeric:tabular-nums}.dates span{position:absolute;transform:translate(-50%)}figcaption{padding-top:12px;border-top:1px solid #dfece4}figcaption strong{color:#1c5336;background:#e5fabb;padding:6px 11px;border-radius:20px;font-weight:650}figcaption svg,[role=tabpanel]>p svg{width:17px;height:17px;flex-shrink:0}.care-panels{display:grid;flex:1}[role=tabpanel]{grid-area:1 / 1;display:grid;gap:8px;grid-template-rows:1fr 1fr auto}[role=tabpanel][hidden]{display:grid!important;visibility:hidden}.entry{border-radius:13px;background:#fff;gap:clamp(8px,2cqw,16px);padding:10px 14px;color:#133c32}.entry div{flex:1}.entry strong{font-size:var(--label);font-weight:700}.entry p{color:#45675c;margin-top:2px}.entry>svg:first-child{background:#ddf6e6;color:#126544;width:44px;height:44px;padding:10px;border-radius:12px;flex-shrink:0}.entry+.entry{background:#ffffff12;color:#fff;border:1px solid var(--line)}.entry+.entry p{color:var(--soft)}.entry+.entry>svg:first-child{color:#183e59;background:#dcedfe}#care-costs-panel .entry:first-child>svg,#care-appointments-panel .entry:first-child>svg:first-child{background:#ffe6cb;color:#8c481a}.entry button{width:44px;height:44px;border-radius:100%;justify-content:center;background:var(--accent)}.entry button[aria-pressed=true],.entry button:hover{background:#186349;color:#fff}.entry button:focus-visible{outline-color:#15553d}[role=tabpanel]>p{font-weight:550;color:var(--accent);margin-top:4px;min-height:1.6em}footer{display:grid;grid-template-columns:auto auto 1fr;align-items:center;column-gap:10px}details{display:contents}details::details-content{grid-column:1/-1}details>:is(p,ul){margin-top:12px;grid-column:1/-1;color:var(--soft);font-size:15px;line-height:1.5}summary,.action,.download{justify-content:center;min-height:46px;font-size:var(--label);font-weight:700;border-radius:30px}summary{grid-column:3;justify-self:end;list-style:none;font-size:var(--small)}summary::-webkit-details-marker{display:none}summary svg,footer a svg,.action svg{width:19px;height:19px;stroke-width:2}details[open] summary svg{transform:rotate(180deg)}summary:hover{color:var(--accent)}.action{padding:10px clamp(14px,3cqw,24px);background:#103e33;color:#fff;gap:10px}.care .action{background:var(--accent);color:#0b372a}.download{background:#fff9;width:46px;border:1px solid var(--line)}.action:hover,.download:hover{filter:brightness(1.12);box-shadow:0 4px 10px #093c2924}@media(prefers-reduced-motion:no-preference){.action,.download,.action svg,summary svg,.switcher button,.paper-shadow{transition:.22s ease}.action:hover svg{transform:translate(2px,-2px)}@media(hover:hover){.records-care-card:hover .paper-shadow{transform:translateY(-3px)}}}@container (max-width: 470px){.records-care-card{padding:14px}header ul{justify-content:space-between;gap:5px;margin-top:14px}header li{gap:3px}.card-art{width:25cqw;top:-.5cqw;right:-1cqw}h3{font-size:6.3cqw}.care h3{font-size:5.2cqw;line-height:1.284}.demo{padding:12px}.care .demo{gap:9px}.report .demo-heading{align-items:stretch;flex-direction:column;gap:10px}.report .demo-heading>div:first-child{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}.entry{padding:9px}.entry>svg:first-child{width:36px;height:36px;padding:8px}.switcher button{font-size:12px}footer{column-gap:6px}.report summary{grid-column:1/-1;justify-self:stretch;justify-content:space-between;min-height:38px}.report footer{grid-template-columns:1fr auto}figcaption strong{padding:6px 8px}.action{gap:5px}}@container (max-width: 399px){h3,.care h3{font-size:clamp(22px,6.9cqw,28px);line-height:1.05}.care h3{max-width:74%}.care br{display:none}.card-art{width:29cqw}.care .card-art{top:1cqw;width:32cqw}header li svg{width:13px;height:13px}footer{grid-template-columns:1fr}.care summary{grid-column:1/-1;justify-self:stretch;justify-content:space-between;min-height:38px}.trend{min-height:148px}}@container (max-width: 365px){header li svg,.care .demo-heading>span,figcaption span svg{display:none}header li+li:before{content:"•";color:var(--accent);margin-right:1cqw}.switcher button{font-size:11.5px}.care .switcher{margin-inline:-6px}.entry{gap:6px;padding:8px}.entry>svg:first-child{width:30px;height:30px;padding:6px}}@container (max-width: 320px){header ul{font-size:11.5px;gap:3px}header li+li:before{margin:0}figcaption{gap:2px;font-size:11.5px}figcaption strong{gap:2px;padding-inline:5px}.report .demo-heading>div:first-child{gap:2px}.care .switcher button{font-size:11px}}', dh = H1 + `
` + K1, G1 = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", ch = () => {
  location.href = G1 + "/chronic-pain-diary";
}, Y1 = [
  { selector: "#hb-features .hb-card-mint", id: "wn-condition-card", css: W1, full: !0, render: () => /* @__PURE__ */ g.jsx(R1, { onPreview: ch }) },
  { selector: "#hb-features .hb-card-lilac", id: "wn-records-card", css: dh, render: () => /* @__PURE__ */ g.jsx(I1, {}) },
  { selector: "#hb-features .hb-card-peach", id: "wn-care-card", css: dh, render: () => /* @__PURE__ */ g.jsx(F1, { onPreview: ch }) },
  { selector: "section.hb-product-tour .wn-tour", id: "wn-tour-card", css: $1 + `
` + U1 + `
section[data-expanded='false']{border:1.5px solid color-mix(in srgb, var(--ring) 42%, transparent) !important;box-shadow:0 0 0 4px color-mix(in srgb, var(--ring) 6%, transparent),0 24px 48px -32px color-mix(in srgb, var(--secondary) 35%, transparent) !important;}`, render: () => /* @__PURE__ */ g.jsx(B1, {}) }
];
function X1(r) {
  const n = document.querySelector(`#homebeta ${r.selector}`);
  if (!n || document.getElementById(r.id)) return;
  const a = document.createElement("div");
  a.id = r.id, a.className = "wn-react-card", a.style.minWidth = "0", r.full && (a.style.gridColumn = "1 / -1"), n.before(a), n.style.display = "none", n.setAttribute("data-wn-replaced", "1");
  const s = a.attachShadow({ mode: "open" }), d = document.createElement("style");
  d.textContent = r.css + `
.wn-cc-root{height:100%;color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}
.wn-cc-root>*{height:100%;}`;
  const p = document.createElement("div");
  p.className = "wn-cc-root", s.append(d, p), iy.createRoot(p).render(r.render());
}
const tg = () => Y1.forEach(X1);
new MutationObserver(tg).observe(document.documentElement, { childList: !0, subtree: !0 });
tg();
