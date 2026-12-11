var sl = { exports: {} }, uo = {}, il = { exports: {} }, ue = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pp;
function Yv() {
  if (Pp) return ue;
  Pp = 1;
  var r = Symbol.for("react.element"), n = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), p = Symbol.for("react.provider"), u = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), x = Symbol.iterator;
  function b(S) {
    return S === null || typeof S != "object" ? null : (S = x && S[x] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var T = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, N = {};
  function M(S, A, de) {
    this.props = S, this.context = A, this.refs = N, this.updater = de || T;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(S, A) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, A, "setState");
  }, M.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function R() {
  }
  R.prototype = M.prototype;
  function W(S, A, de) {
    this.props = S, this.context = A, this.refs = N, this.updater = de || T;
  }
  var B = W.prototype = new R();
  B.constructor = W, P(B, M.prototype), B.isPureReactComponent = !0;
  var F = Array.isArray, Z = Object.prototype.hasOwnProperty, oe = { current: null }, te = { key: !0, ref: !0, __self: !0, __source: !0 };
  function L(S, A, de) {
    var pe, he = {}, ge = null, _e = null;
    if (A != null) for (pe in A.ref !== void 0 && (_e = A.ref), A.key !== void 0 && (ge = "" + A.key), A) Z.call(A, pe) && !te.hasOwnProperty(pe) && (he[pe] = A[pe]);
    var ye = arguments.length - 2;
    if (ye === 1) he.children = de;
    else if (1 < ye) {
      for (var Ee = Array(ye), ut = 0; ut < ye; ut++) Ee[ut] = arguments[ut + 2];
      he.children = Ee;
    }
    if (S && S.defaultProps) for (pe in ye = S.defaultProps, ye) he[pe] === void 0 && (he[pe] = ye[pe]);
    return { $$typeof: r, type: S, key: ge, ref: _e, props: he, _owner: oe.current };
  }
  function H(S, A) {
    return { $$typeof: r, type: S.type, key: A, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function O(S) {
    return typeof S == "object" && S !== null && S.$$typeof === r;
  }
  function fe(S) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(de) {
      return A[de];
    });
  }
  var se = /\/+/g;
  function ce(S, A) {
    return typeof S == "object" && S !== null && S.key != null ? fe("" + S.key) : A.toString(36);
  }
  function ie(S, A, de, pe, he) {
    var ge = typeof S;
    (ge === "undefined" || ge === "boolean") && (S = null);
    var _e = !1;
    if (S === null) _e = !0;
    else switch (ge) {
      case "string":
      case "number":
        _e = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case r:
          case n:
            _e = !0;
        }
    }
    if (_e) return _e = S, he = he(_e), S = pe === "" ? "." + ce(_e, 0) : pe, F(he) ? (de = "", S != null && (de = S.replace(se, "$&/") + "/"), ie(he, A, de, "", function(ut) {
      return ut;
    })) : he != null && (O(he) && (he = H(he, de + (!he.key || _e && _e.key === he.key ? "" : ("" + he.key).replace(se, "$&/") + "/") + S)), A.push(he)), 1;
    if (_e = 0, pe = pe === "" ? "." : pe + ":", F(S)) for (var ye = 0; ye < S.length; ye++) {
      ge = S[ye];
      var Ee = pe + ce(ge, ye);
      _e += ie(ge, A, de, Ee, he);
    }
    else if (Ee = b(S), typeof Ee == "function") for (S = Ee.call(S), ye = 0; !(ge = S.next()).done; ) ge = ge.value, Ee = pe + ce(ge, ye++), _e += ie(ge, A, de, Ee, he);
    else if (ge === "object") throw A = String(S), Error("Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead.");
    return _e;
  }
  function Re(S, A, de) {
    if (S == null) return S;
    var pe = [], he = 0;
    return ie(S, pe, "", "", function(ge) {
      return A.call(de, ge, he++);
    }), pe;
  }
  function le(S) {
    if (S._status === -1) {
      var A = S._result;
      A = A(), A.then(function(de) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = de);
      }, function(de) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = de);
      }), S._status === -1 && (S._status = 0, S._result = A);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var Se = { current: null }, $ = { transition: null }, q = { ReactCurrentDispatcher: Se, ReactCurrentBatchConfig: $, ReactCurrentOwner: oe };
  function K() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ue.Children = { map: Re, forEach: function(S, A, de) {
    Re(S, function() {
      A.apply(this, arguments);
    }, de);
  }, count: function(S) {
    var A = 0;
    return Re(S, function() {
      A++;
    }), A;
  }, toArray: function(S) {
    return Re(S, function(A) {
      return A;
    }) || [];
  }, only: function(S) {
    if (!O(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, ue.Component = M, ue.Fragment = a, ue.Profiler = d, ue.PureComponent = W, ue.StrictMode = i, ue.Suspense = h, ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = q, ue.act = K, ue.cloneElement = function(S, A, de) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var pe = P({}, S.props), he = S.key, ge = S.ref, _e = S._owner;
    if (A != null) {
      if (A.ref !== void 0 && (ge = A.ref, _e = oe.current), A.key !== void 0 && (he = "" + A.key), S.type && S.type.defaultProps) var ye = S.type.defaultProps;
      for (Ee in A) Z.call(A, Ee) && !te.hasOwnProperty(Ee) && (pe[Ee] = A[Ee] === void 0 && ye !== void 0 ? ye[Ee] : A[Ee]);
    }
    var Ee = arguments.length - 2;
    if (Ee === 1) pe.children = de;
    else if (1 < Ee) {
      ye = Array(Ee);
      for (var ut = 0; ut < Ee; ut++) ye[ut] = arguments[ut + 2];
      pe.children = ye;
    }
    return { $$typeof: r, type: S.type, key: he, ref: ge, props: pe, _owner: _e };
  }, ue.createContext = function(S) {
    return S = { $$typeof: u, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: p, _context: S }, S.Consumer = S;
  }, ue.createElement = L, ue.createFactory = function(S) {
    var A = L.bind(null, S);
    return A.type = S, A;
  }, ue.createRef = function() {
    return { current: null };
  }, ue.forwardRef = function(S) {
    return { $$typeof: f, render: S };
  }, ue.isValidElement = O, ue.lazy = function(S) {
    return { $$typeof: g, _payload: { _status: -1, _result: S }, _init: le };
  }, ue.memo = function(S, A) {
    return { $$typeof: v, type: S, compare: A === void 0 ? null : A };
  }, ue.startTransition = function(S) {
    var A = $.transition;
    $.transition = {};
    try {
      S();
    } finally {
      $.transition = A;
    }
  }, ue.unstable_act = K, ue.useCallback = function(S, A) {
    return Se.current.useCallback(S, A);
  }, ue.useContext = function(S) {
    return Se.current.useContext(S);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(S) {
    return Se.current.useDeferredValue(S);
  }, ue.useEffect = function(S, A) {
    return Se.current.useEffect(S, A);
  }, ue.useId = function() {
    return Se.current.useId();
  }, ue.useImperativeHandle = function(S, A, de) {
    return Se.current.useImperativeHandle(S, A, de);
  }, ue.useInsertionEffect = function(S, A) {
    return Se.current.useInsertionEffect(S, A);
  }, ue.useLayoutEffect = function(S, A) {
    return Se.current.useLayoutEffect(S, A);
  }, ue.useMemo = function(S, A) {
    return Se.current.useMemo(S, A);
  }, ue.useReducer = function(S, A, de) {
    return Se.current.useReducer(S, A, de);
  }, ue.useRef = function(S) {
    return Se.current.useRef(S);
  }, ue.useState = function(S) {
    return Se.current.useState(S);
  }, ue.useSyncExternalStore = function(S, A, de) {
    return Se.current.useSyncExternalStore(S, A, de);
  }, ue.useTransition = function() {
    return Se.current.useTransition();
  }, ue.version = "18.3.1", ue;
}
var jp;
function td() {
  return jp || (jp = 1, il.exports = Yv()), il.exports;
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
var Mp;
function Qv() {
  if (Mp) return uo;
  Mp = 1;
  var r = td(), n = Symbol.for("react.element"), a = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(f, h, v) {
    var g, x = {}, b = null, T = null;
    v !== void 0 && (b = "" + v), h.key !== void 0 && (b = "" + h.key), h.ref !== void 0 && (T = h.ref);
    for (g in h) i.call(h, g) && !p.hasOwnProperty(g) && (x[g] = h[g]);
    if (f && f.defaultProps) for (g in h = f.defaultProps, h) x[g] === void 0 && (x[g] = h[g]);
    return { $$typeof: n, type: f, key: b, ref: T, props: x, _owner: d.current };
  }
  return uo.Fragment = a, uo.jsx = u, uo.jsxs = u, uo;
}
var Np;
function Xv() {
  return Np || (Np = 1, sl.exports = Qv()), sl.exports;
}
var y = Xv(), za = {}, ll = { exports: {} }, dt = {}, dl = { exports: {} }, cl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rp;
function Zv() {
  return Rp || (Rp = 1, (function(r) {
    function n($, q) {
      var K = $.length;
      $.push(q);
      e: for (; 0 < K; ) {
        var S = K - 1 >>> 1, A = $[S];
        if (0 < d(A, q)) $[S] = q, $[K] = A, K = S;
        else break e;
      }
    }
    function a($) {
      return $.length === 0 ? null : $[0];
    }
    function i($) {
      if ($.length === 0) return null;
      var q = $[0], K = $.pop();
      if (K !== q) {
        $[0] = K;
        e: for (var S = 0, A = $.length, de = A >>> 1; S < de; ) {
          var pe = 2 * (S + 1) - 1, he = $[pe], ge = pe + 1, _e = $[ge];
          if (0 > d(he, K)) ge < A && 0 > d(_e, he) ? ($[S] = _e, $[ge] = K, S = ge) : ($[S] = he, $[pe] = K, S = pe);
          else if (ge < A && 0 > d(_e, K)) $[S] = _e, $[ge] = K, S = ge;
          else break e;
        }
      }
      return q;
    }
    function d($, q) {
      var K = $.sortIndex - q.sortIndex;
      return K !== 0 ? K : $.id - q.id;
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
    var h = [], v = [], g = 1, x = null, b = 3, T = !1, P = !1, N = !1, M = typeof setTimeout == "function" ? setTimeout : null, R = typeof clearTimeout == "function" ? clearTimeout : null, W = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function B($) {
      for (var q = a(v); q !== null; ) {
        if (q.callback === null) i(v);
        else if (q.startTime <= $) i(v), q.sortIndex = q.expirationTime, n(h, q);
        else break;
        q = a(v);
      }
    }
    function F($) {
      if (N = !1, B($), !P) if (a(h) !== null) P = !0, le(Z);
      else {
        var q = a(v);
        q !== null && Se(F, q.startTime - $);
      }
    }
    function Z($, q) {
      P = !1, N && (N = !1, R(L), L = -1), T = !0;
      var K = b;
      try {
        for (B(q), x = a(h); x !== null && (!(x.expirationTime > q) || $ && !fe()); ) {
          var S = x.callback;
          if (typeof S == "function") {
            x.callback = null, b = x.priorityLevel;
            var A = S(x.expirationTime <= q);
            q = r.unstable_now(), typeof A == "function" ? x.callback = A : x === a(h) && i(h), B(q);
          } else i(h);
          x = a(h);
        }
        if (x !== null) var de = !0;
        else {
          var pe = a(v);
          pe !== null && Se(F, pe.startTime - q), de = !1;
        }
        return de;
      } finally {
        x = null, b = K, T = !1;
      }
    }
    var oe = !1, te = null, L = -1, H = 5, O = -1;
    function fe() {
      return !(r.unstable_now() - O < H);
    }
    function se() {
      if (te !== null) {
        var $ = r.unstable_now();
        O = $;
        var q = !0;
        try {
          q = te(!0, $);
        } finally {
          q ? ce() : (oe = !1, te = null);
        }
      } else oe = !1;
    }
    var ce;
    if (typeof W == "function") ce = function() {
      W(se);
    };
    else if (typeof MessageChannel < "u") {
      var ie = new MessageChannel(), Re = ie.port2;
      ie.port1.onmessage = se, ce = function() {
        Re.postMessage(null);
      };
    } else ce = function() {
      M(se, 0);
    };
    function le($) {
      te = $, oe || (oe = !0, ce());
    }
    function Se($, q) {
      L = M(function() {
        $(r.unstable_now());
      }, q);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function($) {
      $.callback = null;
    }, r.unstable_continueExecution = function() {
      P || T || (P = !0, le(Z));
    }, r.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, r.unstable_getFirstCallbackNode = function() {
      return a(h);
    }, r.unstable_next = function($) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = b;
      }
      var K = b;
      b = q;
      try {
        return $();
      } finally {
        b = K;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function($, q) {
      switch ($) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          $ = 3;
      }
      var K = b;
      b = $;
      try {
        return q();
      } finally {
        b = K;
      }
    }, r.unstable_scheduleCallback = function($, q, K) {
      var S = r.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? S + K : S) : K = S, $) {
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
      return A = K + A, $ = { id: g++, callback: q, priorityLevel: $, startTime: K, expirationTime: A, sortIndex: -1 }, K > S ? ($.sortIndex = K, n(v, $), a(h) === null && $ === a(v) && (N ? (R(L), L = -1) : N = !0, Se(F, K - S))) : ($.sortIndex = A, n(h, $), P || T || (P = !0, le(Z))), $;
    }, r.unstable_shouldYield = fe, r.unstable_wrapCallback = function($) {
      var q = b;
      return function() {
        var K = b;
        b = q;
        try {
          return $.apply(this, arguments);
        } finally {
          b = K;
        }
      };
    };
  })(cl)), cl;
}
var Ap;
function qv() {
  return Ap || (Ap = 1, dl.exports = Zv()), dl.exports;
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
var Dp;
function Jv() {
  if (Dp) return dt;
  Dp = 1;
  var r = td(), n = qv();
  function a(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, o = 1; o < arguments.length; o++) t += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var i = /* @__PURE__ */ new Set(), d = {};
  function p(e, t) {
    u(e, t), u(e + "Capture", t);
  }
  function u(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) i.add(t[e]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h = Object.prototype.hasOwnProperty, v = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, g = {}, x = {};
  function b(e) {
    return h.call(x, e) ? !0 : h.call(g, e) ? !1 : v.test(e) ? x[e] = !0 : (g[e] = !0, !1);
  }
  function T(e, t, o, s) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return s ? !1 : o !== null ? !o.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function P(e, t, o, s) {
    if (t === null || typeof t > "u" || T(e, t, o, s)) return !0;
    if (s) return !1;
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
  function N(e, t, o, s, l, c, m) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = o, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = m;
  }
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    M[e] = new N(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    M[t] = new N(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    M[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    M[e] = new N(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    M[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    M[e] = new N(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    M[e] = new N(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    M[e] = new N(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    M[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var R = /[\-:]([a-z])/g;
  function W(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      R,
      W
    );
    M[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(R, W);
    M[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(R, W);
    M[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    M[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    M[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function B(e, t, o, s) {
    var l = M.hasOwnProperty(t) ? M[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (P(t, o, l, s) && (o = null), s || l === null ? b(t) && (o === null ? e.removeAttribute(t) : e.setAttribute(t, "" + o)) : l.mustUseProperty ? e[l.propertyName] = o === null ? l.type === 3 ? !1 : "" : o : (t = l.attributeName, s = l.attributeNamespace, o === null ? e.removeAttribute(t) : (l = l.type, o = l === 3 || l === 4 && o === !0 ? "" : "" + o, s ? e.setAttributeNS(s, t, o) : e.setAttribute(t, o))));
  }
  var F = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Z = Symbol.for("react.element"), oe = Symbol.for("react.portal"), te = Symbol.for("react.fragment"), L = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), O = Symbol.for("react.provider"), fe = Symbol.for("react.context"), se = Symbol.for("react.forward_ref"), ce = Symbol.for("react.suspense"), ie = Symbol.for("react.suspense_list"), Re = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), Se = Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function q(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var K = Object.assign, S;
  function A(e) {
    if (S === void 0) try {
      throw Error();
    } catch (o) {
      var t = o.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
  }
  var de = !1;
  function pe(e, t) {
    if (!e || de) return "";
    de = !0;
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
          var s = j;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (j) {
          s = j;
        }
        e.call(t.prototype);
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
`), m = l.length - 1, w = c.length - 1; 1 <= m && 0 <= w && l[m] !== c[w]; ) w--;
        for (; 1 <= m && 0 <= w; m--, w--) if (l[m] !== c[w]) {
          if (m !== 1 || w !== 1)
            do
              if (m--, w--, 0 > w || l[m] !== c[w]) {
                var _ = `
` + l[m].replace(" at new ", " at ");
                return e.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", e.displayName)), _;
              }
            while (1 <= m && 0 <= w);
          break;
        }
      }
    } finally {
      de = !1, Error.prepareStackTrace = o;
    }
    return (e = e ? e.displayName || e.name : "") ? A(e) : "";
  }
  function he(e) {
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
        return e = pe(e.type, !1), e;
      case 11:
        return e = pe(e.type.render, !1), e;
      case 1:
        return e = pe(e.type, !0), e;
      default:
        return "";
    }
  }
  function ge(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case te:
        return "Fragment";
      case oe:
        return "Portal";
      case H:
        return "Profiler";
      case L:
        return "StrictMode";
      case ce:
        return "Suspense";
      case ie:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case fe:
        return (e.displayName || "Context") + ".Consumer";
      case O:
        return (e._context.displayName || "Context") + ".Provider";
      case se:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Re:
        return t = e.displayName || null, t !== null ? t : ge(e.type) || "Memo";
      case le:
        t = e._payload, e = e._init;
        try {
          return ge(e(t));
        } catch {
        }
    }
    return null;
  }
  function _e(e) {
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
        return ge(t);
      case 8:
        return t === L ? "StrictMode" : "Mode";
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
  function Ee(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ut(e) {
    var t = Ee(e) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var l = o.get, c = o.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(m) {
        s = "" + m, c.call(this, m);
      } }), Object.defineProperty(e, t, { enumerable: o.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(m) {
        s = "" + m;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Eo(e) {
    e._valueTracker || (e._valueTracker = ut(e));
  }
  function Dd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var o = t.getValue(), s = "";
    return e && (s = Ee(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== o ? (t.setValue(e), !0) : !1;
  }
  function Po(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function fs(e, t) {
    var o = t.checked;
    return K({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? e._wrapperState.initialChecked });
  }
  function Ld(e, t) {
    var o = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    o = ye(t.value != null ? t.value : o), e._wrapperState = { initialChecked: s, initialValue: o, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Vd(e, t) {
    t = t.checked, t != null && B(e, "checked", t, !1);
  }
  function ms(e, t) {
    Vd(e, t);
    var o = ye(t.value), s = t.type;
    if (o != null) s === "number" ? (o === 0 && e.value === "" || e.value != o) && (e.value = "" + o) : e.value !== "" + o && (e.value = "" + o);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? hs(e, t.type, o) : t.hasOwnProperty("defaultValue") && hs(e, t.type, ye(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function zd(e, t, o) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = e.name, o !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, o !== "" && (e.name = o);
  }
  function hs(e, t, o) {
    (t !== "number" || Po(e.ownerDocument) !== e) && (o == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + o && (e.defaultValue = "" + o));
  }
  var Cn = Array.isArray;
  function Wr(e, t, o, s) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < o.length; l++) t["$" + o[l]] = !0;
      for (o = 0; o < e.length; o++) l = t.hasOwnProperty("$" + e[o].value), e[o].selected !== l && (e[o].selected = l), l && s && (e[o].defaultSelected = !0);
    } else {
      for (o = "" + ye(o), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === o) {
          e[l].selected = !0, s && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function gs(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return K({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Id(e, t) {
    var o = t.value;
    if (o == null) {
      if (o = t.children, t = t.defaultValue, o != null) {
        if (t != null) throw Error(a(92));
        if (Cn(o)) {
          if (1 < o.length) throw Error(a(93));
          o = o[0];
        }
        t = o;
      }
      t == null && (t = ""), o = t;
    }
    e._wrapperState = { initialValue: ye(o) };
  }
  function Fd(e, t) {
    var o = ye(t.value), s = ye(t.defaultValue);
    o != null && (o = "" + o, o !== e.value && (e.value = o), t.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)), s != null && (e.defaultValue = "" + s);
  }
  function Od(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Bd(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function vs(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Bd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var jo, $d = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, o, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, o, s, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (jo = jo || document.createElement("div"), jo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = jo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Tn(e, t) {
    if (t) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var En = {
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
  }, qh = ["Webkit", "ms", "Moz", "O"];
  Object.keys(En).forEach(function(e) {
    qh.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), En[t] = En[e];
    });
  });
  function Ud(e, t, o) {
    return t == null || typeof t == "boolean" || t === "" ? "" : o || typeof t != "number" || t === 0 || En.hasOwnProperty(e) && En[e] ? ("" + t).trim() : t + "px";
  }
  function Wd(e, t) {
    e = e.style;
    for (var o in t) if (t.hasOwnProperty(o)) {
      var s = o.indexOf("--") === 0, l = Ud(o, t[o], s);
      o === "float" && (o = "cssFloat"), s ? e.setProperty(o, l) : e[o] = l;
    }
  }
  var Jh = K({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ys(e, t) {
    if (t) {
      if (Jh[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function xs(e, t) {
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
  var ws = null;
  function bs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var _s = null, Hr = null, Kr = null;
  function Hd(e) {
    if (e = Qn(e)) {
      if (typeof _s != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = qo(t), _s(e.stateNode, e.type, t));
    }
  }
  function Kd(e) {
    Hr ? Kr ? Kr.push(e) : Kr = [e] : Hr = e;
  }
  function Gd() {
    if (Hr) {
      var e = Hr, t = Kr;
      if (Kr = Hr = null, Hd(e), t) for (e = 0; e < t.length; e++) Hd(t[e]);
    }
  }
  function Yd(e, t) {
    return e(t);
  }
  function Qd() {
  }
  var ks = !1;
  function Xd(e, t, o) {
    if (ks) return e(t, o);
    ks = !0;
    try {
      return Yd(e, t, o);
    } finally {
      ks = !1, (Hr !== null || Kr !== null) && (Qd(), Gd());
    }
  }
  function Pn(e, t) {
    var o = e.stateNode;
    if (o === null) return null;
    var s = qo(o);
    if (s === null) return null;
    o = s[t];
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
        (s = !s.disabled) || (e = e.type, s = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !s;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (o && typeof o != "function") throw Error(a(231, t, typeof o));
    return o;
  }
  var Ss = !1;
  if (f) try {
    var jn = {};
    Object.defineProperty(jn, "passive", { get: function() {
      Ss = !0;
    } }), window.addEventListener("test", jn, jn), window.removeEventListener("test", jn, jn);
  } catch {
    Ss = !1;
  }
  function eg(e, t, o, s, l, c, m, w, _) {
    var j = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(o, j);
    } catch (V) {
      this.onError(V);
    }
  }
  var Mn = !1, Mo = null, No = !1, Cs = null, tg = { onError: function(e) {
    Mn = !0, Mo = e;
  } };
  function rg(e, t, o, s, l, c, m, w, _) {
    Mn = !1, Mo = null, eg.apply(tg, arguments);
  }
  function ng(e, t, o, s, l, c, m, w, _) {
    if (rg.apply(this, arguments), Mn) {
      if (Mn) {
        var j = Mo;
        Mn = !1, Mo = null;
      } else throw Error(a(198));
      No || (No = !0, Cs = j);
    }
  }
  function Sr(e) {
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
  function Zd(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function qd(e) {
    if (Sr(e) !== e) throw Error(a(188));
  }
  function og(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Sr(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var o = e, s = t; ; ) {
      var l = o.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (s = l.return, s !== null) {
          o = s;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === o) return qd(l), e;
          if (c === s) return qd(l), t;
          c = c.sibling;
        }
        throw Error(a(188));
      }
      if (o.return !== s.return) o = l, s = c;
      else {
        for (var m = !1, w = l.child; w; ) {
          if (w === o) {
            m = !0, o = l, s = c;
            break;
          }
          if (w === s) {
            m = !0, s = l, o = c;
            break;
          }
          w = w.sibling;
        }
        if (!m) {
          for (w = c.child; w; ) {
            if (w === o) {
              m = !0, o = c, s = l;
              break;
            }
            if (w === s) {
              m = !0, s = c, o = l;
              break;
            }
            w = w.sibling;
          }
          if (!m) throw Error(a(189));
        }
      }
      if (o.alternate !== s) throw Error(a(190));
    }
    if (o.tag !== 3) throw Error(a(188));
    return o.stateNode.current === o ? e : t;
  }
  function Jd(e) {
    return e = og(e), e !== null ? ec(e) : null;
  }
  function ec(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ec(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var tc = n.unstable_scheduleCallback, rc = n.unstable_cancelCallback, ag = n.unstable_shouldYield, sg = n.unstable_requestPaint, De = n.unstable_now, ig = n.unstable_getCurrentPriorityLevel, Ts = n.unstable_ImmediatePriority, nc = n.unstable_UserBlockingPriority, Ro = n.unstable_NormalPriority, lg = n.unstable_LowPriority, oc = n.unstable_IdlePriority, Ao = null, Dt = null;
  function dg(e) {
    if (Dt && typeof Dt.onCommitFiberRoot == "function") try {
      Dt.onCommitFiberRoot(Ao, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : pg, cg = Math.log, ug = Math.LN2;
  function pg(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (cg(e) / ug | 0) | 0;
  }
  var Do = 64, Lo = 4194304;
  function Nn(e) {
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
  function Vo(e, t) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var s = 0, l = e.suspendedLanes, c = e.pingedLanes, m = o & 268435455;
    if (m !== 0) {
      var w = m & ~l;
      w !== 0 ? s = Nn(w) : (c &= m, c !== 0 && (s = Nn(c)));
    } else m = o & ~l, m !== 0 ? s = Nn(m) : c !== 0 && (s = Nn(c));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= o & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) o = 31 - St(t), l = 1 << o, s |= e[o], t &= ~l;
    return s;
  }
  function fg(e, t) {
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
  function mg(e, t) {
    for (var o = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var m = 31 - St(c), w = 1 << m, _ = l[m];
      _ === -1 ? ((w & o) === 0 || (w & s) !== 0) && (l[m] = fg(w, t)) : _ <= t && (e.expiredLanes |= w), c &= ~w;
    }
  }
  function Es(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function ac() {
    var e = Do;
    return Do <<= 1, (Do & 4194240) === 0 && (Do = 64), e;
  }
  function Ps(e) {
    for (var t = [], o = 0; 31 > o; o++) t.push(e);
    return t;
  }
  function Rn(e, t, o) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - St(t), e[t] = o;
  }
  function hg(e, t) {
    var o = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < o; ) {
      var l = 31 - St(o), c = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, o &= ~c;
    }
  }
  function js(e, t) {
    var o = e.entangledLanes |= t;
    for (e = e.entanglements; o; ) {
      var s = 31 - St(o), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), o &= ~l;
    }
  }
  var xe = 0;
  function sc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ic, Ms, lc, dc, cc, Ns = !1, zo = [], Jt = null, er = null, tr = null, An = /* @__PURE__ */ new Map(), Dn = /* @__PURE__ */ new Map(), rr = [], gg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function uc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Jt = null;
        break;
      case "dragenter":
      case "dragleave":
        er = null;
        break;
      case "mouseover":
      case "mouseout":
        tr = null;
        break;
      case "pointerover":
      case "pointerout":
        An.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Dn.delete(t.pointerId);
    }
  }
  function Ln(e, t, o, s, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: o, eventSystemFlags: s, nativeEvent: c, targetContainers: [l] }, t !== null && (t = Qn(t), t !== null && Ms(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function vg(e, t, o, s, l) {
    switch (t) {
      case "focusin":
        return Jt = Ln(Jt, e, t, o, s, l), !0;
      case "dragenter":
        return er = Ln(er, e, t, o, s, l), !0;
      case "mouseover":
        return tr = Ln(tr, e, t, o, s, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return An.set(c, Ln(An.get(c) || null, e, t, o, s, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, Dn.set(c, Ln(Dn.get(c) || null, e, t, o, s, l)), !0;
    }
    return !1;
  }
  function pc(e) {
    var t = Cr(e.target);
    if (t !== null) {
      var o = Sr(t);
      if (o !== null) {
        if (t = o.tag, t === 13) {
          if (t = Zd(o), t !== null) {
            e.blockedOn = t, cc(e.priority, function() {
              lc(o);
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
  function Io(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var o = As(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var s = new o.constructor(o.type, o);
        ws = s, o.target.dispatchEvent(s), ws = null;
      } else return t = Qn(o), t !== null && Ms(t), e.blockedOn = o, !1;
      t.shift();
    }
    return !0;
  }
  function fc(e, t, o) {
    Io(e) && o.delete(t);
  }
  function yg() {
    Ns = !1, Jt !== null && Io(Jt) && (Jt = null), er !== null && Io(er) && (er = null), tr !== null && Io(tr) && (tr = null), An.forEach(fc), Dn.forEach(fc);
  }
  function Vn(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ns || (Ns = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, yg)));
  }
  function zn(e) {
    function t(l) {
      return Vn(l, e);
    }
    if (0 < zo.length) {
      Vn(zo[0], e);
      for (var o = 1; o < zo.length; o++) {
        var s = zo[o];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Jt !== null && Vn(Jt, e), er !== null && Vn(er, e), tr !== null && Vn(tr, e), An.forEach(t), Dn.forEach(t), o = 0; o < rr.length; o++) s = rr[o], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < rr.length && (o = rr[0], o.blockedOn === null); ) pc(o), o.blockedOn === null && rr.shift();
  }
  var Gr = F.ReactCurrentBatchConfig, Fo = !0;
  function xg(e, t, o, s) {
    var l = xe, c = Gr.transition;
    Gr.transition = null;
    try {
      xe = 1, Rs(e, t, o, s);
    } finally {
      xe = l, Gr.transition = c;
    }
  }
  function wg(e, t, o, s) {
    var l = xe, c = Gr.transition;
    Gr.transition = null;
    try {
      xe = 4, Rs(e, t, o, s);
    } finally {
      xe = l, Gr.transition = c;
    }
  }
  function Rs(e, t, o, s) {
    if (Fo) {
      var l = As(e, t, o, s);
      if (l === null) Xs(e, t, s, Oo, o), uc(e, s);
      else if (vg(l, e, t, o, s)) s.stopPropagation();
      else if (uc(e, s), t & 4 && -1 < gg.indexOf(e)) {
        for (; l !== null; ) {
          var c = Qn(l);
          if (c !== null && ic(c), c = As(e, t, o, s), c === null && Xs(e, t, s, Oo, o), c === l) break;
          l = c;
        }
        l !== null && s.stopPropagation();
      } else Xs(e, t, s, null, o);
    }
  }
  var Oo = null;
  function As(e, t, o, s) {
    if (Oo = null, e = bs(s), e = Cr(e), e !== null) if (t = Sr(e), t === null) e = null;
    else if (o = t.tag, o === 13) {
      if (e = Zd(t), e !== null) return e;
      e = null;
    } else if (o === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Oo = e, null;
  }
  function mc(e) {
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
        switch (ig()) {
          case Ts:
            return 1;
          case nc:
            return 4;
          case Ro:
          case lg:
            return 16;
          case oc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var nr = null, Ds = null, Bo = null;
  function hc() {
    if (Bo) return Bo;
    var e, t = Ds, o = t.length, s, l = "value" in nr ? nr.value : nr.textContent, c = l.length;
    for (e = 0; e < o && t[e] === l[e]; e++) ;
    var m = o - e;
    for (s = 1; s <= m && t[o - s] === l[c - s]; s++) ;
    return Bo = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function $o(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Uo() {
    return !0;
  }
  function gc() {
    return !1;
  }
  function pt(e) {
    function t(o, s, l, c, m) {
      this._reactName = o, this._targetInst = l, this.type = s, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var w in e) e.hasOwnProperty(w) && (o = e[w], this[w] = o ? o(c) : c[w]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Uo : gc, this.isPropagationStopped = gc, this;
    }
    return K(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Uo);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Uo);
    }, persist: function() {
    }, isPersistent: Uo }), t;
  }
  var Yr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ls = pt(Yr), In = K({}, Yr, { view: 0, detail: 0 }), bg = pt(In), Vs, zs, Fn, Wo = K({}, In, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Fs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Fn && (Fn && e.type === "mousemove" ? (Vs = e.screenX - Fn.screenX, zs = e.screenY - Fn.screenY) : zs = Vs = 0, Fn = e), Vs);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : zs;
  } }), vc = pt(Wo), _g = K({}, Wo, { dataTransfer: 0 }), kg = pt(_g), Sg = K({}, In, { relatedTarget: 0 }), Is = pt(Sg), Cg = K({}, Yr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Tg = pt(Cg), Eg = K({}, Yr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Pg = pt(Eg), jg = K({}, Yr, { data: 0 }), yc = pt(jg), Mg = {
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
  }, Ng = {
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
  }, Rg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Ag(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Rg[e]) ? !!t[e] : !1;
  }
  function Fs() {
    return Ag;
  }
  var Dg = K({}, In, { key: function(e) {
    if (e.key) {
      var t = Mg[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = $o(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ng[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Fs, charCode: function(e) {
    return e.type === "keypress" ? $o(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? $o(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Lg = pt(Dg), Vg = K({}, Wo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), xc = pt(Vg), zg = K({}, In, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Fs }), Ig = pt(zg), Fg = K({}, Yr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Og = pt(Fg), Bg = K({}, Wo, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $g = pt(Bg), Ug = [9, 13, 27, 32], Os = f && "CompositionEvent" in window, On = null;
  f && "documentMode" in document && (On = document.documentMode);
  var Wg = f && "TextEvent" in window && !On, wc = f && (!Os || On && 8 < On && 11 >= On), bc = " ", _c = !1;
  function kc(e, t) {
    switch (e) {
      case "keyup":
        return Ug.indexOf(t.keyCode) !== -1;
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
  function Sc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Qr = !1;
  function Hg(e, t) {
    switch (e) {
      case "compositionend":
        return Sc(t);
      case "keypress":
        return t.which !== 32 ? null : (_c = !0, bc);
      case "textInput":
        return e = t.data, e === bc && _c ? null : e;
      default:
        return null;
    }
  }
  function Kg(e, t) {
    if (Qr) return e === "compositionend" || !Os && kc(e, t) ? (e = hc(), Bo = Ds = nr = null, Qr = !1, e) : null;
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
        return wc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Gg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Cc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Gg[e.type] : t === "textarea";
  }
  function Tc(e, t, o, s) {
    Kd(s), t = Qo(t, "onChange"), 0 < t.length && (o = new Ls("onChange", "change", null, o, s), e.push({ event: o, listeners: t }));
  }
  var Bn = null, $n = null;
  function Yg(e) {
    Wc(e, 0);
  }
  function Ho(e) {
    var t = en(e);
    if (Dd(t)) return e;
  }
  function Qg(e, t) {
    if (e === "change") return t;
  }
  var Ec = !1;
  if (f) {
    var Bs;
    if (f) {
      var $s = "oninput" in document;
      if (!$s) {
        var Pc = document.createElement("div");
        Pc.setAttribute("oninput", "return;"), $s = typeof Pc.oninput == "function";
      }
      Bs = $s;
    } else Bs = !1;
    Ec = Bs && (!document.documentMode || 9 < document.documentMode);
  }
  function jc() {
    Bn && (Bn.detachEvent("onpropertychange", Mc), $n = Bn = null);
  }
  function Mc(e) {
    if (e.propertyName === "value" && Ho($n)) {
      var t = [];
      Tc(t, $n, e, bs(e)), Xd(Yg, t);
    }
  }
  function Xg(e, t, o) {
    e === "focusin" ? (jc(), Bn = t, $n = o, Bn.attachEvent("onpropertychange", Mc)) : e === "focusout" && jc();
  }
  function Zg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ho($n);
  }
  function qg(e, t) {
    if (e === "click") return Ho(t);
  }
  function Jg(e, t) {
    if (e === "input" || e === "change") return Ho(t);
  }
  function ev(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ct = typeof Object.is == "function" ? Object.is : ev;
  function Un(e, t) {
    if (Ct(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var o = Object.keys(e), s = Object.keys(t);
    if (o.length !== s.length) return !1;
    for (s = 0; s < o.length; s++) {
      var l = o[s];
      if (!h.call(t, l) || !Ct(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Nc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Rc(e, t) {
    var o = Nc(e);
    e = 0;
    for (var s; o; ) {
      if (o.nodeType === 3) {
        if (s = e + o.textContent.length, e <= t && s >= t) return { node: o, offset: t - e };
        e = s;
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
      o = Nc(o);
    }
  }
  function Ac(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ac(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Dc() {
    for (var e = window, t = Po(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof t.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = t.contentWindow;
      else break;
      t = Po(e.document);
    }
    return t;
  }
  function Us(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function tv(e) {
    var t = Dc(), o = e.focusedElem, s = e.selectionRange;
    if (t !== o && o && o.ownerDocument && Ac(o.ownerDocument.documentElement, o)) {
      if (s !== null && Us(o)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in o) o.selectionStart = t, o.selectionEnd = Math.min(e, o.value.length);
        else if (e = (t = o.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = o.textContent.length, c = Math.min(s.start, l);
          s = s.end === void 0 ? c : Math.min(s.end, l), !e.extend && c > s && (l = s, s = c, c = l), l = Rc(o, c);
          var m = Rc(
            o,
            s
          );
          l && m && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== m.node || e.focusOffset !== m.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), c > s ? (e.addRange(t), e.extend(m.node, m.offset)) : (t.setEnd(m.node, m.offset), e.addRange(t)));
        }
      }
      for (t = [], e = o; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < t.length; o++) e = t[o], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var rv = f && "documentMode" in document && 11 >= document.documentMode, Xr = null, Ws = null, Wn = null, Hs = !1;
  function Lc(e, t, o) {
    var s = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Hs || Xr == null || Xr !== Po(s) || (s = Xr, "selectionStart" in s && Us(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Wn && Un(Wn, s) || (Wn = s, s = Qo(Ws, "onSelect"), 0 < s.length && (t = new Ls("onSelect", "select", null, t, o), e.push({ event: t, listeners: s }), t.target = Xr)));
  }
  function Ko(e, t) {
    var o = {};
    return o[e.toLowerCase()] = t.toLowerCase(), o["Webkit" + e] = "webkit" + t, o["Moz" + e] = "moz" + t, o;
  }
  var Zr = { animationend: Ko("Animation", "AnimationEnd"), animationiteration: Ko("Animation", "AnimationIteration"), animationstart: Ko("Animation", "AnimationStart"), transitionend: Ko("Transition", "TransitionEnd") }, Ks = {}, Vc = {};
  f && (Vc = document.createElement("div").style, "AnimationEvent" in window || (delete Zr.animationend.animation, delete Zr.animationiteration.animation, delete Zr.animationstart.animation), "TransitionEvent" in window || delete Zr.transitionend.transition);
  function Go(e) {
    if (Ks[e]) return Ks[e];
    if (!Zr[e]) return e;
    var t = Zr[e], o;
    for (o in t) if (t.hasOwnProperty(o) && o in Vc) return Ks[e] = t[o];
    return e;
  }
  var zc = Go("animationend"), Ic = Go("animationiteration"), Fc = Go("animationstart"), Oc = Go("transitionend"), Bc = /* @__PURE__ */ new Map(), $c = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function or(e, t) {
    Bc.set(e, t), p(t, [e]);
  }
  for (var Gs = 0; Gs < $c.length; Gs++) {
    var Ys = $c[Gs], nv = Ys.toLowerCase(), ov = Ys[0].toUpperCase() + Ys.slice(1);
    or(nv, "on" + ov);
  }
  or(zc, "onAnimationEnd"), or(Ic, "onAnimationIteration"), or(Fc, "onAnimationStart"), or("dblclick", "onDoubleClick"), or("focusin", "onFocus"), or("focusout", "onBlur"), or(Oc, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), p("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), p("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), p("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), p("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Hn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), av = new Set("cancel close invalid load scroll toggle".split(" ").concat(Hn));
  function Uc(e, t, o) {
    var s = e.type || "unknown-event";
    e.currentTarget = o, ng(s, t, void 0, e), e.currentTarget = null;
  }
  function Wc(e, t) {
    t = (t & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var s = e[o], l = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (t) for (var m = s.length - 1; 0 <= m; m--) {
          var w = s[m], _ = w.instance, j = w.currentTarget;
          if (w = w.listener, _ !== c && l.isPropagationStopped()) break e;
          Uc(l, w, j), c = _;
        }
        else for (m = 0; m < s.length; m++) {
          if (w = s[m], _ = w.instance, j = w.currentTarget, w = w.listener, _ !== c && l.isPropagationStopped()) break e;
          Uc(l, w, j), c = _;
        }
      }
    }
    if (No) throw e = Cs, No = !1, Cs = null, e;
  }
  function Ce(e, t) {
    var o = t[ri];
    o === void 0 && (o = t[ri] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    o.has(s) || (Hc(t, e, 2, !1), o.add(s));
  }
  function Qs(e, t, o) {
    var s = 0;
    t && (s |= 4), Hc(o, e, s, t);
  }
  var Yo = "_reactListening" + Math.random().toString(36).slice(2);
  function Kn(e) {
    if (!e[Yo]) {
      e[Yo] = !0, i.forEach(function(o) {
        o !== "selectionchange" && (av.has(o) || Qs(o, !1, e), Qs(o, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Yo] || (t[Yo] = !0, Qs("selectionchange", !1, t));
    }
  }
  function Hc(e, t, o, s) {
    switch (mc(t)) {
      case 1:
        var l = xg;
        break;
      case 4:
        l = wg;
        break;
      default:
        l = Rs;
    }
    o = l.bind(null, t, o, e), l = void 0, !Ss || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, o, { capture: !0, passive: l }) : e.addEventListener(t, o, !0) : l !== void 0 ? e.addEventListener(t, o, { passive: l }) : e.addEventListener(t, o, !1);
  }
  function Xs(e, t, o, s, l) {
    var c = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var m = s.tag;
      if (m === 3 || m === 4) {
        var w = s.stateNode.containerInfo;
        if (w === l || w.nodeType === 8 && w.parentNode === l) break;
        if (m === 4) for (m = s.return; m !== null; ) {
          var _ = m.tag;
          if ((_ === 3 || _ === 4) && (_ = m.stateNode.containerInfo, _ === l || _.nodeType === 8 && _.parentNode === l)) return;
          m = m.return;
        }
        for (; w !== null; ) {
          if (m = Cr(w), m === null) return;
          if (_ = m.tag, _ === 5 || _ === 6) {
            s = c = m;
            continue e;
          }
          w = w.parentNode;
        }
      }
      s = s.return;
    }
    Xd(function() {
      var j = c, V = bs(o), z = [];
      e: {
        var D = Bc.get(e);
        if (D !== void 0) {
          var G = Ls, Q = e;
          switch (e) {
            case "keypress":
              if ($o(o) === 0) break e;
            case "keydown":
            case "keyup":
              G = Lg;
              break;
            case "focusin":
              Q = "focus", G = Is;
              break;
            case "focusout":
              Q = "blur", G = Is;
              break;
            case "beforeblur":
            case "afterblur":
              G = Is;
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
              G = vc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              G = kg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              G = Ig;
              break;
            case zc:
            case Ic:
            case Fc:
              G = Tg;
              break;
            case Oc:
              G = Og;
              break;
            case "scroll":
              G = bg;
              break;
            case "wheel":
              G = $g;
              break;
            case "copy":
            case "cut":
            case "paste":
              G = Pg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              G = xc;
          }
          var J = (t & 4) !== 0, Le = !J && e === "scroll", C = J ? D !== null ? D + "Capture" : null : D;
          J = [];
          for (var k = j, E; k !== null; ) {
            E = k;
            var U = E.stateNode;
            if (E.tag === 5 && U !== null && (E = U, C !== null && (U = Pn(k, C), U != null && J.push(Gn(k, U, E)))), Le) break;
            k = k.return;
          }
          0 < J.length && (D = new G(D, Q, null, o, V), z.push({ event: D, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (D = e === "mouseover" || e === "pointerover", G = e === "mouseout" || e === "pointerout", D && o !== ws && (Q = o.relatedTarget || o.fromElement) && (Cr(Q) || Q[Ut])) break e;
          if ((G || D) && (D = V.window === V ? V : (D = V.ownerDocument) ? D.defaultView || D.parentWindow : window, G ? (Q = o.relatedTarget || o.toElement, G = j, Q = Q ? Cr(Q) : null, Q !== null && (Le = Sr(Q), Q !== Le || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (G = null, Q = j), G !== Q)) {
            if (J = vc, U = "onMouseLeave", C = "onMouseEnter", k = "mouse", (e === "pointerout" || e === "pointerover") && (J = xc, U = "onPointerLeave", C = "onPointerEnter", k = "pointer"), Le = G == null ? D : en(G), E = Q == null ? D : en(Q), D = new J(U, k + "leave", G, o, V), D.target = Le, D.relatedTarget = E, U = null, Cr(V) === j && (J = new J(C, k + "enter", Q, o, V), J.target = E, J.relatedTarget = Le, U = J), Le = U, G && Q) t: {
              for (J = G, C = Q, k = 0, E = J; E; E = qr(E)) k++;
              for (E = 0, U = C; U; U = qr(U)) E++;
              for (; 0 < k - E; ) J = qr(J), k--;
              for (; 0 < E - k; ) C = qr(C), E--;
              for (; k--; ) {
                if (J === C || C !== null && J === C.alternate) break t;
                J = qr(J), C = qr(C);
              }
              J = null;
            }
            else J = null;
            G !== null && Kc(z, D, G, J, !1), Q !== null && Le !== null && Kc(z, Le, Q, J, !0);
          }
        }
        e: {
          if (D = j ? en(j) : window, G = D.nodeName && D.nodeName.toLowerCase(), G === "select" || G === "input" && D.type === "file") var ee = Qg;
          else if (Cc(D)) if (Ec) ee = Jg;
          else {
            ee = Zg;
            var re = Xg;
          }
          else (G = D.nodeName) && G.toLowerCase() === "input" && (D.type === "checkbox" || D.type === "radio") && (ee = qg);
          if (ee && (ee = ee(e, j))) {
            Tc(z, ee, o, V);
            break e;
          }
          re && re(e, D, j), e === "focusout" && (re = D._wrapperState) && re.controlled && D.type === "number" && hs(D, "number", D.value);
        }
        switch (re = j ? en(j) : window, e) {
          case "focusin":
            (Cc(re) || re.contentEditable === "true") && (Xr = re, Ws = j, Wn = null);
            break;
          case "focusout":
            Wn = Ws = Xr = null;
            break;
          case "mousedown":
            Hs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Hs = !1, Lc(z, o, V);
            break;
          case "selectionchange":
            if (rv) break;
          case "keydown":
          case "keyup":
            Lc(z, o, V);
        }
        var ne;
        if (Os) e: {
          switch (e) {
            case "compositionstart":
              var ae = "onCompositionStart";
              break e;
            case "compositionend":
              ae = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ae = "onCompositionUpdate";
              break e;
          }
          ae = void 0;
        }
        else Qr ? kc(e, o) && (ae = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (ae = "onCompositionStart");
        ae && (wc && o.locale !== "ko" && (Qr || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && Qr && (ne = hc()) : (nr = V, Ds = "value" in nr ? nr.value : nr.textContent, Qr = !0)), re = Qo(j, ae), 0 < re.length && (ae = new yc(ae, e, null, o, V), z.push({ event: ae, listeners: re }), ne ? ae.data = ne : (ne = Sc(o), ne !== null && (ae.data = ne)))), (ne = Wg ? Hg(e, o) : Kg(e, o)) && (j = Qo(j, "onBeforeInput"), 0 < j.length && (V = new yc("onBeforeInput", "beforeinput", null, o, V), z.push({ event: V, listeners: j }), V.data = ne));
      }
      Wc(z, t);
    });
  }
  function Gn(e, t, o) {
    return { instance: e, listener: t, currentTarget: o };
  }
  function Qo(e, t) {
    for (var o = t + "Capture", s = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = Pn(e, o), c != null && s.unshift(Gn(e, c, l)), c = Pn(e, t), c != null && s.push(Gn(e, c, l))), e = e.return;
    }
    return s;
  }
  function qr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Kc(e, t, o, s, l) {
    for (var c = t._reactName, m = []; o !== null && o !== s; ) {
      var w = o, _ = w.alternate, j = w.stateNode;
      if (_ !== null && _ === s) break;
      w.tag === 5 && j !== null && (w = j, l ? (_ = Pn(o, c), _ != null && m.unshift(Gn(o, _, w))) : l || (_ = Pn(o, c), _ != null && m.push(Gn(o, _, w)))), o = o.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var sv = /\r\n?/g, iv = /\u0000|\uFFFD/g;
  function Gc(e) {
    return (typeof e == "string" ? e : "" + e).replace(sv, `
`).replace(iv, "");
  }
  function Xo(e, t, o) {
    if (t = Gc(t), Gc(e) !== t && o) throw Error(a(425));
  }
  function Zo() {
  }
  var Zs = null, qs = null;
  function Js(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ei = typeof setTimeout == "function" ? setTimeout : void 0, lv = typeof clearTimeout == "function" ? clearTimeout : void 0, Yc = typeof Promise == "function" ? Promise : void 0, dv = typeof queueMicrotask == "function" ? queueMicrotask : typeof Yc < "u" ? function(e) {
    return Yc.resolve(null).then(e).catch(cv);
  } : ei;
  function cv(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ti(e, t) {
    var o = t, s = 0;
    do {
      var l = o.nextSibling;
      if (e.removeChild(o), l && l.nodeType === 8) if (o = l.data, o === "/$") {
        if (s === 0) {
          e.removeChild(l), zn(t);
          return;
        }
        s--;
      } else o !== "$" && o !== "$?" && o !== "$!" || s++;
      o = l;
    } while (o);
    zn(t);
  }
  function ar(e) {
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
  function Qc(e) {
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
  var Jr = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + Jr, Yn = "__reactProps$" + Jr, Ut = "__reactContainer$" + Jr, ri = "__reactEvents$" + Jr, uv = "__reactListeners$" + Jr, pv = "__reactHandles$" + Jr;
  function Cr(e) {
    var t = e[Lt];
    if (t) return t;
    for (var o = e.parentNode; o; ) {
      if (t = o[Ut] || o[Lt]) {
        if (o = t.alternate, t.child !== null || o !== null && o.child !== null) for (e = Qc(e); e !== null; ) {
          if (o = e[Lt]) return o;
          e = Qc(e);
        }
        return t;
      }
      e = o, o = e.parentNode;
    }
    return null;
  }
  function Qn(e) {
    return e = e[Lt] || e[Ut], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function en(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function qo(e) {
    return e[Yn] || null;
  }
  var ni = [], tn = -1;
  function sr(e) {
    return { current: e };
  }
  function Te(e) {
    0 > tn || (e.current = ni[tn], ni[tn] = null, tn--);
  }
  function ke(e, t) {
    tn++, ni[tn] = e.current, e.current = t;
  }
  var ir = {}, Ye = sr(ir), ot = sr(!1), Tr = ir;
  function rn(e, t) {
    var o = e.type.contextTypes;
    if (!o) return ir;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in o) l[c] = t[c];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function at(e) {
    return e = e.childContextTypes, e != null;
  }
  function Jo() {
    Te(ot), Te(Ye);
  }
  function Xc(e, t, o) {
    if (Ye.current !== ir) throw Error(a(168));
    ke(Ye, t), ke(ot, o);
  }
  function Zc(e, t, o) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return o;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(a(108, _e(e) || "Unknown", l));
    return K({}, o, s);
  }
  function ea(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || ir, Tr = Ye.current, ke(Ye, e), ke(ot, ot.current), !0;
  }
  function qc(e, t, o) {
    var s = e.stateNode;
    if (!s) throw Error(a(169));
    o ? (e = Zc(e, t, Tr), s.__reactInternalMemoizedMergedChildContext = e, Te(ot), Te(Ye), ke(Ye, e)) : Te(ot), ke(ot, o);
  }
  var Wt = null, ta = !1, oi = !1;
  function Jc(e) {
    Wt === null ? Wt = [e] : Wt.push(e);
  }
  function fv(e) {
    ta = !0, Jc(e);
  }
  function lr() {
    if (!oi && Wt !== null) {
      oi = !0;
      var e = 0, t = xe;
      try {
        var o = Wt;
        for (xe = 1; e < o.length; e++) {
          var s = o[e];
          do
            s = s(!0);
          while (s !== null);
        }
        Wt = null, ta = !1;
      } catch (l) {
        throw Wt !== null && (Wt = Wt.slice(e + 1)), tc(Ts, lr), l;
      } finally {
        xe = t, oi = !1;
      }
    }
    return null;
  }
  var nn = [], on = 0, ra = null, na = 0, gt = [], vt = 0, Er = null, Ht = 1, Kt = "";
  function Pr(e, t) {
    nn[on++] = na, nn[on++] = ra, ra = e, na = t;
  }
  function eu(e, t, o) {
    gt[vt++] = Ht, gt[vt++] = Kt, gt[vt++] = Er, Er = e;
    var s = Ht;
    e = Kt;
    var l = 32 - St(s) - 1;
    s &= ~(1 << l), o += 1;
    var c = 32 - St(t) + l;
    if (30 < c) {
      var m = l - l % 5;
      c = (s & (1 << m) - 1).toString(32), s >>= m, l -= m, Ht = 1 << 32 - St(t) + l | o << l | s, Kt = c + e;
    } else Ht = 1 << c | o << l | s, Kt = e;
  }
  function ai(e) {
    e.return !== null && (Pr(e, 1), eu(e, 1, 0));
  }
  function si(e) {
    for (; e === ra; ) ra = nn[--on], nn[on] = null, na = nn[--on], nn[on] = null;
    for (; e === Er; ) Er = gt[--vt], gt[vt] = null, Kt = gt[--vt], gt[vt] = null, Ht = gt[--vt], gt[vt] = null;
  }
  var ft = null, mt = null, Pe = !1, Tt = null;
  function tu(e, t) {
    var o = bt(5, null, null, 0);
    o.elementType = "DELETED", o.stateNode = t, o.return = e, t = e.deletions, t === null ? (e.deletions = [o], e.flags |= 16) : t.push(o);
  }
  function ru(e, t) {
    switch (e.tag) {
      case 5:
        var o = e.type;
        return t = t.nodeType !== 1 || o.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ft = e, mt = ar(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ft = e, mt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (o = Er !== null ? { id: Ht, overflow: Kt } : null, e.memoizedState = { dehydrated: t, treeContext: o, retryLane: 1073741824 }, o = bt(18, null, null, 0), o.stateNode = t, o.return = e, e.child = o, ft = e, mt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ii(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function li(e) {
    if (Pe) {
      var t = mt;
      if (t) {
        var o = t;
        if (!ru(e, t)) {
          if (ii(e)) throw Error(a(418));
          t = ar(o.nextSibling);
          var s = ft;
          t && ru(e, t) ? tu(s, o) : (e.flags = e.flags & -4097 | 2, Pe = !1, ft = e);
        }
      } else {
        if (ii(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, Pe = !1, ft = e;
      }
    }
  }
  function nu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ft = e;
  }
  function oa(e) {
    if (e !== ft) return !1;
    if (!Pe) return nu(e), Pe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Js(e.type, e.memoizedProps)), t && (t = mt)) {
      if (ii(e)) throw ou(), Error(a(418));
      for (; t; ) tu(e, t), t = ar(t.nextSibling);
    }
    if (nu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var o = e.data;
            if (o === "/$") {
              if (t === 0) {
                mt = ar(e.nextSibling);
                break e;
              }
              t--;
            } else o !== "$" && o !== "$!" && o !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        mt = null;
      }
    } else mt = ft ? ar(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ou() {
    for (var e = mt; e; ) e = ar(e.nextSibling);
  }
  function an() {
    mt = ft = null, Pe = !1;
  }
  function di(e) {
    Tt === null ? Tt = [e] : Tt.push(e);
  }
  var mv = F.ReactCurrentBatchConfig;
  function Xn(e, t, o) {
    if (e = o.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (o._owner) {
        if (o = o._owner, o) {
          if (o.tag !== 1) throw Error(a(309));
          var s = o.stateNode;
        }
        if (!s) throw Error(a(147, e));
        var l = s, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(m) {
          var w = l.refs;
          m === null ? delete w[c] : w[c] = m;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!o._owner) throw Error(a(290, e));
    }
    return e;
  }
  function aa(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function au(e) {
    var t = e._init;
    return t(e._payload);
  }
  function su(e) {
    function t(C, k) {
      if (e) {
        var E = C.deletions;
        E === null ? (C.deletions = [k], C.flags |= 16) : E.push(k);
      }
    }
    function o(C, k) {
      if (!e) return null;
      for (; k !== null; ) t(C, k), k = k.sibling;
      return null;
    }
    function s(C, k) {
      for (C = /* @__PURE__ */ new Map(); k !== null; ) k.key !== null ? C.set(k.key, k) : C.set(k.index, k), k = k.sibling;
      return C;
    }
    function l(C, k) {
      return C = gr(C, k), C.index = 0, C.sibling = null, C;
    }
    function c(C, k, E) {
      return C.index = E, e ? (E = C.alternate, E !== null ? (E = E.index, E < k ? (C.flags |= 2, k) : E) : (C.flags |= 2, k)) : (C.flags |= 1048576, k);
    }
    function m(C) {
      return e && C.alternate === null && (C.flags |= 2), C;
    }
    function w(C, k, E, U) {
      return k === null || k.tag !== 6 ? (k = el(E, C.mode, U), k.return = C, k) : (k = l(k, E), k.return = C, k);
    }
    function _(C, k, E, U) {
      var ee = E.type;
      return ee === te ? V(C, k, E.props.children, U, E.key) : k !== null && (k.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === le && au(ee) === k.type) ? (U = l(k, E.props), U.ref = Xn(C, k, E), U.return = C, U) : (U = ja(E.type, E.key, E.props, null, C.mode, U), U.ref = Xn(C, k, E), U.return = C, U);
    }
    function j(C, k, E, U) {
      return k === null || k.tag !== 4 || k.stateNode.containerInfo !== E.containerInfo || k.stateNode.implementation !== E.implementation ? (k = tl(E, C.mode, U), k.return = C, k) : (k = l(k, E.children || []), k.return = C, k);
    }
    function V(C, k, E, U, ee) {
      return k === null || k.tag !== 7 ? (k = Vr(E, C.mode, U, ee), k.return = C, k) : (k = l(k, E), k.return = C, k);
    }
    function z(C, k, E) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return k = el("" + k, C.mode, E), k.return = C, k;
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Z:
            return E = ja(k.type, k.key, k.props, null, C.mode, E), E.ref = Xn(C, null, k), E.return = C, E;
          case oe:
            return k = tl(k, C.mode, E), k.return = C, k;
          case le:
            var U = k._init;
            return z(C, U(k._payload), E);
        }
        if (Cn(k) || q(k)) return k = Vr(k, C.mode, E, null), k.return = C, k;
        aa(C, k);
      }
      return null;
    }
    function D(C, k, E, U) {
      var ee = k !== null ? k.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return ee !== null ? null : w(C, k, "" + E, U);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Z:
            return E.key === ee ? _(C, k, E, U) : null;
          case oe:
            return E.key === ee ? j(C, k, E, U) : null;
          case le:
            return ee = E._init, D(
              C,
              k,
              ee(E._payload),
              U
            );
        }
        if (Cn(E) || q(E)) return ee !== null ? null : V(C, k, E, U, null);
        aa(C, E);
      }
      return null;
    }
    function G(C, k, E, U, ee) {
      if (typeof U == "string" && U !== "" || typeof U == "number") return C = C.get(E) || null, w(k, C, "" + U, ee);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case Z:
            return C = C.get(U.key === null ? E : U.key) || null, _(k, C, U, ee);
          case oe:
            return C = C.get(U.key === null ? E : U.key) || null, j(k, C, U, ee);
          case le:
            var re = U._init;
            return G(C, k, E, re(U._payload), ee);
        }
        if (Cn(U) || q(U)) return C = C.get(E) || null, V(k, C, U, ee, null);
        aa(k, U);
      }
      return null;
    }
    function Q(C, k, E, U) {
      for (var ee = null, re = null, ne = k, ae = k = 0, Ue = null; ne !== null && ae < E.length; ae++) {
        ne.index > ae ? (Ue = ne, ne = null) : Ue = ne.sibling;
        var ve = D(C, ne, E[ae], U);
        if (ve === null) {
          ne === null && (ne = Ue);
          break;
        }
        e && ne && ve.alternate === null && t(C, ne), k = c(ve, k, ae), re === null ? ee = ve : re.sibling = ve, re = ve, ne = Ue;
      }
      if (ae === E.length) return o(C, ne), Pe && Pr(C, ae), ee;
      if (ne === null) {
        for (; ae < E.length; ae++) ne = z(C, E[ae], U), ne !== null && (k = c(ne, k, ae), re === null ? ee = ne : re.sibling = ne, re = ne);
        return Pe && Pr(C, ae), ee;
      }
      for (ne = s(C, ne); ae < E.length; ae++) Ue = G(ne, C, ae, E[ae], U), Ue !== null && (e && Ue.alternate !== null && ne.delete(Ue.key === null ? ae : Ue.key), k = c(Ue, k, ae), re === null ? ee = Ue : re.sibling = Ue, re = Ue);
      return e && ne.forEach(function(vr) {
        return t(C, vr);
      }), Pe && Pr(C, ae), ee;
    }
    function J(C, k, E, U) {
      var ee = q(E);
      if (typeof ee != "function") throw Error(a(150));
      if (E = ee.call(E), E == null) throw Error(a(151));
      for (var re = ee = null, ne = k, ae = k = 0, Ue = null, ve = E.next(); ne !== null && !ve.done; ae++, ve = E.next()) {
        ne.index > ae ? (Ue = ne, ne = null) : Ue = ne.sibling;
        var vr = D(C, ne, ve.value, U);
        if (vr === null) {
          ne === null && (ne = Ue);
          break;
        }
        e && ne && vr.alternate === null && t(C, ne), k = c(vr, k, ae), re === null ? ee = vr : re.sibling = vr, re = vr, ne = Ue;
      }
      if (ve.done) return o(
        C,
        ne
      ), Pe && Pr(C, ae), ee;
      if (ne === null) {
        for (; !ve.done; ae++, ve = E.next()) ve = z(C, ve.value, U), ve !== null && (k = c(ve, k, ae), re === null ? ee = ve : re.sibling = ve, re = ve);
        return Pe && Pr(C, ae), ee;
      }
      for (ne = s(C, ne); !ve.done; ae++, ve = E.next()) ve = G(ne, C, ae, ve.value, U), ve !== null && (e && ve.alternate !== null && ne.delete(ve.key === null ? ae : ve.key), k = c(ve, k, ae), re === null ? ee = ve : re.sibling = ve, re = ve);
      return e && ne.forEach(function(Gv) {
        return t(C, Gv);
      }), Pe && Pr(C, ae), ee;
    }
    function Le(C, k, E, U) {
      if (typeof E == "object" && E !== null && E.type === te && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Z:
            e: {
              for (var ee = E.key, re = k; re !== null; ) {
                if (re.key === ee) {
                  if (ee = E.type, ee === te) {
                    if (re.tag === 7) {
                      o(C, re.sibling), k = l(re, E.props.children), k.return = C, C = k;
                      break e;
                    }
                  } else if (re.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === le && au(ee) === re.type) {
                    o(C, re.sibling), k = l(re, E.props), k.ref = Xn(C, re, E), k.return = C, C = k;
                    break e;
                  }
                  o(C, re);
                  break;
                } else t(C, re);
                re = re.sibling;
              }
              E.type === te ? (k = Vr(E.props.children, C.mode, U, E.key), k.return = C, C = k) : (U = ja(E.type, E.key, E.props, null, C.mode, U), U.ref = Xn(C, k, E), U.return = C, C = U);
            }
            return m(C);
          case oe:
            e: {
              for (re = E.key; k !== null; ) {
                if (k.key === re) if (k.tag === 4 && k.stateNode.containerInfo === E.containerInfo && k.stateNode.implementation === E.implementation) {
                  o(C, k.sibling), k = l(k, E.children || []), k.return = C, C = k;
                  break e;
                } else {
                  o(C, k);
                  break;
                }
                else t(C, k);
                k = k.sibling;
              }
              k = tl(E, C.mode, U), k.return = C, C = k;
            }
            return m(C);
          case le:
            return re = E._init, Le(C, k, re(E._payload), U);
        }
        if (Cn(E)) return Q(C, k, E, U);
        if (q(E)) return J(C, k, E, U);
        aa(C, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, k !== null && k.tag === 6 ? (o(C, k.sibling), k = l(k, E), k.return = C, C = k) : (o(C, k), k = el(E, C.mode, U), k.return = C, C = k), m(C)) : o(C, k);
    }
    return Le;
  }
  var sn = su(!0), iu = su(!1), sa = sr(null), ia = null, ln = null, ci = null;
  function ui() {
    ci = ln = ia = null;
  }
  function pi(e) {
    var t = sa.current;
    Te(sa), e._currentValue = t;
  }
  function fi(e, t, o) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === o) break;
      e = e.return;
    }
  }
  function dn(e, t) {
    ia = e, ci = ln = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (st = !0), e.firstContext = null);
  }
  function yt(e) {
    var t = e._currentValue;
    if (ci !== e) if (e = { context: e, memoizedValue: t, next: null }, ln === null) {
      if (ia === null) throw Error(a(308));
      ln = e, ia.dependencies = { lanes: 0, firstContext: e };
    } else ln = ln.next = e;
    return t;
  }
  var jr = null;
  function mi(e) {
    jr === null ? jr = [e] : jr.push(e);
  }
  function lu(e, t, o, s) {
    var l = t.interleaved;
    return l === null ? (o.next = o, mi(t)) : (o.next = l.next, l.next = o), t.interleaved = o, Gt(e, s);
  }
  function Gt(e, t) {
    e.lanes |= t;
    var o = e.alternate;
    for (o !== null && (o.lanes |= t), o = e, e = e.return; e !== null; ) e.childLanes |= t, o = e.alternate, o !== null && (o.childLanes |= t), o = e, e = e.return;
    return o.tag === 3 ? o.stateNode : null;
  }
  var dr = !1;
  function hi(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function du(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Yt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function cr(e, t, o) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (me & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Gt(e, o);
    }
    return l = s.interleaved, l === null ? (t.next = t, mi(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Gt(e, o);
  }
  function la(e, t, o) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (o & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, o |= s, t.lanes = o, js(e, o);
    }
  }
  function cu(e, t) {
    var o = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, o === s)) {
      var l = null, c = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var m = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
          c === null ? l = c = m : c = c.next = m, o = o.next;
        } while (o !== null);
        c === null ? l = c = t : c = c.next = t;
      } else l = c = t;
      o = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: c, shared: s.shared, effects: s.effects }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = t : e.next = t, o.lastBaseUpdate = t;
  }
  function da(e, t, o, s) {
    var l = e.updateQueue;
    dr = !1;
    var c = l.firstBaseUpdate, m = l.lastBaseUpdate, w = l.shared.pending;
    if (w !== null) {
      l.shared.pending = null;
      var _ = w, j = _.next;
      _.next = null, m === null ? c = j : m.next = j, m = _;
      var V = e.alternate;
      V !== null && (V = V.updateQueue, w = V.lastBaseUpdate, w !== m && (w === null ? V.firstBaseUpdate = j : w.next = j, V.lastBaseUpdate = _));
    }
    if (c !== null) {
      var z = l.baseState;
      m = 0, V = j = _ = null, w = c;
      do {
        var D = w.lane, G = w.eventTime;
        if ((s & D) === D) {
          V !== null && (V = V.next = {
            eventTime: G,
            lane: 0,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          });
          e: {
            var Q = e, J = w;
            switch (D = t, G = o, J.tag) {
              case 1:
                if (Q = J.payload, typeof Q == "function") {
                  z = Q.call(G, z, D);
                  break e;
                }
                z = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = J.payload, D = typeof Q == "function" ? Q.call(G, z, D) : Q, D == null) break e;
                z = K({}, z, D);
                break e;
              case 2:
                dr = !0;
            }
          }
          w.callback !== null && w.lane !== 0 && (e.flags |= 64, D = l.effects, D === null ? l.effects = [w] : D.push(w));
        } else G = { eventTime: G, lane: D, tag: w.tag, payload: w.payload, callback: w.callback, next: null }, V === null ? (j = V = G, _ = z) : V = V.next = G, m |= D;
        if (w = w.next, w === null) {
          if (w = l.shared.pending, w === null) break;
          D = w, w = D.next, D.next = null, l.lastBaseUpdate = D, l.shared.pending = null;
        }
      } while (!0);
      if (V === null && (_ = z), l.baseState = _, l.firstBaseUpdate = j, l.lastBaseUpdate = V, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          m |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      Rr |= m, e.lanes = m, e.memoizedState = z;
    }
  }
  function uu(e, t, o) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = o, typeof l != "function") throw Error(a(191, l));
        l.call(s);
      }
    }
  }
  var Zn = {}, Vt = sr(Zn), qn = sr(Zn), Jn = sr(Zn);
  function Mr(e) {
    if (e === Zn) throw Error(a(174));
    return e;
  }
  function gi(e, t) {
    switch (ke(Jn, t), ke(qn, e), ke(Vt, Zn), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : vs(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = vs(t, e);
    }
    Te(Vt), ke(Vt, t);
  }
  function cn() {
    Te(Vt), Te(qn), Te(Jn);
  }
  function pu(e) {
    Mr(Jn.current);
    var t = Mr(Vt.current), o = vs(t, e.type);
    t !== o && (ke(qn, e), ke(Vt, o));
  }
  function vi(e) {
    qn.current === e && (Te(Vt), Te(qn));
  }
  var je = sr(0);
  function ca(e) {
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
  var yi = [];
  function xi() {
    for (var e = 0; e < yi.length; e++) yi[e]._workInProgressVersionPrimary = null;
    yi.length = 0;
  }
  var ua = F.ReactCurrentDispatcher, wi = F.ReactCurrentBatchConfig, Nr = 0, Me = null, Ie = null, Be = null, pa = !1, eo = !1, to = 0, hv = 0;
  function Qe() {
    throw Error(a(321));
  }
  function bi(e, t) {
    if (t === null) return !1;
    for (var o = 0; o < t.length && o < e.length; o++) if (!Ct(e[o], t[o])) return !1;
    return !0;
  }
  function _i(e, t, o, s, l, c) {
    if (Nr = c, Me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ua.current = e === null || e.memoizedState === null ? xv : wv, e = o(s, l), eo) {
      c = 0;
      do {
        if (eo = !1, to = 0, 25 <= c) throw Error(a(301));
        c += 1, Be = Ie = null, t.updateQueue = null, ua.current = bv, e = o(s, l);
      } while (eo);
    }
    if (ua.current = ha, t = Ie !== null && Ie.next !== null, Nr = 0, Be = Ie = Me = null, pa = !1, t) throw Error(a(300));
    return e;
  }
  function ki() {
    var e = to !== 0;
    return to = 0, e;
  }
  function zt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Be === null ? Me.memoizedState = Be = e : Be = Be.next = e, Be;
  }
  function xt() {
    if (Ie === null) {
      var e = Me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ie.next;
    var t = Be === null ? Me.memoizedState : Be.next;
    if (t !== null) Be = t, Ie = e;
    else {
      if (e === null) throw Error(a(310));
      Ie = e, e = { memoizedState: Ie.memoizedState, baseState: Ie.baseState, baseQueue: Ie.baseQueue, queue: Ie.queue, next: null }, Be === null ? Me.memoizedState = Be = e : Be = Be.next = e;
    }
    return Be;
  }
  function ro(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Si(e) {
    var t = xt(), o = t.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = e;
    var s = Ie, l = s.baseQueue, c = o.pending;
    if (c !== null) {
      if (l !== null) {
        var m = l.next;
        l.next = c.next, c.next = m;
      }
      s.baseQueue = l = c, o.pending = null;
    }
    if (l !== null) {
      c = l.next, s = s.baseState;
      var w = m = null, _ = null, j = c;
      do {
        var V = j.lane;
        if ((Nr & V) === V) _ !== null && (_ = _.next = { lane: 0, action: j.action, hasEagerState: j.hasEagerState, eagerState: j.eagerState, next: null }), s = j.hasEagerState ? j.eagerState : e(s, j.action);
        else {
          var z = {
            lane: V,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          };
          _ === null ? (w = _ = z, m = s) : _ = _.next = z, Me.lanes |= V, Rr |= V;
        }
        j = j.next;
      } while (j !== null && j !== c);
      _ === null ? m = s : _.next = w, Ct(s, t.memoizedState) || (st = !0), t.memoizedState = s, t.baseState = m, t.baseQueue = _, o.lastRenderedState = s;
    }
    if (e = o.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, Me.lanes |= c, Rr |= c, l = l.next;
      while (l !== e);
    } else l === null && (o.lanes = 0);
    return [t.memoizedState, o.dispatch];
  }
  function Ci(e) {
    var t = xt(), o = t.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = e;
    var s = o.dispatch, l = o.pending, c = t.memoizedState;
    if (l !== null) {
      o.pending = null;
      var m = l = l.next;
      do
        c = e(c, m.action), m = m.next;
      while (m !== l);
      Ct(c, t.memoizedState) || (st = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), o.lastRenderedState = c;
    }
    return [c, s];
  }
  function fu() {
  }
  function mu(e, t) {
    var o = Me, s = xt(), l = t(), c = !Ct(s.memoizedState, l);
    if (c && (s.memoizedState = l, st = !0), s = s.queue, Ti(vu.bind(null, o, s, e), [e]), s.getSnapshot !== t || c || Be !== null && Be.memoizedState.tag & 1) {
      if (o.flags |= 2048, no(9, gu.bind(null, o, s, l, t), void 0, null), $e === null) throw Error(a(349));
      (Nr & 30) !== 0 || hu(o, t, l);
    }
    return l;
  }
  function hu(e, t, o) {
    e.flags |= 16384, e = { getSnapshot: t, value: o }, t = Me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Me.updateQueue = t, t.stores = [e]) : (o = t.stores, o === null ? t.stores = [e] : o.push(e));
  }
  function gu(e, t, o, s) {
    t.value = o, t.getSnapshot = s, yu(t) && xu(e);
  }
  function vu(e, t, o) {
    return o(function() {
      yu(t) && xu(e);
    });
  }
  function yu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var o = t();
      return !Ct(e, o);
    } catch {
      return !0;
    }
  }
  function xu(e) {
    var t = Gt(e, 1);
    t !== null && Mt(t, e, 1, -1);
  }
  function wu(e) {
    var t = zt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ro, lastRenderedState: e }, t.queue = e, e = e.dispatch = yv.bind(null, Me, e), [t.memoizedState, e];
  }
  function no(e, t, o, s) {
    return e = { tag: e, create: t, destroy: o, deps: s, next: null }, t = Me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Me.updateQueue = t, t.lastEffect = e.next = e) : (o = t.lastEffect, o === null ? t.lastEffect = e.next = e : (s = o.next, o.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function bu() {
    return xt().memoizedState;
  }
  function fa(e, t, o, s) {
    var l = zt();
    Me.flags |= e, l.memoizedState = no(1 | t, o, void 0, s === void 0 ? null : s);
  }
  function ma(e, t, o, s) {
    var l = xt();
    s = s === void 0 ? null : s;
    var c = void 0;
    if (Ie !== null) {
      var m = Ie.memoizedState;
      if (c = m.destroy, s !== null && bi(s, m.deps)) {
        l.memoizedState = no(t, o, c, s);
        return;
      }
    }
    Me.flags |= e, l.memoizedState = no(1 | t, o, c, s);
  }
  function _u(e, t) {
    return fa(8390656, 8, e, t);
  }
  function Ti(e, t) {
    return ma(2048, 8, e, t);
  }
  function ku(e, t) {
    return ma(4, 2, e, t);
  }
  function Su(e, t) {
    return ma(4, 4, e, t);
  }
  function Cu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Tu(e, t, o) {
    return o = o != null ? o.concat([e]) : null, ma(4, 4, Cu.bind(null, t, e), o);
  }
  function Ei() {
  }
  function Eu(e, t) {
    var o = xt();
    t = t === void 0 ? null : t;
    var s = o.memoizedState;
    return s !== null && t !== null && bi(t, s[1]) ? s[0] : (o.memoizedState = [e, t], e);
  }
  function Pu(e, t) {
    var o = xt();
    t = t === void 0 ? null : t;
    var s = o.memoizedState;
    return s !== null && t !== null && bi(t, s[1]) ? s[0] : (e = e(), o.memoizedState = [e, t], e);
  }
  function ju(e, t, o) {
    return (Nr & 21) === 0 ? (e.baseState && (e.baseState = !1, st = !0), e.memoizedState = o) : (Ct(o, t) || (o = ac(), Me.lanes |= o, Rr |= o, e.baseState = !0), t);
  }
  function gv(e, t) {
    var o = xe;
    xe = o !== 0 && 4 > o ? o : 4, e(!0);
    var s = wi.transition;
    wi.transition = {};
    try {
      e(!1), t();
    } finally {
      xe = o, wi.transition = s;
    }
  }
  function Mu() {
    return xt().memoizedState;
  }
  function vv(e, t, o) {
    var s = mr(e);
    if (o = { lane: s, action: o, hasEagerState: !1, eagerState: null, next: null }, Nu(e)) Ru(t, o);
    else if (o = lu(e, t, o, s), o !== null) {
      var l = tt();
      Mt(o, e, s, l), Au(o, t, s);
    }
  }
  function yv(e, t, o) {
    var s = mr(e), l = { lane: s, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (Nu(e)) Ru(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var m = t.lastRenderedState, w = c(m, o);
        if (l.hasEagerState = !0, l.eagerState = w, Ct(w, m)) {
          var _ = t.interleaved;
          _ === null ? (l.next = l, mi(t)) : (l.next = _.next, _.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      o = lu(e, t, l, s), o !== null && (l = tt(), Mt(o, e, s, l), Au(o, t, s));
    }
  }
  function Nu(e) {
    var t = e.alternate;
    return e === Me || t !== null && t === Me;
  }
  function Ru(e, t) {
    eo = pa = !0;
    var o = e.pending;
    o === null ? t.next = t : (t.next = o.next, o.next = t), e.pending = t;
  }
  function Au(e, t, o) {
    if ((o & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, o |= s, t.lanes = o, js(e, o);
    }
  }
  var ha = { readContext: yt, useCallback: Qe, useContext: Qe, useEffect: Qe, useImperativeHandle: Qe, useInsertionEffect: Qe, useLayoutEffect: Qe, useMemo: Qe, useReducer: Qe, useRef: Qe, useState: Qe, useDebugValue: Qe, useDeferredValue: Qe, useTransition: Qe, useMutableSource: Qe, useSyncExternalStore: Qe, useId: Qe, unstable_isNewReconciler: !1 }, xv = { readContext: yt, useCallback: function(e, t) {
    return zt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: yt, useEffect: _u, useImperativeHandle: function(e, t, o) {
    return o = o != null ? o.concat([e]) : null, fa(
      4194308,
      4,
      Cu.bind(null, t, e),
      o
    );
  }, useLayoutEffect: function(e, t) {
    return fa(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return fa(4, 2, e, t);
  }, useMemo: function(e, t) {
    var o = zt();
    return t = t === void 0 ? null : t, e = e(), o.memoizedState = [e, t], e;
  }, useReducer: function(e, t, o) {
    var s = zt();
    return t = o !== void 0 ? o(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = vv.bind(null, Me, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = zt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: wu, useDebugValue: Ei, useDeferredValue: function(e) {
    return zt().memoizedState = e;
  }, useTransition: function() {
    var e = wu(!1), t = e[0];
    return e = gv.bind(null, e[1]), zt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, o) {
    var s = Me, l = zt();
    if (Pe) {
      if (o === void 0) throw Error(a(407));
      o = o();
    } else {
      if (o = t(), $e === null) throw Error(a(349));
      (Nr & 30) !== 0 || hu(s, t, o);
    }
    l.memoizedState = o;
    var c = { value: o, getSnapshot: t };
    return l.queue = c, _u(vu.bind(
      null,
      s,
      c,
      e
    ), [e]), s.flags |= 2048, no(9, gu.bind(null, s, c, o, t), void 0, null), o;
  }, useId: function() {
    var e = zt(), t = $e.identifierPrefix;
    if (Pe) {
      var o = Kt, s = Ht;
      o = (s & ~(1 << 32 - St(s) - 1)).toString(32) + o, t = ":" + t + "R" + o, o = to++, 0 < o && (t += "H" + o.toString(32)), t += ":";
    } else o = hv++, t = ":" + t + "r" + o.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, wv = {
    readContext: yt,
    useCallback: Eu,
    useContext: yt,
    useEffect: Ti,
    useImperativeHandle: Tu,
    useInsertionEffect: ku,
    useLayoutEffect: Su,
    useMemo: Pu,
    useReducer: Si,
    useRef: bu,
    useState: function() {
      return Si(ro);
    },
    useDebugValue: Ei,
    useDeferredValue: function(e) {
      var t = xt();
      return ju(t, Ie.memoizedState, e);
    },
    useTransition: function() {
      var e = Si(ro)[0], t = xt().memoizedState;
      return [e, t];
    },
    useMutableSource: fu,
    useSyncExternalStore: mu,
    useId: Mu,
    unstable_isNewReconciler: !1
  }, bv = { readContext: yt, useCallback: Eu, useContext: yt, useEffect: Ti, useImperativeHandle: Tu, useInsertionEffect: ku, useLayoutEffect: Su, useMemo: Pu, useReducer: Ci, useRef: bu, useState: function() {
    return Ci(ro);
  }, useDebugValue: Ei, useDeferredValue: function(e) {
    var t = xt();
    return Ie === null ? t.memoizedState = e : ju(t, Ie.memoizedState, e);
  }, useTransition: function() {
    var e = Ci(ro)[0], t = xt().memoizedState;
    return [e, t];
  }, useMutableSource: fu, useSyncExternalStore: mu, useId: Mu, unstable_isNewReconciler: !1 };
  function Et(e, t) {
    if (e && e.defaultProps) {
      t = K({}, t), e = e.defaultProps;
      for (var o in e) t[o] === void 0 && (t[o] = e[o]);
      return t;
    }
    return t;
  }
  function Pi(e, t, o, s) {
    t = e.memoizedState, o = o(s, t), o = o == null ? t : K({}, t, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var ga = { isMounted: function(e) {
    return (e = e._reactInternals) ? Sr(e) === e : !1;
  }, enqueueSetState: function(e, t, o) {
    e = e._reactInternals;
    var s = tt(), l = mr(e), c = Yt(s, l);
    c.payload = t, o != null && (c.callback = o), t = cr(e, c, l), t !== null && (Mt(t, e, l, s), la(t, e, l));
  }, enqueueReplaceState: function(e, t, o) {
    e = e._reactInternals;
    var s = tt(), l = mr(e), c = Yt(s, l);
    c.tag = 1, c.payload = t, o != null && (c.callback = o), t = cr(e, c, l), t !== null && (Mt(t, e, l, s), la(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var o = tt(), s = mr(e), l = Yt(o, s);
    l.tag = 2, t != null && (l.callback = t), t = cr(e, l, s), t !== null && (Mt(t, e, s, o), la(t, e, s));
  } };
  function Du(e, t, o, s, l, c, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, m) : t.prototype && t.prototype.isPureReactComponent ? !Un(o, s) || !Un(l, c) : !0;
  }
  function Lu(e, t, o) {
    var s = !1, l = ir, c = t.contextType;
    return typeof c == "object" && c !== null ? c = yt(c) : (l = at(t) ? Tr : Ye.current, s = t.contextTypes, c = (s = s != null) ? rn(e, l) : ir), t = new t(o, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ga, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Vu(e, t, o, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(o, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(o, s), t.state !== e && ga.enqueueReplaceState(t, t.state, null);
  }
  function ji(e, t, o, s) {
    var l = e.stateNode;
    l.props = o, l.state = e.memoizedState, l.refs = {}, hi(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = yt(c) : (c = at(t) ? Tr : Ye.current, l.context = rn(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Pi(e, t, c, o), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ga.enqueueReplaceState(l, l.state, null), da(e, o, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function un(e, t) {
    try {
      var o = "", s = t;
      do
        o += he(s), s = s.return;
      while (s);
      var l = o;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Mi(e, t, o) {
    return { value: e, source: null, stack: o ?? null, digest: t ?? null };
  }
  function Ni(e, t) {
    try {
      console.error(t.value);
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  var _v = typeof WeakMap == "function" ? WeakMap : Map;
  function zu(e, t, o) {
    o = Yt(-1, o), o.tag = 3, o.payload = { element: null };
    var s = t.value;
    return o.callback = function() {
      ka || (ka = !0, Ki = s), Ni(e, t);
    }, o;
  }
  function Iu(e, t, o) {
    o = Yt(-1, o), o.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      o.payload = function() {
        return s(l);
      }, o.callback = function() {
        Ni(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (o.callback = function() {
      Ni(e, t), typeof s != "function" && (pr === null ? pr = /* @__PURE__ */ new Set([this]) : pr.add(this));
      var m = t.stack;
      this.componentDidCatch(t.value, { componentStack: m !== null ? m : "" });
    }), o;
  }
  function Fu(e, t, o) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new _v();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(o) || (l.add(o), e = Vv.bind(null, e, t, o), t.then(e, e));
  }
  function Ou(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Bu(e, t, o, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (t = Yt(-1, 1), t.tag = 2, cr(o, t, 1))), o.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var kv = F.ReactCurrentOwner, st = !1;
  function et(e, t, o, s) {
    t.child = e === null ? iu(t, null, o, s) : sn(t, e.child, o, s);
  }
  function $u(e, t, o, s, l) {
    o = o.render;
    var c = t.ref;
    return dn(t, l), s = _i(e, t, o, s, c, l), o = ki(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Pe && o && ai(t), t.flags |= 1, et(e, t, s, l), t.child);
  }
  function Uu(e, t, o, s, l) {
    if (e === null) {
      var c = o.type;
      return typeof c == "function" && !Ji(c) && c.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (t.tag = 15, t.type = c, Wu(e, t, c, s, l)) : (e = ja(o.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var m = c.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Un, o(m, s) && e.ref === t.ref) return Qt(e, t, l);
    }
    return t.flags |= 1, e = gr(c, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Wu(e, t, o, s, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Un(c, s) && e.ref === t.ref) if (st = !1, t.pendingProps = s = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (st = !0);
      else return t.lanes = e.lanes, Qt(e, t, l);
    }
    return Ri(e, t, o, s, l);
  }
  function Hu(e, t, o) {
    var s = t.pendingProps, l = s.children, c = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ke(fn, ht), ht |= o;
    else {
      if ((o & 1073741824) === 0) return e = c !== null ? c.baseLanes | o : o, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ke(fn, ht), ht |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = c !== null ? c.baseLanes : o, ke(fn, ht), ht |= s;
    }
    else c !== null ? (s = c.baseLanes | o, t.memoizedState = null) : s = o, ke(fn, ht), ht |= s;
    return et(e, t, l, o), t.child;
  }
  function Ku(e, t) {
    var o = t.ref;
    (e === null && o !== null || e !== null && e.ref !== o) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ri(e, t, o, s, l) {
    var c = at(o) ? Tr : Ye.current;
    return c = rn(t, c), dn(t, l), o = _i(e, t, o, s, c, l), s = ki(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Pe && s && ai(t), t.flags |= 1, et(e, t, o, l), t.child);
  }
  function Gu(e, t, o, s, l) {
    if (at(o)) {
      var c = !0;
      ea(t);
    } else c = !1;
    if (dn(t, l), t.stateNode === null) ya(e, t), Lu(t, o, s), ji(t, o, s, l), s = !0;
    else if (e === null) {
      var m = t.stateNode, w = t.memoizedProps;
      m.props = w;
      var _ = m.context, j = o.contextType;
      typeof j == "object" && j !== null ? j = yt(j) : (j = at(o) ? Tr : Ye.current, j = rn(t, j));
      var V = o.getDerivedStateFromProps, z = typeof V == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      z || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (w !== s || _ !== j) && Vu(t, m, s, j), dr = !1;
      var D = t.memoizedState;
      m.state = D, da(t, s, m, l), _ = t.memoizedState, w !== s || D !== _ || ot.current || dr ? (typeof V == "function" && (Pi(t, o, V, s), _ = t.memoizedState), (w = dr || Du(t, o, w, s, D, _, j)) ? (z || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = _), m.props = s, m.state = _, m.context = j, s = w) : (typeof m.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      m = t.stateNode, du(e, t), w = t.memoizedProps, j = t.type === t.elementType ? w : Et(t.type, w), m.props = j, z = t.pendingProps, D = m.context, _ = o.contextType, typeof _ == "object" && _ !== null ? _ = yt(_) : (_ = at(o) ? Tr : Ye.current, _ = rn(t, _));
      var G = o.getDerivedStateFromProps;
      (V = typeof G == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (w !== z || D !== _) && Vu(t, m, s, _), dr = !1, D = t.memoizedState, m.state = D, da(t, s, m, l);
      var Q = t.memoizedState;
      w !== z || D !== Q || ot.current || dr ? (typeof G == "function" && (Pi(t, o, G, s), Q = t.memoizedState), (j = dr || Du(t, o, j, s, D, Q, _) || !1) ? (V || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(s, Q, _), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(s, Q, _)), typeof m.componentDidUpdate == "function" && (t.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || w === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Q), m.props = s, m.state = Q, m.context = _, s = j) : (typeof m.componentDidUpdate != "function" || w === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Ai(e, t, o, s, c, l);
  }
  function Ai(e, t, o, s, l, c) {
    Ku(e, t);
    var m = (t.flags & 128) !== 0;
    if (!s && !m) return l && qc(t, o, !1), Qt(e, t, c);
    s = t.stateNode, kv.current = t;
    var w = m && typeof o.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && m ? (t.child = sn(t, e.child, null, c), t.child = sn(t, null, w, c)) : et(e, t, w, c), t.memoizedState = s.state, l && qc(t, o, !0), t.child;
  }
  function Yu(e) {
    var t = e.stateNode;
    t.pendingContext ? Xc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Xc(e, t.context, !1), gi(e, t.containerInfo);
  }
  function Qu(e, t, o, s, l) {
    return an(), di(l), t.flags |= 256, et(e, t, o, s), t.child;
  }
  var Di = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Li(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Xu(e, t, o) {
    var s = t.pendingProps, l = je.current, c = !1, m = (t.flags & 128) !== 0, w;
    if ((w = m) || (w = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), w ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ke(je, l & 1), e === null)
      return li(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (m = s.children, e = s.fallback, c ? (s = t.mode, c = t.child, m = { mode: "hidden", children: m }, (s & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = m) : c = Ma(m, s, 0, null), e = Vr(e, s, o, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Li(o), t.memoizedState = Di, e) : Vi(t, m));
    if (l = e.memoizedState, l !== null && (w = l.dehydrated, w !== null)) return Sv(e, t, m, s, w, l, o);
    if (c) {
      c = s.fallback, m = t.mode, l = e.child, w = l.sibling;
      var _ = { mode: "hidden", children: s.children };
      return (m & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = _, t.deletions = null) : (s = gr(l, _), s.subtreeFlags = l.subtreeFlags & 14680064), w !== null ? c = gr(w, c) : (c = Vr(c, m, o, null), c.flags |= 2), c.return = t, s.return = t, s.sibling = c, t.child = s, s = c, c = t.child, m = e.child.memoizedState, m = m === null ? Li(o) : { baseLanes: m.baseLanes | o, cachePool: null, transitions: m.transitions }, c.memoizedState = m, c.childLanes = e.childLanes & ~o, t.memoizedState = Di, s;
    }
    return c = e.child, e = c.sibling, s = gr(c, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = o), s.return = t, s.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Vi(e, t) {
    return t = Ma({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function va(e, t, o, s) {
    return s !== null && di(s), sn(t, e.child, null, o), e = Vi(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Sv(e, t, o, s, l, c, m) {
    if (o)
      return t.flags & 256 ? (t.flags &= -257, s = Mi(Error(a(422))), va(e, t, m, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = s.fallback, l = t.mode, s = Ma({ mode: "visible", children: s.children }, l, 0, null), c = Vr(c, l, m, null), c.flags |= 2, s.return = t, c.return = t, s.sibling = c, t.child = s, (t.mode & 1) !== 0 && sn(t, e.child, null, m), t.child.memoizedState = Li(m), t.memoizedState = Di, c);
    if ((t.mode & 1) === 0) return va(e, t, m, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var w = s.dgst;
      return s = w, c = Error(a(419)), s = Mi(c, s, void 0), va(e, t, m, s);
    }
    if (w = (m & e.childLanes) !== 0, st || w) {
      if (s = $e, s !== null) {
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
        l = (l & (s.suspendedLanes | m)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, Gt(e, l), Mt(s, e, l, -1));
      }
      return qi(), s = Mi(Error(a(421))), va(e, t, m, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = zv.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, mt = ar(l.nextSibling), ft = t, Pe = !0, Tt = null, e !== null && (gt[vt++] = Ht, gt[vt++] = Kt, gt[vt++] = Er, Ht = e.id, Kt = e.overflow, Er = t), t = Vi(t, s.children), t.flags |= 4096, t);
  }
  function Zu(e, t, o) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), fi(e.return, t, o);
  }
  function zi(e, t, o, s, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: o, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = s, c.tail = o, c.tailMode = l);
  }
  function qu(e, t, o) {
    var s = t.pendingProps, l = s.revealOrder, c = s.tail;
    if (et(e, t, s.children, o), s = je.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Zu(e, o, t);
        else if (e.tag === 19) Zu(e, o, t);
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
      s &= 1;
    }
    if (ke(je, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (o = t.child, l = null; o !== null; ) e = o.alternate, e !== null && ca(e) === null && (l = o), o = o.sibling;
        o = l, o === null ? (l = t.child, t.child = null) : (l = o.sibling, o.sibling = null), zi(t, !1, l, o, c);
        break;
      case "backwards":
        for (o = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ca(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = o, o = l, l = e;
        }
        zi(t, !0, o, null, c);
        break;
      case "together":
        zi(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ya(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Qt(e, t, o) {
    if (e !== null && (t.dependencies = e.dependencies), Rr |= t.lanes, (o & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, o = gr(e, e.pendingProps), t.child = o, o.return = t; e.sibling !== null; ) e = e.sibling, o = o.sibling = gr(e, e.pendingProps), o.return = t;
      o.sibling = null;
    }
    return t.child;
  }
  function Cv(e, t, o) {
    switch (t.tag) {
      case 3:
        Yu(t), an();
        break;
      case 5:
        pu(t);
        break;
      case 1:
        at(t.type) && ea(t);
        break;
      case 4:
        gi(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        ke(sa, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (ke(je, je.current & 1), t.flags |= 128, null) : (o & t.child.childLanes) !== 0 ? Xu(e, t, o) : (ke(je, je.current & 1), e = Qt(e, t, o), e !== null ? e.sibling : null);
        ke(je, je.current & 1);
        break;
      case 19:
        if (s = (o & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return qu(e, t, o);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ke(je, je.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Hu(e, t, o);
    }
    return Qt(e, t, o);
  }
  var Ju, Ii, ep, tp;
  Ju = function(e, t) {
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
  }, Ii = function() {
  }, ep = function(e, t, o, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, Mr(Vt.current);
      var c = null;
      switch (o) {
        case "input":
          l = fs(e, l), s = fs(e, s), c = [];
          break;
        case "select":
          l = K({}, l, { value: void 0 }), s = K({}, s, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = gs(e, l), s = gs(e, s), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Zo);
      }
      ys(o, s);
      var m;
      o = null;
      for (j in l) if (!s.hasOwnProperty(j) && l.hasOwnProperty(j) && l[j] != null) if (j === "style") {
        var w = l[j];
        for (m in w) w.hasOwnProperty(m) && (o || (o = {}), o[m] = "");
      } else j !== "dangerouslySetInnerHTML" && j !== "children" && j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && j !== "autoFocus" && (d.hasOwnProperty(j) ? c || (c = []) : (c = c || []).push(j, null));
      for (j in s) {
        var _ = s[j];
        if (w = l != null ? l[j] : void 0, s.hasOwnProperty(j) && _ !== w && (_ != null || w != null)) if (j === "style") if (w) {
          for (m in w) !w.hasOwnProperty(m) || _ && _.hasOwnProperty(m) || (o || (o = {}), o[m] = "");
          for (m in _) _.hasOwnProperty(m) && w[m] !== _[m] && (o || (o = {}), o[m] = _[m]);
        } else o || (c || (c = []), c.push(
          j,
          o
        )), o = _;
        else j === "dangerouslySetInnerHTML" ? (_ = _ ? _.__html : void 0, w = w ? w.__html : void 0, _ != null && w !== _ && (c = c || []).push(j, _)) : j === "children" ? typeof _ != "string" && typeof _ != "number" || (c = c || []).push(j, "" + _) : j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && (d.hasOwnProperty(j) ? (_ != null && j === "onScroll" && Ce("scroll", e), c || w === _ || (c = [])) : (c = c || []).push(j, _));
      }
      o && (c = c || []).push("style", o);
      var j = c;
      (t.updateQueue = j) && (t.flags |= 4);
    }
  }, tp = function(e, t, o, s) {
    o !== s && (t.flags |= 4);
  };
  function oo(e, t) {
    if (!Pe) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var o = null; t !== null; ) t.alternate !== null && (o = t), t = t.sibling;
        o === null ? e.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = e.tail;
        for (var s = null; o !== null; ) o.alternate !== null && (s = o), o = o.sibling;
        s === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null;
    }
  }
  function Xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, o = 0, s = 0;
    if (t) for (var l = e.child; l !== null; ) o |= l.lanes | l.childLanes, s |= l.subtreeFlags & 14680064, s |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) o |= l.lanes | l.childLanes, s |= l.subtreeFlags, s |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= s, e.childLanes = o, t;
  }
  function Tv(e, t, o) {
    var s = t.pendingProps;
    switch (si(t), t.tag) {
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
        return Xe(t), null;
      case 1:
        return at(t.type) && Jo(), Xe(t), null;
      case 3:
        return s = t.stateNode, cn(), Te(ot), Te(Ye), xi(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (oa(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Tt !== null && (Qi(Tt), Tt = null))), Ii(e, t), Xe(t), null;
      case 5:
        vi(t);
        var l = Mr(Jn.current);
        if (o = t.type, e !== null && t.stateNode != null) ep(e, t, o, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(a(166));
            return Xe(t), null;
          }
          if (e = Mr(Vt.current), oa(t)) {
            s = t.stateNode, o = t.type;
            var c = t.memoizedProps;
            switch (s[Lt] = t, s[Yn] = c, e = (t.mode & 1) !== 0, o) {
              case "dialog":
                Ce("cancel", s), Ce("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ce("load", s);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Hn.length; l++) Ce(Hn[l], s);
                break;
              case "source":
                Ce("error", s);
                break;
              case "img":
              case "image":
              case "link":
                Ce(
                  "error",
                  s
                ), Ce("load", s);
                break;
              case "details":
                Ce("toggle", s);
                break;
              case "input":
                Ld(s, c), Ce("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!c.multiple }, Ce("invalid", s);
                break;
              case "textarea":
                Id(s, c), Ce("invalid", s);
            }
            ys(o, c), l = null;
            for (var m in c) if (c.hasOwnProperty(m)) {
              var w = c[m];
              m === "children" ? typeof w == "string" ? s.textContent !== w && (c.suppressHydrationWarning !== !0 && Xo(s.textContent, w, e), l = ["children", w]) : typeof w == "number" && s.textContent !== "" + w && (c.suppressHydrationWarning !== !0 && Xo(
                s.textContent,
                w,
                e
              ), l = ["children", "" + w]) : d.hasOwnProperty(m) && w != null && m === "onScroll" && Ce("scroll", s);
            }
            switch (o) {
              case "input":
                Eo(s), zd(s, c, !0);
                break;
              case "textarea":
                Eo(s), Od(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (s.onclick = Zo);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            m = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Bd(o)), e === "http://www.w3.org/1999/xhtml" ? o === "script" ? (e = m.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = m.createElement(o, { is: s.is }) : (e = m.createElement(o), o === "select" && (m = e, s.multiple ? m.multiple = !0 : s.size && (m.size = s.size))) : e = m.createElementNS(e, o), e[Lt] = t, e[Yn] = s, Ju(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (m = xs(o, s), o) {
                case "dialog":
                  Ce("cancel", e), Ce("close", e), l = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ce("load", e), l = s;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Hn.length; l++) Ce(Hn[l], e);
                  l = s;
                  break;
                case "source":
                  Ce("error", e), l = s;
                  break;
                case "img":
                case "image":
                case "link":
                  Ce(
                    "error",
                    e
                  ), Ce("load", e), l = s;
                  break;
                case "details":
                  Ce("toggle", e), l = s;
                  break;
                case "input":
                  Ld(e, s), l = fs(e, s), Ce("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = K({}, s, { value: void 0 }), Ce("invalid", e);
                  break;
                case "textarea":
                  Id(e, s), l = gs(e, s), Ce("invalid", e);
                  break;
                default:
                  l = s;
              }
              ys(o, l), w = l;
              for (c in w) if (w.hasOwnProperty(c)) {
                var _ = w[c];
                c === "style" ? Wd(e, _) : c === "dangerouslySetInnerHTML" ? (_ = _ ? _.__html : void 0, _ != null && $d(e, _)) : c === "children" ? typeof _ == "string" ? (o !== "textarea" || _ !== "") && Tn(e, _) : typeof _ == "number" && Tn(e, "" + _) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? _ != null && c === "onScroll" && Ce("scroll", e) : _ != null && B(e, c, _, m));
              }
              switch (o) {
                case "input":
                  Eo(e), zd(e, s, !1);
                  break;
                case "textarea":
                  Eo(e), Od(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + ye(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, c = s.value, c != null ? Wr(e, !!s.multiple, c, !1) : s.defaultValue != null && Wr(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Zo);
              }
              switch (o) {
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
            s && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Xe(t), null;
      case 6:
        if (e && t.stateNode != null) tp(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(a(166));
          if (o = Mr(Jn.current), Mr(Vt.current), oa(t)) {
            if (s = t.stateNode, o = t.memoizedProps, s[Lt] = t, (c = s.nodeValue !== o) && (e = ft, e !== null)) switch (e.tag) {
              case 3:
                Xo(s.nodeValue, o, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Xo(s.nodeValue, o, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else s = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(s), s[Lt] = t, t.stateNode = s;
        }
        return Xe(t), null;
      case 13:
        if (Te(je), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Pe && mt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ou(), an(), t.flags |= 98560, c = !1;
          else if (c = oa(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(a(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(a(317));
              c[Lt] = t;
            } else an(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), c = !1;
          } else Tt !== null && (Qi(Tt), Tt = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = o, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (je.current & 1) !== 0 ? Fe === 0 && (Fe = 3) : qi())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return cn(), Ii(e, t), e === null && Kn(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return pi(t.type._context), Xe(t), null;
      case 17:
        return at(t.type) && Jo(), Xe(t), null;
      case 19:
        if (Te(je), c = t.memoizedState, c === null) return Xe(t), null;
        if (s = (t.flags & 128) !== 0, m = c.rendering, m === null) if (s) oo(c, !1);
        else {
          if (Fe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (m = ca(e), m !== null) {
              for (t.flags |= 128, oo(c, !1), s = m.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = o, o = t.child; o !== null; ) c = o, e = s, c.flags &= 14680066, m = c.alternate, m === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = m.childLanes, c.lanes = m.lanes, c.child = m.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = m.memoizedProps, c.memoizedState = m.memoizedState, c.updateQueue = m.updateQueue, c.type = m.type, e = m.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), o = o.sibling;
              return ke(je, je.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && De() > mn && (t.flags |= 128, s = !0, oo(c, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = ca(m), e !== null) {
            if (t.flags |= 128, s = !0, o = e.updateQueue, o !== null && (t.updateQueue = o, t.flags |= 4), oo(c, !0), c.tail === null && c.tailMode === "hidden" && !m.alternate && !Pe) return Xe(t), null;
          } else 2 * De() - c.renderingStartTime > mn && o !== 1073741824 && (t.flags |= 128, s = !0, oo(c, !1), t.lanes = 4194304);
          c.isBackwards ? (m.sibling = t.child, t.child = m) : (o = c.last, o !== null ? o.sibling = m : t.child = m, c.last = m);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = De(), t.sibling = null, o = je.current, ke(je, s ? o & 1 | 2 : o & 1), t) : (Xe(t), null);
      case 22:
      case 23:
        return Zi(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (ht & 1073741824) !== 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function Ev(e, t) {
    switch (si(t), t.tag) {
      case 1:
        return at(t.type) && Jo(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return cn(), Te(ot), Te(Ye), xi(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return vi(t), null;
      case 13:
        if (Te(je), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          an();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Te(je), null;
      case 4:
        return cn(), null;
      case 10:
        return pi(t.type._context), null;
      case 22:
      case 23:
        return Zi(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var xa = !1, Ze = !1, Pv = typeof WeakSet == "function" ? WeakSet : Set, Y = null;
  function pn(e, t) {
    var o = e.ref;
    if (o !== null) if (typeof o == "function") try {
      o(null);
    } catch (s) {
      Ae(e, t, s);
    }
    else o.current = null;
  }
  function Fi(e, t, o) {
    try {
      o();
    } catch (s) {
      Ae(e, t, s);
    }
  }
  var rp = !1;
  function jv(e, t) {
    if (Zs = Fo, e = Dc(), Us(e)) {
      if ("selectionStart" in e) var o = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        o = (o = e.ownerDocument) && o.defaultView || window;
        var s = o.getSelection && o.getSelection();
        if (s && s.rangeCount !== 0) {
          o = s.anchorNode;
          var l = s.anchorOffset, c = s.focusNode;
          s = s.focusOffset;
          try {
            o.nodeType, c.nodeType;
          } catch {
            o = null;
            break e;
          }
          var m = 0, w = -1, _ = -1, j = 0, V = 0, z = e, D = null;
          t: for (; ; ) {
            for (var G; z !== o || l !== 0 && z.nodeType !== 3 || (w = m + l), z !== c || s !== 0 && z.nodeType !== 3 || (_ = m + s), z.nodeType === 3 && (m += z.nodeValue.length), (G = z.firstChild) !== null; )
              D = z, z = G;
            for (; ; ) {
              if (z === e) break t;
              if (D === o && ++j === l && (w = m), D === c && ++V === s && (_ = m), (G = z.nextSibling) !== null) break;
              z = D, D = z.parentNode;
            }
            z = G;
          }
          o = w === -1 || _ === -1 ? null : { start: w, end: _ };
        } else o = null;
      }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (qs = { focusedElem: e, selectionRange: o }, Fo = !1, Y = t; Y !== null; ) if (t = Y, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Y = e;
    else for (; Y !== null; ) {
      t = Y;
      try {
        var Q = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Q !== null) {
              var J = Q.memoizedProps, Le = Q.memoizedState, C = t.stateNode, k = C.getSnapshotBeforeUpdate(t.elementType === t.type ? J : Et(t.type, J), Le);
              C.__reactInternalSnapshotBeforeUpdate = k;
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
      } catch (U) {
        Ae(t, t.return, U);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Y = e;
        break;
      }
      Y = t.return;
    }
    return Q = rp, rp = !1, Q;
  }
  function ao(e, t, o) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && Fi(t, o, c);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function wa(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var o = t = t.next;
      do {
        if ((o.tag & e) === e) {
          var s = o.create;
          o.destroy = s();
        }
        o = o.next;
      } while (o !== t);
    }
  }
  function Oi(e) {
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
  function np(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, np(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Yn], delete t[ri], delete t[uv], delete t[pv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function op(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ap(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || op(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Bi(e, t, o) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? o.nodeType === 8 ? o.parentNode.insertBefore(e, t) : o.insertBefore(e, t) : (o.nodeType === 8 ? (t = o.parentNode, t.insertBefore(e, o)) : (t = o, t.appendChild(e)), o = o._reactRootContainer, o != null || t.onclick !== null || (t.onclick = Zo));
    else if (s !== 4 && (e = e.child, e !== null)) for (Bi(e, t, o), e = e.sibling; e !== null; ) Bi(e, t, o), e = e.sibling;
  }
  function $i(e, t, o) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? o.insertBefore(e, t) : o.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for ($i(e, t, o), e = e.sibling; e !== null; ) $i(e, t, o), e = e.sibling;
  }
  var We = null, Pt = !1;
  function ur(e, t, o) {
    for (o = o.child; o !== null; ) sp(e, t, o), o = o.sibling;
  }
  function sp(e, t, o) {
    if (Dt && typeof Dt.onCommitFiberUnmount == "function") try {
      Dt.onCommitFiberUnmount(Ao, o);
    } catch {
    }
    switch (o.tag) {
      case 5:
        Ze || pn(o, t);
      case 6:
        var s = We, l = Pt;
        We = null, ur(e, t, o), We = s, Pt = l, We !== null && (Pt ? (e = We, o = o.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(o) : e.removeChild(o)) : We.removeChild(o.stateNode));
        break;
      case 18:
        We !== null && (Pt ? (e = We, o = o.stateNode, e.nodeType === 8 ? ti(e.parentNode, o) : e.nodeType === 1 && ti(e, o), zn(e)) : ti(We, o.stateNode));
        break;
      case 4:
        s = We, l = Pt, We = o.stateNode.containerInfo, Pt = !0, ur(e, t, o), We = s, Pt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (s = o.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var c = l, m = c.destroy;
            c = c.tag, m !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Fi(o, t, m), l = l.next;
          } while (l !== s);
        }
        ur(e, t, o);
        break;
      case 1:
        if (!Ze && (pn(o, t), s = o.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = o.memoizedProps, s.state = o.memoizedState, s.componentWillUnmount();
        } catch (w) {
          Ae(o, t, w);
        }
        ur(e, t, o);
        break;
      case 21:
        ur(e, t, o);
        break;
      case 22:
        o.mode & 1 ? (Ze = (s = Ze) || o.memoizedState !== null, ur(e, t, o), Ze = s) : ur(e, t, o);
        break;
      default:
        ur(e, t, o);
    }
  }
  function ip(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var o = e.stateNode;
      o === null && (o = e.stateNode = new Pv()), t.forEach(function(s) {
        var l = Iv.bind(null, e, s);
        o.has(s) || (o.add(s), s.then(l, l));
      });
    }
  }
  function jt(e, t) {
    var o = t.deletions;
    if (o !== null) for (var s = 0; s < o.length; s++) {
      var l = o[s];
      try {
        var c = e, m = t, w = m;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 5:
              We = w.stateNode, Pt = !1;
              break e;
            case 3:
              We = w.stateNode.containerInfo, Pt = !0;
              break e;
            case 4:
              We = w.stateNode.containerInfo, Pt = !0;
              break e;
          }
          w = w.return;
        }
        if (We === null) throw Error(a(160));
        sp(c, m, l), We = null, Pt = !1;
        var _ = l.alternate;
        _ !== null && (_.return = null), l.return = null;
      } catch (j) {
        Ae(l, t, j);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) lp(t, e), t = t.sibling;
  }
  function lp(e, t) {
    var o = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (jt(t, e), It(e), s & 4) {
          try {
            ao(3, e, e.return), wa(3, e);
          } catch (J) {
            Ae(e, e.return, J);
          }
          try {
            ao(5, e, e.return);
          } catch (J) {
            Ae(e, e.return, J);
          }
        }
        break;
      case 1:
        jt(t, e), It(e), s & 512 && o !== null && pn(o, o.return);
        break;
      case 5:
        if (jt(t, e), It(e), s & 512 && o !== null && pn(o, o.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Tn(l, "");
          } catch (J) {
            Ae(e, e.return, J);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, m = o !== null ? o.memoizedProps : c, w = e.type, _ = e.updateQueue;
          if (e.updateQueue = null, _ !== null) try {
            w === "input" && c.type === "radio" && c.name != null && Vd(l, c), xs(w, m);
            var j = xs(w, c);
            for (m = 0; m < _.length; m += 2) {
              var V = _[m], z = _[m + 1];
              V === "style" ? Wd(l, z) : V === "dangerouslySetInnerHTML" ? $d(l, z) : V === "children" ? Tn(l, z) : B(l, V, z, j);
            }
            switch (w) {
              case "input":
                ms(l, c);
                break;
              case "textarea":
                Fd(l, c);
                break;
              case "select":
                var D = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var G = c.value;
                G != null ? Wr(l, !!c.multiple, G, !1) : D !== !!c.multiple && (c.defaultValue != null ? Wr(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Wr(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[Yn] = c;
          } catch (J) {
            Ae(e, e.return, J);
          }
        }
        break;
      case 6:
        if (jt(t, e), It(e), s & 4) {
          if (e.stateNode === null) throw Error(a(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (J) {
            Ae(e, e.return, J);
          }
        }
        break;
      case 3:
        if (jt(t, e), It(e), s & 4 && o !== null && o.memoizedState.isDehydrated) try {
          zn(t.containerInfo);
        } catch (J) {
          Ae(e, e.return, J);
        }
        break;
      case 4:
        jt(t, e), It(e);
        break;
      case 13:
        jt(t, e), It(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (Hi = De())), s & 4 && ip(e);
        break;
      case 22:
        if (V = o !== null && o.memoizedState !== null, e.mode & 1 ? (Ze = (j = Ze) || V, jt(t, e), Ze = j) : jt(t, e), It(e), s & 8192) {
          if (j = e.memoizedState !== null, (e.stateNode.isHidden = j) && !V && (e.mode & 1) !== 0) for (Y = e, V = e.child; V !== null; ) {
            for (z = Y = V; Y !== null; ) {
              switch (D = Y, G = D.child, D.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ao(4, D, D.return);
                  break;
                case 1:
                  pn(D, D.return);
                  var Q = D.stateNode;
                  if (typeof Q.componentWillUnmount == "function") {
                    s = D, o = D.return;
                    try {
                      t = s, Q.props = t.memoizedProps, Q.state = t.memoizedState, Q.componentWillUnmount();
                    } catch (J) {
                      Ae(s, o, J);
                    }
                  }
                  break;
                case 5:
                  pn(D, D.return);
                  break;
                case 22:
                  if (D.memoizedState !== null) {
                    up(z);
                    continue;
                  }
              }
              G !== null ? (G.return = D, Y = G) : up(z);
            }
            V = V.sibling;
          }
          e: for (V = null, z = e; ; ) {
            if (z.tag === 5) {
              if (V === null) {
                V = z;
                try {
                  l = z.stateNode, j ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (w = z.stateNode, _ = z.memoizedProps.style, m = _ != null && _.hasOwnProperty("display") ? _.display : null, w.style.display = Ud("display", m));
                } catch (J) {
                  Ae(e, e.return, J);
                }
              }
            } else if (z.tag === 6) {
              if (V === null) try {
                z.stateNode.nodeValue = j ? "" : z.memoizedProps;
              } catch (J) {
                Ae(e, e.return, J);
              }
            } else if ((z.tag !== 22 && z.tag !== 23 || z.memoizedState === null || z === e) && z.child !== null) {
              z.child.return = z, z = z.child;
              continue;
            }
            if (z === e) break e;
            for (; z.sibling === null; ) {
              if (z.return === null || z.return === e) break e;
              V === z && (V = null), z = z.return;
            }
            V === z && (V = null), z.sibling.return = z.return, z = z.sibling;
          }
        }
        break;
      case 19:
        jt(t, e), It(e), s & 4 && ip(e);
        break;
      case 21:
        break;
      default:
        jt(
          t,
          e
        ), It(e);
    }
  }
  function It(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var o = e.return; o !== null; ) {
            if (op(o)) {
              var s = o;
              break e;
            }
            o = o.return;
          }
          throw Error(a(160));
        }
        switch (s.tag) {
          case 5:
            var l = s.stateNode;
            s.flags & 32 && (Tn(l, ""), s.flags &= -33);
            var c = ap(e);
            $i(e, c, l);
            break;
          case 3:
          case 4:
            var m = s.stateNode.containerInfo, w = ap(e);
            Bi(e, w, m);
            break;
          default:
            throw Error(a(161));
        }
      } catch (_) {
        Ae(e, e.return, _);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Mv(e, t, o) {
    Y = e, dp(e);
  }
  function dp(e, t, o) {
    for (var s = (e.mode & 1) !== 0; Y !== null; ) {
      var l = Y, c = l.child;
      if (l.tag === 22 && s) {
        var m = l.memoizedState !== null || xa;
        if (!m) {
          var w = l.alternate, _ = w !== null && w.memoizedState !== null || Ze;
          w = xa;
          var j = Ze;
          if (xa = m, (Ze = _) && !j) for (Y = l; Y !== null; ) m = Y, _ = m.child, m.tag === 22 && m.memoizedState !== null ? pp(l) : _ !== null ? (_.return = m, Y = _) : pp(l);
          for (; c !== null; ) Y = c, dp(c), c = c.sibling;
          Y = l, xa = w, Ze = j;
        }
        cp(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, Y = c) : cp(e);
    }
  }
  function cp(e) {
    for (; Y !== null; ) {
      var t = Y;
      if ((t.flags & 8772) !== 0) {
        var o = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ze || wa(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Ze) if (o === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? o.memoizedProps : Et(t.type, o.memoizedProps);
                s.componentDidUpdate(l, o.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && uu(t, c, s);
              break;
            case 3:
              var m = t.updateQueue;
              if (m !== null) {
                if (o = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    o = t.child.stateNode;
                    break;
                  case 1:
                    o = t.child.stateNode;
                }
                uu(t, m, o);
              }
              break;
            case 5:
              var w = t.stateNode;
              if (o === null && t.flags & 4) {
                o = w;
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
                  var V = j.memoizedState;
                  if (V !== null) {
                    var z = V.dehydrated;
                    z !== null && zn(z);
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
          Ze || t.flags & 512 && Oi(t);
        } catch (D) {
          Ae(t, t.return, D);
        }
      }
      if (t === e) {
        Y = null;
        break;
      }
      if (o = t.sibling, o !== null) {
        o.return = t.return, Y = o;
        break;
      }
      Y = t.return;
    }
  }
  function up(e) {
    for (; Y !== null; ) {
      var t = Y;
      if (t === e) {
        Y = null;
        break;
      }
      var o = t.sibling;
      if (o !== null) {
        o.return = t.return, Y = o;
        break;
      }
      Y = t.return;
    }
  }
  function pp(e) {
    for (; Y !== null; ) {
      var t = Y;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var o = t.return;
            try {
              wa(4, t);
            } catch (_) {
              Ae(t, o, _);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (_) {
                Ae(t, l, _);
              }
            }
            var c = t.return;
            try {
              Oi(t);
            } catch (_) {
              Ae(t, c, _);
            }
            break;
          case 5:
            var m = t.return;
            try {
              Oi(t);
            } catch (_) {
              Ae(t, m, _);
            }
        }
      } catch (_) {
        Ae(t, t.return, _);
      }
      if (t === e) {
        Y = null;
        break;
      }
      var w = t.sibling;
      if (w !== null) {
        w.return = t.return, Y = w;
        break;
      }
      Y = t.return;
    }
  }
  var Nv = Math.ceil, ba = F.ReactCurrentDispatcher, Ui = F.ReactCurrentOwner, wt = F.ReactCurrentBatchConfig, me = 0, $e = null, Ve = null, He = 0, ht = 0, fn = sr(0), Fe = 0, so = null, Rr = 0, _a = 0, Wi = 0, io = null, it = null, Hi = 0, mn = 1 / 0, Xt = null, ka = !1, Ki = null, pr = null, Sa = !1, fr = null, Ca = 0, lo = 0, Gi = null, Ta = -1, Ea = 0;
  function tt() {
    return (me & 6) !== 0 ? De() : Ta !== -1 ? Ta : Ta = De();
  }
  function mr(e) {
    return (e.mode & 1) === 0 ? 1 : (me & 2) !== 0 && He !== 0 ? He & -He : mv.transition !== null ? (Ea === 0 && (Ea = ac()), Ea) : (e = xe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : mc(e.type)), e);
  }
  function Mt(e, t, o, s) {
    if (50 < lo) throw lo = 0, Gi = null, Error(a(185));
    Rn(e, o, s), ((me & 2) === 0 || e !== $e) && (e === $e && ((me & 2) === 0 && (_a |= o), Fe === 4 && hr(e, He)), lt(e, s), o === 1 && me === 0 && (t.mode & 1) === 0 && (mn = De() + 500, ta && lr()));
  }
  function lt(e, t) {
    var o = e.callbackNode;
    mg(e, t);
    var s = Vo(e, e === $e ? He : 0);
    if (s === 0) o !== null && rc(o), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (o != null && rc(o), t === 1) e.tag === 0 ? fv(mp.bind(null, e)) : Jc(mp.bind(null, e)), dv(function() {
        (me & 6) === 0 && lr();
      }), o = null;
      else {
        switch (sc(s)) {
          case 1:
            o = Ts;
            break;
          case 4:
            o = nc;
            break;
          case 16:
            o = Ro;
            break;
          case 536870912:
            o = oc;
            break;
          default:
            o = Ro;
        }
        o = _p(o, fp.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = o;
    }
  }
  function fp(e, t) {
    if (Ta = -1, Ea = 0, (me & 6) !== 0) throw Error(a(327));
    var o = e.callbackNode;
    if (hn() && e.callbackNode !== o) return null;
    var s = Vo(e, e === $e ? He : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = Pa(e, s);
    else {
      t = s;
      var l = me;
      me |= 2;
      var c = gp();
      ($e !== e || He !== t) && (Xt = null, mn = De() + 500, Dr(e, t));
      do
        try {
          Dv();
          break;
        } catch (w) {
          hp(e, w);
        }
      while (!0);
      ui(), ba.current = c, me = l, Ve !== null ? t = 0 : ($e = null, He = 0, t = Fe);
    }
    if (t !== 0) {
      if (t === 2 && (l = Es(e), l !== 0 && (s = l, t = Yi(e, l))), t === 1) throw o = so, Dr(e, 0), hr(e, s), lt(e, De()), o;
      if (t === 6) hr(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !Rv(l) && (t = Pa(e, s), t === 2 && (c = Es(e), c !== 0 && (s = c, t = Yi(e, c))), t === 1)) throw o = so, Dr(e, 0), hr(e, s), lt(e, De()), o;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            Lr(e, it, Xt);
            break;
          case 3:
            if (hr(e, s), (s & 130023424) === s && (t = Hi + 500 - De(), 10 < t)) {
              if (Vo(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                tt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = ei(Lr.bind(null, e, it, Xt), t);
              break;
            }
            Lr(e, it, Xt);
            break;
          case 4:
            if (hr(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var m = 31 - St(s);
              c = 1 << m, m = t[m], m > l && (l = m), s &= ~c;
            }
            if (s = l, s = De() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * Nv(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = ei(Lr.bind(null, e, it, Xt), s);
              break;
            }
            Lr(e, it, Xt);
            break;
          case 5:
            Lr(e, it, Xt);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return lt(e, De()), e.callbackNode === o ? fp.bind(null, e) : null;
  }
  function Yi(e, t) {
    var o = io;
    return e.current.memoizedState.isDehydrated && (Dr(e, t).flags |= 256), e = Pa(e, t), e !== 2 && (t = it, it = o, t !== null && Qi(t)), e;
  }
  function Qi(e) {
    it === null ? it = e : it.push.apply(it, e);
  }
  function Rv(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var o = t.updateQueue;
        if (o !== null && (o = o.stores, o !== null)) for (var s = 0; s < o.length; s++) {
          var l = o[s], c = l.getSnapshot;
          l = l.value;
          try {
            if (!Ct(c(), l)) return !1;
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
  function hr(e, t) {
    for (t &= ~Wi, t &= ~_a, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var o = 31 - St(t), s = 1 << o;
      e[o] = -1, t &= ~s;
    }
  }
  function mp(e) {
    if ((me & 6) !== 0) throw Error(a(327));
    hn();
    var t = Vo(e, 0);
    if ((t & 1) === 0) return lt(e, De()), null;
    var o = Pa(e, t);
    if (e.tag !== 0 && o === 2) {
      var s = Es(e);
      s !== 0 && (t = s, o = Yi(e, s));
    }
    if (o === 1) throw o = so, Dr(e, 0), hr(e, t), lt(e, De()), o;
    if (o === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Lr(e, it, Xt), lt(e, De()), null;
  }
  function Xi(e, t) {
    var o = me;
    me |= 1;
    try {
      return e(t);
    } finally {
      me = o, me === 0 && (mn = De() + 500, ta && lr());
    }
  }
  function Ar(e) {
    fr !== null && fr.tag === 0 && (me & 6) === 0 && hn();
    var t = me;
    me |= 1;
    var o = wt.transition, s = xe;
    try {
      if (wt.transition = null, xe = 1, e) return e();
    } finally {
      xe = s, wt.transition = o, me = t, (me & 6) === 0 && lr();
    }
  }
  function Zi() {
    ht = fn.current, Te(fn);
  }
  function Dr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var o = e.timeoutHandle;
    if (o !== -1 && (e.timeoutHandle = -1, lv(o)), Ve !== null) for (o = Ve.return; o !== null; ) {
      var s = o;
      switch (si(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Jo();
          break;
        case 3:
          cn(), Te(ot), Te(Ye), xi();
          break;
        case 5:
          vi(s);
          break;
        case 4:
          cn();
          break;
        case 13:
          Te(je);
          break;
        case 19:
          Te(je);
          break;
        case 10:
          pi(s.type._context);
          break;
        case 22:
        case 23:
          Zi();
      }
      o = o.return;
    }
    if ($e = e, Ve = e = gr(e.current, null), He = ht = t, Fe = 0, so = null, Wi = _a = Rr = 0, it = io = null, jr !== null) {
      for (t = 0; t < jr.length; t++) if (o = jr[t], s = o.interleaved, s !== null) {
        o.interleaved = null;
        var l = s.next, c = o.pending;
        if (c !== null) {
          var m = c.next;
          c.next = l, s.next = m;
        }
        o.pending = s;
      }
      jr = null;
    }
    return e;
  }
  function hp(e, t) {
    do {
      var o = Ve;
      try {
        if (ui(), ua.current = ha, pa) {
          for (var s = Me.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          pa = !1;
        }
        if (Nr = 0, Be = Ie = Me = null, eo = !1, to = 0, Ui.current = null, o === null || o.return === null) {
          Fe = 1, so = t, Ve = null;
          break;
        }
        e: {
          var c = e, m = o.return, w = o, _ = t;
          if (t = He, w.flags |= 32768, _ !== null && typeof _ == "object" && typeof _.then == "function") {
            var j = _, V = w, z = V.tag;
            if ((V.mode & 1) === 0 && (z === 0 || z === 11 || z === 15)) {
              var D = V.alternate;
              D ? (V.updateQueue = D.updateQueue, V.memoizedState = D.memoizedState, V.lanes = D.lanes) : (V.updateQueue = null, V.memoizedState = null);
            }
            var G = Ou(m);
            if (G !== null) {
              G.flags &= -257, Bu(G, m, w, c, t), G.mode & 1 && Fu(c, j, t), t = G, _ = j;
              var Q = t.updateQueue;
              if (Q === null) {
                var J = /* @__PURE__ */ new Set();
                J.add(_), t.updateQueue = J;
              } else Q.add(_);
              break e;
            } else {
              if ((t & 1) === 0) {
                Fu(c, j, t), qi();
                break e;
              }
              _ = Error(a(426));
            }
          } else if (Pe && w.mode & 1) {
            var Le = Ou(m);
            if (Le !== null) {
              (Le.flags & 65536) === 0 && (Le.flags |= 256), Bu(Le, m, w, c, t), di(un(_, w));
              break e;
            }
          }
          c = _ = un(_, w), Fe !== 4 && (Fe = 2), io === null ? io = [c] : io.push(c), c = m;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var C = zu(c, _, t);
                cu(c, C);
                break e;
              case 1:
                w = _;
                var k = c.type, E = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof k.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (pr === null || !pr.has(E)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var U = Iu(c, w, t);
                  cu(c, U);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        yp(o);
      } catch (ee) {
        t = ee, Ve === o && o !== null && (Ve = o = o.return);
        continue;
      }
      break;
    } while (!0);
  }
  function gp() {
    var e = ba.current;
    return ba.current = ha, e === null ? ha : e;
  }
  function qi() {
    (Fe === 0 || Fe === 3 || Fe === 2) && (Fe = 4), $e === null || (Rr & 268435455) === 0 && (_a & 268435455) === 0 || hr($e, He);
  }
  function Pa(e, t) {
    var o = me;
    me |= 2;
    var s = gp();
    ($e !== e || He !== t) && (Xt = null, Dr(e, t));
    do
      try {
        Av();
        break;
      } catch (l) {
        hp(e, l);
      }
    while (!0);
    if (ui(), me = o, ba.current = s, Ve !== null) throw Error(a(261));
    return $e = null, He = 0, Fe;
  }
  function Av() {
    for (; Ve !== null; ) vp(Ve);
  }
  function Dv() {
    for (; Ve !== null && !ag(); ) vp(Ve);
  }
  function vp(e) {
    var t = bp(e.alternate, e, ht);
    e.memoizedProps = e.pendingProps, t === null ? yp(e) : Ve = t, Ui.current = null;
  }
  function yp(e) {
    var t = e;
    do {
      var o = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (o = Tv(o, t, ht), o !== null) {
          Ve = o;
          return;
        }
      } else {
        if (o = Ev(o, t), o !== null) {
          o.flags &= 32767, Ve = o;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Fe = 6, Ve = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ve = t;
        return;
      }
      Ve = t = e;
    } while (t !== null);
    Fe === 0 && (Fe = 5);
  }
  function Lr(e, t, o) {
    var s = xe, l = wt.transition;
    try {
      wt.transition = null, xe = 1, Lv(e, t, o, s);
    } finally {
      wt.transition = l, xe = s;
    }
    return null;
  }
  function Lv(e, t, o, s) {
    do
      hn();
    while (fr !== null);
    if ((me & 6) !== 0) throw Error(a(327));
    o = e.finishedWork;
    var l = e.finishedLanes;
    if (o === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, o === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = o.lanes | o.childLanes;
    if (hg(e, c), e === $e && (Ve = $e = null, He = 0), (o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0 || Sa || (Sa = !0, _p(Ro, function() {
      return hn(), null;
    })), c = (o.flags & 15990) !== 0, (o.subtreeFlags & 15990) !== 0 || c) {
      c = wt.transition, wt.transition = null;
      var m = xe;
      xe = 1;
      var w = me;
      me |= 4, Ui.current = null, jv(e, o), lp(o, e), tv(qs), Fo = !!Zs, qs = Zs = null, e.current = o, Mv(o), sg(), me = w, xe = m, wt.transition = c;
    } else e.current = o;
    if (Sa && (Sa = !1, fr = e, Ca = l), c = e.pendingLanes, c === 0 && (pr = null), dg(o.stateNode), lt(e, De()), t !== null) for (s = e.onRecoverableError, o = 0; o < t.length; o++) l = t[o], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (ka) throw ka = !1, e = Ki, Ki = null, e;
    return (Ca & 1) !== 0 && e.tag !== 0 && hn(), c = e.pendingLanes, (c & 1) !== 0 ? e === Gi ? lo++ : (lo = 0, Gi = e) : lo = 0, lr(), null;
  }
  function hn() {
    if (fr !== null) {
      var e = sc(Ca), t = wt.transition, o = xe;
      try {
        if (wt.transition = null, xe = 16 > e ? 16 : e, fr === null) var s = !1;
        else {
          if (e = fr, fr = null, Ca = 0, (me & 6) !== 0) throw Error(a(331));
          var l = me;
          for (me |= 4, Y = e.current; Y !== null; ) {
            var c = Y, m = c.child;
            if ((Y.flags & 16) !== 0) {
              var w = c.deletions;
              if (w !== null) {
                for (var _ = 0; _ < w.length; _++) {
                  var j = w[_];
                  for (Y = j; Y !== null; ) {
                    var V = Y;
                    switch (V.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ao(8, V, c);
                    }
                    var z = V.child;
                    if (z !== null) z.return = V, Y = z;
                    else for (; Y !== null; ) {
                      V = Y;
                      var D = V.sibling, G = V.return;
                      if (np(V), V === j) {
                        Y = null;
                        break;
                      }
                      if (D !== null) {
                        D.return = G, Y = D;
                        break;
                      }
                      Y = G;
                    }
                  }
                }
                var Q = c.alternate;
                if (Q !== null) {
                  var J = Q.child;
                  if (J !== null) {
                    Q.child = null;
                    do {
                      var Le = J.sibling;
                      J.sibling = null, J = Le;
                    } while (J !== null);
                  }
                }
                Y = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && m !== null) m.return = c, Y = m;
            else e: for (; Y !== null; ) {
              if (c = Y, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  ao(9, c, c.return);
              }
              var C = c.sibling;
              if (C !== null) {
                C.return = c.return, Y = C;
                break e;
              }
              Y = c.return;
            }
          }
          var k = e.current;
          for (Y = k; Y !== null; ) {
            m = Y;
            var E = m.child;
            if ((m.subtreeFlags & 2064) !== 0 && E !== null) E.return = m, Y = E;
            else e: for (m = k; Y !== null; ) {
              if (w = Y, (w.flags & 2048) !== 0) try {
                switch (w.tag) {
                  case 0:
                  case 11:
                  case 15:
                    wa(9, w);
                }
              } catch (ee) {
                Ae(w, w.return, ee);
              }
              if (w === m) {
                Y = null;
                break e;
              }
              var U = w.sibling;
              if (U !== null) {
                U.return = w.return, Y = U;
                break e;
              }
              Y = w.return;
            }
          }
          if (me = l, lr(), Dt && typeof Dt.onPostCommitFiberRoot == "function") try {
            Dt.onPostCommitFiberRoot(Ao, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        xe = o, wt.transition = t;
      }
    }
    return !1;
  }
  function xp(e, t, o) {
    t = un(o, t), t = zu(e, t, 1), e = cr(e, t, 1), t = tt(), e !== null && (Rn(e, 1, t), lt(e, t));
  }
  function Ae(e, t, o) {
    if (e.tag === 3) xp(e, e, o);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        xp(t, e, o);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (pr === null || !pr.has(s))) {
          e = un(o, e), e = Iu(t, e, 1), t = cr(t, e, 1), e = tt(), t !== null && (Rn(t, 1, e), lt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Vv(e, t, o) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = tt(), e.pingedLanes |= e.suspendedLanes & o, $e === e && (He & o) === o && (Fe === 4 || Fe === 3 && (He & 130023424) === He && 500 > De() - Hi ? Dr(e, 0) : Wi |= o), lt(e, t);
  }
  function wp(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Lo, Lo <<= 1, (Lo & 130023424) === 0 && (Lo = 4194304)));
    var o = tt();
    e = Gt(e, t), e !== null && (Rn(e, t, o), lt(e, o));
  }
  function zv(e) {
    var t = e.memoizedState, o = 0;
    t !== null && (o = t.retryLane), wp(e, o);
  }
  function Iv(e, t) {
    var o = 0;
    switch (e.tag) {
      case 13:
        var s = e.stateNode, l = e.memoizedState;
        l !== null && (o = l.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    s !== null && s.delete(t), wp(e, o);
  }
  var bp;
  bp = function(e, t, o) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || ot.current) st = !0;
    else {
      if ((e.lanes & o) === 0 && (t.flags & 128) === 0) return st = !1, Cv(e, t, o);
      st = (e.flags & 131072) !== 0;
    }
    else st = !1, Pe && (t.flags & 1048576) !== 0 && eu(t, na, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ya(e, t), e = t.pendingProps;
        var l = rn(t, Ye.current);
        dn(t, o), l = _i(null, t, s, e, l, o);
        var c = ki();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, at(s) ? (c = !0, ea(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, hi(t), l.updater = ga, t.stateNode = l, l._reactInternals = t, ji(t, s, e, o), t = Ai(null, t, s, !0, c, o)) : (t.tag = 0, Pe && c && ai(t), et(null, t, l, o), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ya(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = Ov(s), e = Et(s, e), l) {
            case 0:
              t = Ri(null, t, s, e, o);
              break e;
            case 1:
              t = Gu(null, t, s, e, o);
              break e;
            case 11:
              t = $u(null, t, s, e, o);
              break e;
            case 14:
              t = Uu(null, t, s, Et(s.type, e), o);
              break e;
          }
          throw Error(a(
            306,
            s,
            ""
          ));
        }
        return t;
      case 0:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Et(s, l), Ri(e, t, s, l, o);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Et(s, l), Gu(e, t, s, l, o);
      case 3:
        e: {
          if (Yu(t), e === null) throw Error(a(387));
          s = t.pendingProps, c = t.memoizedState, l = c.element, du(e, t), da(t, s, null, o);
          var m = t.memoizedState;
          if (s = m.element, c.isDehydrated) if (c = { element: s, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = un(Error(a(423)), t), t = Qu(e, t, s, o, l);
            break e;
          } else if (s !== l) {
            l = un(Error(a(424)), t), t = Qu(e, t, s, o, l);
            break e;
          } else for (mt = ar(t.stateNode.containerInfo.firstChild), ft = t, Pe = !0, Tt = null, o = iu(t, null, s, o), t.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (an(), s === l) {
              t = Qt(e, t, o);
              break e;
            }
            et(e, t, s, o);
          }
          t = t.child;
        }
        return t;
      case 5:
        return pu(t), e === null && li(t), s = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, m = l.children, Js(s, l) ? m = null : c !== null && Js(s, c) && (t.flags |= 32), Ku(e, t), et(e, t, m, o), t.child;
      case 6:
        return e === null && li(t), null;
      case 13:
        return Xu(e, t, o);
      case 4:
        return gi(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = sn(t, null, s, o) : et(e, t, s, o), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Et(s, l), $u(e, t, s, l, o);
      case 7:
        return et(e, t, t.pendingProps, o), t.child;
      case 8:
        return et(e, t, t.pendingProps.children, o), t.child;
      case 12:
        return et(e, t, t.pendingProps.children, o), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, c = t.memoizedProps, m = l.value, ke(sa, s._currentValue), s._currentValue = m, c !== null) if (Ct(c.value, m)) {
            if (c.children === l.children && !ot.current) {
              t = Qt(e, t, o);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var w = c.dependencies;
            if (w !== null) {
              m = c.child;
              for (var _ = w.firstContext; _ !== null; ) {
                if (_.context === s) {
                  if (c.tag === 1) {
                    _ = Yt(-1, o & -o), _.tag = 2;
                    var j = c.updateQueue;
                    if (j !== null) {
                      j = j.shared;
                      var V = j.pending;
                      V === null ? _.next = _ : (_.next = V.next, V.next = _), j.pending = _;
                    }
                  }
                  c.lanes |= o, _ = c.alternate, _ !== null && (_.lanes |= o), fi(
                    c.return,
                    o,
                    t
                  ), w.lanes |= o;
                  break;
                }
                _ = _.next;
              }
            } else if (c.tag === 10) m = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (m = c.return, m === null) throw Error(a(341));
              m.lanes |= o, w = m.alternate, w !== null && (w.lanes |= o), fi(m, o, t), m = c.sibling;
            } else m = c.child;
            if (m !== null) m.return = c;
            else for (m = c; m !== null; ) {
              if (m === t) {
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
          et(e, t, l.children, o), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, dn(t, o), l = yt(l), s = s(l), t.flags |= 1, et(e, t, s, o), t.child;
      case 14:
        return s = t.type, l = Et(s, t.pendingProps), l = Et(s.type, l), Uu(e, t, s, l, o);
      case 15:
        return Wu(e, t, t.type, t.pendingProps, o);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Et(s, l), ya(e, t), t.tag = 1, at(s) ? (e = !0, ea(t)) : e = !1, dn(t, o), Lu(t, s, l), ji(t, s, l, o), Ai(null, t, s, !0, e, o);
      case 19:
        return qu(e, t, o);
      case 22:
        return Hu(e, t, o);
    }
    throw Error(a(156, t.tag));
  };
  function _p(e, t) {
    return tc(e, t);
  }
  function Fv(e, t, o, s) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function bt(e, t, o, s) {
    return new Fv(e, t, o, s);
  }
  function Ji(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ov(e) {
    if (typeof e == "function") return Ji(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === se) return 11;
      if (e === Re) return 14;
    }
    return 2;
  }
  function gr(e, t) {
    var o = e.alternate;
    return o === null ? (o = bt(e.tag, t, e.key, e.mode), o.elementType = e.elementType, o.type = e.type, o.stateNode = e.stateNode, o.alternate = e, e.alternate = o) : (o.pendingProps = t, o.type = e.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = e.flags & 14680064, o.childLanes = e.childLanes, o.lanes = e.lanes, o.child = e.child, o.memoizedProps = e.memoizedProps, o.memoizedState = e.memoizedState, o.updateQueue = e.updateQueue, t = e.dependencies, o.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, o.sibling = e.sibling, o.index = e.index, o.ref = e.ref, o;
  }
  function ja(e, t, o, s, l, c) {
    var m = 2;
    if (s = e, typeof e == "function") Ji(e) && (m = 1);
    else if (typeof e == "string") m = 5;
    else e: switch (e) {
      case te:
        return Vr(o.children, l, c, t);
      case L:
        m = 8, l |= 8;
        break;
      case H:
        return e = bt(12, o, t, l | 2), e.elementType = H, e.lanes = c, e;
      case ce:
        return e = bt(13, o, t, l), e.elementType = ce, e.lanes = c, e;
      case ie:
        return e = bt(19, o, t, l), e.elementType = ie, e.lanes = c, e;
      case Se:
        return Ma(o, l, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case O:
            m = 10;
            break e;
          case fe:
            m = 9;
            break e;
          case se:
            m = 11;
            break e;
          case Re:
            m = 14;
            break e;
          case le:
            m = 16, s = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = bt(m, o, t, l), t.elementType = e, t.type = s, t.lanes = c, t;
  }
  function Vr(e, t, o, s) {
    return e = bt(7, e, s, t), e.lanes = o, e;
  }
  function Ma(e, t, o, s) {
    return e = bt(22, e, s, t), e.elementType = Se, e.lanes = o, e.stateNode = { isHidden: !1 }, e;
  }
  function el(e, t, o) {
    return e = bt(6, e, null, t), e.lanes = o, e;
  }
  function tl(e, t, o) {
    return t = bt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = o, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Bv(e, t, o, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ps(0), this.expirationTimes = Ps(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ps(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function rl(e, t, o, s, l, c, m, w, _) {
    return e = new Bv(e, t, o, w, _), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = bt(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: s, isDehydrated: o, cache: null, transitions: null, pendingSuspenseBoundaries: null }, hi(c), e;
  }
  function $v(e, t, o) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: oe, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: o };
  }
  function kp(e) {
    if (!e) return ir;
    e = e._reactInternals;
    e: {
      if (Sr(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (at(t.type)) {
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
      if (at(o)) return Zc(e, o, t);
    }
    return t;
  }
  function Sp(e, t, o, s, l, c, m, w, _) {
    return e = rl(o, s, !0, e, l, c, m, w, _), e.context = kp(null), o = e.current, s = tt(), l = mr(o), c = Yt(s, l), c.callback = t ?? null, cr(o, c, l), e.current.lanes = l, Rn(e, l, s), lt(e, s), e;
  }
  function Na(e, t, o, s) {
    var l = t.current, c = tt(), m = mr(l);
    return o = kp(o), t.context === null ? t.context = o : t.pendingContext = o, t = Yt(c, m), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = cr(l, t, m), e !== null && (Mt(e, l, m, c), la(e, l, m)), m;
  }
  function Ra(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Cp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < t ? o : t;
    }
  }
  function nl(e, t) {
    Cp(e, t), (e = e.alternate) && Cp(e, t);
  }
  function Uv() {
    return null;
  }
  var Tp = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ol(e) {
    this._internalRoot = e;
  }
  Aa.prototype.render = ol.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Na(e, t, null, null);
  }, Aa.prototype.unmount = ol.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ar(function() {
        Na(null, e, null, null);
      }), t[Ut] = null;
    }
  };
  function Aa(e) {
    this._internalRoot = e;
  }
  Aa.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = dc();
      e = { blockedOn: null, target: e, priority: t };
      for (var o = 0; o < rr.length && t !== 0 && t < rr[o].priority; o++) ;
      rr.splice(o, 0, e), o === 0 && pc(e);
    }
  };
  function al(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Da(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ep() {
  }
  function Wv(e, t, o, s, l) {
    if (l) {
      if (typeof s == "function") {
        var c = s;
        s = function() {
          var j = Ra(m);
          c.call(j);
        };
      }
      var m = Sp(t, s, e, 0, null, !1, !1, "", Ep);
      return e._reactRootContainer = m, e[Ut] = m.current, Kn(e.nodeType === 8 ? e.parentNode : e), Ar(), m;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var w = s;
      s = function() {
        var j = Ra(_);
        w.call(j);
      };
    }
    var _ = rl(e, 0, !1, null, null, !1, !1, "", Ep);
    return e._reactRootContainer = _, e[Ut] = _.current, Kn(e.nodeType === 8 ? e.parentNode : e), Ar(function() {
      Na(t, _, o, s);
    }), _;
  }
  function La(e, t, o, s, l) {
    var c = o._reactRootContainer;
    if (c) {
      var m = c;
      if (typeof l == "function") {
        var w = l;
        l = function() {
          var _ = Ra(m);
          w.call(_);
        };
      }
      Na(t, m, e, l);
    } else m = Wv(o, t, e, l, s);
    return Ra(m);
  }
  ic = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var o = Nn(t.pendingLanes);
          o !== 0 && (js(t, o | 1), lt(t, De()), (me & 6) === 0 && (mn = De() + 500, lr()));
        }
        break;
      case 13:
        Ar(function() {
          var s = Gt(e, 1);
          if (s !== null) {
            var l = tt();
            Mt(s, e, 1, l);
          }
        }), nl(e, 1);
    }
  }, Ms = function(e) {
    if (e.tag === 13) {
      var t = Gt(e, 134217728);
      if (t !== null) {
        var o = tt();
        Mt(t, e, 134217728, o);
      }
      nl(e, 134217728);
    }
  }, lc = function(e) {
    if (e.tag === 13) {
      var t = mr(e), o = Gt(e, t);
      if (o !== null) {
        var s = tt();
        Mt(o, e, t, s);
      }
      nl(e, t);
    }
  }, dc = function() {
    return xe;
  }, cc = function(e, t) {
    var o = xe;
    try {
      return xe = e, t();
    } finally {
      xe = o;
    }
  }, _s = function(e, t, o) {
    switch (t) {
      case "input":
        if (ms(e, o), t = o.name, o.type === "radio" && t != null) {
          for (o = e; o.parentNode; ) o = o.parentNode;
          for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < o.length; t++) {
            var s = o[t];
            if (s !== e && s.form === e.form) {
              var l = qo(s);
              if (!l) throw Error(a(90));
              Dd(s), ms(s, l);
            }
          }
        }
        break;
      case "textarea":
        Fd(e, o);
        break;
      case "select":
        t = o.value, t != null && Wr(e, !!o.multiple, t, !1);
    }
  }, Yd = Xi, Qd = Ar;
  var Hv = { usingClientEntryPoint: !1, Events: [Qn, en, qo, Kd, Gd, Xi] }, co = { findFiberByHostInstance: Cr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Kv = { bundleType: co.bundleType, version: co.version, rendererPackageName: co.rendererPackageName, rendererConfig: co.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: F.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Jd(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: co.findFiberByHostInstance || Uv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Va = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Va.isDisabled && Va.supportsFiber) try {
      Ao = Va.inject(Kv), Dt = Va;
    } catch {
    }
  }
  return dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Hv, dt.createPortal = function(e, t) {
    var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!al(t)) throw Error(a(200));
    return $v(e, t, null, o);
  }, dt.createRoot = function(e, t) {
    if (!al(e)) throw Error(a(299));
    var o = !1, s = "", l = Tp;
    return t != null && (t.unstable_strictMode === !0 && (o = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = rl(e, 1, !1, null, null, o, !1, s, l), e[Ut] = t.current, Kn(e.nodeType === 8 ? e.parentNode : e), new ol(t);
  }, dt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = Jd(t), e = e === null ? null : e.stateNode, e;
  }, dt.flushSync = function(e) {
    return Ar(e);
  }, dt.hydrate = function(e, t, o) {
    if (!Da(t)) throw Error(a(200));
    return La(null, e, t, !0, o);
  }, dt.hydrateRoot = function(e, t, o) {
    if (!al(e)) throw Error(a(405));
    var s = o != null && o.hydratedSources || null, l = !1, c = "", m = Tp;
    if (o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (c = o.identifierPrefix), o.onRecoverableError !== void 0 && (m = o.onRecoverableError)), t = Sp(t, null, e, 1, o ?? null, l, !1, c, m), e[Ut] = t.current, Kn(e), s) for (e = 0; e < s.length; e++) o = s[e], l = o._getVersion, l = l(o._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [o, l] : t.mutableSourceEagerHydrationData.push(
      o,
      l
    );
    return new Aa(t);
  }, dt.render = function(e, t, o) {
    if (!Da(t)) throw Error(a(200));
    return La(null, e, t, !1, o);
  }, dt.unmountComponentAtNode = function(e) {
    if (!Da(e)) throw Error(a(40));
    return e._reactRootContainer ? (Ar(function() {
      La(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ut] = null;
      });
    }), !0) : !1;
  }, dt.unstable_batchedUpdates = Xi, dt.unstable_renderSubtreeIntoContainer = function(e, t, o, s) {
    if (!Da(o)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return La(e, t, o, !1, s);
  }, dt.version = "18.3.1-next-f1338f8080-20240426", dt;
}
var Lp;
function ey() {
  if (Lp) return ll.exports;
  Lp = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (n) {
        console.error(n);
      }
  }
  return r(), ll.exports = Jv(), ll.exports;
}
var Vp;
function ty() {
  if (Vp) return za;
  Vp = 1;
  var r = ey();
  return za.createRoot = r.createRoot, za.hydrateRoot = r.hydrateRoot, za;
}
var ry = ty(), I = td();
const rd = I.createContext({});
function nd(r) {
  const n = I.useRef(null);
  return n.current === null && (n.current = r()), n.current;
}
const ny = typeof window < "u", od = ny ? I.useLayoutEffect : I.useEffect, ls = /* @__PURE__ */ I.createContext(null);
function ad(r, n) {
  r.indexOf(n) === -1 && r.push(n);
}
function Za(r, n) {
  const a = r.indexOf(n);
  a > -1 && r.splice(a, 1);
}
const $t = (r, n, a) => a > n ? n : a < r ? r : a;
function zp(r, n) {
  return n ? `${r}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${n}` : r;
}
let _o = () => {
}, wr = () => {
};
var lm;
typeof process < "u" && ((lm = process.env) == null ? void 0 : lm.NODE_ENV) !== "production" && (_o = (r, n, a) => {
  !r && typeof console < "u" && console.warn(zp(n, a));
}, wr = (r, n, a) => {
  if (!r)
    throw new Error(zp(n, a));
});
const br = {}, dm = (r) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r), cm = (r) => typeof r == "object" && r !== null, um = (r) => /^0[^.\s]+$/u.test(r);
// @__NO_SIDE_EFFECTS__
function pm(r) {
  let n;
  return () => (n === void 0 && (n = r()), n);
}
const kt = /* @__NO_SIDE_EFFECTS__ */ (r) => r, ko = (...r) => r.reduce((n, a) => (i) => a(n(i))), yo = /* @__NO_SIDE_EFFECTS__ */ (r, n, a) => {
  const i = n - r;
  return i ? (a - r) / i : 1;
};
class sd {
  constructor() {
    this.subscriptions = [];
  }
  add(n) {
    return ad(this.subscriptions, n), () => Za(this.subscriptions, n);
  }
  notify(n, a, i) {
    const d = this.subscriptions.length;
    if (d)
      if (d === 1)
        this.subscriptions[0](n, a, i);
      else
        for (let p = 0; p < d; p++) {
          const u = this.subscriptions[p];
          u && u(n, a, i);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const ct = /* @__NO_SIDE_EFFECTS__ */ (r) => r * 1e3, _t = /* @__NO_SIDE_EFFECTS__ */ (r) => r / 1e3, fm = /* @__NO_SIDE_EFFECTS__ */ (r, n) => n ? r * (1e3 / n) : 0, mm = (r, n, a) => (((1 - 3 * a + 3 * n) * r + (3 * a - 6 * n)) * r + 3 * n) * r, oy = 1e-7, ay = 12;
function sy(r, n, a, i, d) {
  let p, u, f = 0;
  do
    u = n + (a - n) / 2, p = mm(u, i, d) - r, p > 0 ? a = u : n = u;
  while (Math.abs(p) > oy && ++f < ay);
  return u;
}
// @__NO_SIDE_EFFECTS__
function So(r, n, a, i) {
  if (r === n && a === i)
    return kt;
  const d = (p) => sy(p, 0, 1, r, a);
  return (p) => p === 0 || p === 1 ? p : mm(d(p), n, i);
}
const hm = /* @__NO_SIDE_EFFECTS__ */ (r) => (n) => n <= 0.5 ? r(2 * n) / 2 : (2 - r(2 * (1 - n))) / 2, gm = /* @__NO_SIDE_EFFECTS__ */ (r) => (n) => 1 - r(1 - n), vm = /* @__PURE__ */ So(0.33, 1.53, 0.69, 0.99), id = /* @__PURE__ */ gm(vm), ym = /* @__PURE__ */ hm(id), xm = (r) => r >= 1 ? 1 : (r *= 2) < 1 ? 0.5 * id(r) : 0.5 * (2 - Math.pow(2, -10 * (r - 1))), ld = (r) => 1 - Math.sin(Math.acos(r)), wm = /* @__PURE__ */ gm(ld), bm = /* @__PURE__ */ hm(ld), iy = /* @__PURE__ */ So(0.42, 0, 1, 1), ly = /* @__PURE__ */ So(0, 0, 0.58, 1), _m = /* @__PURE__ */ So(0.42, 0, 0.58, 1), dy = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] != "number", km = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] == "number", Ip = {
  linear: kt,
  easeIn: iy,
  easeInOut: _m,
  easeOut: ly,
  circIn: ld,
  circInOut: bm,
  circOut: wm,
  backIn: id,
  backInOut: ym,
  backOut: vm,
  anticipate: xm
}, cy = (r) => typeof r == "string", Fp = (r) => {
  if (/* @__PURE__ */ km(r)) {
    wr(r.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [n, a, i, d] = r;
    return /* @__PURE__ */ So(n, a, i, d);
  } else if (cy(r))
    return wr(Ip[r] !== void 0, `Invalid easing type '${r}'`, "invalid-easing-type"), Ip[r];
  return r;
}, Ia = [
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
function uy(r) {
  let n = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), i = !1, d = !1;
  const p = /* @__PURE__ */ new WeakSet();
  let u = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function f(v) {
    p.has(v) && (h.schedule(v), r()), v(u);
  }
  const h = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (v, g = !1, x = !1) => {
      const T = x && i ? n : a;
      return g && p.add(v), T.add(v), v;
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
      if (u = v, i) {
        d = !0;
        return;
      }
      i = !0;
      const g = n;
      n = a, a = g, n.forEach(f), n.clear(), i = !1, d && (d = !1, h.process(v));
    }
  };
  return h;
}
const py = 40;
function Sm(r, n) {
  let a = !1, i = !0;
  const d = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, p = () => a = !0, u = Ia.reduce((B, F) => (B[F] = uy(p), B), {}), { setup: f, read: h, resolveKeyframes: v, preUpdate: g, update: x, preRender: b, render: T, postRender: P } = u, N = () => {
    const B = br.useManualTiming, F = B ? d.timestamp : performance.now();
    a = !1, B || (d.delta = i ? 1e3 / 60 : Math.max(Math.min(F - d.timestamp, py), 1)), d.timestamp = F, d.isProcessing = !0, f.process(d), h.process(d), v.process(d), g.process(d), x.process(d), b.process(d), T.process(d), P.process(d), d.isProcessing = !1, a && n && (i = !1, r(N));
  }, M = () => {
    a = !0, i = !0, d.isProcessing || r(N);
  };
  return { schedule: Ia.reduce((B, F) => {
    const Z = u[F];
    return B[F] = (oe, te = !1, L = !1) => (a || M(), Z.schedule(oe, te, L)), B;
  }, {}), cancel: (B) => {
    for (let F = 0; F < Ia.length; F++)
      u[Ia[F]].cancel(B);
  }, state: d, steps: u };
}
const { schedule: be, cancel: _r, state: Ke, steps: ul } = /* @__PURE__ */ Sm(typeof requestAnimationFrame < "u" ? requestAnimationFrame : kt, !0);
let Ua;
function fy() {
  Ua = void 0;
}
const rt = {
  now: () => (Ua === void 0 && rt.set(Ke.isProcessing || br.useManualTiming ? Ke.timestamp : performance.now()), Ua),
  set: (r) => {
    Ua = r, queueMicrotask(fy);
  }
}, Cm = (r) => (n) => typeof n == "string" && n.startsWith(r), Tm = /* @__PURE__ */ Cm("--"), my = /* @__PURE__ */ Cm("var(--"), dd = (r) => my(r) ? hy.test(r.split("/*")[0].trim()) : !1, hy = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Op(r) {
  return typeof r != "string" ? !1 : r.split("/*")[0].includes("var(--");
}
const _n = {
  test: (r) => typeof r == "number",
  parse: parseFloat,
  transform: (r) => r
}, xo = {
  ..._n,
  transform: (r) => $t(0, 1, r)
}, Fa = {
  ..._n,
  default: 1
}, mo = (r) => Math.round(r * 1e5) / 1e5, cd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function gy(r) {
  return r == null;
}
const vy = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, ud = (r, n) => (a) => !!(typeof a == "string" && vy.test(a) && a.startsWith(r) || n && !gy(a) && Object.prototype.hasOwnProperty.call(a, n)), Em = (r, n, a) => (i) => {
  if (typeof i != "string")
    return i;
  const [d, p, u, f] = i.match(cd);
  return {
    [r]: parseFloat(d),
    [n]: parseFloat(p),
    [a]: parseFloat(u),
    alpha: f !== void 0 ? parseFloat(f) : 1
  };
}, yy = (r) => $t(0, 255, r), pl = {
  ..._n,
  transform: (r) => Math.round(yy(r))
}, Fr = {
  test: /* @__PURE__ */ ud("rgb", "red"),
  parse: /* @__PURE__ */ Em("red", "green", "blue"),
  transform: ({ red: r, green: n, blue: a, alpha: i = 1 }) => "rgba(" + pl.transform(r) + ", " + pl.transform(n) + ", " + pl.transform(a) + ", " + mo(xo.transform(i)) + ")"
};
function xy(r) {
  let n = "", a = "", i = "", d = "";
  return r.length > 5 ? (n = r.substring(1, 3), a = r.substring(3, 5), i = r.substring(5, 7), d = r.substring(7, 9)) : (n = r.substring(1, 2), a = r.substring(2, 3), i = r.substring(3, 4), d = r.substring(4, 5), n += n, a += a, i += i, d += d), {
    red: parseInt(n, 16),
    green: parseInt(a, 16),
    blue: parseInt(i, 16),
    alpha: d ? parseInt(d, 16) / 255 : 1
  };
}
const jl = {
  test: /* @__PURE__ */ ud("#"),
  parse: xy,
  transform: Fr.transform
}, Co = /* @__NO_SIDE_EFFECTS__ */ (r) => ({
  test: (n) => typeof n == "string" && n.endsWith(r) && n.split(" ").length === 1,
  parse: parseFloat,
  transform: (n) => `${n}${r}`
}), qt = /* @__PURE__ */ Co("deg"), Bt = /* @__PURE__ */ Co("%"), X = /* @__PURE__ */ Co("px"), wy = /* @__PURE__ */ Co("vh"), by = /* @__PURE__ */ Co("vw"), Bp = {
  ...Bt,
  parse: (r) => Bt.parse(r) / 100,
  transform: (r) => Bt.transform(r * 100)
}, vn = {
  test: /* @__PURE__ */ ud("hsl", "hue"),
  parse: /* @__PURE__ */ Em("hue", "saturation", "lightness"),
  transform: ({ hue: r, saturation: n, lightness: a, alpha: i = 1 }) => "hsla(" + Math.round(r) + ", " + Bt.transform(mo(n)) + ", " + Bt.transform(mo(a)) + ", " + mo(xo.transform(i)) + ")"
}, ze = {
  test: (r) => Fr.test(r) || jl.test(r) || vn.test(r),
  parse: (r) => Fr.test(r) ? Fr.parse(r) : vn.test(r) ? vn.parse(r) : jl.parse(r),
  transform: (r) => typeof r == "string" ? r : r.hasOwnProperty("red") ? Fr.transform(r) : vn.transform(r),
  getAnimatableNone: (r) => {
    const n = ze.parse(r);
    return n.alpha = 0, ze.transform(n);
  }
}, _y = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function ky(r) {
  var n, a;
  return isNaN(r) && typeof r == "string" && (((n = r.match(cd)) == null ? void 0 : n.length) || 0) + (((a = r.match(_y)) == null ? void 0 : a.length) || 0) > 0;
}
const Pm = "number", jm = "color", Sy = "var", Cy = "var(", $p = "${}", Ty = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function wn(r) {
  const n = r.toString(), a = [], i = {
    color: [],
    number: [],
    var: []
  }, d = [];
  let p = 0;
  const f = n.replace(Ty, (h) => (ze.test(h) ? (i.color.push(p), d.push(jm), a.push(ze.parse(h))) : h.startsWith(Cy) ? (i.var.push(p), d.push(Sy), a.push(h)) : (i.number.push(p), d.push(Pm), a.push(parseFloat(h))), ++p, $p)).split($p);
  return { values: a, split: f, indexes: i, types: d };
}
function Ey(r) {
  return wn(r).values;
}
function Mm({ split: r, types: n }) {
  const a = r.length;
  return (i) => {
    let d = "";
    for (let p = 0; p < a; p++)
      if (d += r[p], i[p] !== void 0) {
        const u = n[p];
        u === Pm ? d += mo(i[p]) : u === jm ? d += ze.transform(i[p]) : d += i[p];
      }
    return d;
  };
}
function Py(r) {
  return Mm(wn(r));
}
const jy = (r) => typeof r == "number" ? 0 : ze.test(r) ? ze.getAnimatableNone(r) : r, My = (r, n) => typeof r == "number" ? n != null && n.trim().endsWith("/") ? r : 0 : jy(r);
function Ny(r) {
  const n = wn(r);
  return Mm(n)(n.values.map((i, d) => My(i, n.split[d])));
}
const At = {
  test: ky,
  parse: Ey,
  createTransformer: Py,
  getAnimatableNone: Ny
};
function fl(r, n, a) {
  return a < 0 && (a += 1), a > 1 && (a -= 1), a < 1 / 6 ? r + (n - r) * 6 * a : a < 1 / 2 ? n : a < 2 / 3 ? r + (n - r) * (2 / 3 - a) * 6 : r;
}
function Ry({ hue: r, saturation: n, lightness: a, alpha: i }) {
  r /= 360, n /= 100, a /= 100;
  let d = 0, p = 0, u = 0;
  if (!n)
    d = p = u = a;
  else {
    const f = a < 0.5 ? a * (1 + n) : a + n - a * n, h = 2 * a - f;
    d = fl(h, f, r + 1 / 3), p = fl(h, f, r), u = fl(h, f, r - 1 / 3);
  }
  return {
    red: Math.round(d * 255),
    green: Math.round(p * 255),
    blue: Math.round(u * 255),
    alpha: i
  };
}
function qa(r, n) {
  return (a) => a > 0 ? n : r;
}
const we = (r, n, a) => r + (n - r) * a, ml = (r, n, a) => {
  const i = r * r, d = a * (n * n - i) + i;
  return d < 0 ? 0 : Math.sqrt(d);
}, Ay = [jl, Fr, vn], Dy = (r) => Ay.find((n) => n.test(r));
function Up(r) {
  const n = Dy(r);
  if (_o(!!n, `'${r}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !n)
    return !1;
  let a = n.parse(r);
  return n === vn && (a = Ry(a)), a;
}
const Wp = (r, n) => {
  const a = Up(r), i = Up(n);
  if (!a || !i)
    return qa(r, n);
  const d = { ...a };
  return (p) => (d.red = ml(a.red, i.red, p), d.green = ml(a.green, i.green, p), d.blue = ml(a.blue, i.blue, p), d.alpha = we(a.alpha, i.alpha, p), Fr.transform(d));
}, Ml = /* @__PURE__ */ new Set(["none", "hidden"]);
function Ly(r, n) {
  return Ml.has(r) ? (a) => a <= 0 ? r : n : (a) => a >= 1 ? n : r;
}
function Vy(r, n) {
  return (a) => we(r, n, a);
}
function pd(r) {
  return typeof r == "number" ? Vy : typeof r == "string" ? dd(r) ? qa : ze.test(r) ? Wp : Fy : Array.isArray(r) ? Nm : typeof r == "object" ? ze.test(r) ? Wp : zy : qa;
}
function Nm(r, n) {
  const a = [...r], i = a.length, d = r.map((p, u) => pd(p)(p, n[u]));
  return (p) => {
    for (let u = 0; u < i; u++)
      a[u] = d[u](p);
    return a;
  };
}
function zy(r, n) {
  const a = { ...r, ...n }, i = {};
  for (const d in a)
    r[d] !== void 0 && n[d] !== void 0 && (i[d] = pd(r[d])(r[d], n[d]));
  return (d) => {
    for (const p in i)
      a[p] = i[p](d);
    return a;
  };
}
function Iy(r, n) {
  const a = [], i = { color: 0, var: 0, number: 0 };
  for (let d = 0; d < n.values.length; d++) {
    const p = n.types[d], u = r.indexes[p][i[p]], f = r.values[u] ?? 0;
    a[d] = f, i[p]++;
  }
  return a;
}
const Fy = (r, n) => {
  const a = At.createTransformer(n), i = wn(r), d = wn(n);
  return i.indexes.var.length === d.indexes.var.length && i.indexes.color.length === d.indexes.color.length && i.indexes.number.length >= d.indexes.number.length ? Ml.has(r) && !d.values.length || Ml.has(n) && !i.values.length ? Ly(r, n) : ko(Nm(Iy(i, d), d.values), a) : (_o(!0, `Complex values '${r}' and '${n}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), qa(r, n));
};
function Rm(r, n, a) {
  return typeof r == "number" && typeof n == "number" && typeof a == "number" ? we(r, n, a) : pd(r)(r, n);
}
const Oy = (r) => {
  const n = ({ timestamp: a }) => r(a);
  return {
    start: (a = !0) => be.update(n, a),
    stop: () => _r(n),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ke.isProcessing ? Ke.timestamp : rt.now()
  };
}, Am = (r, n, a = 10) => {
  let i = "";
  const d = Math.max(Math.round(n / a), 2);
  for (let p = 0; p < d; p++)
    i += Math.round(r(p / (d - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${i.substring(0, i.length - 2)})`;
}, Ja = 2e4;
function fd(r) {
  let n = 0;
  const a = 50;
  let i = r.next(n);
  for (; !i.done && n < Ja; )
    n += a, i = r.next(n);
  return n >= Ja ? 1 / 0 : n;
}
function By(r, n = 100, a) {
  const i = a({ ...r, keyframes: [0, n] }), d = Math.min(fd(i), Ja);
  return {
    type: "keyframes",
    ease: (p) => i.next(d * p).value / n,
    duration: /* @__PURE__ */ _t(d)
  };
}
const Ne = {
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
function Nl(r, n) {
  return r * Math.sqrt(1 - n * n);
}
const $y = 12;
function Uy(r, n, a) {
  let i = a;
  for (let d = 1; d < $y; d++)
    i = i - r(i) / n(i);
  return i;
}
const hl = 1e-3;
function Wy({ duration: r = Ne.duration, bounce: n = Ne.bounce, velocity: a = Ne.velocity, mass: i = Ne.mass }) {
  let d, p;
  _o(r <= /* @__PURE__ */ ct(Ne.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let u = 1 - n;
  u = $t(Ne.minDamping, Ne.maxDamping, u), r = $t(Ne.minDuration, Ne.maxDuration, /* @__PURE__ */ _t(r)), u < 1 ? (d = (v) => {
    const g = v * u, x = g * r, b = g - a, T = Nl(v, u), P = Math.exp(-x);
    return hl - b / T * P;
  }, p = (v) => {
    const x = v * u * r, b = x * a + a, T = Math.pow(u, 2) * Math.pow(v, 2) * r, P = Math.exp(-x), N = Nl(Math.pow(v, 2), u);
    return (-d(v) + hl > 0 ? -1 : 1) * ((b - T) * P) / N;
  }) : (d = (v) => {
    const g = Math.exp(-v * r), x = (v - a) * r + 1;
    return -hl + g * x;
  }, p = (v) => {
    const g = Math.exp(-v * r), x = (a - v) * (r * r);
    return g * x;
  });
  const f = 5 / r, h = Uy(d, p, f);
  if (r = /* @__PURE__ */ ct(r), isNaN(h))
    return {
      stiffness: Ne.stiffness,
      damping: Ne.damping,
      duration: r
    };
  {
    const v = Math.pow(h, 2) * i;
    return {
      stiffness: v,
      damping: u * 2 * Math.sqrt(i * v),
      duration: r
    };
  }
}
const Hy = ["duration", "bounce"], Ky = ["stiffness", "damping", "mass"];
function Hp(r, n) {
  return n.some((a) => r[a] !== void 0);
}
function Gy(r) {
  let n = {
    velocity: Ne.velocity,
    stiffness: Ne.stiffness,
    damping: Ne.damping,
    mass: Ne.mass,
    isResolvedFromDuration: !1,
    ...r
  };
  if (!Hp(r, Ky) && Hp(r, Hy))
    if (n.velocity = 0, r.visualDuration) {
      const a = r.visualDuration, i = 2 * Math.PI / (a * 1.2), d = i * i, p = 2 * $t(0.05, 1, 1 - (r.bounce || 0)) * Math.sqrt(d);
      n = {
        ...n,
        mass: Ne.mass,
        stiffness: d,
        damping: p
      };
    } else {
      const a = Wy({ ...r, velocity: 0 });
      n = {
        ...n,
        ...a,
        mass: Ne.mass
      }, n.isResolvedFromDuration = !0;
    }
  return n;
}
function es(r = Ne.visualDuration, n = Ne.bounce) {
  const a = typeof r != "object" ? {
    visualDuration: r,
    keyframes: [0, 1],
    bounce: n
  } : r;
  let { restSpeed: i, restDelta: d } = a;
  const p = a.keyframes[0], u = a.keyframes[a.keyframes.length - 1], f = { done: !1, value: p }, { stiffness: h, damping: v, mass: g, duration: x, velocity: b, isResolvedFromDuration: T } = Gy({
    ...a,
    velocity: -/* @__PURE__ */ _t(a.velocity || 0)
  }), P = b || 0, N = v / (2 * Math.sqrt(h * g)), M = u - p, R = /* @__PURE__ */ _t(Math.sqrt(h / g)), W = Math.abs(M) < 5;
  i || (i = W ? Ne.restSpeed.granular : Ne.restSpeed.default), d || (d = W ? Ne.restDelta.granular : Ne.restDelta.default);
  let B, F, Z, oe, te, L;
  if (N < 1)
    Z = Nl(R, N), oe = (P + N * R * M) / Z, B = (O) => {
      const fe = Math.exp(-N * R * O);
      return u - fe * (oe * Math.sin(Z * O) + M * Math.cos(Z * O));
    }, te = N * R * oe + M * Z, L = N * R * M - oe * Z, F = (O) => Math.exp(-N * R * O) * (te * Math.sin(Z * O) + L * Math.cos(Z * O));
  else if (N === 1) {
    B = (fe) => u - Math.exp(-R * fe) * (M + (P + R * M) * fe);
    const O = P + R * M;
    F = (fe) => Math.exp(-R * fe) * (R * O * fe - P);
  } else {
    const O = R * Math.sqrt(N * N - 1);
    B = (ie) => {
      const Re = Math.exp(-N * R * ie), le = Math.min(O * ie, 300);
      return u - Re * ((P + N * R * M) * Math.sinh(le) + O * M * Math.cosh(le)) / O;
    };
    const fe = (P + N * R * M) / O, se = N * R * fe - M * O, ce = N * R * M - fe * O;
    F = (ie) => {
      const Re = Math.exp(-N * R * ie), le = Math.min(O * ie, 300);
      return Re * (se * Math.sinh(le) + ce * Math.cosh(le));
    };
  }
  const H = {
    calculatedDuration: T && x || null,
    velocity: (O) => /* @__PURE__ */ ct(F(O)),
    next: (O) => {
      if (!T && N < 1) {
        const se = Math.exp(-N * R * O), ce = Math.sin(Z * O), ie = Math.cos(Z * O), Re = u - se * (oe * ce + M * ie), le = /* @__PURE__ */ ct(se * (te * ce + L * ie));
        return f.done = Math.abs(le) <= i && Math.abs(u - Re) <= d, f.value = f.done ? u : Re, f;
      }
      const fe = B(O);
      if (T)
        f.done = O >= x;
      else {
        const se = /* @__PURE__ */ ct(F(O));
        f.done = Math.abs(se) <= i && Math.abs(u - fe) <= d;
      }
      return f.value = f.done ? u : fe, f;
    },
    toString: () => {
      const O = Math.min(fd(H), Ja), fe = Am((se) => H.next(O * se).value, O, 30);
      return O + "ms " + fe;
    },
    toTransition: () => {
    }
  };
  return H;
}
es.applyToOptions = (r) => {
  const n = By(r, 100, es);
  return r.ease = n.ease, r.duration = /* @__PURE__ */ ct(n.duration), r.type = "keyframes", r;
};
const Yy = 5;
function Dm(r, n, a) {
  const i = Math.max(n - Yy, 0);
  return /* @__PURE__ */ fm(a - r(i), n - i);
}
function Rl({ keyframes: r, velocity: n = 0, power: a = 0.8, timeConstant: i = 325, bounceDamping: d = 10, bounceStiffness: p = 500, modifyTarget: u, min: f, max: h, restDelta: v = 0.5, restSpeed: g }) {
  const x = r[0], b = {
    done: !1,
    value: x
  }, T = (L) => f !== void 0 && L < f || h !== void 0 && L > h, P = (L) => f === void 0 ? h : h === void 0 || Math.abs(f - L) < Math.abs(h - L) ? f : h;
  let N = a * n;
  const M = x + N, R = u === void 0 ? M : u(M);
  R !== M && (N = R - x);
  const W = (L) => -N * Math.exp(-L / i), B = (L) => R + W(L), F = (L) => {
    const H = W(L), O = B(L);
    b.done = Math.abs(H) <= v, b.value = b.done ? R : O;
  };
  let Z, oe;
  const te = (L) => {
    T(b.value) && (Z = L, oe = es({
      keyframes: [b.value, P(b.value)],
      velocity: Dm(B, L, b.value),
      // TODO: This should be passing * 1000
      damping: d,
      stiffness: p,
      restDelta: v,
      restSpeed: g
    }));
  };
  return te(0), {
    calculatedDuration: null,
    next: (L) => {
      let H = !1;
      return !oe && Z === void 0 && (H = !0, F(L), te(L)), Z !== void 0 && L >= Z ? oe.next(L - Z) : (!H && F(L), b);
    }
  };
}
function Qy(r, n, a) {
  const i = [], d = a || br.mix || Rm, p = r.length - 1;
  for (let u = 0; u < p; u++) {
    let f = d(r[u], r[u + 1]);
    if (n) {
      const h = Array.isArray(n) ? n[u] || kt : n;
      f = ko(h, f);
    }
    i.push(f);
  }
  return i;
}
function Xy(r, n, { clamp: a = !0, ease: i, mixer: d } = {}) {
  const p = r.length;
  if (wr(p === n.length, "Both input and output ranges must be the same length", "range-length"), p === 1)
    return () => n[0];
  if (p === 2 && n[0] === n[1])
    return () => n[1];
  const u = r[0] === r[1];
  r[0] > r[p - 1] && (r = [...r].reverse(), n = [...n].reverse());
  const f = Qy(n, i, d), h = f.length, v = (g) => {
    if (u && g < r[0])
      return n[0];
    let x = 0;
    if (h > 1)
      for (; x < r.length - 2 && !(g < r[x + 1]); x++)
        ;
    const b = /* @__PURE__ */ yo(r[x], r[x + 1], g);
    return f[x](b);
  };
  return a ? (g) => v($t(r[0], r[p - 1], g)) : v;
}
function Zy(r, n) {
  const a = r[r.length - 1];
  for (let i = 1; i <= n; i++) {
    const d = /* @__PURE__ */ yo(0, n, i);
    r.push(we(a, 1, d));
  }
}
function qy(r) {
  const n = [0];
  return Zy(n, r.length - 1), n;
}
function Jy(r, n) {
  return r.map((a) => a * n);
}
function e0(r, n) {
  return r.map(() => n || _m).splice(0, r.length - 1);
}
function ho({ duration: r = 300, keyframes: n, times: a, ease: i = "easeInOut" }) {
  const d = /* @__PURE__ */ dy(i) ? i.map(Fp) : Fp(i), p = {
    done: !1,
    value: n[0]
  }, u = Jy(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    a && a.length === n.length ? a : qy(n),
    r
  ), f = Xy(u, n, {
    ease: Array.isArray(d) ? d : e0(n, d)
  });
  return {
    calculatedDuration: r,
    next: (h) => (p.value = f(h), p.done = h >= r, p)
  };
}
const t0 = (r) => r !== null;
function ds(r, { repeat: n, repeatType: a = "loop" }, i, d = 1) {
  const p = r.filter(t0), f = d < 0 || n && a !== "loop" && n % 2 === 1 ? 0 : p.length - 1;
  return !f || i === void 0 ? p[f] : i;
}
const r0 = {
  decay: Rl,
  inertia: Rl,
  tween: ho,
  keyframes: ho,
  spring: es
};
function Lm(r) {
  typeof r.type == "string" && (r.type = r0[r.type]);
}
class md {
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
const n0 = (r) => r / 100;
class ts extends md {
  constructor(n) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var i, d;
      const { motionValue: a } = this.options;
      a && a.updatedAt !== rt.now() && this.tick(rt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (d = (i = this.options).onStop) == null || d.call(i));
    }, this.options = n, this.initAnimation(), this.play(), n.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: n } = this;
    Lm(n);
    const { type: a = ho, repeat: i = 0, repeatDelay: d = 0, repeatType: p, velocity: u = 0 } = n;
    let { keyframes: f } = n;
    const h = a || ho;
    h !== ho && typeof f[0] != "number" && (this.mixKeyframes = ko(n0, Rm(f[0], f[1])), f = [0, 100]);
    const v = h({ ...n, keyframes: f });
    p === "mirror" && (this.mirroredGenerator = h({
      ...n,
      keyframes: [...f].reverse(),
      velocity: -u
    })), v.calculatedDuration === null && (v.calculatedDuration = fd(v));
    const { calculatedDuration: g } = v;
    this.calculatedDuration = g, this.resolvedDuration = g + d, this.totalDuration = this.resolvedDuration * (i + 1) - d, this.generator = v;
  }
  updateTime(n) {
    const a = Math.round(n - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = a;
  }
  tick(n, a = !1) {
    const { generator: i, totalDuration: d, mixKeyframes: p, mirroredGenerator: u, resolvedDuration: f, calculatedDuration: h } = this;
    if (this.startTime === null)
      return i.next(0);
    const { delay: v = 0, keyframes: g, repeat: x, repeatType: b, repeatDelay: T, type: P, onUpdate: N, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, n) : this.speed < 0 && (this.startTime = Math.min(n - d / this.speed, this.startTime)), a ? this.currentTime = n : this.updateTime(n);
    const R = this.currentTime - v * (this.playbackSpeed >= 0 ? 1 : -1), W = this.playbackSpeed >= 0 ? R < 0 : R > d;
    this.currentTime = Math.max(R, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = d);
    let B = this.currentTime, F = i;
    if (x) {
      const L = Math.min(this.currentTime, d) / f;
      let H = Math.floor(L), O = L % 1;
      !O && L >= 1 && (O = 1), O === 1 && H--, H = Math.min(H, x + 1), !!(H % 2) && (b === "reverse" ? (O = 1 - O, T && (O -= T / f)) : b === "mirror" && (F = u)), B = $t(0, 1, O) * f;
    }
    let Z;
    W ? (this.delayState.value = g[0], Z = this.delayState) : Z = F.next(B), p && !W && (Z.value = p(Z.value));
    let { done: oe } = Z;
    !W && h !== null && (oe = this.playbackSpeed >= 0 ? this.currentTime >= d : this.currentTime <= 0);
    const te = this.holdTime === null && (this.state === "finished" || this.state === "running" && oe);
    return te && P !== Rl && (Z.value = ds(g, this.options, M, this.speed)), N && N(Z.value), te && this.finish(), Z;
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
    return /* @__PURE__ */ _t(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: n = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ _t(n);
  }
  get time() {
    return /* @__PURE__ */ _t(this.currentTime);
  }
  set time(n) {
    n = /* @__PURE__ */ ct(n), this.currentTime = n, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = n : this.driver && (this.startTime = this.driver.now() - n / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = n, this.tick(n));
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
    return Dm((i) => this.generator.next(i).value, n, a);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(n) {
    const a = this.playbackSpeed !== n;
    a && this.driver && this.updateTime(rt.now()), this.playbackSpeed = n, a && this.driver && (this.time = /* @__PURE__ */ _t(this.currentTime));
  }
  play() {
    var d, p;
    if (this.isStopped)
      return;
    const { driver: n = Oy, startTime: a } = this.options;
    this.driver || (this.driver = n((u) => this.tick(u))), (p = (d = this.options).onPlay) == null || p.call(d);
    const i = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = i) : this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = a ?? i), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(rt.now()), this.holdTime = this.currentTime;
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
function o0(r) {
  for (let n = 1; n < r.length; n++)
    r[n] ?? (r[n] = r[n - 1]);
}
const Or = (r) => r * 180 / Math.PI, Al = (r) => {
  const n = Or(Math.atan2(r[1], r[0]));
  return Dl(n);
}, a0 = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (r) => (Math.abs(r[0]) + Math.abs(r[3])) / 2,
  rotate: Al,
  rotateZ: Al,
  skewX: (r) => Or(Math.atan(r[1])),
  skewY: (r) => Or(Math.atan(r[2])),
  skew: (r) => (Math.abs(r[1]) + Math.abs(r[2])) / 2
}, Dl = (r) => (r = r % 360, r < 0 && (r += 360), r), Kp = Al, Gp = (r) => Math.sqrt(r[0] * r[0] + r[1] * r[1]), Yp = (r) => Math.sqrt(r[4] * r[4] + r[5] * r[5]), s0 = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Gp,
  scaleY: Yp,
  scale: (r) => (Gp(r) + Yp(r)) / 2,
  rotateX: (r) => Dl(Or(Math.atan2(r[6], r[5]))),
  rotateY: (r) => Dl(Or(Math.atan2(-r[2], r[0]))),
  rotateZ: Kp,
  rotate: Kp,
  skewX: (r) => Or(Math.atan(r[4])),
  skewY: (r) => Or(Math.atan(r[1])),
  skew: (r) => (Math.abs(r[1]) + Math.abs(r[4])) / 2
};
function Ll(r) {
  return r.includes("scale") ? 1 : 0;
}
function Vl(r, n) {
  if (!r || r === "none")
    return Ll(n);
  const a = r.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let i, d;
  if (a)
    i = s0, d = a;
  else {
    const f = r.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    i = a0, d = f;
  }
  if (!d)
    return Ll(n);
  const p = i[n], u = d[1].split(",").map(l0);
  return typeof p == "function" ? p(u) : u[p];
}
const i0 = (r, n) => {
  const { transform: a = "none" } = getComputedStyle(r);
  return Vl(a, n);
};
function l0(r) {
  return parseFloat(r.trim());
}
const kn = [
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
], Sn = /* @__PURE__ */ new Set([...kn, "pathRotation"]), Qp = (r) => r === _n || r === X, d0 = /* @__PURE__ */ new Set(["x", "y", "z"]), c0 = kn.filter((r) => !d0.has(r));
function u0(r) {
  const n = [];
  return c0.forEach((a) => {
    const i = r.getValue(a);
    i !== void 0 && (n.push([a, i.get()]), i.set(a.startsWith("scale") ? 1 : 0));
  }), n;
}
const xr = {
  // Dimensions
  width: ({ x: r }, { paddingLeft: n = "0", paddingRight: a = "0", boxSizing: i }) => {
    const d = r.max - r.min;
    return i === "border-box" ? d : d - parseFloat(n) - parseFloat(a);
  },
  height: ({ y: r }, { paddingTop: n = "0", paddingBottom: a = "0", boxSizing: i }) => {
    const d = r.max - r.min;
    return i === "border-box" ? d : d - parseFloat(n) - parseFloat(a);
  },
  top: (r, { top: n }) => parseFloat(n),
  left: (r, { left: n }) => parseFloat(n),
  bottom: ({ y: r }, { top: n }) => parseFloat(n) + (r.max - r.min),
  right: ({ x: r }, { left: n }) => parseFloat(n) + (r.max - r.min),
  // Transform
  x: (r, { transform: n }) => Vl(n, "x"),
  y: (r, { transform: n }) => Vl(n, "y")
};
xr.translateX = xr.x;
xr.translateY = xr.y;
const $r = /* @__PURE__ */ new Set();
let zl = !1, Il = !1, Fl = !1;
function Vm() {
  if (Il) {
    const r = Array.from($r).filter((i) => i.needsMeasurement), n = new Set(r.map((i) => i.element)), a = /* @__PURE__ */ new Map();
    n.forEach((i) => {
      const d = u0(i);
      d.length && (a.set(i, d), i.render());
    }), r.forEach((i) => i.measureInitialState()), n.forEach((i) => {
      i.render();
      const d = a.get(i);
      d && d.forEach(([p, u]) => {
        var f;
        (f = i.getValue(p)) == null || f.set(u);
      });
    }), r.forEach((i) => i.measureEndState()), r.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  Il = !1, zl = !1, $r.forEach((r) => r.complete(Fl)), $r.clear();
}
function zm() {
  $r.forEach((r) => {
    r.readKeyframes(), r.needsMeasurement && (Il = !0);
  });
}
function p0() {
  Fl = !0, zm(), Vm(), Fl = !1;
}
class hd {
  constructor(n, a, i, d, p, u = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...n], this.onComplete = a, this.name = i, this.motionValue = d, this.element = p, this.isAsync = u;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? ($r.add(this), zl || (zl = !0, be.read(zm), be.resolveKeyframes(Vm))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, name: a, element: i, motionValue: d } = this;
    if (n[0] === null) {
      const p = d == null ? void 0 : d.get(), u = n[n.length - 1];
      if (p !== void 0)
        n[0] = p;
      else if (i && a) {
        const f = i.readValue(a, u);
        f != null && (n[0] = f);
      }
      n[0] === void 0 && (n[0] = u), d && p === void 0 && d.set(n[0]);
    }
    o0(n);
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, n), $r.delete(this);
  }
  cancel() {
    this.state === "scheduled" && ($r.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const f0 = (r) => r.startsWith("--");
function Im(r, n, a) {
  f0(n) ? r.style.setProperty(n, a) : r.style[n] = a;
}
const m0 = {};
function Fm(r, n) {
  const a = /* @__PURE__ */ pm(r);
  return () => m0[n] ?? a();
}
const h0 = /* @__PURE__ */ Fm(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Om = /* @__PURE__ */ Fm(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), fo = ([r, n, a, i]) => `cubic-bezier(${r}, ${n}, ${a}, ${i})`, Xp = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ fo([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ fo([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ fo([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ fo([0.33, 1.53, 0.69, 0.99])
};
function Bm(r, n) {
  if (r)
    return typeof r == "function" ? Om() ? Am(r, n) : "ease-out" : /* @__PURE__ */ km(r) ? fo(r) : Array.isArray(r) ? r.map((a) => Bm(a, n) || Xp.easeOut) : Xp[r];
}
function g0(r, n, a, { delay: i = 0, duration: d = 300, repeat: p = 0, repeatType: u = "loop", ease: f = "easeOut", times: h } = {}, v = void 0) {
  const g = {
    [n]: a
  };
  h && (g.offset = h);
  const x = Bm(f, d);
  Array.isArray(x) && (g.easing = x);
  const b = {
    delay: i,
    duration: d,
    easing: Array.isArray(x) ? "linear" : x,
    fill: "both",
    iterations: p + 1,
    direction: u === "reverse" ? "alternate" : "normal"
  };
  return v && (b.pseudoElement = v), r.animate(g, b);
}
function $m(r) {
  return typeof r == "function" && "applyToOptions" in r;
}
function v0({ type: r, ...n }) {
  return $m(r) && Om() ? r.applyToOptions(n) : (n.duration ?? (n.duration = 300), n.ease ?? (n.ease = "easeOut"), n);
}
class Um extends md {
  constructor(n) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !n)
      return;
    const { element: a, name: i, keyframes: d, pseudoElement: p, allowFlatten: u = !1, finalKeyframe: f, onComplete: h } = n;
    this.isPseudoElement = !!p, this.allowFlatten = u, this.options = n, wr(typeof n.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const v = v0(n);
    this.animation = g0(a, i, d, v, p), v.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !p) {
        const g = ds(d, this.options, f, this.speed);
        this.updateMotionValue && this.updateMotionValue(g), Im(a, i, g), this.animation.cancel();
      }
      h == null || h(), this.notifyFinished();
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
    var a, i, d;
    const n = (a = this.options) == null ? void 0 : a.element;
    !this.isPseudoElement && (n != null && n.isConnected) && ((d = (i = this.animation).commitStyles) == null || d.call(i));
  }
  get duration() {
    var a, i;
    const n = ((i = (a = this.animation.effect) == null ? void 0 : a.getComputedTiming) == null ? void 0 : i.call(a).duration) || 0;
    return /* @__PURE__ */ _t(Number(n));
  }
  get iterationDuration() {
    const { delay: n = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ _t(n);
  }
  get time() {
    return /* @__PURE__ */ _t(Number(this.animation.currentTime) || 0);
  }
  set time(n) {
    const a = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ct(n), a && this.animation.pause();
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
  attachTimeline({ timeline: n, rangeStart: a, rangeEnd: i, observe: d }) {
    var p;
    return this.allowFlatten && ((p = this.animation.effect) == null || p.updateTiming({ easing: "linear" })), this.animation.onfinish = null, n && h0() ? (this.animation.timeline = n, a && (this.animation.rangeStart = a), i && (this.animation.rangeEnd = i), kt) : d(this);
  }
}
const Wm = {
  anticipate: xm,
  backInOut: ym,
  circInOut: bm
};
function y0(r) {
  return r in Wm;
}
function x0(r) {
  typeof r.ease == "string" && y0(r.ease) && (r.ease = Wm[r.ease]);
}
const gl = 10;
class w0 extends Um {
  constructor(n) {
    x0(n), Lm(n), super(n), n.startTime !== void 0 && n.autoplay !== !1 && (this.startTime = n.startTime), this.options = n;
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
    const { motionValue: a, onUpdate: i, onComplete: d, element: p, ...u } = this.options;
    if (!a)
      return;
    if (n !== void 0) {
      a.set(n);
      return;
    }
    const f = new ts({
      ...u,
      autoplay: !1
    }), h = Math.max(gl, rt.now() - this.startTime), v = $t(0, gl, h - gl), g = f.sample(h).value, { name: x } = this.options;
    p && x && Im(p, x, g), a.setWithVelocity(f.sample(Math.max(0, h - v)).value, g, v), f.stop();
  }
}
const Zp = (r, n) => n === "zIndex" ? !1 : !!(typeof r == "number" || Array.isArray(r) || typeof r == "string" && // It's animatable if we have a string
(At.test(r) || r === "0") && // And it contains numbers and/or colors
!r.startsWith("url("));
function b0(r) {
  const n = r[0];
  if (r.length === 1)
    return !0;
  for (let a = 0; a < r.length; a++)
    if (r[a] !== n)
      return !0;
}
function _0(r, n, a, i) {
  const d = r[0];
  if (d === null)
    return !1;
  if (n === "display" || n === "visibility")
    return !0;
  const p = r[r.length - 1], u = Zp(d, n), f = Zp(p, n);
  return _o(u === f, `You are trying to animate ${n} from "${d}" to "${p}". "${u ? p : d}" is not an animatable value.`, "value-not-animatable"), !u || !f ? !1 : b0(r) || (a === "spring" || $m(a)) && i;
}
function Ol(r) {
  r.duration = 0, r.type = "keyframes";
}
const Hm = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), k0 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function S0(r) {
  for (let n = 0; n < r.length; n++)
    if (typeof r[n] == "string" && k0.test(r[n]))
      return !0;
  return !1;
}
const C0 = /* @__PURE__ */ new Set([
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
]), T0 = /* @__PURE__ */ pm(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function E0(r) {
  var x;
  const { motionValue: n, name: a, repeatDelay: i, repeatType: d, damping: p, type: u, keyframes: f } = r, h = (x = n == null ? void 0 : n.owner) == null ? void 0 : x.current;
  if (!(h instanceof HTMLElement) && !(h instanceof SVGElement))
    return !1;
  const { onUpdate: v, transformTemplate: g } = n.owner.getProps();
  return T0() && a && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Hm.has(a) || C0.has(a) && S0(f)) && (a !== "transform" || !g) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !v && !i && d !== "mirror" && p !== 0 && u !== "inertia";
}
const P0 = 40;
class j0 extends md {
  constructor({ autoplay: n = !0, delay: a = 0, type: i = "keyframes", repeat: d = 0, repeatDelay: p = 0, repeatType: u = "loop", keyframes: f, name: h, motionValue: v, element: g, ...x }) {
    var P;
    super(), this.stop = () => {
      var N, M;
      this._animation && (this._animation.stop(), (N = this.stopTimeline) == null || N.call(this)), (M = this.keyframeResolver) == null || M.cancel();
    }, this.createdAt = rt.now();
    const b = {
      autoplay: n,
      delay: a,
      type: i,
      repeat: d,
      repeatDelay: p,
      repeatType: u,
      name: h,
      motionValue: v,
      element: g,
      ...x
    }, T = (g == null ? void 0 : g.KeyframeResolver) || hd;
    this.keyframeResolver = new T(f, (N, M, R) => this.onKeyframesResolved(N, M, b, !R), h, v, g), (P = this.keyframeResolver) == null || P.scheduleResolve();
  }
  onKeyframesResolved(n, a, i, d) {
    var R, W;
    this.keyframeResolver = void 0;
    const { name: p, type: u, velocity: f, delay: h, isHandoff: v, onUpdate: g } = i;
    this.resolvedAt = rt.now();
    let x = !0;
    _0(n, p, u, f) || (x = !1, (br.instantAnimations || !h) && (g == null || g(ds(n, i, a))), n[0] = n[n.length - 1], Ol(i), i.repeat = 0);
    const T = {
      startTime: d ? this.resolvedAt ? this.resolvedAt - this.createdAt > P0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: a,
      ...i,
      keyframes: n
    }, P = x && !v && E0(T), N = (W = (R = T.motionValue) == null ? void 0 : R.owner) == null ? void 0 : W.current;
    let M;
    if (P)
      try {
        M = new w0({
          ...T,
          element: N
        });
      } catch {
        M = new ts(T);
      }
    else
      M = new ts(T);
    M.finished.then(() => {
      this.notifyFinished();
    }).catch(kt), this.pendingTimeline && (this.stopTimeline = M.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = M;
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
    return this._animation || ((n = this.keyframeResolver) == null || n.resume(), p0()), this._animation;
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
function Km(r, n, a, i = 0, d = 1) {
  const p = Array.from(r).sort((v, g) => v.sortNodePosition(g)).indexOf(n), u = r.size, f = (u - 1) * i;
  return typeof a == "function" ? a(p, u) : d === 1 ? p * i : f - p * i;
}
const qp = 30, M0 = (r) => !isNaN(parseFloat(r));
class N0 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(n, a = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (i) => {
      var p;
      const d = rt.now();
      if (this.updatedAt !== d && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(i), this.current !== this.prev && ((p = this.events.change) == null || p.notify(this.current), this.dependents))
        for (const u of this.dependents)
          u.dirty();
    }, this.hasAnimated = !1, this.setCurrent(n), this.owner = a.owner;
  }
  setCurrent(n) {
    this.current = n, this.updatedAt = rt.now(), this.canTrackVelocity === null && n !== void 0 && (this.canTrackVelocity = M0(this.current));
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
    this.events[n] || (this.events[n] = new sd());
    const i = this.events[n].add(a);
    return n === "change" ? () => {
      i(), be.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : i;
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
  setWithVelocity(n, a, i) {
    this.set(a), this.prev = void 0, this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt - i;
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
    const n = rt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || n - this.updatedAt > qp)
      return 0;
    const a = Math.min(this.updatedAt - this.prevUpdatedAt, qp);
    return /* @__PURE__ */ fm(parseFloat(this.current) - parseFloat(this.prevFrameValue), a);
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
function bn(r, n) {
  return new N0(r, n);
}
function Gm(r, n) {
  if (r != null && r.inherit && n) {
    const { inherit: a, ...i } = r;
    return { ...n, ...i };
  }
  return r;
}
function gd(r, n) {
  const a = (r == null ? void 0 : r[n]) ?? (r == null ? void 0 : r.default) ?? r;
  return a !== r ? Gm(a, r) : a;
}
const R0 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, A0 = (r) => ({
  type: "spring",
  stiffness: 550,
  damping: r === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), D0 = {
  type: "keyframes",
  duration: 0.8
}, L0 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, V0 = (r, { keyframes: n }) => n.length > 2 ? D0 : Sn.has(r) ? r.startsWith("scale") ? A0(n[1]) : R0 : L0, z0 = /* @__PURE__ */ new Set([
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
function I0(r) {
  for (const n in r)
    if (!z0.has(n))
      return !0;
  return !1;
}
const vd = (r, n, a, i = {}, d, p) => (u) => {
  const f = gd(i, r) || {}, h = f.delay || i.delay || 0;
  let { elapsed: v = 0 } = i;
  v = v - /* @__PURE__ */ ct(h);
  const g = {
    keyframes: Array.isArray(a) ? a : [null, a],
    ease: "easeOut",
    velocity: n.getVelocity(),
    ...f,
    delay: -v,
    onUpdate: (b) => {
      n.set(b), f.onUpdate && f.onUpdate(b);
    },
    onComplete: () => {
      u(), f.onComplete && f.onComplete();
    },
    name: r,
    motionValue: n,
    element: p ? void 0 : d
  };
  I0(f) || Object.assign(g, V0(r, g)), g.duration && (g.duration = /* @__PURE__ */ ct(g.duration)), g.repeatDelay && (g.repeatDelay = /* @__PURE__ */ ct(g.repeatDelay)), g.from !== void 0 && (g.keyframes[0] = g.from);
  let x = !1;
  if ((g.type === !1 || g.duration === 0 && !g.repeatDelay) && (Ol(g), g.delay === 0 && (x = !0)), (br.instantAnimations || br.skipAnimations || d != null && d.shouldSkipAnimations || f.skipAnimations) && (x = !0, Ol(g), g.delay = 0), g.allowFlatten = !f.type && !f.ease, x && !p && n.get() !== void 0) {
    const b = ds(g.keyframes, f);
    if (b !== void 0) {
      be.update(() => {
        g.onUpdate(b), g.onComplete();
      });
      return;
    }
  }
  return f.isSync ? new ts(g) : new j0(g);
}, F0 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function O0(r) {
  const n = F0.exec(r);
  if (!n)
    return [,];
  const [, a, i, d] = n;
  return [`--${a ?? i}`, d];
}
const B0 = 4;
function Ym(r, n, a = 1) {
  wr(a <= B0, `Max CSS variable fallback depth detected in property "${r}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [i, d] = O0(r);
  if (!i)
    return;
  const p = window.getComputedStyle(n).getPropertyValue(i);
  if (p) {
    const u = p.trim();
    return dm(u) ? parseFloat(u) : u;
  }
  return dd(d) ? Ym(d, n, a + 1) : d;
}
function Jp(r) {
  const n = [{}, {}];
  return r == null || r.values.forEach((a, i) => {
    n[0][i] = a.get(), n[1][i] = a.getVelocity();
  }), n;
}
function yd(r, n, a, i) {
  if (typeof n == "function") {
    const [d, p] = Jp(i);
    n = n(a !== void 0 ? a : r.custom, d, p);
  }
  if (typeof n == "string" && (n = r.variants && r.variants[n]), typeof n == "function") {
    const [d, p] = Jp(i);
    n = n(a !== void 0 ? a : r.custom, d, p);
  }
  return n;
}
function Ur(r, n, a) {
  const i = r.getProps();
  return yd(i, n, a !== void 0 ? a : i.custom, r);
}
const Qm = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...kn
]), Bl = (r) => Array.isArray(r);
function $0(r, n, a) {
  r.hasValue(n) ? r.getValue(n).set(a) : r.addValue(n, bn(a));
}
function U0(r) {
  return Bl(r) ? r[r.length - 1] || 0 : r;
}
function W0(r, n) {
  const a = Ur(r, n);
  let { transitionEnd: i = {}, transition: d = {}, ...p } = a || {};
  p = { ...p, ...i };
  for (const u in p) {
    const f = U0(p[u]);
    $0(r, u, f);
  }
}
const Ge = (r) => !!(r && r.getVelocity);
function H0(r) {
  return !!(Ge(r) && r.add);
}
function $l(r, n) {
  const a = r.getValue("willChange");
  if (H0(a))
    return a.add(n);
  if (!a && br.WillChange) {
    const i = new br.WillChange("auto");
    r.addValue("willChange", i), i.add(n);
  }
}
function xd(r) {
  return r.replace(/([A-Z])/g, (n) => `-${n.toLowerCase()}`);
}
const K0 = "framerAppearId", Xm = "data-" + xd(K0);
function Zm(r) {
  return r.props[Xm];
}
function G0({ protectedKeys: r, needsAnimating: n }, a) {
  const i = r.hasOwnProperty(a) && n[a] !== !0;
  return n[a] = !1, i;
}
function qm(r, n, { delay: a = 0, transitionOverride: i, type: d } = {}) {
  let { transition: p, transitionEnd: u, ...f } = n;
  const h = r.getDefaultTransition();
  p = p ? Gm(p, h) : h;
  const v = p == null ? void 0 : p.reduceMotion, g = p == null ? void 0 : p.skipAnimations;
  i && (p = i);
  const x = [], b = d && r.animationState && r.animationState.getState()[d], T = p == null ? void 0 : p.path;
  T && T.animateVisualElement(r, f, p, a, x);
  for (const P in f) {
    const N = r.getValue(P, r.latestValues[P] ?? null), M = f[P];
    if (M === void 0 || b && G0(b, P))
      continue;
    const R = {
      delay: a,
      ...gd(p || {}, P)
    };
    g && (R.skipAnimations = !0);
    const W = N.get();
    if (W !== void 0 && !N.isAnimating() && !Array.isArray(M) && M === W && !R.velocity) {
      be.update(() => N.set(M));
      continue;
    }
    let B = !1;
    if (window.MotionHandoffAnimation) {
      const oe = Zm(r);
      if (oe) {
        const te = window.MotionHandoffAnimation(oe, P, be);
        te !== null && (R.startTime = te, B = !0);
      }
    }
    $l(r, P);
    const F = v ?? r.shouldReduceMotion;
    N.start(vd(P, N, M, F && Qm.has(P) ? { type: !1 } : R, r, B));
    const Z = N.animation;
    Z && x.push(Z);
  }
  if (u) {
    const P = () => be.update(() => {
      u && W0(r, u);
    });
    x.length ? Promise.all(x).then(P) : P();
  }
  return x;
}
function Ul(r, n, a = {}) {
  var h;
  const i = Ur(r, n, a.type === "exit" ? (h = r.presenceContext) == null ? void 0 : h.custom : void 0);
  let { transition: d = r.getDefaultTransition() || {} } = i || {};
  a.transitionOverride && (d = a.transitionOverride);
  const p = i ? () => Promise.all(qm(r, i, a)) : () => Promise.resolve(), u = r.variantChildren && r.variantChildren.size ? (v = 0) => {
    const { delayChildren: g = 0, staggerChildren: x, staggerDirection: b } = d;
    return Y0(r, n, v, g, x, b, a);
  } : () => Promise.resolve(), { when: f } = d;
  if (f) {
    const [v, g] = f === "beforeChildren" ? [p, u] : [u, p];
    return v().then(() => g());
  } else
    return Promise.all([p(), u(a.delay)]);
}
function Y0(r, n, a = 0, i = 0, d = 0, p = 1, u) {
  const f = [];
  for (const h of r.variantChildren)
    h.notify("AnimationStart", n), f.push(Ul(h, n, {
      ...u,
      delay: a + (typeof i == "function" ? 0 : i) + Km(r.variantChildren, h, i, d, p)
    }).then(() => h.notify("AnimationComplete", n)));
  return Promise.all(f);
}
function Q0(r, n, a = {}) {
  r.notify("AnimationStart", n);
  let i;
  if (Array.isArray(n)) {
    const d = n.map((p) => Ul(r, p, a));
    i = Promise.all(d);
  } else if (typeof n == "string")
    i = Ul(r, n, a);
  else {
    const d = typeof n == "function" ? Ur(r, n, a.custom) : n;
    i = Promise.all(qm(r, d, a));
  }
  return i.then(() => {
    r.notify("AnimationComplete", n);
  });
}
const X0 = {
  test: (r) => r === "auto",
  parse: (r) => r
}, Jm = (r) => (n) => n.test(r), eh = [_n, X, Bt, qt, by, wy, X0], ef = (r) => eh.find(Jm(r));
function Z0(r) {
  return typeof r == "number" ? r === 0 : r !== null ? r === "none" || r === "0" || um(r) : !0;
}
const q0 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function J0(r) {
  const [n, a] = r.slice(0, -1).split("(");
  if (n === "drop-shadow")
    return r;
  const [i] = a.match(cd) || [];
  if (!i)
    return r;
  const d = a.replace(i, "");
  let p = q0.has(n) ? 1 : 0;
  return i !== a && (p *= 100), n + "(" + p + d + ")";
}
const ex = /\b([a-z-]*)\(.*?\)/gu, Wl = {
  ...At,
  getAnimatableNone: (r) => {
    const n = r.match(ex);
    return n ? n.map(J0).join(" ") : r;
  }
}, Hl = {
  ...At,
  getAnimatableNone: (r) => {
    const n = At.parse(r);
    return At.createTransformer(r)(n.map((i) => typeof i == "number" ? 0 : typeof i == "object" ? { ...i, alpha: 1 } : i));
  }
}, tf = {
  ..._n,
  transform: Math.round
}, tx = {
  rotate: qt,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: qt,
  rotateX: qt,
  rotateY: qt,
  rotateZ: qt,
  scale: Fa,
  scaleX: Fa,
  scaleY: Fa,
  scaleZ: Fa,
  skew: qt,
  skewX: qt,
  skewY: qt,
  distance: X,
  translateX: X,
  translateY: X,
  translateZ: X,
  x: X,
  y: X,
  z: X,
  perspective: X,
  transformPerspective: X,
  opacity: xo,
  originX: Bp,
  originY: Bp,
  originZ: X
}, rs = {
  // Border props
  borderWidth: X,
  borderTopWidth: X,
  borderRightWidth: X,
  borderBottomWidth: X,
  borderLeftWidth: X,
  borderRadius: X,
  borderTopLeftRadius: X,
  borderTopRightRadius: X,
  borderBottomRightRadius: X,
  borderBottomLeftRadius: X,
  // Positioning props
  width: X,
  maxWidth: X,
  height: X,
  maxHeight: X,
  top: X,
  right: X,
  bottom: X,
  left: X,
  inset: X,
  insetBlock: X,
  insetBlockStart: X,
  insetBlockEnd: X,
  insetInline: X,
  insetInlineStart: X,
  insetInlineEnd: X,
  // Spacing props
  padding: X,
  paddingTop: X,
  paddingRight: X,
  paddingBottom: X,
  paddingLeft: X,
  paddingBlock: X,
  paddingBlockStart: X,
  paddingBlockEnd: X,
  paddingInline: X,
  paddingInlineStart: X,
  paddingInlineEnd: X,
  margin: X,
  marginTop: X,
  marginRight: X,
  marginBottom: X,
  marginLeft: X,
  marginBlock: X,
  marginBlockStart: X,
  marginBlockEnd: X,
  marginInline: X,
  marginInlineStart: X,
  marginInlineEnd: X,
  // Typography
  fontSize: X,
  // Misc
  backgroundPositionX: X,
  backgroundPositionY: X,
  ...tx,
  zIndex: tf,
  // SVG
  fillOpacity: xo,
  strokeOpacity: xo,
  numOctaves: tf
}, rx = {
  ...rs,
  // Color props
  color: ze,
  backgroundColor: ze,
  outlineColor: ze,
  fill: ze,
  stroke: ze,
  // Border props
  borderColor: ze,
  borderTopColor: ze,
  borderRightColor: ze,
  borderBottomColor: ze,
  borderLeftColor: ze,
  filter: Wl,
  WebkitFilter: Wl,
  mask: Hl,
  WebkitMask: Hl
}, th = (r) => rx[r], nx = /* @__PURE__ */ new Set([Wl, Hl]);
function rh(r, n) {
  let a = th(r);
  return nx.has(a) || (a = At), a.getAnimatableNone ? a.getAnimatableNone(n) : void 0;
}
const ox = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function ax(r, n, a) {
  let i = 0, d;
  for (; i < r.length && !d; ) {
    const p = r[i];
    typeof p == "string" && !ox.has(p) && wn(p).values.length && (d = r[i]), i++;
  }
  if (d && a)
    for (const p of n)
      r[p] = rh(a, d);
}
class sx extends hd {
  constructor(n, a, i, d, p) {
    super(n, a, i, d, p, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, element: a, name: i } = this;
    if (!a || !a.current)
      return;
    super.readKeyframes();
    for (let g = 0; g < n.length; g++) {
      let x = n[g];
      if (typeof x == "string" && (x = x.trim(), dd(x))) {
        const b = Ym(x, a.current);
        b !== void 0 && (n[g] = b), g === n.length - 1 && (this.finalKeyframe = x);
      }
    }
    if (this.resolveNoneKeyframes(), !Qm.has(i) || n.length !== 2)
      return;
    const [d, p] = n, u = ef(d), f = ef(p), h = Op(d), v = Op(p);
    if (h !== v && xr[i]) {
      this.needsMeasurement = !0;
      return;
    }
    if (u !== f)
      if (Qp(u) && Qp(f))
        for (let g = 0; g < n.length; g++) {
          const x = n[g];
          typeof x == "string" && (n[g] = parseFloat(x));
        }
      else xr[i] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: n, name: a } = this, i = [];
    for (let d = 0; d < n.length; d++)
      (n[d] === null || Z0(n[d])) && i.push(d);
    i.length && ax(n, i, a);
  }
  measureInitialState() {
    const { element: n, unresolvedKeyframes: a, name: i } = this;
    if (!n || !n.current)
      return;
    i === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = xr[i](n.measureViewportBox(), window.getComputedStyle(n.current)), a[0] = this.measuredOrigin;
    const d = a[a.length - 1];
    d !== void 0 && n.getValue(i, d).jump(d, !1);
  }
  measureEndState() {
    var f;
    const { element: n, name: a, unresolvedKeyframes: i } = this;
    if (!n || !n.current)
      return;
    const d = n.getValue(a);
    d && d.jump(this.measuredOrigin, !1);
    const p = i.length - 1, u = i[p];
    i[p] = xr[a](n.measureViewportBox(), window.getComputedStyle(n.current)), u !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = u), (f = this.removedTransforms) != null && f.length && this.removedTransforms.forEach(([h, v]) => {
      n.getValue(h).set(v);
    }), this.resolveNoneKeyframes();
  }
}
const wd = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function bd(r, n, a) {
  if (r == null)
    return [];
  if (r instanceof EventTarget)
    return [r];
  if (typeof r == "string") {
    const d = document.querySelectorAll(r);
    return d ? Array.from(d) : [];
  }
  return Array.from(r).filter((i) => i != null);
}
const Kl = (r, n) => n && typeof r == "number" ? n.transform(r) : r;
function Wa(r) {
  return cm(r) && "offsetHeight" in r && !("ownerSVGElement" in r);
}
const { schedule: _d } = /* @__PURE__ */ Sm(queueMicrotask, !1), Rt = {
  x: !1,
  y: !1
};
function nh() {
  return Rt.x || Rt.y;
}
function ix(r) {
  return r === "x" || r === "y" ? Rt[r] ? null : (Rt[r] = !0, () => {
    Rt[r] = !1;
  }) : Rt.x || Rt.y ? null : (Rt.x = Rt.y = !0, () => {
    Rt.x = Rt.y = !1;
  });
}
function oh(r, n) {
  const a = bd(r), i = new AbortController(), d = {
    passive: !0,
    ...n,
    signal: i.signal
  };
  return [a, d, () => i.abort()];
}
function lx(r) {
  return !(r.pointerType === "touch" || nh());
}
function dx(r, n, a = {}) {
  const [i, d, p] = oh(r, a);
  return i.forEach((u) => {
    let f = !1, h = !1, v;
    const g = () => {
      u.removeEventListener("pointerleave", P);
    }, x = (M) => {
      v && (v(M), v = void 0), g();
    }, b = (M) => {
      f = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), h && (h = !1, x(M));
    }, T = () => {
      f = !0, window.addEventListener("pointerup", b, d), window.addEventListener("pointercancel", b, d);
    }, P = (M) => {
      if (M.pointerType !== "touch") {
        if (f) {
          h = !0;
          return;
        }
        x(M);
      }
    }, N = (M) => {
      if (!lx(M))
        return;
      h = !1;
      const R = n(u, M);
      typeof R == "function" && (v = R, u.addEventListener("pointerleave", P, d));
    };
    u.addEventListener("pointerenter", N, d), u.addEventListener("pointerdown", T, d);
  }), p;
}
const ah = (r, n) => n ? r === n ? !0 : ah(r, n.parentElement) : !1, kd = (r) => r.pointerType === "mouse" ? typeof r.button != "number" || r.button <= 0 : r.isPrimary !== !1, cx = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function ux(r) {
  return cx.has(r.tagName) || r.isContentEditable === !0;
}
const px = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function fx(r) {
  return px.has(r.tagName) || r.isContentEditable === !0;
}
const Ha = /* @__PURE__ */ new WeakSet();
function rf(r) {
  return (n) => {
    n.key === "Enter" && r(n);
  };
}
function vl(r, n) {
  r.dispatchEvent(new PointerEvent("pointer" + n, { isPrimary: !0, bubbles: !0 }));
}
const mx = (r, n) => {
  const a = r.currentTarget;
  if (!a)
    return;
  const i = rf(() => {
    if (Ha.has(a))
      return;
    vl(a, "down");
    const d = rf(() => {
      vl(a, "up");
    }), p = () => vl(a, "cancel");
    a.addEventListener("keyup", d, n), a.addEventListener("blur", p, n);
  });
  a.addEventListener("keydown", i, n), a.addEventListener("blur", () => a.removeEventListener("keydown", i), n);
};
function nf(r) {
  return kd(r) && !nh();
}
const of = /* @__PURE__ */ new WeakSet();
function hx(r, n, a = {}) {
  const [i, d, p] = oh(r, a), u = (f) => {
    const h = f.currentTarget;
    if (!nf(f) || of.has(f))
      return;
    Ha.add(h), a.stopPropagation && of.add(f);
    const v = n(h, f), g = { ...d, capture: !0 }, x = (P, N) => {
      window.removeEventListener("pointerup", b, g), window.removeEventListener("pointercancel", T, g), Ha.has(h) && Ha.delete(h), nf(P) && typeof v == "function" && v(P, { success: N });
    }, b = (P) => {
      x(P, h === window || h === document || a.useGlobalTarget || ah(h, P.target));
    }, T = (P) => {
      x(P, !1);
    };
    window.addEventListener("pointerup", b, g), window.addEventListener("pointercancel", T, g);
  };
  return i.forEach((f) => {
    (a.useGlobalTarget ? window : f).addEventListener("pointerdown", u, d), Wa(f) && (f.addEventListener("focus", (v) => mx(v, d)), !ux(f) && !f.hasAttribute("tabindex") && (f.tabIndex = 0));
  }), p;
}
function Sd(r) {
  return cm(r) && "ownerSVGElement" in r;
}
const Ka = /* @__PURE__ */ new WeakMap();
let yr;
const sh = (r, n, a) => (i, d) => d && d[0] ? d[0][r + "Size"] : Sd(i) && "getBBox" in i ? i.getBBox()[n] : i[a], gx = /* @__PURE__ */ sh("inline", "width", "offsetWidth"), vx = /* @__PURE__ */ sh("block", "height", "offsetHeight");
function yx({ target: r, borderBoxSize: n }) {
  var a;
  (a = Ka.get(r)) == null || a.forEach((i) => {
    i(r, {
      get width() {
        return gx(r, n);
      },
      get height() {
        return vx(r, n);
      }
    });
  });
}
function xx(r) {
  r.forEach(yx);
}
function wx() {
  typeof ResizeObserver > "u" || (yr = new ResizeObserver(xx));
}
function bx(r, n) {
  yr || wx();
  const a = bd(r);
  return a.forEach((i) => {
    let d = Ka.get(i);
    d || (d = /* @__PURE__ */ new Set(), Ka.set(i, d)), d.add(n), yr == null || yr.observe(i);
  }), () => {
    a.forEach((i) => {
      const d = Ka.get(i);
      d == null || d.delete(n), d != null && d.size || yr == null || yr.unobserve(i);
    });
  };
}
const Ga = /* @__PURE__ */ new Set();
let yn;
function _x() {
  yn = () => {
    const r = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Ga.forEach((n) => n(r));
  }, window.addEventListener("resize", yn);
}
function kx(r) {
  return Ga.add(r), yn || _x(), () => {
    Ga.delete(r), !Ga.size && typeof yn == "function" && (window.removeEventListener("resize", yn), yn = void 0);
  };
}
function af(r, n) {
  return typeof r == "function" ? kx(r) : bx(r, n);
}
function Sx(r) {
  return Sd(r) && r.tagName === "svg";
}
const Cx = [...eh, ze, At], Tx = (r) => Cx.find(Jm(r)), sf = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), xn = () => ({
  x: sf(),
  y: sf()
}), lf = () => ({ min: 0, max: 0 }), Oe = () => ({
  x: lf(),
  y: lf()
}), Ex = /* @__PURE__ */ new WeakMap();
function cs(r) {
  return r !== null && typeof r == "object" && typeof r.start == "function";
}
function wo(r) {
  return typeof r == "string" || Array.isArray(r);
}
const Cd = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Td = ["initial", ...Cd];
function us(r) {
  return cs(r.animate) || Td.some((n) => wo(r[n]));
}
function ih(r) {
  return !!(us(r) || r.variants);
}
function Px(r, n, a) {
  for (const i in n) {
    const d = n[i], p = a[i];
    if (Ge(d))
      r.addValue(i, d);
    else if (Ge(p))
      r.addValue(i, bn(d, { owner: r }));
    else if (p !== d)
      if (r.hasValue(i)) {
        const u = r.getValue(i);
        u.liveStyle === !0 ? u.jump(d) : u.hasAnimated || u.set(d);
      } else {
        const u = r.getStaticValue(i);
        r.addValue(i, bn(u !== void 0 ? u : d, { owner: r }));
      }
  }
  for (const i in a)
    n[i] === void 0 && r.removeValue(i);
  return n;
}
const ns = { current: null }, Ed = { current: !1 }, jx = typeof window < "u";
function lh() {
  if (Ed.current = !0, !!jx)
    if (window.matchMedia) {
      const r = window.matchMedia("(prefers-reduced-motion)"), n = () => ns.current = r.matches;
      r.addEventListener("change", n), n();
    } else
      ns.current = !1;
}
const df = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let os = {};
function dh(r) {
  os = r;
}
function Mx() {
  return os;
}
class Nx {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(n, a, i) {
    return {};
  }
  constructor({ parent: n, props: a, presenceContext: i, reducedMotionConfig: d, skipAnimations: p, blockInitialAnimation: u, visualState: f }, h = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = hd, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const T = rt.now();
      this.renderScheduledAt < T && (this.renderScheduledAt = T, be.render(this.render, !1, !0));
    };
    const { latestValues: v, renderState: g } = f;
    this.latestValues = v, this.baseTarget = { ...v }, this.initialValues = a.initial ? { ...v } : {}, this.renderState = g, this.parent = n, this.props = a, this.presenceContext = i, this.depth = n ? n.depth + 1 : 0, this.reducedMotionConfig = d, this.skipAnimationsConfig = p, this.options = h, this.blockInitialAnimation = !!u, this.isControllingVariants = us(a), this.isVariantNode = ih(a), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(n && n.current);
    const { willChange: x, ...b } = this.scrapeMotionValuesFromProps(a, {}, this);
    for (const T in b) {
      const P = b[T];
      v[T] !== void 0 && Ge(P) && P.set(v[T]);
    }
  }
  mount(n) {
    var a, i;
    if (this.hasBeenMounted)
      for (const d in this.initialValues)
        (a = this.values.get(d)) == null || a.jump(this.initialValues[d]), this.latestValues[d] = this.initialValues[d];
    this.current = n, Ex.set(n, this), this.projection && !this.projection.instance && this.projection.mount(n), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((d, p) => this.bindToMotionValue(p, d)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Ed.current || lh(), this.shouldReduceMotion = ns.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (i = this.parent) == null || i.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var n;
    this.projection && this.projection.unmount(), _r(this.notifyUpdate), _r(this.render), this.valueSubscriptions.forEach((a) => a()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (n = this.parent) == null || n.removeChild(this);
    for (const a in this.events)
      this.events[a].clear();
    for (const a in this.features) {
      const i = this.features[a];
      i && (i.unmount(), i.isMounted = !1);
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
    if (this.valueSubscriptions.has(n) && this.valueSubscriptions.get(n)(), a.accelerate && Hm.has(n) && this.current instanceof HTMLElement) {
      const { factory: u, keyframes: f, times: h, ease: v, duration: g } = a.accelerate, x = new Um({
        element: this.current,
        name: n,
        keyframes: f,
        times: h,
        ease: v,
        duration: /* @__PURE__ */ ct(g)
      }), b = u(x);
      this.valueSubscriptions.set(n, () => {
        b(), x.cancel();
      });
      return;
    }
    const i = Sn.has(n);
    i && this.onBindTransform && this.onBindTransform();
    const d = a.on("change", (u) => {
      this.latestValues[n] = u, this.props.onUpdate && be.preRender(this.notifyUpdate), i && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (n in os) {
      const a = os[n];
      if (!a)
        continue;
      const { isEnabled: i, Feature: d } = a;
      if (!this.features[n] && d && i(this.props) && (this.features[n] = new d(this)), this.features[n]) {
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Oe();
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
    for (let i = 0; i < df.length; i++) {
      const d = df[i];
      this.propEventSubscriptions[d] && (this.propEventSubscriptions[d](), delete this.propEventSubscriptions[d]);
      const p = "on" + d, u = n[p];
      u && (this.propEventSubscriptions[d] = this.on(d, u));
    }
    this.prevMotionValues = Px(this, this.scrapeMotionValuesFromProps(n, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    const i = this.values.get(n);
    a !== i && (i && this.removeValue(n), this.bindToMotionValue(n, a), this.values.set(n, a), this.latestValues[n] = a.get());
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
    let i = this.values.get(n);
    return i === void 0 && a !== void 0 && (i = bn(a === null ? void 0 : a, { owner: this }), this.addValue(n, i)), i;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(n, a) {
    let i = this.latestValues[n] !== void 0 || !this.current ? this.latestValues[n] : this.getBaseTargetFromProps(this.props, n) ?? this.readValueFromInstance(this.current, n, this.options);
    return i != null && (typeof i == "string" && (dm(i) || um(i)) ? i = parseFloat(i) : !Tx(i) && At.test(a) && (i = rh(n, a)), this.setBaseTarget(n, Ge(i) ? i.get() : i)), Ge(i) ? i.get() : i;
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
    let i;
    if (typeof a == "string" || typeof a == "object") {
      const u = yd(this.props, a, (p = this.presenceContext) == null ? void 0 : p.custom);
      u && (i = u[n]);
    }
    if (a && i !== void 0)
      return i;
    const d = this.getBaseTargetFromProps(this.props, n);
    return d !== void 0 && !Ge(d) ? d : this.initialValues[n] !== void 0 && i === void 0 ? void 0 : this.baseTarget[n];
  }
  on(n, a) {
    return this.events[n] || (this.events[n] = new sd()), this.events[n].add(a);
  }
  notify(n, ...a) {
    this.events[n] && this.events[n].notify(...a);
  }
  scheduleRenderMicrotask() {
    _d.render(this.render);
  }
}
class ch extends Nx {
  constructor() {
    super(...arguments), this.KeyframeResolver = sx;
  }
  sortInstanceNodePosition(n, a) {
    return n.compareDocumentPosition(a) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(n, a) {
    const i = n.style;
    return i ? i[a] : void 0;
  }
  removeValueFromRenderState(n, { vars: a, style: i }) {
    delete a[n], delete i[n];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: n } = this.props;
    Ge(n) && (this.childSubscription = n.on("change", (a) => {
      this.current && (this.current.textContent = `${a}`);
    }));
  }
}
class kr {
  constructor(n) {
    this.isMounted = !1, this.node = n;
  }
  update() {
  }
}
function uh({ top: r, left: n, right: a, bottom: i }) {
  return {
    x: { min: n, max: a },
    y: { min: r, max: i }
  };
}
function Rx({ x: r, y: n }) {
  return { top: n.min, right: r.max, bottom: n.max, left: r.min };
}
function Ax(r, n) {
  if (!n)
    return r;
  const a = n({ x: r.left, y: r.top }), i = n({ x: r.right, y: r.bottom });
  return {
    top: a.y,
    left: a.x,
    bottom: i.y,
    right: i.x
  };
}
function yl(r) {
  return r === void 0 || r === 1;
}
function Gl({ scale: r, scaleX: n, scaleY: a }) {
  return !yl(r) || !yl(n) || !yl(a);
}
function Ir(r) {
  return Gl(r) || ph(r) || r.z || r.rotate || r.rotateX || r.rotateY || r.skewX || r.skewY;
}
function ph(r) {
  return cf(r.x) || cf(r.y);
}
function cf(r) {
  return r && r !== "0%";
}
function as(r, n, a) {
  const i = r - a, d = n * i;
  return a + d;
}
function uf(r, n, a, i, d) {
  return d !== void 0 && (r = as(r, d, i)), as(r, a, i) + n;
}
function Yl(r, n = 0, a = 1, i, d) {
  r.min = uf(r.min, n, a, i, d), r.max = uf(r.max, n, a, i, d);
}
function fh(r, { x: n, y: a }) {
  Yl(r.x, n.translate, n.scale, n.originPoint), Yl(r.y, a.translate, a.scale, a.originPoint);
}
const pf = 0.999999999999, ff = 1.0000000000001;
function Dx(r, n, a, i = !1) {
  var f;
  const d = a.length;
  if (!d)
    return;
  n.x = n.y = 1;
  let p, u;
  for (let h = 0; h < d; h++) {
    p = a[h], u = p.projectionDelta;
    const { visualElement: v } = p.options;
    v && v.props.style && v.props.style.display === "contents" || (i && p.options.layoutScroll && p.scroll && p !== p.root && (Ot(r.x, -p.scroll.offset.x), Ot(r.y, -p.scroll.offset.y)), u && (n.x *= u.x.scale, n.y *= u.y.scale, fh(r, u)), i && Ir(p.latestValues) && Ya(r, p.latestValues, (f = p.layout) == null ? void 0 : f.layoutBox));
  }
  n.x < ff && n.x > pf && (n.x = 1), n.y < ff && n.y > pf && (n.y = 1);
}
function Ot(r, n) {
  r.min += n, r.max += n;
}
function mf(r, n, a, i, d = 0.5) {
  const p = we(r.min, r.max, d);
  Yl(r, n, a, p, i);
}
function hf(r, n) {
  return typeof r == "string" ? parseFloat(r) / 100 * (n.max - n.min) : r;
}
function Ya(r, n, a) {
  const i = a ?? r;
  mf(r.x, hf(n.x, i.x), n.scaleX, n.scale, n.originX), mf(r.y, hf(n.y, i.y), n.scaleY, n.scale, n.originY);
}
function mh(r, n) {
  return uh(Ax(r.getBoundingClientRect(), n));
}
function Lx(r, n, a) {
  const i = mh(r, a), { scroll: d } = n;
  return d && (Ot(i.x, d.offset.x), Ot(i.y, d.offset.y)), i;
}
const Vx = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, zx = kn.length;
function Ix(r, n, a) {
  let i = "", d = !0;
  for (let u = 0; u < zx; u++) {
    const f = kn[u], h = r[f];
    if (h === void 0)
      continue;
    let v = !0;
    if (typeof h == "number")
      v = h === (f.startsWith("scale") ? 1 : 0);
    else {
      const g = parseFloat(h);
      v = f.startsWith("scale") ? g === 1 : g === 0;
    }
    if (!v || a) {
      const g = Kl(h, rs[f]);
      if (!v) {
        d = !1;
        const x = Vx[f] || f;
        i += `${x}(${g}) `;
      }
      a && (n[f] = g);
    }
  }
  const p = r.pathRotation;
  return p && (d = !1, i += `rotate(${Kl(p, rs.pathRotation)}) `), i = i.trim(), a ? i = a(n, d ? "" : i) : d && (i = "none"), i;
}
function Pd(r, n, a) {
  const { style: i, vars: d, transformOrigin: p } = r;
  let u = !1, f = !1;
  for (const h in n) {
    const v = n[h];
    if (Sn.has(h)) {
      u = !0;
      continue;
    } else if (Tm(h)) {
      d[h] = v;
      continue;
    } else {
      const g = Kl(v, rs[h]);
      h.startsWith("origin") ? (f = !0, p[h] = g) : i[h] = g;
    }
  }
  if (n.transform || (u || a ? i.transform = Ix(n, r.transform, a) : i.transform && (i.transform = "none")), f) {
    const { originX: h = "50%", originY: v = "50%", originZ: g = 0 } = p;
    i.transformOrigin = `${h} ${v} ${g}`;
  }
}
function hh(r, { style: n, vars: a }, i, d) {
  const p = r.style;
  let u;
  for (u in n)
    p[u] = n[u];
  d == null || d.applyProjectionStyles(p, i);
  for (u in a)
    p.setProperty(u, a[u]);
}
function gf(r, n) {
  return n.max === n.min ? 0 : r / (n.max - n.min) * 100;
}
const po = {
  correct: (r, n) => {
    if (!n.target)
      return r;
    if (typeof r == "string")
      if (X.test(r))
        r = parseFloat(r);
      else
        return r;
    const a = gf(r, n.target.x), i = gf(r, n.target.y);
    return `${a}% ${i}%`;
  }
}, Fx = {
  correct: (r, { treeScale: n, projectionDelta: a }) => {
    const i = r, d = At.parse(r);
    if (d.length > 5)
      return i;
    const p = At.createTransformer(r), u = typeof d[0] != "number" ? 1 : 0, f = a.x.scale * n.x, h = a.y.scale * n.y;
    d[0 + u] /= f, d[1 + u] /= h;
    const v = we(f, h, 0.5);
    return typeof d[2 + u] == "number" && (d[2 + u] /= v), typeof d[3 + u] == "number" && (d[3 + u] /= v), p(d);
  }
}, Ql = {
  borderRadius: {
    ...po,
    applyTo: [...wd]
  },
  borderTopLeftRadius: po,
  borderTopRightRadius: po,
  borderBottomLeftRadius: po,
  borderBottomRightRadius: po,
  boxShadow: Fx
};
function gh(r, { layout: n, layoutId: a }) {
  return Sn.has(r) || r.startsWith("origin") || (n || a !== void 0) && (!!Ql[r] || r === "opacity");
}
function jd(r, n, a) {
  var u;
  const i = r.style, d = n == null ? void 0 : n.style, p = {};
  if (!i)
    return p;
  for (const f in i)
    (Ge(i[f]) || d && Ge(d[f]) || gh(f, r) || ((u = a == null ? void 0 : a.getValue(f)) == null ? void 0 : u.liveStyle) !== void 0) && (p[f] = i[f]);
  return p;
}
function Ox(r) {
  return window.getComputedStyle(r);
}
class Bx extends ch {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = hh;
  }
  mount(n) {
    wr(!!n.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(n);
  }
  readValueFromInstance(n, a) {
    var i;
    if (Sn.has(a))
      return (i = this.projection) != null && i.isProjecting ? Ll(a) : i0(n, a);
    {
      const d = Ox(n), p = (Tm(a) ? d.getPropertyValue(a) : d[a]) || 0;
      return typeof p == "string" ? p.trim() : p;
    }
  }
  measureInstanceViewportBox(n, { transformPagePoint: a }) {
    return mh(n, a);
  }
  build(n, a, i) {
    Pd(n, a, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(n, a, i) {
    return jd(n, a, i);
  }
}
const $x = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Ux = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Wx(r, n, a = 1, i = 0, d = !0) {
  r.pathLength = 1;
  const p = d ? $x : Ux;
  r[p.offset] = `${-i}`, r[p.array] = `${n} ${a}`;
}
const Hx = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function vh(r, {
  attrX: n,
  attrY: a,
  attrScale: i,
  pathLength: d,
  pathSpacing: p = 1,
  pathOffset: u = 0,
  // This is object creation, which we try to avoid per-frame.
  ...f
}, h, v, g) {
  if (Pd(r, f, v), h) {
    r.style.viewBox && (r.attrs.viewBox = r.style.viewBox);
    return;
  }
  r.attrs = r.style, r.style = {};
  const { attrs: x, style: b } = r;
  x.transform && (b.transform = x.transform, delete x.transform), (b.transform || x.transformOrigin) && (b.transformOrigin = x.transformOrigin ?? "50% 50%", delete x.transformOrigin), b.transform && (b.transformBox = (g == null ? void 0 : g.transformBox) ?? "fill-box", delete x.transformBox);
  for (const T of Hx)
    x[T] !== void 0 && (b[T] = x[T], delete x[T]);
  n !== void 0 && (x.x = n), a !== void 0 && (x.y = a), i !== void 0 && (x.scale = i), d !== void 0 && Wx(x, d, p, u, !1);
}
const yh = /* @__PURE__ */ new Set([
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
]), xh = (r) => typeof r == "string" && r.toLowerCase() === "svg";
function Kx(r, n, a, i) {
  hh(r, n, void 0, i);
  for (const d in n.attrs)
    r.setAttribute(yh.has(d) ? d : xd(d), n.attrs[d]);
}
function wh(r, n, a) {
  const i = jd(r, n, a);
  for (const d in r)
    if (Ge(r[d]) || Ge(n[d])) {
      const p = kn.indexOf(d) !== -1 ? "attr" + d.charAt(0).toUpperCase() + d.substring(1) : d;
      i[p] = r[d];
    }
  return i;
}
class Gx extends ch {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Oe;
  }
  getBaseTargetFromProps(n, a) {
    return n[a];
  }
  readValueFromInstance(n, a) {
    if (Sn.has(a)) {
      const i = th(a);
      return i && i.default || 0;
    }
    return a = yh.has(a) ? a : xd(a), n.getAttribute(a);
  }
  scrapeMotionValuesFromProps(n, a, i) {
    return wh(n, a, i);
  }
  build(n, a, i) {
    vh(n, a, this.isSVGTag, i.transformTemplate, i.style);
  }
  renderInstance(n, a, i, d) {
    Kx(n, a, i, d);
  }
  mount(n) {
    this.isSVGTag = xh(n.tagName), super.mount(n);
  }
}
const Yx = Td.length;
function bh(r) {
  if (!r)
    return;
  if (!r.isControllingVariants) {
    const a = r.parent ? bh(r.parent) || {} : {};
    return r.props.initial !== void 0 && (a.initial = r.props.initial), a;
  }
  const n = {};
  for (let a = 0; a < Yx; a++) {
    const i = Td[a], d = r.props[i];
    (wo(d) || d === !1) && (n[i] = d);
  }
  return n;
}
function _h(r, n) {
  if (!Array.isArray(n))
    return !1;
  const a = n.length;
  if (a !== r.length)
    return !1;
  for (let i = 0; i < a; i++)
    if (n[i] !== r[i])
      return !1;
  return !0;
}
const Qx = [...Cd].reverse(), Xx = Cd.length;
function Zx(r) {
  return (n) => Promise.all(n.map(({ animation: a, options: i }) => Q0(r, a, i)));
}
function qx(r) {
  let n = Zx(r), a = vf(), i = !0, d = !1;
  const p = (v) => (g, x) => {
    var T;
    const b = Ur(r, x, v === "exit" ? (T = r.presenceContext) == null ? void 0 : T.custom : void 0);
    if (b) {
      const { transition: P, transitionEnd: N, ...M } = b;
      g = { ...g, ...M, ...N };
    }
    return g;
  };
  function u(v) {
    n = v(r);
  }
  function f(v) {
    const { props: g } = r, x = bh(r.parent) || {}, b = [], T = /* @__PURE__ */ new Set();
    let P = {}, N = 1 / 0;
    for (let R = 0; R < Xx; R++) {
      const W = Qx[R], B = a[W], F = g[W] !== void 0 ? g[W] : x[W], Z = wo(F), oe = W === v ? B.isActive : null;
      oe === !1 && (N = R);
      let te = F === x[W] && F !== g[W] && Z;
      if (te && (i || d) && r.manuallyAnimateOnMount && (te = !1), B.protectedKeys = { ...P }, // If it isn't active and hasn't *just* been set as inactive
      !B.isActive && oe === null || // If we didn't and don't have any defined prop for this animation type
      !F && !B.prevProp || // Or if the prop doesn't define an animation
      cs(F) || typeof F == "boolean")
        continue;
      if (W === "exit" && B.isActive && oe !== !0) {
        B.prevResolvedValues && (P = {
          ...P,
          ...B.prevResolvedValues
        });
        continue;
      }
      const L = Jx(B.prevProp, F);
      let H = L || // If we're making this variant active, we want to always make it active
      W === v && B.isActive && !te && Z || // If we removed a higher-priority variant (i is in reverse order)
      R > N && Z, O = !1;
      const fe = Array.isArray(F) ? F : [F];
      let se = fe.reduce(p(W), {});
      oe === !1 && (se = {});
      const { prevResolvedValues: ce = {} } = B, ie = {
        ...ce,
        ...se
      }, Re = ($) => {
        H = !0, T.has($) && (O = !0, T.delete($)), B.needsAnimating[$] = !0;
        const q = r.getValue($);
        q && (q.liveStyle = !1);
      };
      for (const $ in ie) {
        const q = se[$], K = ce[$];
        if (P.hasOwnProperty($))
          continue;
        let S = !1;
        Bl(q) && Bl(K) ? S = !_h(q, K) || L : S = q !== K, S ? q != null ? Re($) : T.add($) : q !== void 0 && T.has($) ? Re($) : B.protectedKeys[$] = !0;
      }
      B.prevProp = F, B.prevResolvedValues = se, B.isActive && (P = { ...P, ...se }), (i || d) && r.blockInitialAnimation && (H = !1);
      const le = te && L;
      H && (!le || O) && b.push(...fe.map(($) => {
        const q = { type: W };
        if (typeof $ == "string" && (i || d) && !le && r.manuallyAnimateOnMount && r.parent) {
          const { parent: K } = r, S = Ur(K, $);
          if (K.enteringChildren && S) {
            const { delayChildren: A } = S.transition || {};
            q.delay = Km(K.enteringChildren, r, A);
          }
        }
        return {
          animation: $,
          options: q
        };
      }));
    }
    if (T.size) {
      const R = {};
      if (typeof g.initial != "boolean") {
        const W = Ur(r, Array.isArray(g.initial) ? g.initial[0] : g.initial);
        W && W.transition && (R.transition = W.transition);
      }
      T.forEach((W) => {
        const B = r.getBaseTarget(W), F = r.getValue(W);
        F && (F.liveStyle = !0), R[W] = B ?? null;
      }), b.push({ animation: R });
    }
    let M = !!b.length;
    return i && (g.initial === !1 || g.initial === g.animate) && !r.manuallyAnimateOnMount && (M = !1), i = !1, d = !1, M ? n(b) : Promise.resolve();
  }
  function h(v, g) {
    var b;
    if (a[v].isActive === g)
      return Promise.resolve();
    (b = r.variantChildren) == null || b.forEach((T) => {
      var P;
      return (P = T.animationState) == null ? void 0 : P.setActive(v, g);
    }), a[v].isActive = g;
    const x = f(v);
    for (const T in a)
      a[T].protectedKeys = {};
    return x;
  }
  return {
    animateChanges: f,
    setActive: h,
    setAnimateFunction: u,
    getState: () => a,
    reset: () => {
      a = vf(), d = !0;
    }
  };
}
function Jx(r, n) {
  return typeof n == "string" ? n !== r : Array.isArray(n) ? !_h(n, r) : !1;
}
function zr(r = !1) {
  return {
    isActive: r,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function vf() {
  return {
    animate: zr(!0),
    whileInView: zr(),
    whileHover: zr(),
    whileTap: zr(),
    whileDrag: zr(),
    whileFocus: zr(),
    exit: zr()
  };
}
function Xl(r, n) {
  r.min = n.min, r.max = n.max;
}
function Nt(r, n) {
  Xl(r.x, n.x), Xl(r.y, n.y);
}
function yf(r, n) {
  r.translate = n.translate, r.scale = n.scale, r.originPoint = n.originPoint, r.origin = n.origin;
}
const kh = 1e-4, ew = 1 - kh, tw = 1 + kh, Sh = 0.01, rw = 0 - Sh, nw = 0 + Sh;
function nt(r) {
  return r.max - r.min;
}
function ow(r, n, a) {
  return Math.abs(r - n) <= a;
}
function xf(r, n, a, i = 0.5) {
  r.origin = i, r.originPoint = we(n.min, n.max, r.origin), r.scale = nt(a) / nt(n), r.translate = we(a.min, a.max, r.origin) - r.originPoint, (r.scale >= ew && r.scale <= tw || isNaN(r.scale)) && (r.scale = 1), (r.translate >= rw && r.translate <= nw || isNaN(r.translate)) && (r.translate = 0);
}
function go(r, n, a, i) {
  xf(r.x, n.x, a.x, i ? i.originX : void 0), xf(r.y, n.y, a.y, i ? i.originY : void 0);
}
function wf(r, n, a, i = 0) {
  const d = i ? we(a.min, a.max, i) : a.min;
  r.min = d + n.min, r.max = r.min + nt(n);
}
function aw(r, n, a, i) {
  wf(r.x, n.x, a.x, i == null ? void 0 : i.x), wf(r.y, n.y, a.y, i == null ? void 0 : i.y);
}
function bf(r, n, a, i = 0) {
  const d = i ? we(a.min, a.max, i) : a.min;
  r.min = n.min - d, r.max = r.min + nt(n);
}
function ss(r, n, a, i) {
  bf(r.x, n.x, a.x, i == null ? void 0 : i.x), bf(r.y, n.y, a.y, i == null ? void 0 : i.y);
}
function _f(r, n, a, i, d) {
  return r -= n, r = as(r, 1 / a, i), d !== void 0 && (r = as(r, 1 / d, i)), r;
}
function sw(r, n = 0, a = 1, i = 0.5, d, p = r, u = r) {
  if (Bt.test(n) && (n = parseFloat(n), n = we(u.min, u.max, n / 100) - u.min), typeof n != "number")
    return;
  let f = we(p.min, p.max, i);
  r === p && (f -= n), r.min = _f(r.min, n, a, f, d), r.max = _f(r.max, n, a, f, d);
}
function kf(r, n, [a, i, d], p, u) {
  sw(r, n[a], n[i], n[d], n.scale, p, u);
}
const iw = ["x", "scaleX", "originX"], lw = ["y", "scaleY", "originY"];
function Sf(r, n, a, i) {
  kf(r.x, n, iw, a ? a.x : void 0, i ? i.x : void 0), kf(r.y, n, lw, a ? a.y : void 0, i ? i.y : void 0);
}
function Cf(r) {
  return r.translate === 0 && r.scale === 1;
}
function Ch(r) {
  return Cf(r.x) && Cf(r.y);
}
function Tf(r, n) {
  return r.min === n.min && r.max === n.max;
}
function dw(r, n) {
  return Tf(r.x, n.x) && Tf(r.y, n.y);
}
function Ef(r, n) {
  return Math.round(r.min) === Math.round(n.min) && Math.round(r.max) === Math.round(n.max);
}
function Th(r, n) {
  return Ef(r.x, n.x) && Ef(r.y, n.y);
}
function Pf(r) {
  return nt(r.x) / nt(r.y);
}
function jf(r, n) {
  return r.translate === n.translate && r.scale === n.scale && r.originPoint === n.originPoint;
}
function Ft(r) {
  return [r("x"), r("y")];
}
function cw(r, n, a) {
  let i = "";
  const d = r.x.translate / n.x, p = r.y.translate / n.y, u = (a == null ? void 0 : a.z) || 0;
  if ((d || p || u) && (i = `translate3d(${d}px, ${p}px, ${u}px) `), (n.x !== 1 || n.y !== 1) && (i += `scale(${1 / n.x}, ${1 / n.y}) `), a) {
    const { transformPerspective: v, rotate: g, pathRotation: x, rotateX: b, rotateY: T, skewX: P, skewY: N } = a;
    v && (i = `perspective(${v}px) ${i}`), g && (i += `rotate(${g}deg) `), x && (i += `rotate(${x}deg) `), b && (i += `rotateX(${b}deg) `), T && (i += `rotateY(${T}deg) `), P && (i += `skewX(${P}deg) `), N && (i += `skewY(${N}deg) `);
  }
  const f = r.x.scale * n.x, h = r.y.scale * n.y;
  return (f !== 1 || h !== 1) && (i += `scale(${f}, ${h})`), i || "none";
}
const uw = wd.length, Mf = (r) => typeof r == "string" ? parseFloat(r) : r, Nf = (r) => typeof r == "number" || X.test(r);
function pw(r, n, a, i, d, p) {
  d ? (r.opacity = we(0, a.opacity ?? 1, fw(i)), r.opacityExit = we(n.opacity ?? 1, 0, mw(i))) : p && (r.opacity = we(n.opacity ?? 1, a.opacity ?? 1, i));
  for (let u = 0; u < uw; u++) {
    const f = wd[u];
    let h = Rf(n, f), v = Rf(a, f);
    if (h === void 0 && v === void 0)
      continue;
    h || (h = 0), v || (v = 0), h === 0 || v === 0 || Nf(h) === Nf(v) ? (r[f] = Math.max(we(Mf(h), Mf(v), i), 0), (Bt.test(v) || Bt.test(h)) && (r[f] += "%")) : r[f] = v;
  }
  (n.rotate || a.rotate) && (r.rotate = we(n.rotate || 0, a.rotate || 0, i));
}
function Rf(r, n) {
  return r[n] !== void 0 ? r[n] : r.borderRadius;
}
const fw = /* @__PURE__ */ Eh(0, 0.5, wm), mw = /* @__PURE__ */ Eh(0.5, 0.95, kt);
function Eh(r, n, a) {
  return (i) => i < r ? 0 : i > n ? 1 : a(/* @__PURE__ */ yo(r, n, i));
}
function hw(r, n, a) {
  const i = Ge(r) ? r : bn(r);
  return i.start(vd("", i, n, a)), i.animation;
}
function bo(r, n, a, i = { passive: !0 }) {
  return r.addEventListener(n, a, i), () => r.removeEventListener(n, a, i);
}
const gw = (r, n) => r.depth - n.depth;
class vw {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(n) {
    ad(this.children, n), this.isDirty = !0;
  }
  remove(n) {
    Za(this.children, n), this.isDirty = !0;
  }
  forEach(n) {
    this.isDirty && this.children.sort(gw), this.isDirty = !1, this.children.forEach(n);
  }
}
function yw(r, n) {
  const a = rt.now(), i = ({ timestamp: d }) => {
    const p = d - a;
    p >= n && (_r(i), r(p - n));
  };
  return be.setup(i, !0), () => _r(i);
}
function Qa(r) {
  return Ge(r) ? r.get() : r;
}
class xw {
  constructor() {
    this.members = [];
  }
  add(n) {
    ad(this.members, n);
    for (let a = this.members.length - 1; a >= 0; a--) {
      const i = this.members[a];
      if (i === n || i === this.lead || i === this.prevLead)
        continue;
      const d = i.instance;
      (!d || d.isConnected === !1) && !i.snapshot && (Za(this.members, i), i.unmount());
    }
    n.scheduleRender();
  }
  remove(n) {
    if (Za(this.members, n), n === this.prevLead && (this.prevLead = void 0), n === this.lead) {
      const a = this.members[this.members.length - 1];
      a && this.promote(a);
    }
  }
  relegate(n) {
    var a;
    for (let i = this.members.indexOf(n) - 1; i >= 0; i--) {
      const d = this.members[i];
      if (d.isPresent !== !1 && ((a = d.instance) == null ? void 0 : a.isConnected) !== !1)
        return this.promote(d), !0;
    }
    return !1;
  }
  promote(n, a) {
    var d;
    const i = this.lead;
    if (n !== i && (this.prevLead = i, this.lead = n, n.show(), i)) {
      i.updateSnapshot(), n.scheduleRender();
      const { layoutDependency: p } = i.options, { layoutDependency: u } = n.options;
      (p === void 0 || p !== u) && (n.resumeFrom = i, a && (i.preserveOpacity = !0), i.snapshot && (n.snapshot = i.snapshot, n.snapshot.latestValues = i.animationValues || i.latestValues), (d = n.root) != null && d.isUpdating && (n.isLayoutDirty = !0)), n.options.crossfade === !1 && i.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((n) => {
      var a, i, d, p, u;
      (i = (a = n.options).onExitComplete) == null || i.call(a), (u = (d = n.resumingFrom) == null ? void 0 : (p = d.options).onExitComplete) == null || u.call(p);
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
const Xa = {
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
}, xl = ["", "X", "Y", "Z"], ww = 1e3;
let bw = 0;
function wl(r, n, a, i) {
  const { latestValues: d } = n;
  d[r] && (a[r] = d[r], n.setStaticValue(r, 0), i && (i[r] = 0));
}
function Ph(r) {
  if (r.hasCheckedOptimisedAppear = !0, r.root === r)
    return;
  const { visualElement: n } = r.options;
  if (!n)
    return;
  const a = Zm(n);
  if (window.MotionHasOptimisedAnimation(a, "transform")) {
    const { layout: d, layoutId: p } = r.options;
    window.MotionCancelOptimisedAnimation(a, "transform", be, !(d || p));
  }
  const { parent: i } = r;
  i && !i.hasCheckedOptimisedAppear && Ph(i);
}
function jh({ attachResizeListener: r, defaultParent: n, measureScroll: a, checkIsScrollRoot: i, resetTransform: d }) {
  return class {
    constructor(u = {}, f = n == null ? void 0 : n()) {
      this.id = bw++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(Sw), this.nodes.forEach(Mw), this.nodes.forEach(Nw), this.nodes.forEach(Cw);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = u, this.root = f ? f.root || f : this, this.path = f ? [...f.path, f] : [], this.parent = f, this.depth = f ? f.depth + 1 : 0;
      for (let h = 0; h < this.path.length; h++)
        this.path[h].shouldResetTransform = !0;
      this.root === this && (this.nodes = new vw());
    }
    addEventListener(u, f) {
      return this.eventHandlers.has(u) || this.eventHandlers.set(u, new sd()), this.eventHandlers.get(u).add(f);
    }
    notifyListeners(u, ...f) {
      const h = this.eventHandlers.get(u);
      h && h.notify(...f);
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
      this.isSVG = Sd(u) && !Sx(u), this.instance = u;
      const { layoutId: f, layout: h, visualElement: v } = this.options;
      if (v && !v.current && v.mount(u), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (h || f) && (this.isLayoutDirty = !0), r) {
        let g, x = 0;
        const b = () => this.root.updateBlockedByResize = !1;
        be.read(() => {
          x = window.innerWidth;
        }), r(u, () => {
          const T = window.innerWidth;
          T !== x && (x = T, this.root.updateBlockedByResize = !0, g && g(), g = yw(b, 250), Xa.hasAnimatedSinceResize && (Xa.hasAnimatedSinceResize = !1, this.nodes.forEach(Lf)));
        });
      }
      f && this.root.registerSharedNode(f, this), this.options.animate !== !1 && v && (f || h) && this.addEventListener("didUpdate", ({ delta: g, hasLayoutChanged: x, hasRelativeLayoutChanged: b, layout: T }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const P = this.options.transition || v.getDefaultTransition() || Vw, { onLayoutAnimationStart: N, onLayoutAnimationComplete: M } = v.getProps(), R = !this.targetLayout || !Th(this.targetLayout, T), W = !x && b;
        if (this.options.layoutRoot || this.resumeFrom || W || x && (R || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const B = {
            ...gd(P, "layout"),
            onPlay: N,
            onComplete: M
          };
          (v.shouldReduceMotion || this.options.layoutRoot) && (B.delay = 0, B.type = !1), this.startAnimation(B), this.setAnimationOrigin(g, W, B.path);
        } else
          x || Lf(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = T;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const u = this.getStack();
      u && u.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), _r(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Rw), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Ph(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let g = 0; g < this.path.length; g++) {
        const x = this.path[g];
        x.shouldResetTransform = !0, (typeof x.latestValues.x == "string" || typeof x.latestValues.y == "string") && (x.isLayoutDirty = !0), x.updateScroll("snapshot"), x.options.layoutRoot && x.willUpdate(!1);
      }
      const { layoutId: f, layout: h } = this.options;
      if (f === void 0 && !h)
        return;
      const v = this.getTransformTemplate();
      this.prevTransformTemplateValue = v ? v(this.latestValues, "") : void 0, this.updateSnapshot(), u && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const h = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), h && this.nodes.forEach(Ew), this.nodes.forEach(Af);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Df);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Pw), this.nodes.forEach(jw), this.nodes.forEach(_w), this.nodes.forEach(kw)) : this.nodes.forEach(Df), this.clearAllSnapshots();
      const f = rt.now();
      Ke.delta = $t(0, 1e3 / 60, f - Ke.timestamp), Ke.timestamp = f, Ke.isProcessing = !0, ul.update.process(Ke), ul.preRender.process(Ke), ul.render.process(Ke), Ke.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, _d.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(Tw), this.sharedNodes.forEach(Aw);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, be.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      be.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !nt(this.snapshot.measuredBox.x) && !nt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let h = 0; h < this.path.length; h++)
          this.path[h].updateScroll();
      const u = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Oe()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: f } = this.options;
      f && f.notify("LayoutMeasure", this.layout.layoutBox, u ? u.layoutBox : void 0);
    }
    updateScroll(u = "measure") {
      let f = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === u && (f = !1), f && this.instance) {
        const h = i(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: u,
          isRoot: h,
          offset: a(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : h
        };
      }
    }
    resetTransform() {
      if (!d)
        return;
      const u = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, f = this.projectionDelta && !Ch(this.projectionDelta), h = this.getTransformTemplate(), v = h ? h(this.latestValues, "") : void 0, g = v !== this.prevTransformTemplateValue;
      u && this.instance && (f || Ir(this.latestValues) || g) && (d(this.instance, v), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(u = !0) {
      const f = this.measurePageBox();
      let h = this.removeElementScroll(f);
      return u && (h = this.removeTransform(h)), zw(h), {
        animationId: this.root.animationId,
        measuredBox: f,
        layoutBox: h,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var v;
      const { visualElement: u } = this.options;
      if (!u)
        return Oe();
      const f = u.measureViewportBox();
      if (!(((v = this.scroll) == null ? void 0 : v.wasRoot) || this.path.some(Iw))) {
        const { scroll: g } = this.root;
        g && (Ot(f.x, g.offset.x), Ot(f.y, g.offset.y));
      }
      return f;
    }
    removeElementScroll(u) {
      var h;
      const f = Oe();
      if (Nt(f, u), (h = this.scroll) != null && h.wasRoot)
        return f;
      for (let v = 0; v < this.path.length; v++) {
        const g = this.path[v], { scroll: x, options: b } = g;
        g !== this.root && x && b.layoutScroll && (x.wasRoot && Nt(f, u), Ot(f.x, x.offset.x), Ot(f.y, x.offset.y));
      }
      return f;
    }
    applyTransform(u, f = !1, h) {
      var g, x;
      const v = h || Oe();
      Nt(v, u);
      for (let b = 0; b < this.path.length; b++) {
        const T = this.path[b];
        !f && T.options.layoutScroll && T.scroll && T !== T.root && (Ot(v.x, -T.scroll.offset.x), Ot(v.y, -T.scroll.offset.y)), Ir(T.latestValues) && Ya(v, T.latestValues, (g = T.layout) == null ? void 0 : g.layoutBox);
      }
      return Ir(this.latestValues) && Ya(v, this.latestValues, (x = this.layout) == null ? void 0 : x.layoutBox), v;
    }
    removeTransform(u) {
      var h;
      const f = Oe();
      Nt(f, u);
      for (let v = 0; v < this.path.length; v++) {
        const g = this.path[v];
        if (!Ir(g.latestValues))
          continue;
        let x;
        g.instance && (Gl(g.latestValues) && g.updateSnapshot(), x = Oe(), Nt(x, g.measurePageBox())), Sf(f, g.latestValues, (h = g.snapshot) == null ? void 0 : h.layoutBox, x);
      }
      return Ir(this.latestValues) && Sf(f, this.latestValues), f;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ke.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(u = !1) {
      var T;
      const f = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = f.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = f.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = f.isSharedProjectionDirty);
      const h = !!this.resumingFrom || this !== f;
      if (!(u || h && this.isSharedProjectionDirty || this.isProjectionDirty || (T = this.parent) != null && T.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: g, layoutId: x } = this.options;
      if (!this.layout || !(g || x))
        return;
      this.resolvedRelativeTargetAt = Ke.timestamp;
      const b = this.getClosestProjectingParent();
      b && this.linkedParentVersion !== b.layoutVersion && !b.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && b && b.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Oe(), this.targetWithTransforms = Oe()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), aw(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Nt(this.target, this.layout.layoutBox), fh(this.target, this.targetDelta)) : Nt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && b && !!b.resumingFrom == !!this.resumingFrom && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Gl(this.parent.latestValues) || ph(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(u, f, h) {
      this.relativeParent = u, this.linkedParentVersion = u.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Oe(), this.relativeTargetOrigin = Oe(), ss(this.relativeTargetOrigin, f, h, this.options.layoutAnchor || void 0), Nt(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var P;
      const u = this.getLead(), f = !!this.resumingFrom || this !== u;
      let h = !0;
      if ((this.isProjectionDirty || (P = this.parent) != null && P.isProjectionDirty) && (h = !1), f && (this.isSharedProjectionDirty || this.isTransformDirty) && (h = !1), this.resolvedRelativeTargetAt === Ke.timestamp && (h = !1), h)
        return;
      const { layout: v, layoutId: g } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(v || g))
        return;
      Nt(this.layoutCorrected, this.layout.layoutBox);
      const x = this.treeScale.x, b = this.treeScale.y;
      Dx(this.layoutCorrected, this.treeScale, this.path, f), u.layout && !u.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (u.target = u.layout.layoutBox, u.targetWithTransforms = Oe());
      const { target: T } = u;
      if (!T) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (yf(this.prevProjectionDelta.x, this.projectionDelta.x), yf(this.prevProjectionDelta.y, this.projectionDelta.y)), go(this.projectionDelta, this.layoutCorrected, T, this.latestValues), (this.treeScale.x !== x || this.treeScale.y !== b || !jf(this.projectionDelta.x, this.prevProjectionDelta.x) || !jf(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", T));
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
        const h = this.getStack();
        h && h.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = xn(), this.projectionDelta = xn(), this.projectionDeltaWithTransform = xn();
    }
    setAnimationOrigin(u, f = !1, h) {
      const v = this.snapshot, g = v ? v.latestValues : {}, x = { ...this.latestValues }, b = xn();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !f;
      const T = Oe(), P = v ? v.source : void 0, N = this.layout ? this.layout.source : void 0, M = P !== N, R = this.getStack(), W = !R || R.members.length <= 1, B = !!(M && !W && this.options.crossfade === !0 && !this.path.some(Lw));
      this.animationProgress = 0;
      let F;
      const Z = h == null ? void 0 : h.interpolateProjection(u);
      this.mixTargetDelta = (oe) => {
        const te = oe / 1e3, L = Z == null ? void 0 : Z(te);
        L ? (b.x.translate = L.x, b.x.scale = we(u.x.scale, 1, te), b.x.origin = u.x.origin, b.x.originPoint = u.x.originPoint, b.y.translate = L.y, b.y.scale = we(u.y.scale, 1, te), b.y.origin = u.y.origin, b.y.originPoint = u.y.originPoint) : (Vf(b.x, u.x, te), Vf(b.y, u.y, te)), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (ss(T, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Dw(this.relativeTarget, this.relativeTargetOrigin, T, te), F && dw(this.relativeTarget, F) && (this.isProjectionDirty = !1), F || (F = Oe()), Nt(F, this.relativeTarget)), M && (this.animationValues = x, pw(x, g, this.latestValues, te, B, W)), L && L.rotate !== void 0 && (this.animationValues || (this.animationValues = x), this.animationValues.pathRotation = L.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = te;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(u) {
      var f, h, v;
      this.notifyListeners("animationStart"), (f = this.currentAnimation) == null || f.stop(), (v = (h = this.resumingFrom) == null ? void 0 : h.currentAnimation) == null || v.stop(), this.pendingAnimation && (_r(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = be.update(() => {
        Xa.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = bn(0)), this.motionValue.jump(0, !1), this.currentAnimation = hw(this.motionValue, [0, 1e3], {
          ...u,
          velocity: 0,
          isSync: !0,
          onUpdate: (g) => {
            this.mixTargetDelta(g), u.onUpdate && u.onUpdate(g);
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ww), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const u = this.getLead();
      let { targetWithTransforms: f, target: h, layout: v, latestValues: g } = u;
      if (!(!f || !h || !v)) {
        if (this !== u && this.layout && v && Mh(this.options.animationType, this.layout.layoutBox, v.layoutBox)) {
          h = this.target || Oe();
          const x = nt(this.layout.layoutBox.x);
          h.x.min = u.target.x.min, h.x.max = h.x.min + x;
          const b = nt(this.layout.layoutBox.y);
          h.y.min = u.target.y.min, h.y.max = h.y.min + b;
        }
        Nt(f, h), Ya(f, g), go(this.projectionDeltaWithTransform, this.layoutCorrected, f, g);
      }
    }
    registerSharedNode(u, f) {
      this.sharedNodes.has(u) || this.sharedNodes.set(u, new xw()), this.sharedNodes.get(u).add(f);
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
    promote({ needsReset: u, transition: f, preserveFollowOpacity: h } = {}) {
      const v = this.getStack();
      v && v.promote(this, h), u && (this.projectionDelta = void 0, this.needsReset = !0), f && this.setOptions({ transition: f });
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
      const { latestValues: h } = u;
      if ((h.z || h.rotate || h.rotateX || h.rotateY || h.rotateZ || h.skewX || h.skewY) && (f = !0), !f)
        return;
      const v = {};
      h.z && wl("z", u, v, this.animationValues);
      for (let g = 0; g < xl.length; g++)
        wl(`rotate${xl[g]}`, u, v, this.animationValues), wl(`skew${xl[g]}`, u, v, this.animationValues);
      u.render();
      for (const g in v)
        u.setStaticValue(g, v[g]), this.animationValues && (this.animationValues[g] = v[g]);
      u.scheduleRender();
    }
    applyProjectionStyles(u, f) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        u.visibility = "hidden";
        return;
      }
      const h = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, u.visibility = "", u.opacity = "", u.pointerEvents = Qa(f == null ? void 0 : f.pointerEvents) || "", u.transform = h ? h(this.latestValues, "") : "none";
        return;
      }
      const v = this.getLead();
      if (!this.projectionDelta || !this.layout || !v.target) {
        this.options.layoutId && (u.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, u.pointerEvents = Qa(f == null ? void 0 : f.pointerEvents) || ""), this.hasProjected && !Ir(this.latestValues) && (u.transform = h ? h({}, "") : "none", this.hasProjected = !1);
        return;
      }
      u.visibility = "";
      const g = v.animationValues || v.latestValues;
      this.applyTransformsToTarget();
      let x = cw(this.projectionDeltaWithTransform, this.treeScale, g);
      h && (x = h(g, x)), u.transform = x;
      const { x: b, y: T } = this.projectionDelta;
      u.transformOrigin = `${b.origin * 100}% ${T.origin * 100}% 0`, v.animationValues ? u.opacity = v === this ? g.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : g.opacityExit : u.opacity = v === this ? g.opacity !== void 0 ? g.opacity : "" : g.opacityExit !== void 0 ? g.opacityExit : 0;
      for (const P in Ql) {
        if (g[P] === void 0)
          continue;
        const { correct: N, applyTo: M, isCSSVariable: R } = Ql[P], W = x === "none" ? g[P] : N(g[P], v);
        if (M) {
          const B = M.length;
          for (let F = 0; F < B; F++)
            u[M[F]] = W;
        } else
          R ? this.options.visualElement.renderState.vars[P] = W : u[P] = W;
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
      }), this.root.nodes.forEach(Af), this.root.sharedNodes.clear();
    }
  };
}
function _w(r) {
  r.updateLayout();
}
function kw(r) {
  var a;
  const n = ((a = r.resumeFrom) == null ? void 0 : a.snapshot) || r.snapshot;
  if (r.isLead() && r.layout && n && r.hasListeners("didUpdate")) {
    const { layoutBox: i, measuredBox: d } = r.layout, { animationType: p } = r.options, u = n.source !== r.layout.source;
    if (p === "size")
      Ft((x) => {
        const b = u ? n.measuredBox[x] : n.layoutBox[x], T = nt(b);
        b.min = i[x].min, b.max = b.min + T;
      });
    else if (p === "x" || p === "y") {
      const x = p === "x" ? "y" : "x";
      Xl(u ? n.measuredBox[x] : n.layoutBox[x], i[x]);
    } else Mh(p, n.layoutBox, i) && Ft((x) => {
      const b = u ? n.measuredBox[x] : n.layoutBox[x], T = nt(i[x]);
      b.max = b.min + T, r.relativeTarget && !r.currentAnimation && (r.isProjectionDirty = !0, r.relativeTarget[x].max = r.relativeTarget[x].min + T);
    });
    const f = xn();
    go(f, i, n.layoutBox);
    const h = xn();
    u ? go(h, r.applyTransform(d, !0), n.measuredBox) : go(h, i, n.layoutBox);
    const v = !Ch(f);
    let g = !1;
    if (!r.resumeFrom) {
      const x = r.getClosestProjectingParent();
      if (x && !x.resumeFrom) {
        const { snapshot: b, layout: T } = x;
        if (b && T) {
          const P = r.options.layoutAnchor || void 0, N = Oe();
          ss(N, n.layoutBox, b.layoutBox, P);
          const M = Oe();
          ss(M, i, T.layoutBox, P), Th(N, M) || (g = !0), x.options.layoutRoot && (r.relativeTarget = M, r.relativeTargetOrigin = N, r.relativeParent = x);
        }
      }
    }
    r.notifyListeners("didUpdate", {
      layout: i,
      snapshot: n,
      delta: h,
      layoutDelta: f,
      hasLayoutChanged: v,
      hasRelativeLayoutChanged: g
    });
  } else if (r.isLead()) {
    const { onExitComplete: i } = r.options;
    i && i();
  }
  r.options.transition = void 0;
}
function Sw(r) {
  r.parent && (r.isProjecting() || (r.isProjectionDirty = r.parent.isProjectionDirty), r.isSharedProjectionDirty || (r.isSharedProjectionDirty = !!(r.isProjectionDirty || r.parent.isProjectionDirty || r.parent.isSharedProjectionDirty)), r.isTransformDirty || (r.isTransformDirty = r.parent.isTransformDirty));
}
function Cw(r) {
  r.isProjectionDirty = r.isSharedProjectionDirty = r.isTransformDirty = !1;
}
function Tw(r) {
  r.clearSnapshot();
}
function Af(r) {
  r.clearMeasurements();
}
function Ew(r) {
  r.isLayoutDirty = !0, r.updateLayout();
}
function Df(r) {
  r.isLayoutDirty = !1;
}
function Pw(r) {
  r.isAnimationBlocked && r.layout && !r.isLayoutDirty && (r.snapshot = r.layout, r.isLayoutDirty = !0);
}
function jw(r) {
  const { visualElement: n } = r.options;
  n && n.getProps().onBeforeLayoutMeasure && n.notify("BeforeLayoutMeasure"), r.resetTransform();
}
function Lf(r) {
  r.finishAnimation(), r.targetDelta = r.relativeTarget = r.target = void 0, r.isProjectionDirty = !0;
}
function Mw(r) {
  r.resolveTargetDelta();
}
function Nw(r) {
  r.calcProjection();
}
function Rw(r) {
  r.resetSkewAndRotation();
}
function Aw(r) {
  r.removeLeadSnapshot();
}
function Vf(r, n, a) {
  r.translate = we(n.translate, 0, a), r.scale = we(n.scale, 1, a), r.origin = n.origin, r.originPoint = n.originPoint;
}
function zf(r, n, a, i) {
  r.min = we(n.min, a.min, i), r.max = we(n.max, a.max, i);
}
function Dw(r, n, a, i) {
  zf(r.x, n.x, a.x, i), zf(r.y, n.y, a.y, i);
}
function Lw(r) {
  return r.animationValues && r.animationValues.opacityExit !== void 0;
}
const Vw = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, If = (r) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(r), Ff = If("applewebkit/") && !If("chrome/") ? Math.round : kt;
function Of(r) {
  r.min = Ff(r.min), r.max = Ff(r.max);
}
function zw(r) {
  Of(r.x), Of(r.y);
}
function Mh(r, n, a) {
  return r === "position" || r === "preserve-aspect" && !ow(Pf(n), Pf(a), 0.2);
}
function Iw(r) {
  var n;
  return r !== r.root && ((n = r.scroll) == null ? void 0 : n.wasRoot);
}
const Fw = jh({
  attachResizeListener: (r, n) => bo(r, "resize", n),
  measureScroll: () => {
    var r, n;
    return {
      x: document.documentElement.scrollLeft || ((r = document.body) == null ? void 0 : r.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((n = document.body) == null ? void 0 : n.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), bl = {
  current: void 0
}, Nh = jh({
  measureScroll: (r) => ({
    x: r.scrollLeft,
    y: r.scrollTop
  }),
  defaultParent: () => {
    if (!bl.current) {
      const r = new Fw({});
      r.mount(window), r.setOptions({ layoutScroll: !0 }), bl.current = r;
    }
    return bl.current;
  },
  resetTransform: (r, n) => {
    r.style.transform = n !== void 0 ? n : "none";
  },
  checkIsScrollRoot: (r) => window.getComputedStyle(r).position === "fixed"
}), Md = I.createContext({
  transformPagePoint: (r) => r,
  isStatic: !1,
  reducedMotion: "never"
});
function Bf(r, n) {
  if (typeof r == "function")
    return r(n);
  r != null && (r.current = n);
}
function Ow(...r) {
  return (n) => {
    let a = !1;
    const i = r.map((d) => {
      const p = Bf(d, n);
      return !a && typeof p == "function" && (a = !0), p;
    });
    if (a)
      return () => {
        for (let d = 0; d < i.length; d++) {
          const p = i[d];
          typeof p == "function" ? p() : Bf(r[d], null);
        }
      };
  };
}
function Bw(...r) {
  return I.useCallback(Ow(...r), r);
}
class $w extends I.Component {
  getSnapshotBeforeUpdate(n) {
    const a = this.props.childRef.current;
    if (Wa(a) && n.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const i = a.offsetParent, d = Wa(i) && i.offsetWidth || 0, p = Wa(i) && i.offsetHeight || 0, u = getComputedStyle(a), f = this.props.sizeRef.current;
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
function Uw({ children: r, isPresent: n, anchorX: a, anchorY: i, root: d, pop: p }) {
  var b;
  const u = I.useId(), f = I.useRef(null), h = I.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: v } = I.useContext(Md), g = p !== !1 ? ((b = r.props) == null ? void 0 : b.ref) ?? (r == null ? void 0 : r.ref) : void 0, x = Bw(f, g);
  return I.useInsertionEffect(() => {
    const { width: T, height: P, top: N, left: M, right: R, bottom: W, direction: B } = h.current;
    if (n || p === !1 || !f.current || !T || !P)
      return;
    const F = B === "rtl", Z = a === "left" ? F ? `right: ${R}` : `left: ${M}` : F ? `left: ${M}` : `right: ${R}`, oe = i === "bottom" ? `bottom: ${W}` : `top: ${N}`;
    f.current.dataset.motionPopId = u;
    const te = document.createElement("style");
    v && (te.nonce = v);
    const L = d ?? document.head;
    return L.appendChild(te), te.sheet && te.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${T}px !important;
            height: ${P}px !important;
            ${Z}px !important;
            ${oe}px !important;
          }
        `), () => {
      var H;
      (H = f.current) == null || H.removeAttribute("data-motion-pop-id"), L.contains(te) && L.removeChild(te);
    };
  }, [n]), y.jsx($w, { isPresent: n, childRef: f, sizeRef: h, pop: p, children: p === !1 ? r : I.cloneElement(r, { ref: x }) });
}
const Ww = ({ children: r, initial: n, isPresent: a, onExitComplete: i, custom: d, presenceAffectsLayout: p, mode: u, anchorX: f, anchorY: h, root: v }) => {
  const g = nd(Hw), x = I.useId(), b = I.useRef(a), T = I.useRef(i);
  od(() => {
    b.current = a, T.current = i;
  });
  let P = !0, N = I.useMemo(() => (P = !1, {
    id: x,
    initial: n,
    isPresent: a,
    custom: d,
    onExitComplete: (M) => {
      g.set(M, !0);
      for (const R of g.values())
        if (!R)
          return;
      i && i();
    },
    register: (M) => (g.set(M, !1), () => {
      var R;
      g.delete(M), !b.current && !g.size && ((R = T.current) == null || R.call(T));
    })
  }), [a, g, i]);
  return p && P && (N = { ...N }), I.useMemo(() => {
    g.forEach((M, R) => g.set(R, !1));
  }, [a]), I.useEffect(() => {
    !a && !g.size && i && i();
  }, [a]), r = y.jsx(Uw, { pop: u === "popLayout", isPresent: a, anchorX: f, anchorY: h, root: v, children: r }), y.jsx(ls.Provider, { value: N, children: r });
};
function Hw() {
  return /* @__PURE__ */ new Map();
}
function Rh(r = !0) {
  const n = I.useContext(ls);
  if (n === null)
    return [!0, null];
  const { isPresent: a, onExitComplete: i, register: d } = n, p = I.useId();
  I.useEffect(() => {
    if (r)
      return d(p);
  }, [r]);
  const u = I.useCallback(() => r && i && i(p), [p, i, r]);
  return !a && i ? [!1, u] : [!0];
}
const Oa = (r) => r.key || "";
function $f(r) {
  const n = [];
  return I.Children.forEach(r, (a) => {
    I.isValidElement(a) && n.push(a);
  }), n;
}
const Kw = ({ children: r, custom: n, initial: a = !0, onExitComplete: i, presenceAffectsLayout: d = !0, mode: p = "sync", propagate: u = !1, anchorX: f = "left", anchorY: h = "top", root: v }) => {
  const [g, x] = Rh(u), b = I.useMemo(() => $f(r), [r]), T = u && !g ? [] : b.map(Oa), P = I.useRef(!0), N = I.useRef(b), M = nd(() => /* @__PURE__ */ new Map()), R = I.useRef(/* @__PURE__ */ new Set()), [W, B] = I.useState(b), [F, Z] = I.useState(b);
  od(() => {
    P.current = !1, N.current = b;
    for (let L = 0; L < F.length; L++) {
      const H = Oa(F[L]);
      T.includes(H) ? (M.delete(H), R.current.delete(H)) : M.get(H) !== !0 && M.set(H, !1);
    }
  }, [F, T.length, T.join("-")]);
  const oe = [];
  if (b !== W) {
    let L = [...b];
    for (let H = 0; H < F.length; H++) {
      const O = F[H], fe = Oa(O);
      T.includes(fe) || (L.splice(H, 0, O), oe.push(O));
    }
    return p === "wait" && oe.length && (L = oe), Z($f(L)), B(b), null;
  }
  const { forceRender: te } = I.useContext(rd);
  return y.jsx(y.Fragment, { children: F.map((L) => {
    const H = Oa(L), O = u && !g ? !1 : b === F || T.includes(H), fe = () => {
      if (R.current.has(H))
        return;
      if (M.has(H))
        R.current.add(H), M.set(H, !0);
      else
        return;
      let se = !0;
      M.forEach((ce) => {
        ce || (se = !1);
      }), se && (te == null || te(), Z(N.current), u && (x == null || x()), i && i());
    };
    return y.jsx(Ww, { isPresent: O, initial: !P.current || a ? void 0 : !1, custom: n, presenceAffectsLayout: d, mode: p, root: v, onExitComplete: O ? void 0 : fe, anchorX: f, anchorY: h, children: L }, H);
  }) });
}, Ah = I.createContext({ strict: !1 }), Uf = {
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
let Wf = !1;
function Gw() {
  if (Wf)
    return;
  const r = {};
  for (const n in Uf)
    r[n] = {
      isEnabled: (a) => Uf[n].some((i) => !!a[i])
    };
  dh(r), Wf = !0;
}
function Dh() {
  return Gw(), Mx();
}
function Yw(r) {
  const n = Dh();
  for (const a in r)
    n[a] = {
      ...n[a],
      ...r[a]
    };
  dh(n);
}
const Qw = /* @__PURE__ */ new Set([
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
function is(r) {
  return r.startsWith("while") || r.startsWith("drag") && r !== "draggable" || r.startsWith("layout") || r.startsWith("onTap") || r.startsWith("onPan") || r.startsWith("onLayout") || Qw.has(r);
}
let Lh = (r) => !is(r);
function Xw(r) {
  typeof r == "function" && (Lh = (n) => n.startsWith("on") ? !is(n) : r(n));
}
try {
  Xw(require("@emotion/is-prop-valid").default);
} catch {
}
function Zw(r, n, a) {
  const i = {};
  for (const d in r)
    d === "values" && typeof r.values == "object" || Ge(r[d]) || (Lh(d) || a === !0 && is(d) || !n && !is(d) || // If trying to use native HTML drag events, forward drag listeners
    r.draggable && d.startsWith("onDrag")) && (i[d] = r[d]);
  return i;
}
const ps = /* @__PURE__ */ I.createContext({});
function qw(r, n) {
  if (us(r)) {
    const { initial: a, animate: i } = r;
    return {
      initial: a === !1 || wo(a) ? a : void 0,
      animate: wo(i) ? i : void 0
    };
  }
  return r.inherit !== !1 ? n : {};
}
function Jw(r) {
  const { initial: n, animate: a } = qw(r, I.useContext(ps));
  return I.useMemo(() => ({ initial: n, animate: a }), [Hf(n), Hf(a)]);
}
function Hf(r) {
  return Array.isArray(r) ? r.join(" ") : r;
}
const Nd = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Vh(r, n, a) {
  for (const i in n)
    !Ge(n[i]) && !gh(i, a) && (r[i] = n[i]);
}
function eb({ transformTemplate: r }, n) {
  return I.useMemo(() => {
    const a = Nd();
    return Pd(a, n, r), Object.assign({}, a.vars, a.style);
  }, [n]);
}
function tb(r, n) {
  const a = r.style || {}, i = {};
  return Vh(i, a, r), Object.assign(i, eb(r, n)), i;
}
function rb(r, n) {
  const a = {}, i = tb(r, n);
  return r.drag && r.dragListener !== !1 && (a.draggable = !1, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = r.drag === !0 ? "none" : `pan-${r.drag === "x" ? "y" : "x"}`), r.tabIndex === void 0 && (r.onTap || r.onTapStart || r.whileTap) && (a.tabIndex = 0), a.style = i, a;
}
const zh = () => ({
  ...Nd(),
  attrs: {}
});
function nb(r, n, a, i) {
  const d = I.useMemo(() => {
    const p = zh();
    return vh(p, n, xh(i), r.transformTemplate, r.style), {
      ...p.attrs,
      style: { ...p.style }
    };
  }, [n]);
  if (r.style) {
    const p = {};
    Vh(p, r.style, r), d.style = { ...p, ...d.style };
  }
  return d;
}
const ob = [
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
function Rd(r) {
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
      !!(ob.indexOf(r) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(r))
    )
  );
}
function ab(r, n, a, { latestValues: i }, d, p = !1, u) {
  const h = (u ?? Rd(r) ? nb : rb)(n, i, d, r), v = Zw(n, typeof r == "string", p), g = r !== I.Fragment ? { ...v, ...h, ref: a } : {}, { children: x } = n, b = I.useMemo(() => Ge(x) ? x.get() : x, [x]);
  return I.createElement(r, {
    ...g,
    children: b
  });
}
function sb({ scrapeMotionValuesFromProps: r, createRenderState: n }, a, i, d) {
  return {
    latestValues: ib(a, i, d, r),
    renderState: n()
  };
}
function ib(r, n, a, i) {
  const d = {}, p = i(r, {});
  for (const b in p)
    d[b] = Qa(p[b]);
  let { initial: u, animate: f } = r;
  const h = us(r), v = ih(r);
  n && v && !h && r.inherit !== !1 && (u === void 0 && (u = n.initial), f === void 0 && (f = n.animate));
  let g = a ? a.initial === !1 : !1;
  g = g || u === !1;
  const x = g ? f : u;
  if (x && typeof x != "boolean" && !cs(x)) {
    const b = Array.isArray(x) ? x : [x];
    for (let T = 0; T < b.length; T++) {
      const P = yd(r, b[T]);
      if (P) {
        const { transitionEnd: N, transition: M, ...R } = P;
        for (const W in R) {
          let B = R[W];
          if (Array.isArray(B)) {
            const F = g ? B.length - 1 : 0;
            B = B[F];
          }
          B !== null && (d[W] = B);
        }
        for (const W in N)
          d[W] = N[W];
      }
    }
  }
  return d;
}
const Ih = (r) => (n, a) => {
  const i = I.useContext(ps), d = I.useContext(ls), p = () => sb(r, n, i, d);
  return a ? p() : nd(p);
}, lb = /* @__PURE__ */ Ih({
  scrapeMotionValuesFromProps: jd,
  createRenderState: Nd
}), db = /* @__PURE__ */ Ih({
  scrapeMotionValuesFromProps: wh,
  createRenderState: zh
}), cb = Symbol.for("motionComponentSymbol");
function ub(r, n, a) {
  const i = I.useRef(a);
  I.useInsertionEffect(() => {
    i.current = a;
  });
  const d = I.useRef(null);
  return I.useCallback((p) => {
    var f;
    p && ((f = r.onMount) == null || f.call(r, p)), n && (p ? n.mount(p) : n.unmount());
    const u = i.current;
    if (typeof u == "function")
      if (p) {
        const h = u(p);
        typeof h == "function" && (d.current = h);
      } else d.current ? (d.current(), d.current = null) : u(p);
    else u && (u.current = p);
  }, [n]);
}
const Fh = I.createContext({});
function gn(r) {
  return r && typeof r == "object" && Object.prototype.hasOwnProperty.call(r, "current");
}
function pb(r, n, a, i, d, p) {
  var B, F;
  const { visualElement: u } = I.useContext(ps), f = I.useContext(Ah), h = I.useContext(ls), v = I.useContext(Md), g = v.reducedMotion, x = v.skipAnimations, b = I.useRef(null), T = I.useRef(!1);
  i = i || f.renderer, !b.current && i && (b.current = i(r, {
    visualState: n,
    parent: u,
    props: a,
    presenceContext: h,
    blockInitialAnimation: h ? h.initial === !1 : !1,
    reducedMotionConfig: g,
    skipAnimations: x,
    isSVG: p
  }), T.current && b.current && (b.current.manuallyAnimateOnMount = !0));
  const P = b.current, N = I.useContext(Fh);
  P && !P.projection && d && (P.type === "html" || P.type === "svg") && fb(b.current, a, d, N);
  const M = I.useRef(!1);
  I.useInsertionEffect(() => {
    P && M.current && P.update(a, h);
  });
  const R = a[Xm], W = I.useRef(!!R && typeof window < "u" && !((B = window.MotionHandoffIsComplete) != null && B.call(window, R)) && ((F = window.MotionHasOptimisedAnimation) == null ? void 0 : F.call(window, R)));
  return od(() => {
    T.current = !0, P && (M.current = !0, window.MotionIsMounted = !0, P.updateFeatures(), P.scheduleRenderMicrotask(), W.current && P.animationState && P.animationState.animateChanges());
  }), I.useEffect(() => {
    P && (!W.current && P.animationState && P.animationState.animateChanges(), W.current && (queueMicrotask(() => {
      var Z;
      (Z = window.MotionHandoffMarkAsComplete) == null || Z.call(window, R);
    }), W.current = !1), P.enteringChildren = void 0);
  }), P;
}
function fb(r, n, a, i) {
  const { layoutId: d, layout: p, drag: u, dragConstraints: f, layoutScroll: h, layoutRoot: v, layoutAnchor: g, layoutCrossfade: x } = n;
  r.projection = new a(r.latestValues, n["data-framer-portal-id"] ? void 0 : Oh(r.parent)), r.projection.setOptions({
    layoutId: d,
    layout: p,
    alwaysMeasureLayout: !!u || f && gn(f),
    visualElement: r,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof p == "string" ? p : "both",
    initialPromotionConfig: i,
    crossfade: x,
    layoutScroll: h,
    layoutRoot: v,
    layoutAnchor: g
  });
}
function Oh(r) {
  if (r)
    return r.options.allowProjection !== !1 ? r.projection : Oh(r.parent);
}
function _l(r, { forwardMotionProps: n = !1, type: a } = {}, i, d) {
  i && Yw(i);
  const p = a ? a === "svg" : Rd(r), u = p ? db : lb;
  function f(v, g) {
    let x;
    const b = {
      ...I.useContext(Md),
      ...v,
      layoutId: mb(v)
    }, { isStatic: T } = b, P = Jw(v), N = u(v, T);
    if (!T && typeof window < "u") {
      hb();
      const M = gb(b);
      x = M.MeasureLayout, P.visualElement = pb(r, N, b, d, M.ProjectionNode, p);
    }
    return y.jsxs(ps.Provider, { value: P, children: [x && P.visualElement ? y.jsx(x, { visualElement: P.visualElement, ...b }) : null, ab(r, v, ub(N, P.visualElement, g), N, T, n, p)] });
  }
  f.displayName = `motion.${typeof r == "string" ? r : `create(${r.displayName ?? r.name ?? ""})`}`;
  const h = I.forwardRef(f);
  return h[cb] = r, h;
}
function mb({ layoutId: r }) {
  const n = I.useContext(rd).id;
  return n && r !== void 0 ? n + "-" + r : r;
}
function hb(r, n) {
  I.useContext(Ah).strict;
}
function gb(r) {
  const n = Dh(), { drag: a, layout: i } = n;
  if (!a && !i)
    return {};
  const d = { ...a, ...i };
  return {
    MeasureLayout: a != null && a.isEnabled(r) || i != null && i.isEnabled(r) ? d.MeasureLayout : void 0,
    ProjectionNode: d.ProjectionNode
  };
}
function vb(r, n) {
  if (typeof Proxy > "u")
    return _l;
  const a = /* @__PURE__ */ new Map(), i = (p, u) => _l(p, u, r, n), d = (p, u) => i(p, u);
  return new Proxy(d, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (p, u) => u === "create" ? i : (a.has(u) || a.set(u, _l(u, void 0, r, n)), a.get(u))
  });
}
const yb = (r, n) => n.isSVG ?? Rd(r) ? new Gx(n) : new Bx(n, {
  allowProjection: r !== I.Fragment
});
class xb extends kr {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(n) {
    super(n), n.animationState || (n.animationState = qx(n));
  }
  updateAnimationControlsSubscription() {
    const { animate: n } = this.node.getProps();
    cs(n) && (this.unmountControls = n.subscribe(this.node));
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
let wb = 0;
class bb extends kr {
  constructor() {
    super(...arguments), this.id = wb++, this.isExitComplete = !1;
  }
  update() {
    var p;
    if (!this.node.presenceContext)
      return;
    const { isPresent: n, onExitComplete: a } = this.node.presenceContext, { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || n === i)
      return;
    if (n && i === !1) {
      if (this.isExitComplete) {
        const { initial: u, custom: f } = this.node.getProps();
        if (typeof u == "string" || typeof u == "object" && u !== null && !Array.isArray(u)) {
          const h = Ur(this.node, u, f);
          if (h) {
            const { transition: v, transitionEnd: g, ...x } = h;
            for (const b in x)
              (p = this.node.getValue(b)) == null || p.jump(x[b]);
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
const _b = {
  animation: {
    Feature: xb
  },
  exit: {
    Feature: bb
  }
};
function To(r) {
  return {
    point: {
      x: r.pageX,
      y: r.pageY
    }
  };
}
const kb = (r) => (n) => kd(n) && r(n, To(n));
function vo(r, n, a, i) {
  return bo(r, n, kb(a), i);
}
const Bh = ({ current: r }) => r ? r.ownerDocument.defaultView : null, Kf = (r, n) => Math.abs(r - n);
function Sb(r, n) {
  const a = Kf(r.x, n.x), i = Kf(r.y, n.y);
  return Math.sqrt(a ** 2 + i ** 2);
}
const Gf = /* @__PURE__ */ new Set(["auto", "scroll"]);
class $h {
  constructor(n, a, { transformPagePoint: i, contextWindow: d = window, dragSnapToOrigin: p = !1, distanceThreshold: u = 3, element: f } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (P) => {
      this.handleScroll(P.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ba(this.lastRawMoveEventInfo, this.transformPagePoint));
      const P = kl(this.lastMoveEventInfo, this.history), N = this.startEvent !== null, M = Sb(P.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!N && !M)
        return;
      const { point: R } = P, { timestamp: W } = Ke;
      this.history.push({ ...R, timestamp: W });
      const { onStart: B, onMove: F } = this.handlers;
      N || (B && B(this.lastMoveEvent, P), this.startEvent = this.lastMoveEvent), F && F(this.lastMoveEvent, P);
    }, this.handlePointerMove = (P, N) => {
      this.lastMoveEvent = P, this.lastRawMoveEventInfo = N, this.lastMoveEventInfo = Ba(N, this.transformPagePoint), be.update(this.updatePoint, !0);
    }, this.handlePointerUp = (P, N) => {
      this.end();
      const { onEnd: M, onSessionEnd: R, resumeAnimation: W } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && W && W(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const B = kl(P.type === "pointercancel" ? this.lastMoveEventInfo : Ba(N, this.transformPagePoint), this.history);
      this.startEvent && M && M(P, B), R && R(P, B);
    }, !kd(n))
      return;
    this.dragSnapToOrigin = p, this.handlers = a, this.transformPagePoint = i, this.distanceThreshold = u, this.contextWindow = d || window;
    const h = To(n), v = Ba(h, this.transformPagePoint), { point: g } = v, { timestamp: x } = Ke;
    this.history = [{ ...g, timestamp: x }];
    const { onSessionStart: b } = a;
    b && b(n, kl(v, this.history));
    const T = { passive: !0, capture: !0 };
    this.removeListeners = ko(vo(this.contextWindow, "pointermove", this.handlePointerMove, T), vo(this.contextWindow, "pointerup", this.handlePointerUp, T), vo(this.contextWindow, "pointercancel", this.handlePointerUp, T)), f && this.startScrollTracking(f);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(n) {
    let a = n.parentElement;
    for (; a; ) {
      const i = getComputedStyle(a);
      (Gf.has(i.overflowX) || Gf.has(i.overflowY)) && this.scrollPositions.set(a, {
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
    const i = n === window, d = i ? { x: window.scrollX, y: window.scrollY } : {
      x: n.scrollLeft,
      y: n.scrollTop
    }, p = { x: d.x - a.x, y: d.y - a.y };
    p.x === 0 && p.y === 0 || (i ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += p.x, this.lastMoveEventInfo.point.y += p.y) : this.history.length > 0 && (this.history[0].x -= p.x, this.history[0].y -= p.y), this.scrollPositions.set(n, d), be.update(this.updatePoint, !0));
  }
  updateHandlers(n) {
    this.handlers = n;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), _r(this.updatePoint);
  }
}
function Ba(r, n) {
  return n ? { point: n(r.point) } : r;
}
function Yf(r, n) {
  return { x: r.x - n.x, y: r.y - n.y };
}
function kl({ point: r }, n) {
  return {
    point: r,
    delta: Yf(r, Uh(n)),
    offset: Yf(r, Cb(n)),
    velocity: Tb(n, 0.1)
  };
}
function Cb(r) {
  return r[0];
}
function Uh(r) {
  return r[r.length - 1];
}
function Tb(r, n) {
  if (r.length < 2)
    return { x: 0, y: 0 };
  let a = r.length - 1, i = null;
  const d = Uh(r);
  for (; a >= 0 && (i = r[a], !(d.timestamp - i.timestamp > /* @__PURE__ */ ct(n))); )
    a--;
  if (!i)
    return { x: 0, y: 0 };
  i === r[0] && r.length > 2 && d.timestamp - i.timestamp > /* @__PURE__ */ ct(n) * 2 && (i = r[1]);
  const p = /* @__PURE__ */ _t(d.timestamp - i.timestamp);
  if (p === 0)
    return { x: 0, y: 0 };
  const u = {
    x: (d.x - i.x) / p,
    y: (d.y - i.y) / p
  };
  return u.x === 1 / 0 && (u.x = 0), u.y === 1 / 0 && (u.y = 0), u;
}
function Eb(r, { min: n, max: a }, i) {
  return n !== void 0 && r < n ? r = i ? we(n, r, i.min) : Math.max(r, n) : a !== void 0 && r > a && (r = i ? we(a, r, i.max) : Math.min(r, a)), r;
}
function Qf(r, n, a) {
  return {
    min: n !== void 0 ? r.min + n : void 0,
    max: a !== void 0 ? r.max + a - (r.max - r.min) : void 0
  };
}
function Pb(r, { top: n, left: a, bottom: i, right: d }) {
  return {
    x: Qf(r.x, a, d),
    y: Qf(r.y, n, i)
  };
}
function Xf(r, n) {
  let a = n.min - r.min, i = n.max - r.max;
  return n.max - n.min < r.max - r.min && ([a, i] = [i, a]), { min: a, max: i };
}
function jb(r, n) {
  return {
    x: Xf(r.x, n.x),
    y: Xf(r.y, n.y)
  };
}
function Mb(r, n) {
  let a = 0.5;
  const i = nt(r), d = nt(n);
  return d > i ? a = /* @__PURE__ */ yo(n.min, n.max - i, r.min) : i > d && (a = /* @__PURE__ */ yo(r.min, r.max - d, n.min)), $t(0, 1, a);
}
function Nb(r, n) {
  const a = {};
  return n.min !== void 0 && (a.min = n.min - r.min), n.max !== void 0 && (a.max = n.max - r.min), a;
}
const Zl = 0.35;
function Rb(r = Zl) {
  return r === !1 ? r = 0 : r === !0 && (r = Zl), {
    x: Zf(r, "left", "right"),
    y: Zf(r, "top", "bottom")
  };
}
function Zf(r, n, a) {
  return {
    min: qf(r, n),
    max: qf(r, a)
  };
}
function qf(r, n) {
  return typeof r == "number" ? r : r[n] || 0;
}
const Ab = /* @__PURE__ */ new WeakMap();
class Db {
  constructor(n) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Oe(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = n;
  }
  start(n, { snapToCursor: a = !1, distanceThreshold: i } = {}) {
    const { presenceContext: d } = this.visualElement;
    if (d && d.isPresent === !1)
      return;
    const p = (x) => {
      a && this.snapToCursor(To(x).point), this.stopAnimation();
    }, u = (x, b) => {
      const { drag: T, dragPropagation: P, onDragStart: N } = this.getProps();
      if (T && !P && (this.openDragLock && this.openDragLock(), this.openDragLock = ix(T), !this.openDragLock))
        return;
      this.latestPointerEvent = x, this.latestPanInfo = b, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ft((R) => {
        let W = this.getAxisMotionValue(R).get() || 0;
        if (Bt.test(W)) {
          const { projection: B } = this.visualElement;
          if (B && B.layout) {
            const F = B.layout.layoutBox[R];
            F && (W = nt(F) * (parseFloat(W) / 100));
          }
        }
        this.originPoint[R] = W;
      }), N && be.update(() => N(x, b), !1, !0), $l(this.visualElement, "transform");
      const { animationState: M } = this.visualElement;
      M && M.setActive("whileDrag", !0);
    }, f = (x, b) => {
      this.latestPointerEvent = x, this.latestPanInfo = b;
      const { dragPropagation: T, dragDirectionLock: P, onDirectionLock: N, onDrag: M } = this.getProps();
      if (!T && !this.openDragLock)
        return;
      const { offset: R } = b;
      if (P && this.currentDirection === null) {
        this.currentDirection = Vb(R), this.currentDirection !== null && N && N(this.currentDirection);
        return;
      }
      this.updateAxis("x", b.point, R), this.updateAxis("y", b.point, R), this.visualElement.render(), M && be.update(() => M(x, b), !1, !0);
    }, h = (x, b) => {
      this.latestPointerEvent = x, this.latestPanInfo = b, this.stop(x, b), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, v = () => {
      const { dragSnapToOrigin: x } = this.getProps();
      (x || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: g } = this.getProps();
    this.panSession = new $h(n, {
      onSessionStart: p,
      onStart: u,
      onMove: f,
      onSessionEnd: h,
      resumeAnimation: v
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: g,
      distanceThreshold: i,
      contextWindow: Bh(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(n, a) {
    const i = n || this.latestPointerEvent, d = a || this.latestPanInfo, p = this.isDragging;
    if (this.cancel(), !p || !d || !i)
      return;
    const { velocity: u } = d;
    this.startAnimation(u);
    const { onDragEnd: f } = this.getProps();
    f && be.postRender(() => f(i, d));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: n, animationState: a } = this.visualElement;
    n && (n.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: i } = this.getProps();
    !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), a && a.setActive("whileDrag", !1);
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
  updateAxis(n, a, i) {
    const { drag: d } = this.getProps();
    if (!i || !$a(n, d, this.currentDirection))
      return;
    const p = this.getAxisMotionValue(n);
    let u = this.originPoint[n] + i[n];
    this.constraints && this.constraints[n] && (u = Eb(u, this.constraints[n], this.elastic[n])), p.set(u);
  }
  resolveConstraints() {
    var p;
    const { dragConstraints: n, dragElastic: a } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (p = this.visualElement.projection) == null ? void 0 : p.layout, d = this.constraints;
    n && gn(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && i ? this.constraints = Pb(i.layoutBox, n) : this.constraints = !1, this.elastic = Rb(a), d !== this.constraints && !gn(n) && i && this.constraints && !this.hasMutatedConstraints && Ft((u) => {
      this.constraints !== !1 && this.getAxisMotionValue(u) && (this.constraints[u] = Nb(i.layoutBox[u], this.constraints[u]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: n, onMeasureDragConstraints: a } = this.getProps();
    if (!n || !gn(n))
      return !1;
    const i = n.current;
    wr(i !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: d } = this.visualElement;
    if (!d || !d.layout)
      return !1;
    d.root && (d.root.scroll = void 0, d.root.updateScroll());
    const p = Lx(i, d.root, this.visualElement.getTransformPagePoint());
    let u = jb(d.layout.layoutBox, p);
    if (a) {
      const f = a(Rx(u));
      this.hasMutatedConstraints = !!f, f && (u = uh(f));
    }
    return u;
  }
  startAnimation(n) {
    const { drag: a, dragMomentum: i, dragElastic: d, dragTransition: p, dragSnapToOrigin: u, onDragTransitionEnd: f } = this.getProps(), h = this.constraints || {}, v = Ft((g) => {
      if (!$a(g, a, this.currentDirection))
        return;
      let x = h && h[g] || {};
      (u === !0 || u === g) && (x = { min: 0, max: 0 });
      const b = d ? 200 : 1e6, T = d ? 40 : 1e7, P = {
        type: "inertia",
        velocity: i ? n[g] : 0,
        bounceStiffness: b,
        bounceDamping: T,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...p,
        ...x
      };
      return this.startAxisValueAnimation(g, P);
    });
    return Promise.all(v).then(f);
  }
  startAxisValueAnimation(n, a) {
    const i = this.getAxisMotionValue(n);
    return $l(this.visualElement, n), i.start(vd(n, i, 0, a, this.visualElement, !1));
  }
  stopAnimation() {
    Ft((n) => this.getAxisMotionValue(n).stop());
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
    Ft((a) => {
      const { drag: i } = this.getProps();
      if (!$a(a, i, this.currentDirection))
        return;
      const { projection: d } = this.visualElement, p = this.getAxisMotionValue(a);
      if (d && d.layout) {
        const { min: u, max: f } = d.layout.layoutBox[a], h = p.get() || 0;
        p.set(n[a] - we(u, f, 0.5) + h);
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
    const { drag: n, dragConstraints: a } = this.getProps(), { projection: i } = this.visualElement;
    if (!gn(a) || !i || !this.constraints)
      return;
    this.stopAnimation();
    const d = { x: 0, y: 0 };
    Ft((u) => {
      const f = this.getAxisMotionValue(u);
      if (f && this.constraints !== !1) {
        const h = f.get();
        d[u] = Mb({ min: h, max: h }, this.constraints[u]);
      }
    });
    const { transformTemplate: p } = this.visualElement.getProps();
    this.visualElement.current.style.transform = p ? p({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.constraints = !1, this.resolveConstraints(), Ft((u) => {
      if (!$a(u, n, null))
        return;
      const f = this.getAxisMotionValue(u), { min: h, max: v } = this.constraints[u];
      f.set(we(h, v, d[u]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    Ab.set(this.visualElement, this);
    const n = this.visualElement.current, a = vo(n, "pointerdown", (v) => {
      const { drag: g, dragListener: x = !0 } = this.getProps(), b = v.target, T = b !== n && fx(b);
      g && x && !T && this.start(v);
    });
    let i;
    const d = () => {
      const { dragConstraints: v } = this.getProps();
      gn(v) && v.current && (this.constraints = this.resolveRefConstraints(), i || (i = Lb(n, v.current, () => this.scalePositionWithinConstraints())));
    }, { projection: p } = this.visualElement, u = p.addEventListener("measure", d);
    p && !p.layout && (p.root && p.root.updateScroll(), p.updateLayout()), be.read(d);
    const f = bo(window, "resize", () => this.scalePositionWithinConstraints()), h = p.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: g }) => {
      this.isDragging && g && (Ft((x) => {
        const b = this.getAxisMotionValue(x);
        b && (this.originPoint[x] += v[x].translate, b.set(b.get() + v[x].translate));
      }), this.visualElement.render());
    }));
    return () => {
      f(), a(), u(), h && h(), i && i();
    };
  }
  getProps() {
    const n = this.visualElement.getProps(), { drag: a = !1, dragDirectionLock: i = !1, dragPropagation: d = !1, dragConstraints: p = !1, dragElastic: u = Zl, dragMomentum: f = !0 } = n;
    return {
      ...n,
      drag: a,
      dragDirectionLock: i,
      dragPropagation: d,
      dragConstraints: p,
      dragElastic: u,
      dragMomentum: f
    };
  }
}
function Jf(r) {
  let n = !0;
  return () => {
    if (n) {
      n = !1;
      return;
    }
    r();
  };
}
function Lb(r, n, a) {
  const i = af(r, Jf(a)), d = af(n, Jf(a));
  return () => {
    i(), d();
  };
}
function $a(r, n, a) {
  return (n === !0 || n === r) && (a === null || a === r);
}
function Vb(r, n = 10) {
  let a = null;
  return Math.abs(r.y) > n ? a = "y" : Math.abs(r.x) > n && (a = "x"), a;
}
class zb extends kr {
  constructor(n) {
    super(n), this.removeGroupControls = kt, this.removeListeners = kt, this.controls = new Db(n);
  }
  mount() {
    const { dragControls: n } = this.node.getProps();
    n && (this.removeGroupControls = n.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || kt;
  }
  update() {
    const { dragControls: n } = this.node.getProps(), { dragControls: a } = this.node.prevProps || {};
    n !== a && (this.removeGroupControls(), n && (this.removeGroupControls = n.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Sl = (r) => (n, a) => {
  r && be.update(() => r(n, a), !1, !0);
};
class Ib extends kr {
  constructor() {
    super(...arguments), this.removePointerDownListener = kt;
  }
  onPointerDown(n) {
    this.session = new $h(n, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Bh(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: n, onPanStart: a, onPan: i, onPanEnd: d } = this.node.getProps();
    return {
      onSessionStart: Sl(n),
      onStart: Sl(a),
      onMove: Sl(i),
      onEnd: (p, u) => {
        delete this.session, d && be.postRender(() => d(p, u));
      }
    };
  }
  mount() {
    this.removePointerDownListener = vo(this.node.current, "pointerdown", (n) => this.onPointerDown(n));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Cl = !1;
class Fb extends I.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: n, layoutGroup: a, switchLayoutGroup: i, layoutId: d } = this.props, { projection: p } = n;
    p && (a.group && a.group.add(p), i && i.register && d && i.register(p), Cl && p.root.didUpdate(), p.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), p.setOptions({
      ...p.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Xa.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(n) {
    const { layoutDependency: a, visualElement: i, drag: d, isPresent: p } = this.props, { projection: u } = i;
    return u && (u.isPresent = p, n.layoutDependency !== a && u.setOptions({
      ...u.options,
      layoutDependency: a
    }), Cl = !0, d || n.layoutDependency !== a || a === void 0 || n.isPresent !== p ? u.willUpdate() : this.safeToRemove(), n.isPresent !== p && (p ? u.promote() : u.relegate() || be.postRender(() => {
      const f = u.getStack();
      (!f || !f.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: n, layoutAnchor: a } = this.props, { projection: i } = n;
    i && (i.options.layoutAnchor = a, i.root.didUpdate(), _d.postRender(() => {
      !i.currentAnimation && i.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: n, layoutGroup: a, switchLayoutGroup: i } = this.props, { projection: d } = n;
    Cl = !0, d && (d.scheduleCheckAfterUnmount(), a && a.group && a.group.remove(d), i && i.deregister && i.deregister(d));
  }
  safeToRemove() {
    const { safeToRemove: n } = this.props;
    n && n();
  }
  render() {
    return null;
  }
}
function Wh(r) {
  const [n, a] = Rh(), i = I.useContext(rd);
  return y.jsx(Fb, { ...r, layoutGroup: i, switchLayoutGroup: I.useContext(Fh), isPresent: n, safeToRemove: a });
}
const Ob = {
  pan: {
    Feature: Ib
  },
  drag: {
    Feature: zb,
    ProjectionNode: Nh,
    MeasureLayout: Wh
  }
};
function em(r, n, a) {
  const { props: i } = r;
  r.animationState && i.whileHover && r.animationState.setActive("whileHover", a === "Start");
  const d = "onHover" + a, p = i[d];
  p && be.postRender(() => p(n, To(n)));
}
class Bb extends kr {
  mount() {
    const { current: n } = this.node;
    n && (this.unmount = dx(n, (a, i) => (em(this.node, i, "Start"), (d) => em(this.node, d, "End"))));
  }
  unmount() {
  }
}
class $b extends kr {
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
    this.unmount = ko(bo(this.node.current, "focus", () => this.onFocus()), bo(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function tm(r, n, a) {
  const { props: i } = r;
  if (r.current instanceof HTMLButtonElement && r.current.disabled)
    return;
  r.animationState && i.whileTap && r.animationState.setActive("whileTap", a === "Start");
  const d = "onTap" + (a === "End" ? "" : a), p = i[d];
  p && be.postRender(() => p(n, To(n)));
}
class Ub extends kr {
  mount() {
    const { current: n } = this.node;
    if (!n)
      return;
    const { globalTapTarget: a, propagate: i } = this.node.props;
    this.unmount = hx(n, (d, p) => (tm(this.node, p, "Start"), (u, { success: f }) => tm(this.node, u, f ? "End" : "Cancel")), {
      useGlobalTarget: a,
      stopPropagation: (i == null ? void 0 : i.tap) === !1
    });
  }
  unmount() {
  }
}
const ql = /* @__PURE__ */ new WeakMap(), Tl = /* @__PURE__ */ new WeakMap(), Wb = (r) => {
  const n = ql.get(r.target);
  n && n(r);
}, Hb = (r) => {
  r.forEach(Wb);
};
function Kb({ root: r, ...n }) {
  const a = r || document;
  Tl.has(a) || Tl.set(a, {});
  const i = Tl.get(a), d = JSON.stringify(n);
  return i[d] || (i[d] = new IntersectionObserver(Hb, { root: r, ...n })), i[d];
}
function Gb(r, n, a) {
  const i = Kb(n);
  return ql.set(r, a), i.observe(r), () => {
    ql.delete(r), i.unobserve(r);
  };
}
const Yb = {
  some: 0,
  all: 1
};
class Qb extends kr {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var h;
    (h = this.stopObserver) == null || h.call(this);
    const { viewport: n = {} } = this.node.getProps(), { root: a, margin: i, amount: d = "some", once: p } = n, u = {
      root: a ? a.current : void 0,
      rootMargin: i,
      threshold: typeof d == "number" ? d : Yb[d]
    }, f = (v) => {
      const { isIntersecting: g } = v;
      if (this.isInView === g || (this.isInView = g, p && !g && this.hasEnteredView))
        return;
      g && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", g);
      const { onViewportEnter: x, onViewportLeave: b } = this.node.getProps(), T = g ? x : b;
      T && T(v);
    };
    this.stopObserver = Gb(this.node.current, u, f);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: n, prevProps: a } = this.node;
    ["amount", "margin", "root"].some(Xb(n, a)) && this.startObserver();
  }
  unmount() {
    var n;
    (n = this.stopObserver) == null || n.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function Xb({ viewport: r = {} }, { viewport: n = {} } = {}) {
  return (a) => r[a] !== n[a];
}
const Zb = {
  inView: {
    Feature: Qb
  },
  tap: {
    Feature: Ub
  },
  focus: {
    Feature: $b
  },
  hover: {
    Feature: Bb
  }
}, qb = {
  layout: {
    ProjectionNode: Nh,
    MeasureLayout: Wh
  }
}, Jb = {
  ..._b,
  ...Zb,
  ...Ob,
  ...qb
}, qe = /* @__PURE__ */ vb(Jb, yb);
function Hh() {
  !Ed.current && lh();
  const [r] = I.useState(ns.current);
  return r;
}
const e1 = {
  some: 0,
  all: 1
};
function t1(r, n, { root: a, margin: i, amount: d = "some" } = {}) {
  const p = bd(r), u = /* @__PURE__ */ new WeakMap(), f = (v) => {
    v.forEach((g) => {
      const x = u.get(g.target);
      if (g.isIntersecting !== !!x)
        if (g.isIntersecting) {
          const b = n(g.target, g);
          typeof b == "function" ? u.set(g.target, b) : h.unobserve(g.target);
        } else typeof x == "function" && (x(g), u.delete(g.target));
    });
  }, h = new IntersectionObserver(f, {
    root: a,
    rootMargin: i,
    threshold: typeof d == "number" ? d : e1[d]
  });
  return p.forEach((v) => h.observe(v)), () => h.disconnect();
}
function rm(r, { root: n, margin: a, amount: i, once: d = !1, initial: p = !1 } = {}) {
  const [u, f] = I.useState(p);
  return I.useEffect(() => {
    if (!r.current || d && u)
      return;
    const h = () => (f(!0), d ? void 0 : () => f(!1)), v = {
      root: n && n.current || void 0,
      margin: a,
      amount: i
    };
    return t1(r.current, h, v);
  }, [n, r, a, d, i]), u;
}
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r1 = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Kh = (...r) => r.filter((n, a, i) => !!n && n.trim() !== "" && i.indexOf(n) === a).join(" ").trim();
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var n1 = {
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
const o1 = I.forwardRef(
  ({
    color: r = "currentColor",
    size: n = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: i,
    className: d = "",
    children: p,
    iconNode: u,
    ...f
  }, h) => I.createElement(
    "svg",
    {
      ref: h,
      ...n1,
      width: n,
      height: n,
      stroke: r,
      strokeWidth: i ? Number(a) * 24 / Number(n) : a,
      className: Kh("lucide", d),
      ...f
    },
    [
      ...u.map(([v, g]) => I.createElement(v, g)),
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
const Je = (r, n) => {
  const a = I.forwardRef(
    ({ className: i, ...d }, p) => I.createElement(o1, {
      ref: p,
      iconNode: n,
      className: Kh(`lucide-${r1(r)}`, i),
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
const a1 = Je("Activity", [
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
const s1 = Je("ArrowDownToLine", [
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
const Ad = Je("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gh = Je("Asterisk", [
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
const nm = Je("CalendarDays", [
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
const Br = Je("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yh = Je("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i1 = Je("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l1 = Je("FileCheck2", [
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
const Qh = Je("FileText", [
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
const d1 = Je("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const om = Je("Pill", [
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
const c1 = Je("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jl = Je("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u1 = Je("ScanLine", [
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
const am = Je("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]), p1 = [
  { key: "mon", day: "Monday" },
  { key: "tue", day: "Tuesday" },
  { key: "wed", day: "Wednesday" },
  { key: "thu", day: "Thursday" },
  { key: "fri", day: "Friday" },
  { key: "sat", day: "Saturday" },
  { key: "sun", day: "Sunday" }
];
function El(r, n, a, i = !1) {
  const d = p1.map((u, f) => ({
    ...u,
    value: r[f],
    x: 12 + f * 116,
    y: 232 - (r[f] - n) / (a - n) * 208
  })), p = d.reduce((u, f, h) => {
    if (h === 0) return `M${f.x} ${f.y}`;
    const v = d[h - 1];
    if (i) return `${u} H${(v.x + f.x) / 2} V${f.y} H${f.x}`;
    const g = (v.x + f.x) / 2;
    return `${u} C${g} ${v.y} ${g} ${f.y} ${f.x} ${f.y}`;
  }, "");
  return {
    points: Object.fromEntries(d.map((u) => [u.key, u])),
    path: p
  };
}
const f1 = {
  pain: {
    name: "Pain & CRPS",
    title: "Pain level · 0–10",
    metric: "Pain level",
    included: { heading: "Pain & CRPS", text: "Severity, location and colour changes" },
    description: "Illustrative daily pain entries on a scale from 0 to 10.",
    format: (r) => `${r}/10`,
    ...El([3, 7, 4, 8, 5, 6, 4], 0, 10)
  },
  asthma: {
    name: "Asthma",
    title: "Peak flow · L/min",
    metric: "Peak flow",
    included: { heading: "Asthma", text: "Peak flow, inhaler use and triggers" },
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (r) => `${r} L/min`,
    ...El([360, 390, 350, 420, 400, 440, 410], 200, 600)
  },
  epilepsy: {
    name: "Epilepsy",
    title: "Seizure entries · per day",
    metric: "Seizures recorded",
    included: { heading: "Seizures", text: "Type, duration and recovery" },
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (r) => `${r} ${r === 1 ? "seizure" : "seizures"}`,
    ...El([0, 1, 0, 2, 1, 0, 1], 0, 4, !0)
  }
}, m1 = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" }, ed = [0.42, 0, 0.58, 1], sm = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 }
}, Zt = {
  hidden: { opacity: 0 },
  visible: (r) => ({
    opacity: 1,
    transition: { delay: Math.max(0, r), duration: r < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }
  })
}, h1 = {
  hidden: { opacity: 0 },
  visible: (r) => ({
    opacity: 1,
    transition: { delay: r ? 0 : 0.55, duration: r ? 0 : 0.95, ease: ed }
  })
};
function g1({ onPreview: r }) {
  const [n, a] = I.useState("pain"), [i, d] = I.useState(!0), [p, u] = I.useState(null), [f, h] = I.useState(null), v = I.useRef(null), g = rm(v, { once: !0, amount: 0.4 }), x = rm(v, { amount: 0.25 }), b = Hh(), [T, P] = I.useState(() => !b), [N, M] = I.useState(!1), [R, W] = I.useState(!1), [B, F] = I.useState(() => document.visibilityState === "visible");
  I.useEffect(() => {
    const le = () => F(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", le), () => document.removeEventListener("visibilitychange", le);
  }, []), I.useEffect(() => {
    if (!T || !x || !B || N || R) return;
    const le = window.setTimeout(() => {
      u(null), h(null), a((Se) => m1[Se]);
    }, 7e3);
    return () => window.clearTimeout(le);
  }, [n, T, x, B, N, R]);
  function Z(le) {
    u(null), h(null), a(le);
  }
  const oe = g || b ? "visible" : "hidden", te = {
    pathLength: { delay: b ? 0 : 0.08, duration: b ? 0 : 1.8, ease: ed },
    opacity: { duration: b ? 0 : 0.42, ease: ed }
  }, L = I.useId().replace(/:/g, ""), H = f1[n], O = H.points, fe = H.path, se = p ?? f, ce = se ? O[se] : null, ie = ce ?? O.sat, Re = `${ie.day} · ${H.metric}: ${H.format(ie.value)}`;
  return /* @__PURE__ */ y.jsxs(
    "article",
    {
      "aria-labelledby": `${L}-heading`,
      onPointerEnter: (le) => {
        le.pointerType !== "touch" && M(!0);
      },
      onPointerLeave: () => M(!1),
      onFocusCapture: () => W(!0),
      onBlurCapture: (le) => {
        le.currentTarget.contains(le.relatedTarget) || W(!1);
      },
      className: "relative isolate overflow-hidden rounded-xl border border-ring bg-secondary bg-[radial-gradient(ellipse_at_0%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_60%),radial-gradient(ellipse_at_100%_100%,color-mix(in_srgb,var(--ring)_35%,transparent),transparent_55%)] text-secondary-foreground shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_10%,transparent),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_18%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_12%,transparent)] ",
      children: [
        /* @__PURE__ */ y.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute left-ds-xl right-ds-xl top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" }),
        /* @__PURE__ */ y.jsxs("div", { className: "grid items-center gap-ds-lg p-ds-md sm:gap-ds-lg sm:p-ds-lg md:p-ds-lg lg:grid-cols-[1fr_1.1fr] lg:gap-ds-xl lg:px-ds-xl lg:py-ds-lg", children: [
          /* @__PURE__ */ y.jsxs("div", { className: "@container min-w-0", children: [
            /* @__PURE__ */ y.jsxs("p", { className: "type-caption mb-ds-md flex items-center gap-ds-sm text-secondary-foreground/70 sm:mb-ds-lg", children: [
              /* @__PURE__ */ y.jsx(a1, { "aria-hidden": "true", className: "size-4 shrink-0 text-primary" }),
              "CONDITION BY CONDITION. DAY BY DAY."
            ] }),
            /* @__PURE__ */ y.jsxs("h3", { id: `${L}-heading`, className: "type-heading text-secondary-foreground max-sm:text-[length:calc(var(--text-heading)*8/11)] sm:whitespace-nowrap sm:text-[length:min(var(--text-heading),7cqi)]", children: [
              "Track each condition ",
              /* @__PURE__ */ y.jsx("span", { className: "text-primary", children: "in detail." })
            ] }),
            /* @__PURE__ */ y.jsxs("div", { role: "group", "aria-label": "Choose a condition to explore", className: "mt-ds-lg grid w-full max-w-full grid-cols-3 gap-ds-xs rounded-lg border border-secondary-foreground/20 bg-secondary/50 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_4%,transparent),transparent)] p-ds-xs shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_50%,transparent),0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_6%,transparent)] sm:mt-ds-lg sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ y.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": n === "pain",
                  onClick: () => Z("pain"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Pain & CRPS"
                }
              ),
              /* @__PURE__ */ y.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": n === "asthma",
                  onClick: () => Z("asthma"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Asthma"
                }
              ),
              /* @__PURE__ */ y.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": n === "epilepsy",
                  onClick: () => Z("epilepsy"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Epilepsy"
                }
              )
            ] }),
            /* @__PURE__ */ y.jsx("div", { id: `${L}-included`, hidden: !i, className: "mt-ds-md min-h-[3.25rem]", children: /* @__PURE__ */ y.jsx(Kw, { mode: "wait", initial: !1, children: /* @__PURE__ */ y.jsxs(
              qe.div,
              {
                "aria-live": "polite",
                initial: b ? !1 : { opacity: 0, y: 6 },
                animate: { opacity: 1, y: 0 },
                exit: b ? { opacity: 0 } : { opacity: 0, y: -6 },
                transition: { duration: b ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
                className: "flex items-start gap-ds-sm",
                children: [
                  /* @__PURE__ */ y.jsx("span", { className: "mt-px flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ y.jsx(Br, { "aria-hidden": "true", className: "size-4" }) }),
                  /* @__PURE__ */ y.jsxs("div", { children: [
                    /* @__PURE__ */ y.jsx("p", { className: "type-label text-secondary-foreground", children: H.included.heading }),
                    /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: H.included.text })
                  ] })
                ]
              },
              n
            ) }) }),
            /* @__PURE__ */ y.jsxs("div", { className: "mt-ds-lg flex flex-col items-stretch gap-ds-sm sm:mt-ds-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ y.jsxs("button", { type: "button", onClick: r, className: "group/preview ds-button ds-button-primary min-h-11 w-full gap-ds-sm whitespace-normal border-primary bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_30%,transparent),transparent_75%)] px-ds-md py-ds-md shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-lg)_color-mix(in_srgb,var(--primary)_16%,transparent)] transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out sm:w-auto sm:gap-ds-md sm:whitespace-nowrap sm:px-ds-lg hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_70%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_22%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: [
                "Explore symptom tracking ",
                /* @__PURE__ */ y.jsxs("span", { "aria-hidden": "true", className: "relative flex size-4 shrink-0 items-center justify-center", children: [
                  /* @__PURE__ */ y.jsx("span", { className: "pointer-events-none absolute -inset-ds-sm rounded-full border border-primary-foreground/25 bg-primary-foreground/12 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_35%,transparent)] transition-colors duration-300 group-hover/preview:border-primary-foreground/40 group-hover/preview:bg-primary-foreground/20 group-focus-visible/preview:border-primary-foreground/40 group-focus-visible/preview:bg-primary-foreground/20 motion-reduce:transition-none" }),
                  /* @__PURE__ */ y.jsx(Ad, { className: "relative size-4 transition-transform duration-300 ease-out group-hover/preview:-translate-y-px group-hover/preview:translate-x-px group-focus-visible/preview:-translate-y-px group-focus-visible/preview:translate-x-px motion-reduce:transform-none motion-reduce:translate-none motion-reduce:transition-none", strokeWidth: 2.25 })
                ] })
              ] }),
              /* @__PURE__ */ y.jsxs(
                "button",
                {
                  type: "button",
                  "aria-expanded": i,
                  "aria-controls": `${L}-included`,
                  onClick: () => d(!i),
                  className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary",
                  children: [
                    "What’s included",
                    /* @__PURE__ */ y.jsx(Yh, { "aria-hidden": "true", "data-expanded": i, className: "size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ y.jsxs("figure", { ref: v, className: "relative min-w-0 rounded-lg border border-secondary-foreground/10 bg-secondary/35 p-ds-md md:p-ds-lg", children: [
            /* @__PURE__ */ y.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm", children: [
              /* @__PURE__ */ y.jsxs("p", { className: "type-label flex items-center gap-ds-sm text-secondary-foreground", children: [
                /* @__PURE__ */ y.jsx("span", { "aria-hidden": "true", className: "size-2 rounded-full bg-primary" }),
                /* @__PURE__ */ y.jsx("span", { children: H.title })
              ] }),
              /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-ds-xs", children: [
                /* @__PURE__ */ y.jsx("span", { className: "type-caption rounded-full border border-secondary-foreground/15 px-ds-sm py-ds-xs text-secondary-foreground/65", children: "Example data" }),
                /* @__PURE__ */ y.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => P((le) => !le),
                    "aria-label": T ? "Pause automatic condition cycling" : "Start automatic condition cycling",
                    title: T ? "Pause cycling · pauses while exploring" : "Start cycling",
                    className: "ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary",
                    children: T ? /* @__PURE__ */ y.jsx(d1, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ y.jsx(c1, { "aria-hidden": "true", className: "size-4" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ y.jsxs("div", { className: "relative mt-ds-md max-sm:pt-ds-md", children: [
              /* @__PURE__ */ y.jsxs("div", { className: "relative", onKeyDown: (le) => {
                le.key === "Escape" && (u(null), h(null));
              }, children: [
                /* @__PURE__ */ y.jsxs(qe.svg, { initial: b ? !1 : "hidden", animate: oe, viewBox: "0 0 720 250", role: "img", "aria-labelledby": `${L}-chart-title ${L}-chart-desc`, className: "block h-auto w-full overflow-visible", children: [
                  /* @__PURE__ */ y.jsx("title", { id: `${L}-chart-title`, children: `${H.name}: example entries from Monday to Sunday` }),
                  /* @__PURE__ */ y.jsx("desc", { id: `${L}-chart-desc`, children: `${H.description} These are example data, not medical advice or predicted outcomes.` }),
                  /* @__PURE__ */ y.jsxs("defs", { children: [
                    /* @__PURE__ */ y.jsxs("linearGradient", { id: `${L}-area`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                      /* @__PURE__ */ y.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.18" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "65%", stopColor: "var(--primary)", stopOpacity: "0.05" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ y.jsxs("linearGradient", { id: `${L}-grid`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ y.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "12%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "88%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ y.jsxs("linearGradient", { id: `${L}-vertical-grid`, x1: "0", y1: "24", x2: "0", y2: "232", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ y.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "45%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.04" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ y.jsxs("linearGradient", { id: `${L}-line`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ y.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.65" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "48%", stopColor: "var(--primary)", stopOpacity: "0.9" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "84%", stopColor: "var(--primary)" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.85" })
                    ] }),
                    /* @__PURE__ */ y.jsxs("linearGradient", { id: `${L}-guide`, x1: "0", y1: ie.y, x2: "0", y2: "250", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ y.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.03" })
                    ] }),
                    /* @__PURE__ */ y.jsxs("radialGradient", { id: `${L}-point-halo`, children: [
                      /* @__PURE__ */ y.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.25" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "55%", stopColor: "var(--primary)", stopOpacity: "0.1" }),
                      /* @__PURE__ */ y.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ y.jsx("filter", { id: `${L}-line-glow`, x: "-10%", y: "-25%", width: "120%", height: "150%", colorInterpolationFilters: "sRGB", children: /* @__PURE__ */ y.jsx("feGaussianBlur", { stdDeviation: "3.5" }) })
                  ] }),
                  /* @__PURE__ */ y.jsx("g", { stroke: `url(#${L}-grid)`, strokeWidth: "1", fill: "none", children: /* @__PURE__ */ y.jsx("path", { d: "M12 48H708 M12 116H708 M12 184H708" }) }),
                  /* @__PURE__ */ y.jsx("path", { d: "M128 24V232 M244 24V232 M360 24V232 M476 24V232 M592 24V232", stroke: `url(#${L}-vertical-grid)`, strokeWidth: "1", fill: "none" }),
                  /* @__PURE__ */ y.jsx(qe.path, { variants: h1, custom: !!b, d: `${fe} L708 232 L12 232Z`, fill: `url(#${L}-area)` }),
                  /* @__PURE__ */ y.jsx(qe.path, { variants: Zt, custom: b ? -1 : 1.4, d: `M${ie.x} ${ie.y}V250`, stroke: `url(#${L}-guide)`, strokeWidth: "1" }),
                  /* @__PURE__ */ y.jsx(qe.path, { variants: sm, transition: te, d: fe, fill: "none", stroke: "var(--primary)", strokeOpacity: "0.28", strokeWidth: "7", strokeLinecap: "round", filter: `url(#${L}-line-glow)` }),
                  /* @__PURE__ */ y.jsx(qe.path, { variants: sm, transition: te, d: fe, fill: "none", stroke: `url(#${L}-line)`, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }),
                  /* @__PURE__ */ y.jsxs("g", { fill: "var(--secondary)", stroke: "var(--primary)", strokeWidth: "2", strokeOpacity: "0.8", children: [
                    /* @__PURE__ */ y.jsx(qe.circle, { variants: Zt, custom: b ? -1 : 0.08, cx: "12", cy: O.mon.y, r: "4" }),
                    /* @__PURE__ */ y.jsx(qe.circle, { variants: Zt, custom: b ? -1 : 0.52, cx: "128", cy: O.tue.y, r: "4" }),
                    /* @__PURE__ */ y.jsx(qe.circle, { variants: Zt, custom: b ? -1 : 0.78, cx: "244", cy: O.wed.y, r: "4" }),
                    /* @__PURE__ */ y.jsx(qe.circle, { variants: Zt, custom: b ? -1 : 0.98, cx: "360", cy: O.thu.y, r: "4" }),
                    /* @__PURE__ */ y.jsx(qe.circle, { variants: Zt, custom: b ? -1 : 1.18, cx: "476", cy: O.fri.y, r: "4" }),
                    /* @__PURE__ */ y.jsx(qe.circle, { variants: Zt, custom: b ? -1 : 1.4, cx: "592", cy: O.sat.y, r: "4" }),
                    /* @__PURE__ */ y.jsx(qe.circle, { variants: Zt, custom: b ? -1 : 1.82, cx: "708", cy: O.sun.y, r: "4" })
                  ] }),
                  /* @__PURE__ */ y.jsxs(qe.g, { variants: Zt, custom: b ? -1 : 1.4, children: [
                    /* @__PURE__ */ y.jsx("circle", { cx: ie.x, cy: ie.y, r: "30", fill: `url(#${L}-point-halo)` }),
                    /* @__PURE__ */ y.jsx("circle", { cx: ie.x, cy: ie.y, r: "14", fill: "var(--primary)", fillOpacity: "0.05", stroke: "var(--primary)", strokeOpacity: "0.3", strokeWidth: "1" }),
                    /* @__PURE__ */ y.jsx("circle", { cx: ie.x, cy: ie.y, r: "7", fill: "var(--primary)", stroke: "var(--secondary)", strokeWidth: "3" }),
                    /* @__PURE__ */ y.jsx("circle", { cx: ie.x, cy: ie.y, r: "2", fill: "var(--secondary-foreground)", fillOpacity: "0.9" })
                  ] })
                ] }, n),
                /* @__PURE__ */ y.jsxs("div", { role: "group", "aria-label": `${H.name}: explore example entries`, className: "pointer-events-none absolute inset-0", children: [
                  /* @__PURE__ */ y.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Monday, ${H.metric}: ${H.format(O.mon.value)}, example entry`,
                      "aria-describedby": se === "mon" ? `${L}-point-tooltip` : void 0,
                      "data-active": se === "mon",
                      onPointerEnter: () => u("mon"),
                      onPointerLeave: () => u(null),
                      onFocus: () => h("mon"),
                      onBlur: () => h(null),
                      onClick: () => h("mon"),
                      style: { left: `${O.mon.x / 720 * 100}%`, top: `${O.mon.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ y.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Tuesday, ${H.metric}: ${H.format(O.tue.value)}, example entry`,
                      "aria-describedby": se === "tue" ? `${L}-point-tooltip` : void 0,
                      "data-active": se === "tue",
                      onPointerEnter: () => u("tue"),
                      onPointerLeave: () => u(null),
                      onFocus: () => h("tue"),
                      onBlur: () => h(null),
                      onClick: () => h("tue"),
                      style: { left: `${O.tue.x / 720 * 100}%`, top: `${O.tue.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ y.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Wednesday, ${H.metric}: ${H.format(O.wed.value)}, example entry`,
                      "aria-describedby": se === "wed" ? `${L}-point-tooltip` : void 0,
                      "data-active": se === "wed",
                      onPointerEnter: () => u("wed"),
                      onPointerLeave: () => u(null),
                      onFocus: () => h("wed"),
                      onBlur: () => h(null),
                      onClick: () => h("wed"),
                      style: { left: `${O.wed.x / 720 * 100}%`, top: `${O.wed.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ y.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Thursday, ${H.metric}: ${H.format(O.thu.value)}, example entry`,
                      "aria-describedby": se === "thu" ? `${L}-point-tooltip` : void 0,
                      "data-active": se === "thu",
                      onPointerEnter: () => u("thu"),
                      onPointerLeave: () => u(null),
                      onFocus: () => h("thu"),
                      onBlur: () => h(null),
                      onClick: () => h("thu"),
                      style: { left: `${O.thu.x / 720 * 100}%`, top: `${O.thu.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ y.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Friday, ${H.metric}: ${H.format(O.fri.value)}, example entry`,
                      "aria-describedby": se === "fri" ? `${L}-point-tooltip` : void 0,
                      "data-active": se === "fri",
                      onPointerEnter: () => u("fri"),
                      onPointerLeave: () => u(null),
                      onFocus: () => h("fri"),
                      onBlur: () => h(null),
                      onClick: () => h("fri"),
                      style: { left: `${O.fri.x / 720 * 100}%`, top: `${O.fri.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ y.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Saturday, ${H.metric}: ${H.format(O.sat.value)}, example entry`,
                      "aria-describedby": se === "sat" ? `${L}-point-tooltip` : void 0,
                      "data-active": se === "sat",
                      onPointerEnter: () => u("sat"),
                      onPointerLeave: () => u(null),
                      onFocus: () => h("sat"),
                      onBlur: () => h(null),
                      onClick: () => h("sat"),
                      style: { left: `${O.sat.x / 720 * 100}%`, top: `${O.sat.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ y.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Sunday, ${H.metric}: ${H.format(O.sun.value)}, example entry`,
                      "aria-describedby": se === "sun" ? `${L}-point-tooltip` : void 0,
                      "data-active": se === "sun",
                      onPointerEnter: () => u("sun"),
                      onPointerLeave: () => u(null),
                      onFocus: () => h("sun"),
                      onBlur: () => h(null),
                      onClick: () => h("sun"),
                      style: { left: `${O.sun.x / 720 * 100}%`, top: `${O.sun.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  )
                ] }),
                /* @__PURE__ */ y.jsxs(
                  "div",
                  {
                    id: `${L}-point-tooltip`,
                    role: "tooltip",
                    "aria-hidden": !ce,
                    "data-open": !!ce,
                    style: { left: `clamp(var(--ds-space-3xl), ${((ce == null ? void 0 : ce.x) ?? 360) / 720 * 100}%, calc(100% - var(--ds-space-3xl)))`, top: `${((ce == null ? void 0 : ce.y) ?? 125) / 250 * 100}%` },
                    className: "pointer-events-none absolute z-10 -mt-ds-lg w-max -translate-x-1/2 -translate-y-full rounded-md border border-primary/25 bg-secondary px-ds-md py-ds-sm opacity-0 shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_40%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_8%,transparent)] transition-opacity duration-150 data-[open=true]:opacity-100 motion-reduce:transition-none",
                    children: [
                      /* @__PURE__ */ y.jsx("p", { className: "type-label text-primary", children: (ce == null ? void 0 : ce.day) ?? "Monday" }),
                      /* @__PURE__ */ y.jsx("p", { className: "type-caption text-secondary-foreground/70", children: ce ? `${H.metric}: ${H.format(ce.value)}` : "Example entry" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ y.jsxs("div", { "aria-hidden": "true", className: "flex justify-between px-ds-xs", children: [
                /* @__PURE__ */ y.jsx("span", { "data-active": ie.key === "mon", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Mon" }),
                /* @__PURE__ */ y.jsx("span", { "data-active": ie.key === "tue", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Tue" }),
                /* @__PURE__ */ y.jsx("span", { "data-active": ie.key === "wed", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Wed" }),
                /* @__PURE__ */ y.jsx("span", { "data-active": ie.key === "thu", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Thu" }),
                /* @__PURE__ */ y.jsx("span", { "data-active": ie.key === "fri", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Fri" }),
                /* @__PURE__ */ y.jsx("span", { "data-active": ie.key === "sat", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sat" }),
                /* @__PURE__ */ y.jsx("span", { "data-active": ie.key === "sun", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sun" })
              ] })
            ] }),
            /* @__PURE__ */ y.jsxs("figcaption", { className: "mt-ds-md flex flex-col justify-between gap-ds-sm border-t border-secondary-foreground/10 pt-ds-md sm:mt-ds-lg sm:flex-row sm:items-center sm:gap-ds-md", children: [
              /* @__PURE__ */ y.jsxs("div", { "aria-live": "polite", "aria-atomic": "true", children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label text-secondary-foreground", children: H.name }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: Re })
              ] }),
              /* @__PURE__ */ y.jsxs("p", { className: "type-caption flex shrink-0 items-center gap-ds-sm text-primary", children: [
                /* @__PURE__ */ y.jsx(Gh, { "aria-hidden": "true", className: "size-5" }),
                "Every entry adds context"
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
const v1 = {
  hidden: { opacity: 0, y: "var(--ds-space-lg)" },
  visible: { opacity: 1, y: 0 }
}, y1 = {
  hidden: { opacity: 0, y: "var(--ds-space-sm)" },
  visible: { opacity: 1, y: 0 }
};
function Xh() {
  const r = Hh(), [n, a] = I.useState(
    () => typeof window < "u" && window.matchMedia("(max-width: 639px)").matches
  );
  return I.useEffect(() => {
    const i = window.matchMedia("(max-width: 639px)"), d = () => a(i.matches);
    return d(), i.addEventListener("change", d), () => i.removeEventListener("change", d);
  }, []), {
    variants: n ? y1 : v1,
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
function x1(r) {
  const n = r === "week" ? "12-18 August 2026" : "1-30 August 2026", a = (v) => v.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"), i = (v, g, x, b = 11) => `BT /F1 ${b} Tf ${g} ${x} Td (${a(v)}) Tj ET`, d = [
    i("WELLNEST / HEALTH SUMMARY", 48, 782, 12),
    i("Your health story, ready to share.", 48, 733, 24),
    i("EXAMPLE DATA ONLY - Not a medical record or medical advice.", 48, 704, 10),
    "0.8 G 48 684 m 547 684 l S 0 G",
    i(`Report period: ${n}`, 48, 654, 12),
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
  p.forEach((v, g) => {
    f.push(u.length), u += `${g + 1} 0 obj
${v}
endobj
`;
  });
  const h = u.length;
  return u += `xref
0 ${p.length + 1}
0000000000 65535 f 
`, f.slice(1).forEach((v) => {
    u += `${String(v).padStart(10, "0")} 00000 n 
`;
  }), u += `trailer
<< /Size ${p.length + 1} /Root 1 0 R >>
startxref
${h}
%%EOF`, new Blob([u], { type: "application/pdf" });
}
function w1({ onPreview: r }) {
  const n = Xh(), [a, i] = I.useState("week"), [d, p] = I.useState("");
  return I.useEffect(() => {
    const u = URL.createObjectURL(x1(a));
    return p(u), () => URL.revokeObjectURL(u);
  }, [a]), /* @__PURE__ */ y.jsxs(
    qe.article,
    {
      ...n,
      "aria-labelledby": "records-card-title",
      className: "records-care-card relative isolate flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-ring/20 bg-card px-ds-md py-ds-lg shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_calc(-1*var(--ds-space-md))_color-mix(in_srgb,var(--secondary)_15%,transparent)] hover:border-ring/35 hover:shadow-[inset_0_1px_0_var(--card),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-within:border-ring/35 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-500 sm:p-ds-lg lg:p-ds-xl",
      children: [
        /* @__PURE__ */ y.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--primary)_38%,transparent),transparent_55%),linear-gradient(145deg,transparent_45%,color-mix(in_srgb,var(--muted)_40%,transparent))]" }),
        /* @__PURE__ */ y.jsx("div", { "aria-hidden": "true", className: "records-care-light pointer-events-none absolute -inset-ds-md -z-10 bg-[radial-gradient(ellipse_at_85%_5%,color-mix(in_srgb,var(--primary)_20%,transparent),transparent_55%)] opacity-0" }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex items-center justify-between gap-ds-md", children: [
          /* @__PURE__ */ y.jsxs("p", { className: "type-caption flex items-center gap-ds-sm text-muted-foreground", children: [
            /* @__PURE__ */ y.jsx("span", { className: "h-px w-6 bg-ring/45", "aria-hidden": "true" }),
            "01 / APPOINTMENT-READY"
          ] }),
          /* @__PURE__ */ y.jsx(l1, { "aria-hidden": "true", className: "size-6 text-ring", strokeWidth: 1.5 })
        ] }),
        /* @__PURE__ */ y.jsxs("h3", { id: "records-card-title", className: "type-heading mt-ds-lg max-w-lg text-balance text-[length:calc(var(--text-heading)*0.75)] text-foreground sm:text-heading sm:text-wrap", children: [
          "Your records,",
          /* @__PURE__ */ y.jsx("br", {}),
          "ready to share."
        ] }),
        /* @__PURE__ */ y.jsxs("ul", { "aria-label": "Report features", className: "mt-ds-md flex flex-wrap gap-x-ds-md gap-y-ds-sm sm:mt-ds-lg sm:gap-x-ds-lg", children: [
          /* @__PURE__ */ y.jsxs("li", { className: "type-caption flex items-center gap-ds-xs text-muted-foreground", children: [
            /* @__PURE__ */ y.jsx(Br, { className: "size-4 text-ring", "aria-hidden": "true" }),
            "Dated PDFs"
          ] }),
          /* @__PURE__ */ y.jsxs("li", { className: "type-caption flex items-center gap-ds-xs text-muted-foreground", children: [
            /* @__PURE__ */ y.jsx(Br, { className: "size-4 text-ring", "aria-hidden": "true" }),
            "Print or share"
          ] }),
          /* @__PURE__ */ y.jsxs("li", { className: "type-caption flex items-center gap-ds-xs text-muted-foreground", children: [
            /* @__PURE__ */ y.jsx(Br, { className: "size-4 text-ring", "aria-hidden": "true" }),
            "Doctor-ready"
          ] })
        ] }),
        /* @__PURE__ */ y.jsxs("div", { className: "relative mt-ds-lg flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-ds-md self-center rounded-lg border border-ring/10 bg-background/70 p-ds-xs sm:mt-ds-xl sm:flex-row sm:gap-0 sm:p-ds-md xl:max-w-none xl:p-ds-lg", children: [
          /* @__PURE__ */ y.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-x-ds-xl bottom-ds-md top-ds-xl rotate-2 rounded-lg border border-ring/10 bg-muted/70" }),
          /* @__PURE__ */ y.jsxs("figure", { className: "relative w-full rounded-lg border border-ring/20 bg-card p-ds-md shadow-[0_var(--ds-space-md)_var(--ds-space-lg)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_14%,transparent)] transition-transform duration-300 hover:rotate-0 sm:-rotate-1 sm:p-ds-lg motion-reduce:transform-none motion-reduce:transition-none", children: [
            /* @__PURE__ */ y.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm border-b border-border pb-ds-md sm:gap-ds-md", children: [
              /* @__PURE__ */ y.jsxs("p", { className: "type-caption flex items-center gap-ds-sm font-semibold text-foreground", children: [
                /* @__PURE__ */ y.jsx(Gh, { className: "size-5 text-ring", "aria-hidden": "true" }),
                "WELLNEST / SUMMARY"
              ] }),
              /* @__PURE__ */ y.jsx("span", { className: "type-caption rounded-full bg-background px-ds-sm py-ds-xs text-muted-foreground", children: "Example data" })
            ] }),
            /* @__PURE__ */ y.jsxs("div", { className: "mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm", children: [
              /* @__PURE__ */ y.jsxs("div", { children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label text-foreground", children: "Your symptom history" }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", "aria-live": "polite", children: a === "week" ? "12–18 August 2026" : "1–30 August 2026" })
              ] }),
              /* @__PURE__ */ y.jsxs("div", { role: "group", "aria-label": "Example report period", className: "inline-flex w-full rounded-full border border-border bg-background p-ds-xs sm:w-auto", children: [
                /* @__PURE__ */ y.jsx("button", { type: "button", "aria-pressed": a === "week", onClick: () => i("week"), className: "ds-button min-h-11 flex-1 px-ds-sm text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground sm:flex-none motion-reduce:transform-none motion-reduce:transition-none", children: "7 days" }),
                /* @__PURE__ */ y.jsx("button", { type: "button", "aria-pressed": a === "month", onClick: () => i("month"), className: "ds-button min-h-11 flex-1 px-ds-sm text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-secondary-foreground sm:flex-none motion-reduce:transform-none motion-reduce:transition-none", children: "30 days" })
              ] })
            ] }),
            /* @__PURE__ */ y.jsxs("svg", { viewBox: "0 0 520 132", role: "img", "aria-label": a === "week" ? "Illustrative seven-day symptom levels on a scale from zero to ten" : "Illustrative thirty-day symptom levels on a scale from zero to ten", className: "mt-ds-lg h-24 w-full overflow-visible sm:h-32", children: [
              /* @__PURE__ */ y.jsx("defs", { children: /* @__PURE__ */ y.jsxs("linearGradient", { id: "records-chart-fill", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ y.jsx("stop", { offset: "0%", stopColor: "var(--ring)", stopOpacity: "0.17" }),
                /* @__PURE__ */ y.jsx("stop", { offset: "100%", stopColor: "var(--ring)", stopOpacity: "0" })
              ] }) }),
              /* @__PURE__ */ y.jsx("path", { d: "M0 12H520 M0 52H520 M0 92H520 M0 132H520", fill: "none", stroke: "var(--border)", strokeDasharray: "3 6" }),
              /* @__PURE__ */ y.jsx("path", { d: a === "week" ? "M0 65 C32 65 45 25 86 25 S135 90 173 90 S220 42 260 42 S304 12 346 12 S397 70 433 70 S490 47 520 47 V132 H0Z" : "M0 92 C25 92 32 42 65 42 S100 65 130 65 S170 16 205 16 S245 77 280 77 S320 40 355 40 S400 93 435 93 S490 62 520 62 V132 H0Z", fill: "url(#records-chart-fill)" }),
              /* @__PURE__ */ y.jsx("path", { d: a === "week" ? "M0 65 C32 65 45 25 86 25 S135 90 173 90 S220 42 260 42 S304 12 346 12 S397 70 433 70 S490 47 520 47" : "M0 92 C25 92 32 42 65 42 S100 65 130 65 S170 16 205 16 S245 77 280 77 S320 40 355 40 S400 93 435 93 S490 62 520 62", fill: "none", stroke: "var(--ring)", strokeWidth: "3", strokeLinecap: "round" }),
              /* @__PURE__ */ y.jsx("circle", { cx: a === "week" ? 346 : 205, cy: a === "week" ? 12 : 16, r: "11", fill: "var(--primary)" }),
              /* @__PURE__ */ y.jsx("circle", { cx: a === "week" ? 346 : 205, cy: a === "week" ? 12 : 16, r: "4", fill: "var(--secondary)" })
            ] }),
            /* @__PURE__ */ y.jsxs("figcaption", { className: "type-caption mt-ds-md flex flex-wrap items-center justify-between gap-ds-sm border-t border-border pt-ds-md text-muted-foreground", children: [
              /* @__PURE__ */ y.jsx("span", { children: "Daily notes, brought together." }),
              /* @__PURE__ */ y.jsxs("span", { className: "flex items-center gap-ds-xs font-semibold text-ring", children: [
                /* @__PURE__ */ y.jsx(Qh, { className: "size-4", "aria-hidden": "true" }),
                "Dated report"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ y.jsxs("p", { className: "type-caption relative flex items-center gap-ds-sm self-end rounded-full border border-primary bg-primary px-ds-md py-ds-sm font-semibold text-primary-foreground shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_15%,transparent)] sm:absolute sm:-right-px sm:bottom-ds-xl sm:rounded-r-none", children: [
            /* @__PURE__ */ y.jsx(Br, { className: "size-4", "aria-hidden": "true" }),
            "Appointment ready"
          ] })
        ] }),
        /* @__PURE__ */ y.jsxs("div", { className: "mt-ds-lg grid grid-cols-[minmax(0,1fr)_auto] items-center justify-between gap-ds-sm border-t border-ring/15 pt-ds-lg sm:flex sm:flex-wrap sm:gap-ds-md", children: [
          /* @__PURE__ */ y.jsxs("a", { href: d || void 0, target: "_blank", rel: "noopener noreferrer", className: "records-care-action ds-button ds-button-primary group min-h-11 min-w-0 gap-ds-sm whitespace-normal border-ring/25 bg-gradient-to-b from-primary to-primary/80 px-ds-sm shadow-[inset_0_1px_0_color-mix(in_srgb,var(--card)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--ring)_12%,transparent)] hover:border-ring/45 hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--card)_75%,transparent),0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--ring)_20%,transparent)] sm:px-ds-lg motion-reduce:transform-none motion-reduce:transition-none", children: [
            "View a sample report (PDF)",
            /* @__PURE__ */ y.jsx(Ad, { className: "records-care-action-arrow size-4 shrink-0", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ y.jsx("a", { href: d || void 0, download: "wellnest-example-report.pdf", "aria-label": "Download the example health report as a PDF", title: "Download sample PDF", className: "records-care-action ds-button ds-button-secondary size-11 border-ring/25 bg-card p-ds-sm text-ring shadow-[inset_0_1px_0_var(--card)] hover:border-ring/50 hover:bg-background hover:text-foreground motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ y.jsx(s1, { className: "size-4", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ y.jsxs("details", { className: "group mt-ds-md", children: [
          /* @__PURE__ */ y.jsxs("summary", { className: "type-label -mx-ds-sm flex min-h-11 cursor-pointer list-none items-center justify-between gap-ds-sm rounded-md px-ds-sm text-muted-foreground outline-offset-4 hover:bg-ring/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden", children: [
            "What’s included",
            /* @__PURE__ */ y.jsx(Jl, { className: "size-4 transition-transform group-open:rotate-45 motion-reduce:transition-none", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ y.jsx("p", { className: "type-body border-t border-border pt-ds-md text-muted-foreground", children: "Turn your daily notes into clear, dated reports. Walk into your next appointment feeling prepared, not put on the spot. Bring together symptom history, medication notes and questions for your care team." })
        ] })
      ]
    }
  );
}
function b1({ onPreview: r }) {
  const n = Xh(), [a, i] = I.useState("medications"), [d, p] = I.useState(!1), u = (f) => {
    var x;
    const h = ["medications", "appointments", "costs"], v = h.indexOf(a);
    let g = v;
    if (f.key === "ArrowRight") g = (v + 1) % h.length;
    else if (f.key === "ArrowLeft") g = (v + h.length - 1) % h.length;
    else if (f.key === "Home") g = 0;
    else if (f.key === "End") g = h.length - 1;
    else return;
    f.preventDefault(), i(h[g]), (x = f.currentTarget.querySelectorAll('[role="tab"]')[g]) == null || x.focus();
  };
  return /* @__PURE__ */ y.jsxs(
    qe.article,
    {
      ...n,
      "aria-labelledby": "care-card-title",
      className: "records-care-card relative isolate flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-ring bg-secondary px-ds-md py-ds-lg text-secondary-foreground shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_calc(-1*var(--ds-space-md))_color-mix(in_srgb,var(--secondary)_24%,transparent)] hover:border-primary/40 hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--primary)_12%,transparent),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_32%,transparent)] focus-within:border-primary/40 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-500 sm:p-ds-lg lg:p-ds-xl",
      children: [
        /* @__PURE__ */ y.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_65%),radial-gradient(ellipse_at_0%_100%,color-mix(in_srgb,var(--primary)_9%,transparent),transparent_60%)]" }),
        /* @__PURE__ */ y.jsx("div", { "aria-hidden": "true", className: "records-care-light pointer-events-none absolute -inset-ds-md -z-10 bg-[radial-gradient(ellipse_at_85%_5%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_60%)] opacity-0" }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex items-center justify-between gap-ds-md", children: [
          /* @__PURE__ */ y.jsxs("p", { className: "type-caption flex items-center gap-ds-sm text-secondary-foreground/65", children: [
            /* @__PURE__ */ y.jsx("span", { className: "h-px w-6 bg-primary/60", "aria-hidden": "true" }),
            "02 / EVERYDAY CARE"
          ] }),
          /* @__PURE__ */ y.jsx("span", { className: "flex size-6 items-center justify-center rounded-full border border-primary/40", children: /* @__PURE__ */ y.jsx(Jl, { className: "size-4 text-primary", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ y.jsxs("h3", { id: "care-card-title", className: "type-heading mt-ds-lg max-w-xl text-balance text-[length:calc(var(--text-heading)*0.75)] text-secondary-foreground sm:text-heading sm:text-wrap", children: [
          "Medications, appointments and ",
          /* @__PURE__ */ y.jsx("span", { className: "text-primary", children: "health costs." })
        ] }),
        /* @__PURE__ */ y.jsxs("ul", { "aria-label": "Everyday care features", className: "mt-ds-md flex flex-wrap gap-x-ds-md gap-y-ds-sm sm:mt-ds-lg sm:gap-x-ds-lg", children: [
          /* @__PURE__ */ y.jsx("li", { className: "type-caption text-secondary-foreground/75", children: "Daily routines" }),
          /* @__PURE__ */ y.jsx("li", { className: "type-caption border-l border-secondary-foreground/25 pl-ds-md text-secondary-foreground/75 sm:pl-ds-lg", children: "eScripts & refills" }),
          /* @__PURE__ */ y.jsx("li", { className: "type-caption border-l border-secondary-foreground/25 pl-ds-md text-secondary-foreground/75 sm:pl-ds-lg", children: "Exercise log" })
        ] }),
        /* @__PURE__ */ y.jsxs("div", { className: "ds-tabs mt-ds-lg w-full max-w-3xl flex-1 gap-0 self-center rounded-lg border border-secondary-foreground/15 bg-secondary/40 p-ds-sm text-secondary-foreground sm:mt-ds-xl sm:p-ds-md xl:max-w-none xl:p-ds-lg", children: [
          /* @__PURE__ */ y.jsxs("div", { className: "mb-ds-lg flex flex-wrap items-center justify-between gap-ds-sm", children: [
            /* @__PURE__ */ y.jsx("p", { className: "type-label text-secondary-foreground", children: "Your day, at a glance." }),
            /* @__PURE__ */ y.jsx("span", { className: "type-caption text-secondary-foreground/60", children: "Interactive example" })
          ] }),
          /* @__PURE__ */ y.jsxs("div", { role: "tablist", "aria-label": "Explore everyday care", onKeyDown: u, className: "ds-tab-list mb-ds-lg flex gap-ds-xs overflow-x-auto rounded-full border border-secondary-foreground/15 bg-secondary p-ds-xs sm:grid sm:grid-cols-3 sm:overflow-visible", children: [
            /* @__PURE__ */ y.jsx("button", { id: "care-medications-tab", type: "button", role: "tab", tabIndex: a === "medications" ? 0 : -1, "aria-selected": a === "medications", "aria-controls": "care-medications-panel", onClick: () => i("medications"), className: "ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label", children: "Medications" }),
            /* @__PURE__ */ y.jsx("button", { id: "care-appointments-tab", type: "button", role: "tab", tabIndex: a === "appointments" ? 0 : -1, "aria-selected": a === "appointments", "aria-controls": "care-appointments-panel", onClick: () => i("appointments"), className: "ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label", children: "Appointments" }),
            /* @__PURE__ */ y.jsx("button", { id: "care-costs-tab", type: "button", role: "tab", tabIndex: a === "costs" ? 0 : -1, "aria-selected": a === "costs", "aria-controls": "care-costs-panel", onClick: () => i("costs"), className: "ds-tab inline-flex min-h-11 flex-1 shrink-0 items-center justify-center rounded-full border-b-0 px-ds-sm pb-0 text-caption text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-primary sm:text-label", children: "Health costs" })
          ] }),
          /* @__PURE__ */ y.jsxs("div", { id: "care-medications-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-medications-tab", hidden: a !== "medications", className: "ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", children: [
            /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ y.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring", children: /* @__PURE__ */ y.jsx(om, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ y.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label", children: "Daily medication" }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", children: "As prescribed · 8:00 am" })
              ] }),
              /* @__PURE__ */ y.jsx("button", { type: "button", "aria-label": d ? "Reset the example medication entry" : "Mark the example medication as taken", "aria-pressed": d, onClick: () => p(!d), className: "ds-button size-11 shrink-0 rounded-full border border-input bg-background p-ds-sm text-muted-foreground hover:bg-primary aria-pressed:border-success aria-pressed:bg-success aria-pressed:text-success-foreground motion-reduce:transition-none", children: d ? /* @__PURE__ */ y.jsx(Br, { className: "size-5", "aria-hidden": "true" }) : /* @__PURE__ */ y.jsx(Jl, { className: "size-5", "aria-hidden": "true" }) })
            ] }),
            /* @__PURE__ */ y.jsxs("div", { className: "mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ y.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary", children: /* @__PURE__ */ y.jsx(u1, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ y.jsxs("div", { children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label text-secondary-foreground", children: "eScripts & refills" }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "QR codes and refill notes, together." })
              ] })
            ] }),
            /* @__PURE__ */ y.jsxs("p", { "aria-live": "polite", className: "type-caption mt-ds-md flex items-center gap-ds-sm text-primary", children: [
              /* @__PURE__ */ y.jsx(Br, { className: "size-4", "aria-hidden": "true" }),
              d ? "Example dose recorded. Nothing is stored." : "Try marking the example dose as taken."
            ] })
          ] }),
          /* @__PURE__ */ y.jsxs("div", { id: "care-appointments-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-appointments-tab", hidden: a !== "appointments", className: "ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", children: [
            /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ y.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring", children: /* @__PURE__ */ y.jsx(nm, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ y.jsxs("div", { children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label", children: "GP review" }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", children: "20 Aug · 10:30 am" })
              ] }),
              /* @__PURE__ */ y.jsx(i1, { className: "ml-auto size-5 shrink-0 text-ring", "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ y.jsxs("div", { className: "mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ y.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary", children: /* @__PURE__ */ y.jsx(Qh, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ y.jsxs("div", { children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label text-secondary-foreground", children: "Ready for your visit" }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "Symptom notes and questions to bring." })
              ] })
            ] }),
            /* @__PURE__ */ y.jsxs("p", { className: "type-caption mt-ds-md flex items-center gap-ds-sm text-primary", children: [
              /* @__PURE__ */ y.jsx(nm, { className: "size-4", "aria-hidden": "true" }),
              "A little less to keep in your head."
            ] })
          ] }),
          /* @__PURE__ */ y.jsxs("div", { id: "care-costs-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-costs-tab", hidden: a !== "costs", className: "ds-tab-panel min-h-52 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", children: [
            /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-ds-sm rounded-lg border border-card/25 bg-card p-ds-sm text-card-foreground sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ y.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-ring", children: /* @__PURE__ */ y.jsx(am, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ y.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label", children: "Appointment expense" }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-muted-foreground", children: "20 Aug · Example entry" })
              ] }),
              /* @__PURE__ */ y.jsx("span", { className: "type-label", children: "$45.00" })
            ] }),
            /* @__PURE__ */ y.jsxs("div", { className: "mt-ds-sm flex items-center gap-ds-sm rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-ds-sm sm:gap-ds-md sm:p-ds-md", children: [
              /* @__PURE__ */ y.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary-foreground/10 text-primary", children: /* @__PURE__ */ y.jsx(om, { className: "size-5", "aria-hidden": "true", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ y.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ y.jsx("p", { className: "type-label text-secondary-foreground", children: "Pharmacy expense" }),
                /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "18 Aug · Example entry" })
              ] }),
              /* @__PURE__ */ y.jsx("span", { className: "type-label text-secondary-foreground", children: "$12.50" })
            ] }),
            /* @__PURE__ */ y.jsxs("p", { className: "type-caption mt-ds-md flex items-center gap-ds-sm text-primary", children: [
              /* @__PURE__ */ y.jsx(am, { className: "size-4", "aria-hidden": "true" }),
              "Example total: $57.50 AUD"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ y.jsxs("button", { type: "button", onClick: r, className: "records-care-action ds-button group mt-ds-lg flex min-h-11 w-full items-center justify-between gap-ds-md whitespace-normal rounded-none border-0 border-t border-secondary-foreground/15 p-0 pt-ds-lg text-left text-secondary-foreground/85 hover:border-primary/40 hover:text-primary focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none", children: [
          /* @__PURE__ */ y.jsx("span", { className: "type-label", children: "The everyday, a little more organised." }),
          /* @__PURE__ */ y.jsx("span", { className: "flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/45 bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-[inset_0_1px_0_color-mix(in_srgb,var(--primary)_18%,transparent)] group-hover:border-primary/75 group-hover:bg-primary group-hover:text-primary-foreground", children: /* @__PURE__ */ y.jsx(Ad, { className: "records-care-action-arrow size-5", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ y.jsxs("details", { className: "group mt-ds-md", children: [
          /* @__PURE__ */ y.jsxs("summary", { className: "type-label -mx-ds-sm flex min-h-11 cursor-pointer list-none items-center justify-between gap-ds-sm rounded-md px-ds-sm text-secondary-foreground/70 outline-offset-4 hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden", children: [
            "What’s included",
            /* @__PURE__ */ y.jsx(Yh, { className: "size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ y.jsxs("ul", { className: "space-y-ds-sm border-t border-secondary-foreground/15 pt-ds-md", children: [
            /* @__PURE__ */ y.jsx("li", { className: "type-body text-secondary-foreground/75", children: "Medications — doses, times and side effects." }),
            /* @__PURE__ */ y.jsx("li", { className: "type-body text-secondary-foreground/75", children: "Pharmacy — refills and eScript QR codes." }),
            /* @__PURE__ */ y.jsx("li", { className: "type-body text-secondary-foreground/75", children: "Everyday care — appointments, exercise and expenses." })
          ] })
        ] }),
        /* @__PURE__ */ y.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/50", children: "Example data only. No personal health information." })
      ]
    }
  );
}
const _1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-lg:32rem;--container-xl:36rem;--container-3xl:48rem;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.-inset-ds-md{inset:calc(var(--ds-space-md) * -1)}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-ds-xl{inset-inline:var(--ds-space-xl)}.top-0{top:0}.top-ds-xl{top:var(--ds-space-xl)}.right-ds-xl{right:var(--ds-space-xl)}.bottom-ds-md{bottom:var(--ds-space-md)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.-mx-ds-sm{margin-inline:calc(var(--ds-space-sm) * -1)}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-lg{margin-bottom:var(--ds-space-lg)}.mb-ds-md{margin-bottom:var(--ds-space-md)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-24{height:calc(var(--spacing) * 24)}.h-auto{height:auto}.h-px{height:1px}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-52{min-height:calc(var(--spacing) * 52)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-screen{min-height:100vh}.w-6{width:calc(var(--spacing) * 6)}.w-full{width:100%}.w-max{width:max-content}.max-w-3xl{max-width:var(--container-3xl)}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-2{rotate:2deg}.cursor-crosshair{cursor:crosshair}.cursor-pointer{cursor:pointer}.list-none{list-style-type:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}:where(.space-y-ds-sm>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--ds-space-sm) * var(--tw-space-y-reverse));margin-block-end:calc(var(--ds-space-sm) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-ds-md{column-gap:var(--ds-space-md)}.gap-y-ds-sm{row-gap:var(--ds-space-sm)}.self-center{align-self:center}.self-end{align-self:flex-end}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-none{border-radius:0}.rounded-sm{border-radius:.375rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-border{border-color:var(--border)}.border-card\\/25{border-color:var(--card)}@supports (color:color-mix(in lab,red,red)){.border-card\\/25{border-color:color-mix(in oklab,var(--card) 25%,transparent)}}.border-input{border-color:var(--input)}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-primary\\/40{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/40{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.border-primary\\/45{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/45{border-color:color-mix(in oklab,var(--primary) 45%,transparent)}}.border-ring,.border-ring\\/10{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/10{border-color:color-mix(in oklab,var(--ring) 10%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-ring\\/20{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/20{border-color:color-mix(in oklab,var(--ring) 20%,transparent)}}.border-ring\\/25{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/25{border-color:color-mix(in oklab,var(--ring) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-secondary-foreground\\/25{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/25{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.border-transparent{border-color:#0000}.bg-background,.bg-background\\/70{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/70{background-color:color-mix(in oklab,var(--background) 70%,transparent)}}.bg-card{background-color:var(--card)}.bg-muted\\/70{background-color:var(--muted)}@supports (color:color-mix(in lab,red,red)){.bg-muted\\/70{background-color:color-mix(in oklab,var(--muted) 70%,transparent)}}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-primary\\/60{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/60{background-color:color-mix(in oklab,var(--primary) 60%,transparent)}}.bg-ring\\/45{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.bg-ring\\/45{background-color:color-mix(in oklab,var(--ring) 45%,transparent)}}.bg-secondary{background-color:var(--secondary)}.bg-secondary-foreground\\/5{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/5{background-color:color-mix(in oklab,var(--secondary-foreground) 5%,transparent)}}.bg-secondary-foreground\\/10{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/10{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/40{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/40{background-color:color-mix(in oklab,var(--secondary) 40%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 8%,transparent),transparent 60%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 20%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--primary),transparent 55%),linear-gradient(145deg,transparent 45%,var(--muted))}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--primary) 38%,transparent),transparent 55%),linear-gradient(145deg,transparent 45%,color-mix(in srgb,var(--muted) 40%,transparent))}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--ring),transparent 65%),radial-gradient(ellipse at 0% 100%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 65%),radial-gradient(ellipse at 0% 100%,color-mix(in srgb,var(--primary) 9%,transparent),transparent 60%)}}.from-primary{--tw-gradient-from:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary\\/20{--tw-gradient-from:var(--primary)}@supports (color:color-mix(in lab,red,red)){.from-primary\\/20{--tw-gradient-from:color-mix(in oklab, var(--primary) 20%, transparent)}}.from-primary\\/20{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-primary\\/5{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/5{--tw-gradient-to:color-mix(in oklab, var(--primary) 5%, transparent)}}.to-primary\\/5{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary\\/80{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/80{--tw-gradient-to:color-mix(in oklab, var(--primary) 80%, transparent)}}.to-primary\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.p-0{padding:0}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-lg{padding-block:var(--ds-space-lg)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-lg{padding-top:var(--ds-space-lg)}.pt-ds-md{padding-top:var(--ds-space-md)}.pb-0{padding-bottom:0}.pb-ds-md{padding-bottom:var(--ds-space-md)}.pl-ds-md{padding-left:var(--ds-space-md)}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.text-caption{font-size:.8125rem;line-height:var(--tw-leading,1.5);letter-spacing:var(--tw-tracking,.01em)}.text-\\[length\\:calc\\(var\\(--text-heading\\)\\*0\\.75\\)\\]{font-size:calc(var(--text-heading) * .75)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-balance{text-wrap:balance}.whitespace-normal{white-space:normal}.text-card-foreground{color:var(--card-foreground)}.text-foreground{color:var(--foreground)}.text-muted-foreground{color:var(--muted-foreground)}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-ring{color:var(--ring)}.text-secondary-foreground,.text-secondary-foreground\\/50{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/50{color:color-mix(in oklab,var(--secondary-foreground) 50%,transparent)}}.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/60{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/60{color:color-mix(in oklab,var(--secondary-foreground) 60%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.text-secondary-foreground\\/85{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/85{color:color-mix(in oklab,var(--secondary-foreground) 85%,transparent)}}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 24%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 14%,transparent))}}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 18%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--card\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.outline-offset-4{outline-offset:4px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-45){rotate:45deg}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-180){rotate:180deg}@media(hover:hover){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:color-mix(in oklab,var(--primary) 75%,transparent)}}:is(:where(.group):hover .group-hover\\:bg-primary){background-color:var(--primary)}:is(:where(.group):hover .group-hover\\:text-primary-foreground){color:var(--primary-foreground)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}.focus-within\\:border-primary\\/40:focus-within{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-primary\\/40:focus-within{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.focus-within\\:border-ring\\/35:focus-within{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-ring\\/35:focus-within{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:rotate-0:hover{rotate:0deg}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/35:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/35:hover{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.hover\\:border-ring\\/45:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/45:hover{border-color:color-mix(in oklab,var(--ring) 45%,transparent)}}.hover\\:border-ring\\/50:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/50:hover{border-color:color-mix(in oklab,var(--ring) 50%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-primary:hover,.hover\\:bg-primary\\/5:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-primary\\/5:hover{background-color:color-mix(in oklab,var(--primary) 5%,transparent)}}.hover\\:bg-ring\\/5:hover{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-ring\\/5:hover{background-color:color-mix(in oklab,var(--ring) 5%,transparent)}}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 75%,transparent)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 12%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 32%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:border-success[aria-pressed=true]{border-color:var(--success)}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-secondary[aria-pressed=true]{background-color:var(--secondary)}.aria-pressed\\:bg-success[aria-pressed=true]{background-color:var(--success)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:text-secondary-foreground[aria-pressed=true]{color:var(--secondary-foreground)}.aria-pressed\\:text-success-foreground[aria-pressed=true]{color:var(--success-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-primary[aria-selected=true]{background-color:var(--primary)}.aria-selected\\:text-primary-foreground[aria-selected=true]{color:var(--primary-foreground)}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:no-preference){.motion-safe\\:transition-\\[box-shadow\\,border-color\\,translate\\]{transition-property:box-shadow,border-color,translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.motion-safe\\:duration-500{--tw-duration:.5s;transition-duration:.5s}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:absolute{position:absolute}.sm\\:-right-px{right:-1px}.sm\\:bottom-ds-xl{bottom:var(--ds-space-xl)}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mt-ds-xl{margin-top:var(--ds-space-xl)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:grid{display:grid}.sm\\:inline-flex{display:inline-flex}.sm\\:h-32{height:calc(var(--spacing) * 32)}.sm\\:w-auto{width:auto}.sm\\:flex-none{flex:none}.sm\\:-rotate-1{rotate:-1deg}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:gap-0{gap:0}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:gap-x-ds-lg{column-gap:var(--ds-space-lg)}.sm\\:overflow-visible{overflow:visible}.sm\\:rounded-full{border-radius:9999px}.sm\\:rounded-r-none{border-top-right-radius:0;border-bottom-right-radius:0}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:p-ds-md{padding:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pl-ds-lg{padding-left:var(--ds-space-lg)}.sm\\:text-heading{font-size:2.75rem;line-height:var(--tw-leading,1.12);letter-spacing:var(--tw-tracking,-.035em)}.sm\\:text-label{font-size:.875rem;line-height:var(--tw-leading,1.4);letter-spacing:var(--tw-tracking,.01em)}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:text-wrap{text-wrap:wrap}.sm\\:whitespace-nowrap{white-space:nowrap}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-xl{padding:var(--ds-space-xl)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}}@media(min-width:80rem){.xl\\:max-w-none{max-width:none}.xl\\:p-ds-lg{padding:var(--ds-space-lg)}}.\\[\\&\\:\\:-webkit-details-marker\\]\\:hidden::-webkit-details-marker{display:none}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}', k1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-lg:32rem;--container-xl:36rem;--container-3xl:48rem;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.-inset-ds-md{inset:calc(var(--ds-space-md) * -1)}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-ds-xl{inset-inline:var(--ds-space-xl)}.top-0{top:0}.top-ds-xl{top:var(--ds-space-xl)}.right-ds-xl{right:var(--ds-space-xl)}.bottom-ds-md{bottom:var(--ds-space-md)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.-mx-ds-sm{margin-inline:calc(var(--ds-space-sm) * -1)}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-lg{margin-bottom:var(--ds-space-lg)}.mb-ds-md{margin-bottom:var(--ds-space-md)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline-flex{display:inline-flex}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-24{height:calc(var(--spacing) * 24)}.h-auto{height:auto}.h-px{height:1px}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-52{min-height:calc(var(--spacing) * 52)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-screen{min-height:100vh}.w-6{width:calc(var(--spacing) * 6)}.w-full{width:100%}.w-max{width:max-content}.max-w-3xl{max-width:var(--container-3xl)}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-2{rotate:2deg}.cursor-crosshair{cursor:crosshair}.cursor-pointer{cursor:pointer}.list-none{list-style-type:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}:where(.space-y-ds-sm>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--ds-space-sm) * var(--tw-space-y-reverse));margin-block-end:calc(var(--ds-space-sm) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-ds-md{column-gap:var(--ds-space-md)}.gap-y-ds-sm{row-gap:var(--ds-space-sm)}.self-center{align-self:center}.self-end{align-self:flex-end}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-none{border-radius:0}.rounded-sm{border-radius:.375rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-border{border-color:var(--border)}.border-card\\/25{border-color:var(--card)}@supports (color:color-mix(in lab,red,red)){.border-card\\/25{border-color:color-mix(in oklab,var(--card) 25%,transparent)}}.border-input{border-color:var(--input)}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-primary\\/40{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/40{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.border-primary\\/45{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/45{border-color:color-mix(in oklab,var(--primary) 45%,transparent)}}.border-ring,.border-ring\\/10{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/10{border-color:color-mix(in oklab,var(--ring) 10%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-ring\\/20{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/20{border-color:color-mix(in oklab,var(--ring) 20%,transparent)}}.border-ring\\/25{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/25{border-color:color-mix(in oklab,var(--ring) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-secondary-foreground\\/25{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/25{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.border-transparent{border-color:#0000}.bg-background,.bg-background\\/70{background-color:var(--background)}@supports (color:color-mix(in lab,red,red)){.bg-background\\/70{background-color:color-mix(in oklab,var(--background) 70%,transparent)}}.bg-card{background-color:var(--card)}.bg-muted\\/70{background-color:var(--muted)}@supports (color:color-mix(in lab,red,red)){.bg-muted\\/70{background-color:color-mix(in oklab,var(--muted) 70%,transparent)}}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-primary\\/60{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/60{background-color:color-mix(in oklab,var(--primary) 60%,transparent)}}.bg-ring\\/45{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.bg-ring\\/45{background-color:color-mix(in oklab,var(--ring) 45%,transparent)}}.bg-secondary{background-color:var(--secondary)}.bg-secondary-foreground\\/5{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/5{background-color:color-mix(in oklab,var(--secondary-foreground) 5%,transparent)}}.bg-secondary-foreground\\/10{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-secondary-foreground\\/10{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/40{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/40{background-color:color-mix(in oklab,var(--secondary) 40%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_8\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 8%,transparent),transparent 60%)}}.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,var(--primary),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_85\\%_5\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 85% 5%,color-mix(in srgb,var(--primary) 20%,transparent),transparent 55%)}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--primary),transparent 55%),linear-gradient(145deg,transparent 45%,var(--muted))}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_38\\%\\,transparent\\)\\,transparent_55\\%\\)\\,linear-gradient\\(145deg\\,transparent_45\\%\\,color-mix\\(in_srgb\\,var\\(--muted\\)_40\\%\\,transparent\\)\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--primary) 38%,transparent),transparent 55%),linear-gradient(145deg,transparent 45%,color-mix(in srgb,var(--muted) 40%,transparent))}}.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,var(--ring),transparent 65%),radial-gradient(ellipse at 0% 100%,var(--primary),transparent 60%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_100\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_65\\%\\)\\,radial-gradient\\(ellipse_at_0\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_9\\%\\,transparent\\)\\,transparent_60\\%\\)\\]{background-image:radial-gradient(ellipse at 100% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 65%),radial-gradient(ellipse at 0% 100%,color-mix(in srgb,var(--primary) 9%,transparent),transparent 60%)}}.from-primary{--tw-gradient-from:var(--primary);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-primary\\/20{--tw-gradient-from:var(--primary)}@supports (color:color-mix(in lab,red,red)){.from-primary\\/20{--tw-gradient-from:color-mix(in oklab, var(--primary) 20%, transparent)}}.from-primary\\/20{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-primary\\/5{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/5{--tw-gradient-to:color-mix(in oklab, var(--primary) 5%, transparent)}}.to-primary\\/5{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-primary\\/80{--tw-gradient-to:var(--primary)}@supports (color:color-mix(in lab,red,red)){.to-primary\\/80{--tw-gradient-to:color-mix(in oklab, var(--primary) 80%, transparent)}}.to-primary\\/80{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.p-0{padding:0}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-lg{padding-block:var(--ds-space-lg)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-lg{padding-top:var(--ds-space-lg)}.pt-ds-md{padding-top:var(--ds-space-md)}.pb-0{padding-bottom:0}.pb-ds-md{padding-bottom:var(--ds-space-md)}.pl-ds-md{padding-left:var(--ds-space-md)}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.text-caption{font-size:.8125rem;line-height:var(--tw-leading,1.5);letter-spacing:var(--tw-tracking,.01em)}.text-\\[length\\:calc\\(var\\(--text-heading\\)\\*0\\.75\\)\\]{font-size:calc(var(--text-heading) * .75)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-balance{text-wrap:balance}.whitespace-normal{white-space:normal}.text-card-foreground{color:var(--card-foreground)}.text-foreground{color:var(--foreground)}.text-muted-foreground{color:var(--muted-foreground)}.text-primary{color:var(--primary)}.text-primary-foreground{color:var(--primary-foreground)}.text-ring{color:var(--ring)}.text-secondary-foreground,.text-secondary-foreground\\/50{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/50{color:color-mix(in oklab,var(--secondary-foreground) 50%,transparent)}}.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/60{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/60{color:color-mix(in oklab,var(--secondary-foreground) 60%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.text-secondary-foreground\\/85{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/85{color:color-mix(in oklab,var(--secondary-foreground) 85%,transparent)}}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) calc(-1 * var(--ds-space-md)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 24%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_calc\\(-1\\*var\\(--ds-space-md\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_24\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-md) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 14%,transparent))}}.shadow-\\[0_var\\(--ds-space-md\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_14\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 15%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_15\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 18%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_18\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_var\\(--card\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.outline-offset-4{outline-offset:4px}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-45){rotate:45deg}:is(:where(.group):is([open],:popover-open,:open) .group-open\\:rotate-180){rotate:180deg}@media(hover:hover){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group):hover .group-hover\\:border-primary\\/75){border-color:color-mix(in oklab,var(--primary) 75%,transparent)}}:is(:where(.group):hover .group-hover\\:bg-primary){background-color:var(--primary)}:is(:where(.group):hover .group-hover\\:text-primary-foreground){color:var(--primary-foreground)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}.focus-within\\:border-primary\\/40:focus-within{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-primary\\/40:focus-within{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.focus-within\\:border-ring\\/35:focus-within{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:border-ring\\/35:focus-within{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:rotate-0:hover{rotate:0deg}.hover\\:transform-none:hover{transform:none}.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/35:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/35:hover{border-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.hover\\:border-ring\\/45:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/45:hover{border-color:color-mix(in oklab,var(--ring) 45%,transparent)}}.hover\\:border-ring\\/50:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/50:hover{border-color:color-mix(in oklab,var(--ring) 50%,transparent)}}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-primary:hover,.hover\\:bg-primary\\/5:hover{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-primary\\/5:hover{background-color:color-mix(in oklab,var(--primary) 5%,transparent)}}.hover\\:bg-ring\\/5:hover{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-ring\\/5:hover{background-color:color-mix(in oklab,var(--ring) 5%,transparent)}}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--card) 75%,transparent)), 0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--card\\)_75\\%\\,transparent\\)\\,0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--primary) 12%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 32%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--primary\\)_12\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_32\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--card)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_var\\(--card\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:border-success[aria-pressed=true]{border-color:var(--success)}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-secondary[aria-pressed=true]{background-color:var(--secondary)}.aria-pressed\\:bg-success[aria-pressed=true]{background-color:var(--success)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:text-secondary-foreground[aria-pressed=true]{color:var(--secondary-foreground)}.aria-pressed\\:text-success-foreground[aria-pressed=true]{color:var(--success-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.aria-selected\\:bg-primary[aria-selected=true]{background-color:var(--primary)}.aria-selected\\:text-primary-foreground[aria-selected=true]{color:var(--primary-foreground)}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:no-preference){.motion-safe\\:transition-\\[box-shadow\\,border-color\\,translate\\]{transition-property:box-shadow,border-color,translate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.motion-safe\\:duration-500{--tw-duration:.5s;transition-duration:.5s}}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:absolute{position:absolute}.sm\\:-right-px{right:-1px}.sm\\:bottom-ds-xl{bottom:var(--ds-space-xl)}.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mt-ds-xl{margin-top:var(--ds-space-xl)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:flex{display:flex}.sm\\:grid{display:grid}.sm\\:inline-flex{display:inline-flex}.sm\\:h-32{height:calc(var(--spacing) * 32)}.sm\\:w-auto{width:auto}.sm\\:flex-none{flex:none}.sm\\:-rotate-1{rotate:-1deg}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:gap-0{gap:0}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:gap-x-ds-lg{column-gap:var(--ds-space-lg)}.sm\\:overflow-visible{overflow:visible}.sm\\:rounded-full{border-radius:9999px}.sm\\:rounded-r-none{border-top-right-radius:0;border-bottom-right-radius:0}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:p-ds-md{padding:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:pl-ds-lg{padding-left:var(--ds-space-lg)}.sm\\:text-heading{font-size:2.75rem;line-height:var(--tw-leading,1.12);letter-spacing:var(--tw-tracking,-.035em)}.sm\\:text-label{font-size:.875rem;line-height:var(--tw-leading,1.4);letter-spacing:var(--tw-tracking,.01em)}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:text-wrap{text-wrap:wrap}.sm\\:whitespace-nowrap{white-space:nowrap}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-xl{padding:var(--ds-space-xl)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}}@media(min-width:80rem){.xl\\:max-w-none{max-width:none}.xl\\:p-ds-lg{padding:var(--ds-space-lg)}}.\\[\\&\\:\\:-webkit-details-marker\\]\\:hidden::-webkit-details-marker{display:none}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}', S1 = "@media(prefers-reduced-motion:no-preference){.records-care-action{transition:background-color .22s ease,border-color .22s ease,color .22s ease,box-shadow .32s ease,transform .22s ease}.records-care-action-arrow{transition:translate .32s cubic-bezier(.16,1,.3,1)}}@media(hover:hover)and (pointer:fine)and (prefers-reduced-motion:no-preference){.records-care-card:hover{translate:0 calc(-1 * var(--ds-space-xs))}.records-care-light{transition:opacity .6s ease,translate .7s cubic-bezier(.16,1,.3,1)}.records-care-card:hover>.records-care-light{opacity:1;translate:calc(-1 * var(--ds-space-sm)) var(--ds-space-xs)}.records-care-action:hover .records-care-action-arrow,.records-care-action:focus-visible .records-care-action-arrow{translate:var(--ds-space-xs) calc(-1 * var(--ds-space-xs))}}", im = k1 + `
` + S1, C1 = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", Pl = () => {
  location.href = C1 + "/chronic-pain-diary";
}, T1 = [
  { selector: ".hb-card-mint", id: "wn-condition-card", css: _1, full: !0, render: () => /* @__PURE__ */ y.jsx(g1, { onPreview: Pl }) },
  { selector: ".hb-card-lilac", id: "wn-records-card", css: im, render: () => /* @__PURE__ */ y.jsx(w1, { onPreview: Pl }) },
  { selector: ".hb-card-peach", id: "wn-care-card", css: im, render: () => /* @__PURE__ */ y.jsx(b1, { onPreview: Pl }) }
];
function E1(r) {
  const n = document.querySelector(`#homebeta #hb-features ${r.selector}`);
  if (!n || document.getElementById(r.id)) return;
  const a = document.createElement("div");
  a.id = r.id, a.className = "wn-react-card", a.style.minWidth = "0", r.full && (a.style.gridColumn = "1 / -1"), n.before(a), n.style.display = "none", n.setAttribute("data-wn-replaced", "1");
  const i = a.attachShadow({ mode: "open" }), d = document.createElement("style");
  d.textContent = r.css + `
.wn-cc-root{height:100%;color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}
.wn-cc-root>*{height:100%;}`;
  const p = document.createElement("div");
  p.className = "wn-cc-root", i.append(d, p), ry.createRoot(p).render(r.render());
}
const Zh = () => T1.forEach(E1);
new MutationObserver(Zh).observe(document.documentElement, { childList: !0, subtree: !0 });
Zh();
