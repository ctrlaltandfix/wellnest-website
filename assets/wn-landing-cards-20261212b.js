var cl = { exports: {} }, pi = {}, dl = { exports: {} }, ge = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nf;
function iv() {
  if (Nf) return ge;
  Nf = 1;
  var n = Symbol.for("react.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), w = Symbol.iterator;
  function x(C) {
    return C === null || typeof C != "object" ? null : (C = w && C[w] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var T = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, j = Object.assign, A = {};
  function R(C, V, W) {
    this.props = C, this.context = V, this.refs = A, this.updater = W || T;
  }
  R.prototype.isReactComponent = {}, R.prototype.setState = function(C, V) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, V, "setState");
  }, R.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function L() {
  }
  L.prototype = R.prototype;
  function O(C, V, W) {
    this.props = C, this.context = V, this.refs = A, this.updater = W || T;
  }
  var B = O.prototype = new L();
  B.constructor = O, j(B, R.prototype), B.isPureReactComponent = !0;
  var $ = Array.isArray, ee = Object.prototype.hasOwnProperty, se = { current: null }, re = { key: !0, ref: !0, __self: !0, __source: !0 };
  function D(C, V, W) {
    var Y, ie = {}, oe = null, he = null;
    if (V != null) for (Y in V.ref !== void 0 && (he = V.ref), V.key !== void 0 && (oe = "" + V.key), V) ee.call(V, Y) && !re.hasOwnProperty(Y) && (ie[Y] = V[Y]);
    var ve = arguments.length - 2;
    if (ve === 1) ie.children = W;
    else if (1 < ve) {
      for (var be = Array(ve), et = 0; et < ve; et++) be[et] = arguments[et + 2];
      ie.children = be;
    }
    if (C && C.defaultProps) for (Y in ve = C.defaultProps, ve) ie[Y] === void 0 && (ie[Y] = ve[Y]);
    return { $$typeof: n, type: C, key: oe, ref: he, props: ie, _owner: se.current };
  }
  function K(C, V) {
    return { $$typeof: n, type: C.type, key: V, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function I(C) {
    return typeof C == "object" && C !== null && C.$$typeof === n;
  }
  function me(C) {
    var V = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(W) {
      return V[W];
    });
  }
  var ue = /\/+/g;
  function pe(C, V) {
    return typeof C == "object" && C !== null && C.key != null ? me("" + C.key) : V.toString(36);
  }
  function de(C, V, W, Y, ie) {
    var oe = typeof C;
    (oe === "undefined" || oe === "boolean") && (C = null);
    var he = !1;
    if (C === null) he = !0;
    else switch (oe) {
      case "string":
      case "number":
        he = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case n:
          case r:
            he = !0;
        }
    }
    if (he) return he = C, ie = ie(he), C = Y === "" ? "." + pe(he, 0) : Y, $(ie) ? (W = "", C != null && (W = C.replace(ue, "$&/") + "/"), de(ie, V, W, "", function(et) {
      return et;
    })) : ie != null && (I(ie) && (ie = K(ie, W + (!ie.key || he && he.key === ie.key ? "" : ("" + ie.key).replace(ue, "$&/") + "/") + C)), V.push(ie)), 1;
    if (he = 0, Y = Y === "" ? "." : Y + ":", $(C)) for (var ve = 0; ve < C.length; ve++) {
      oe = C[ve];
      var be = Y + pe(oe, ve);
      he += de(oe, V, W, be, ie);
    }
    else if (be = x(C), typeof be == "function") for (C = be.call(C), ve = 0; !(oe = C.next()).done; ) oe = oe.value, be = Y + pe(oe, ve++), he += de(oe, V, W, be, ie);
    else if (oe === "object") throw V = String(C), Error("Objects are not valid as a React child (found: " + (V === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : V) + "). If you meant to render a collection of children, use an array instead.");
    return he;
  }
  function fe(C, V, W) {
    if (C == null) return C;
    var Y = [], ie = 0;
    return de(C, Y, "", "", function(oe) {
      return V.call(W, oe, ie++);
    }), Y;
  }
  function ye(C) {
    if (C._status === -1) {
      var V = C._result;
      V = V(), V.then(function(W) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = W);
      }, function(W) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = W);
      }), C._status === -1 && (C._status = 0, C._result = V);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var ke = { current: null }, U = { transition: null }, Q = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: U, ReactCurrentOwner: se };
  function G() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ge.Children = { map: fe, forEach: function(C, V, W) {
    fe(C, function() {
      V.apply(this, arguments);
    }, W);
  }, count: function(C) {
    var V = 0;
    return fe(C, function() {
      V++;
    }), V;
  }, toArray: function(C) {
    return fe(C, function(V) {
      return V;
    }) || [];
  }, only: function(C) {
    if (!I(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, ge.Component = R, ge.Fragment = o, ge.Profiler = u, ge.PureComponent = O, ge.StrictMode = a, ge.Suspense = g, ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Q, ge.act = G, ge.cloneElement = function(C, V, W) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var Y = j({}, C.props), ie = C.key, oe = C.ref, he = C._owner;
    if (V != null) {
      if (V.ref !== void 0 && (oe = V.ref, he = se.current), V.key !== void 0 && (ie = "" + V.key), C.type && C.type.defaultProps) var ve = C.type.defaultProps;
      for (be in V) ee.call(V, be) && !re.hasOwnProperty(be) && (Y[be] = V[be] === void 0 && ve !== void 0 ? ve[be] : V[be]);
    }
    var be = arguments.length - 2;
    if (be === 1) Y.children = W;
    else if (1 < be) {
      ve = Array(be);
      for (var et = 0; et < be; et++) ve[et] = arguments[et + 2];
      Y.children = ve;
    }
    return { $$typeof: n, type: C.type, key: ie, ref: oe, props: Y, _owner: he };
  }, ge.createContext = function(C) {
    return C = { $$typeof: d, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: f, _context: C }, C.Consumer = C;
  }, ge.createElement = D, ge.createFactory = function(C) {
    var V = D.bind(null, C);
    return V.type = C, V;
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(C) {
    return { $$typeof: p, render: C };
  }, ge.isValidElement = I, ge.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: ye };
  }, ge.memo = function(C, V) {
    return { $$typeof: y, type: C, compare: V === void 0 ? null : V };
  }, ge.startTransition = function(C) {
    var V = U.transition;
    U.transition = {};
    try {
      C();
    } finally {
      U.transition = V;
    }
  }, ge.unstable_act = G, ge.useCallback = function(C, V) {
    return ke.current.useCallback(C, V);
  }, ge.useContext = function(C) {
    return ke.current.useContext(C);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(C) {
    return ke.current.useDeferredValue(C);
  }, ge.useEffect = function(C, V) {
    return ke.current.useEffect(C, V);
  }, ge.useId = function() {
    return ke.current.useId();
  }, ge.useImperativeHandle = function(C, V, W) {
    return ke.current.useImperativeHandle(C, V, W);
  }, ge.useInsertionEffect = function(C, V) {
    return ke.current.useInsertionEffect(C, V);
  }, ge.useLayoutEffect = function(C, V) {
    return ke.current.useLayoutEffect(C, V);
  }, ge.useMemo = function(C, V) {
    return ke.current.useMemo(C, V);
  }, ge.useReducer = function(C, V, W) {
    return ke.current.useReducer(C, V, W);
  }, ge.useRef = function(C) {
    return ke.current.useRef(C);
  }, ge.useState = function(C) {
    return ke.current.useState(C);
  }, ge.useSyncExternalStore = function(C, V, W) {
    return ke.current.useSyncExternalStore(C, V, W);
  }, ge.useTransition = function() {
    return ke.current.useTransition();
  }, ge.version = "18.3.1", ge;
}
var _f;
function su() {
  return _f || (_f = 1, dl.exports = iv()), dl.exports;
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
var If;
function ov() {
  if (If) return pi;
  If = 1;
  var n = su(), r = Symbol.for("react.element"), o = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, u = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function d(p, g, y) {
    var v, w = {}, x = null, T = null;
    y !== void 0 && (x = "" + y), g.key !== void 0 && (x = "" + g.key), g.ref !== void 0 && (T = g.ref);
    for (v in g) a.call(g, v) && !f.hasOwnProperty(v) && (w[v] = g[v]);
    if (p && p.defaultProps) for (v in g = p.defaultProps, g) w[v] === void 0 && (w[v] = g[v]);
    return { $$typeof: r, type: p, key: x, ref: T, props: w, _owner: u.current };
  }
  return pi.Fragment = o, pi.jsx = d, pi.jsxs = d, pi;
}
var Ff;
function sv() {
  return Ff || (Ff = 1, cl.exports = ov()), cl.exports;
}
var m = sv(), Bo = {}, fl = { exports: {} }, ct = {}, pl = { exports: {} }, hl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Of;
function av() {
  return Of || (Of = 1, (function(n) {
    function r(U, Q) {
      var G = U.length;
      U.push(Q);
      e: for (; 0 < G; ) {
        var C = G - 1 >>> 1, V = U[C];
        if (0 < u(V, Q)) U[C] = Q, U[G] = V, G = C;
        else break e;
      }
    }
    function o(U) {
      return U.length === 0 ? null : U[0];
    }
    function a(U) {
      if (U.length === 0) return null;
      var Q = U[0], G = U.pop();
      if (G !== Q) {
        U[0] = G;
        e: for (var C = 0, V = U.length, W = V >>> 1; C < W; ) {
          var Y = 2 * (C + 1) - 1, ie = U[Y], oe = Y + 1, he = U[oe];
          if (0 > u(ie, G)) oe < V && 0 > u(he, ie) ? (U[C] = he, U[oe] = G, C = oe) : (U[C] = ie, U[Y] = G, C = Y);
          else if (oe < V && 0 > u(he, G)) U[C] = he, U[oe] = G, C = oe;
          else break e;
        }
      }
      return Q;
    }
    function u(U, Q) {
      var G = U.sortIndex - Q.sortIndex;
      return G !== 0 ? G : U.id - Q.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, p = d.now();
      n.unstable_now = function() {
        return d.now() - p;
      };
    }
    var g = [], y = [], v = 1, w = null, x = 3, T = !1, j = !1, A = !1, R = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, O = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function B(U) {
      for (var Q = o(y); Q !== null; ) {
        if (Q.callback === null) a(y);
        else if (Q.startTime <= U) a(y), Q.sortIndex = Q.expirationTime, r(g, Q);
        else break;
        Q = o(y);
      }
    }
    function $(U) {
      if (A = !1, B(U), !j) if (o(g) !== null) j = !0, ye(ee);
      else {
        var Q = o(y);
        Q !== null && ke($, Q.startTime - U);
      }
    }
    function ee(U, Q) {
      j = !1, A && (A = !1, L(D), D = -1), T = !0;
      var G = x;
      try {
        for (B(Q), w = o(g); w !== null && (!(w.expirationTime > Q) || U && !me()); ) {
          var C = w.callback;
          if (typeof C == "function") {
            w.callback = null, x = w.priorityLevel;
            var V = C(w.expirationTime <= Q);
            Q = n.unstable_now(), typeof V == "function" ? w.callback = V : w === o(g) && a(g), B(Q);
          } else a(g);
          w = o(g);
        }
        if (w !== null) var W = !0;
        else {
          var Y = o(y);
          Y !== null && ke($, Y.startTime - Q), W = !1;
        }
        return W;
      } finally {
        w = null, x = G, T = !1;
      }
    }
    var se = !1, re = null, D = -1, K = 5, I = -1;
    function me() {
      return !(n.unstable_now() - I < K);
    }
    function ue() {
      if (re !== null) {
        var U = n.unstable_now();
        I = U;
        var Q = !0;
        try {
          Q = re(!0, U);
        } finally {
          Q ? pe() : (se = !1, re = null);
        }
      } else se = !1;
    }
    var pe;
    if (typeof O == "function") pe = function() {
      O(ue);
    };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), fe = de.port2;
      de.port1.onmessage = ue, pe = function() {
        fe.postMessage(null);
      };
    } else pe = function() {
      R(ue, 0);
    };
    function ye(U) {
      re = U, se || (se = !0, pe());
    }
    function ke(U, Q) {
      D = R(function() {
        U(n.unstable_now());
      }, Q);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, n.unstable_continueExecution = function() {
      j || T || (j = !0, ye(ee));
    }, n.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < U ? Math.floor(1e3 / U) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, n.unstable_getFirstCallbackNode = function() {
      return o(g);
    }, n.unstable_next = function(U) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = x;
      }
      var G = x;
      x = Q;
      try {
        return U();
      } finally {
        x = G;
      }
    }, n.unstable_pauseExecution = function() {
    }, n.unstable_requestPaint = function() {
    }, n.unstable_runWithPriority = function(U, Q) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var G = x;
      x = U;
      try {
        return Q();
      } finally {
        x = G;
      }
    }, n.unstable_scheduleCallback = function(U, Q, G) {
      var C = n.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? C + G : C) : G = C, U) {
        case 1:
          var V = -1;
          break;
        case 2:
          V = 250;
          break;
        case 5:
          V = 1073741823;
          break;
        case 4:
          V = 1e4;
          break;
        default:
          V = 5e3;
      }
      return V = G + V, U = { id: v++, callback: Q, priorityLevel: U, startTime: G, expirationTime: V, sortIndex: -1 }, G > C ? (U.sortIndex = G, r(y, U), o(g) === null && U === o(y) && (A ? (L(D), D = -1) : A = !0, ke($, G - C))) : (U.sortIndex = V, r(g, U), j || T || (j = !0, ye(ee))), U;
    }, n.unstable_shouldYield = me, n.unstable_wrapCallback = function(U) {
      var Q = x;
      return function() {
        var G = x;
        x = Q;
        try {
          return U.apply(this, arguments);
        } finally {
          x = G;
        }
      };
    };
  })(hl)), hl;
}
var Bf;
function lv() {
  return Bf || (Bf = 1, pl.exports = av()), pl.exports;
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
var $f;
function uv() {
  if ($f) return ct;
  $f = 1;
  var n = su(), r = lv();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, i = 1; i < arguments.length; i++) t += "&args[]=" + encodeURIComponent(arguments[i]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var a = /* @__PURE__ */ new Set(), u = {};
  function f(e, t) {
    d(e, t), d(e + "Capture", t);
  }
  function d(e, t) {
    for (u[e] = t, e = 0; e < t.length; e++) a.add(t[e]);
  }
  var p = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, w = {};
  function x(e) {
    return g.call(w, e) ? !0 : g.call(v, e) ? !1 : y.test(e) ? w[e] = !0 : (v[e] = !0, !1);
  }
  function T(e, t, i, s) {
    if (i !== null && i.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return s ? !1 : i !== null ? !i.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function j(e, t, i, s) {
    if (t === null || typeof t > "u" || T(e, t, i, s)) return !0;
    if (s) return !1;
    if (i !== null) switch (i.type) {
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
  function A(e, t, i, s, l, c, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = i, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = h;
  }
  var R = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    R[e] = new A(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    R[t] = new A(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    R[e] = new A(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    R[e] = new A(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    R[e] = new A(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    R[e] = new A(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    R[e] = new A(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    R[e] = new A(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    R[e] = new A(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var L = /[\-:]([a-z])/g;
  function O(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      L,
      O
    );
    R[t] = new A(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(L, O);
    R[t] = new A(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(L, O);
    R[t] = new A(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    R[e] = new A(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), R.xlinkHref = new A("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    R[e] = new A(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function B(e, t, i, s) {
    var l = R.hasOwnProperty(t) ? R[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (j(t, i, l, s) && (i = null), s || l === null ? x(t) && (i === null ? e.removeAttribute(t) : e.setAttribute(t, "" + i)) : l.mustUseProperty ? e[l.propertyName] = i === null ? l.type === 3 ? !1 : "" : i : (t = l.attributeName, s = l.attributeNamespace, i === null ? e.removeAttribute(t) : (l = l.type, i = l === 3 || l === 4 && i === !0 ? "" : "" + i, s ? e.setAttributeNS(s, t, i) : e.setAttribute(t, i))));
  }
  var $ = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ee = Symbol.for("react.element"), se = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), D = Symbol.for("react.strict_mode"), K = Symbol.for("react.profiler"), I = Symbol.for("react.provider"), me = Symbol.for("react.context"), ue = Symbol.for("react.forward_ref"), pe = Symbol.for("react.suspense"), de = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), ye = Symbol.for("react.lazy"), ke = Symbol.for("react.offscreen"), U = Symbol.iterator;
  function Q(e) {
    return e === null || typeof e != "object" ? null : (e = U && e[U] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var G = Object.assign, C;
  function V(e) {
    if (C === void 0) try {
      throw Error();
    } catch (i) {
      var t = i.stack.trim().match(/\n( *(at )?)/);
      C = t && t[1] || "";
    }
    return `
` + C + e;
  }
  var W = !1;
  function Y(e, t) {
    if (!e || W) return "";
    W = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (M) {
          var s = M;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (M) {
          s = M;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (M) {
          s = M;
        }
        e();
      }
    } catch (M) {
      if (M && s && typeof M.stack == "string") {
        for (var l = M.stack.split(`
`), c = s.stack.split(`
`), h = l.length - 1, b = c.length - 1; 1 <= h && 0 <= b && l[h] !== c[b]; ) b--;
        for (; 1 <= h && 0 <= b; h--, b--) if (l[h] !== c[b]) {
          if (h !== 1 || b !== 1)
            do
              if (h--, b--, 0 > b || l[h] !== c[b]) {
                var k = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
              }
            while (1 <= h && 0 <= b);
          break;
        }
      }
    } finally {
      W = !1, Error.prepareStackTrace = i;
    }
    return (e = e ? e.displayName || e.name : "") ? V(e) : "";
  }
  function ie(e) {
    switch (e.tag) {
      case 5:
        return V(e.type);
      case 16:
        return V("Lazy");
      case 13:
        return V("Suspense");
      case 19:
        return V("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = Y(e.type, !1), e;
      case 11:
        return e = Y(e.type.render, !1), e;
      case 1:
        return e = Y(e.type, !0), e;
      default:
        return "";
    }
  }
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case se:
        return "Portal";
      case K:
        return "Profiler";
      case D:
        return "StrictMode";
      case pe:
        return "Suspense";
      case de:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case me:
        return (e.displayName || "Context") + ".Consumer";
      case I:
        return (e._context.displayName || "Context") + ".Provider";
      case ue:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case fe:
        return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
      case ye:
        t = e._payload, e = e._init;
        try {
          return oe(e(t));
        } catch {
        }
    }
    return null;
  }
  function he(e) {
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
        return oe(t);
      case 8:
        return t === D ? "StrictMode" : "Mode";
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
  function ve(e) {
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
  function be(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function et(e) {
    var t = be(e) ? "checked" : "value", i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var l = i.get, c = i.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(h) {
        s = "" + h, c.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: i.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(h) {
        s = "" + h;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ri(e) {
    e._valueTracker || (e._valueTracker = et(e));
  }
  function Bu(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), s = "";
    return e && (s = be(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== i ? (t.setValue(e), !0) : !1;
  }
  function Ai(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ys(e, t) {
    var i = t.checked;
    return G({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: i ?? e._wrapperState.initialChecked });
  }
  function $u(e, t) {
    var i = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    i = ve(t.value != null ? t.value : i), e._wrapperState = { initialChecked: s, initialValue: i, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Uu(e, t) {
    t = t.checked, t != null && B(e, "checked", t, !1);
  }
  function vs(e, t) {
    Uu(e, t);
    var i = ve(t.value), s = t.type;
    if (i != null) s === "number" ? (i === 0 && e.value === "" || e.value != i) && (e.value = "" + i) : e.value !== "" + i && (e.value = "" + i);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? xs(e, t.type, i) : t.hasOwnProperty("defaultValue") && xs(e, t.type, ve(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Wu(e, t, i) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, i || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = e.name, i !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, i !== "" && (e.name = i);
  }
  function xs(e, t, i) {
    (t !== "number" || Ai(e.ownerDocument) !== e) && (i == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + i && (e.defaultValue = "" + i));
  }
  var jr = Array.isArray;
  function Gn(e, t, i, s) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < i.length; l++) t["$" + i[l]] = !0;
      for (i = 0; i < e.length; i++) l = t.hasOwnProperty("$" + e[i].value), e[i].selected !== l && (e[i].selected = l), l && s && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + ve(i), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === i) {
          e[l].selected = !0, s && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ws(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return G({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Hu(e, t) {
    var i = t.value;
    if (i == null) {
      if (i = t.children, t = t.defaultValue, i != null) {
        if (t != null) throw Error(o(92));
        if (jr(i)) {
          if (1 < i.length) throw Error(o(93));
          i = i[0];
        }
        t = i;
      }
      t == null && (t = ""), i = t;
    }
    e._wrapperState = { initialValue: ve(i) };
  }
  function Ku(e, t) {
    var i = ve(t.value), s = ve(t.defaultValue);
    i != null && (i = "" + i, i !== e.value && (e.value = i), t.defaultValue == null && e.defaultValue !== i && (e.defaultValue = i)), s != null && (e.defaultValue = "" + s);
  }
  function Gu(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Yu(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function bs(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Yu(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var zi, qu = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, i, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, i, s, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (zi = zi || document.createElement("div"), zi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = zi.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Mr(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Rr = {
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
  }, lg = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Rr).forEach(function(e) {
    lg.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Rr[t] = Rr[e];
    });
  });
  function Xu(e, t, i) {
    return t == null || typeof t == "boolean" || t === "" ? "" : i || typeof t != "number" || t === 0 || Rr.hasOwnProperty(e) && Rr[e] ? ("" + t).trim() : t + "px";
  }
  function Qu(e, t) {
    e = e.style;
    for (var i in t) if (t.hasOwnProperty(i)) {
      var s = i.indexOf("--") === 0, l = Xu(i, t[i], s);
      i === "float" && (i = "cssFloat"), s ? e.setProperty(i, l) : e[i] = l;
    }
  }
  var ug = G({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ks(e, t) {
    if (t) {
      if (ug[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function Ss(e, t) {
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
  var Cs = null;
  function Ts(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Es = null, Yn = null, qn = null;
  function Zu(e) {
    if (e = Zr(e)) {
      if (typeof Es != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = to(t), Es(e.stateNode, e.type, t));
    }
  }
  function Ju(e) {
    Yn ? qn ? qn.push(e) : qn = [e] : Yn = e;
  }
  function ec() {
    if (Yn) {
      var e = Yn, t = qn;
      if (qn = Yn = null, Zu(e), t) for (e = 0; e < t.length; e++) Zu(t[e]);
    }
  }
  function tc(e, t) {
    return e(t);
  }
  function nc() {
  }
  var Ps = !1;
  function rc(e, t, i) {
    if (Ps) return e(t, i);
    Ps = !0;
    try {
      return tc(e, t, i);
    } finally {
      Ps = !1, (Yn !== null || qn !== null) && (nc(), ec());
    }
  }
  function Ar(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var s = to(i);
    if (s === null) return null;
    i = s[t];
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
    if (i && typeof i != "function") throw Error(o(231, t, typeof i));
    return i;
  }
  var js = !1;
  if (p) try {
    var zr = {};
    Object.defineProperty(zr, "passive", { get: function() {
      js = !0;
    } }), window.addEventListener("test", zr, zr), window.removeEventListener("test", zr, zr);
  } catch {
    js = !1;
  }
  function cg(e, t, i, s, l, c, h, b, k) {
    var M = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(i, M);
    } catch (_) {
      this.onError(_);
    }
  }
  var Lr = !1, Li = null, Di = !1, Ms = null, dg = { onError: function(e) {
    Lr = !0, Li = e;
  } };
  function fg(e, t, i, s, l, c, h, b, k) {
    Lr = !1, Li = null, cg.apply(dg, arguments);
  }
  function pg(e, t, i, s, l, c, h, b, k) {
    if (fg.apply(this, arguments), Lr) {
      if (Lr) {
        var M = Li;
        Lr = !1, Li = null;
      } else throw Error(o(198));
      Di || (Di = !0, Ms = M);
    }
  }
  function Pn(e) {
    var t = e, i = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (i = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? i : null;
  }
  function ic(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function oc(e) {
    if (Pn(e) !== e) throw Error(o(188));
  }
  function hg(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Pn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var i = e, s = t; ; ) {
      var l = i.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (s = l.return, s !== null) {
          i = s;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === i) return oc(l), e;
          if (c === s) return oc(l), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (i.return !== s.return) i = l, s = c;
      else {
        for (var h = !1, b = l.child; b; ) {
          if (b === i) {
            h = !0, i = l, s = c;
            break;
          }
          if (b === s) {
            h = !0, s = l, i = c;
            break;
          }
          b = b.sibling;
        }
        if (!h) {
          for (b = c.child; b; ) {
            if (b === i) {
              h = !0, i = c, s = l;
              break;
            }
            if (b === s) {
              h = !0, s = c, i = l;
              break;
            }
            b = b.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (i.alternate !== s) throw Error(o(190));
    }
    if (i.tag !== 3) throw Error(o(188));
    return i.stateNode.current === i ? e : t;
  }
  function sc(e) {
    return e = hg(e), e !== null ? ac(e) : null;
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
  var lc = r.unstable_scheduleCallback, uc = r.unstable_cancelCallback, mg = r.unstable_shouldYield, gg = r.unstable_requestPaint, Ve = r.unstable_now, yg = r.unstable_getCurrentPriorityLevel, Rs = r.unstable_ImmediatePriority, cc = r.unstable_UserBlockingPriority, Vi = r.unstable_NormalPriority, vg = r.unstable_LowPriority, dc = r.unstable_IdlePriority, Ni = null, Nt = null;
  function xg(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(Ni, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ct = Math.clz32 ? Math.clz32 : kg, wg = Math.log, bg = Math.LN2;
  function kg(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (wg(e) / bg | 0) | 0;
  }
  var _i = 64, Ii = 4194304;
  function Dr(e) {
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
  function Fi(e, t) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var s = 0, l = e.suspendedLanes, c = e.pingedLanes, h = i & 268435455;
    if (h !== 0) {
      var b = h & ~l;
      b !== 0 ? s = Dr(b) : (c &= h, c !== 0 && (s = Dr(c)));
    } else h = i & ~l, h !== 0 ? s = Dr(h) : c !== 0 && (s = Dr(c));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= i & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) i = 31 - Ct(t), l = 1 << i, s |= e[i], t &= ~l;
    return s;
  }
  function Sg(e, t) {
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
  function Cg(e, t) {
    for (var i = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var h = 31 - Ct(c), b = 1 << h, k = l[h];
      k === -1 ? ((b & i) === 0 || (b & s) !== 0) && (l[h] = Sg(b, t)) : k <= t && (e.expiredLanes |= b), c &= ~b;
    }
  }
  function As(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function fc() {
    var e = _i;
    return _i <<= 1, (_i & 4194240) === 0 && (_i = 64), e;
  }
  function zs(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function Vr(e, t, i) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ct(t), e[t] = i;
  }
  function Tg(e, t) {
    var i = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < i; ) {
      var l = 31 - Ct(i), c = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, i &= ~c;
    }
  }
  function Ls(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var s = 31 - Ct(i), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), i &= ~l;
    }
  }
  var Se = 0;
  function pc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var hc, Ds, mc, gc, yc, Vs = !1, Oi = [], tn = null, nn = null, rn = null, Nr = /* @__PURE__ */ new Map(), _r = /* @__PURE__ */ new Map(), on = [], Eg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function vc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        tn = null;
        break;
      case "dragenter":
      case "dragleave":
        nn = null;
        break;
      case "mouseover":
      case "mouseout":
        rn = null;
        break;
      case "pointerover":
      case "pointerout":
        Nr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _r.delete(t.pointerId);
    }
  }
  function Ir(e, t, i, s, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: i, eventSystemFlags: s, nativeEvent: c, targetContainers: [l] }, t !== null && (t = Zr(t), t !== null && Ds(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Pg(e, t, i, s, l) {
    switch (t) {
      case "focusin":
        return tn = Ir(tn, e, t, i, s, l), !0;
      case "dragenter":
        return nn = Ir(nn, e, t, i, s, l), !0;
      case "mouseover":
        return rn = Ir(rn, e, t, i, s, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return Nr.set(c, Ir(Nr.get(c) || null, e, t, i, s, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, _r.set(c, Ir(_r.get(c) || null, e, t, i, s, l)), !0;
    }
    return !1;
  }
  function xc(e) {
    var t = jn(e.target);
    if (t !== null) {
      var i = Pn(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = ic(i), t !== null) {
            e.blockedOn = t, yc(e.priority, function() {
              mc(i);
            });
            return;
          }
        } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Bi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = _s(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var s = new i.constructor(i.type, i);
        Cs = s, i.target.dispatchEvent(s), Cs = null;
      } else return t = Zr(i), t !== null && Ds(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function wc(e, t, i) {
    Bi(e) && i.delete(t);
  }
  function jg() {
    Vs = !1, tn !== null && Bi(tn) && (tn = null), nn !== null && Bi(nn) && (nn = null), rn !== null && Bi(rn) && (rn = null), Nr.forEach(wc), _r.forEach(wc);
  }
  function Fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Vs || (Vs = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, jg)));
  }
  function Or(e) {
    function t(l) {
      return Fr(l, e);
    }
    if (0 < Oi.length) {
      Fr(Oi[0], e);
      for (var i = 1; i < Oi.length; i++) {
        var s = Oi[i];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (tn !== null && Fr(tn, e), nn !== null && Fr(nn, e), rn !== null && Fr(rn, e), Nr.forEach(t), _r.forEach(t), i = 0; i < on.length; i++) s = on[i], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < on.length && (i = on[0], i.blockedOn === null); ) xc(i), i.blockedOn === null && on.shift();
  }
  var Xn = $.ReactCurrentBatchConfig, $i = !0;
  function Mg(e, t, i, s) {
    var l = Se, c = Xn.transition;
    Xn.transition = null;
    try {
      Se = 1, Ns(e, t, i, s);
    } finally {
      Se = l, Xn.transition = c;
    }
  }
  function Rg(e, t, i, s) {
    var l = Se, c = Xn.transition;
    Xn.transition = null;
    try {
      Se = 4, Ns(e, t, i, s);
    } finally {
      Se = l, Xn.transition = c;
    }
  }
  function Ns(e, t, i, s) {
    if ($i) {
      var l = _s(e, t, i, s);
      if (l === null) ea(e, t, s, Ui, i), vc(e, s);
      else if (Pg(l, e, t, i, s)) s.stopPropagation();
      else if (vc(e, s), t & 4 && -1 < Eg.indexOf(e)) {
        for (; l !== null; ) {
          var c = Zr(l);
          if (c !== null && hc(c), c = _s(e, t, i, s), c === null && ea(e, t, s, Ui, i), c === l) break;
          l = c;
        }
        l !== null && s.stopPropagation();
      } else ea(e, t, s, null, i);
    }
  }
  var Ui = null;
  function _s(e, t, i, s) {
    if (Ui = null, e = Ts(s), e = jn(e), e !== null) if (t = Pn(e), t === null) e = null;
    else if (i = t.tag, i === 13) {
      if (e = ic(t), e !== null) return e;
      e = null;
    } else if (i === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ui = e, null;
  }
  function bc(e) {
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
        switch (yg()) {
          case Rs:
            return 1;
          case cc:
            return 4;
          case Vi:
          case vg:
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
  var sn = null, Is = null, Wi = null;
  function kc() {
    if (Wi) return Wi;
    var e, t = Is, i = t.length, s, l = "value" in sn ? sn.value : sn.textContent, c = l.length;
    for (e = 0; e < i && t[e] === l[e]; e++) ;
    var h = i - e;
    for (s = 1; s <= h && t[i - s] === l[c - s]; s++) ;
    return Wi = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Hi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ki() {
    return !0;
  }
  function Sc() {
    return !1;
  }
  function ft(e) {
    function t(i, s, l, c, h) {
      this._reactName = i, this._targetInst = l, this.type = s, this.nativeEvent = c, this.target = h, this.currentTarget = null;
      for (var b in e) e.hasOwnProperty(b) && (i = e[b], this[b] = i ? i(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Ki : Sc, this.isPropagationStopped = Sc, this;
    }
    return G(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var i = this.nativeEvent;
      i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = Ki);
    }, stopPropagation: function() {
      var i = this.nativeEvent;
      i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = Ki);
    }, persist: function() {
    }, isPersistent: Ki }), t;
  }
  var Qn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Fs = ft(Qn), Br = G({}, Qn, { view: 0, detail: 0 }), Ag = ft(Br), Os, Bs, $r, Gi = G({}, Br, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Us, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (Os = e.screenX - $r.screenX, Bs = e.screenY - $r.screenY) : Bs = Os = 0, $r = e), Os);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Bs;
  } }), Cc = ft(Gi), zg = G({}, Gi, { dataTransfer: 0 }), Lg = ft(zg), Dg = G({}, Br, { relatedTarget: 0 }), $s = ft(Dg), Vg = G({}, Qn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Ng = ft(Vg), _g = G({}, Qn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ig = ft(_g), Fg = G({}, Qn, { data: 0 }), Tc = ft(Fg), Og = {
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
  }, Bg = {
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
  }, $g = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Ug(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = $g[e]) ? !!t[e] : !1;
  }
  function Us() {
    return Ug;
  }
  var Wg = G({}, Br, { key: function(e) {
    if (e.key) {
      var t = Og[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Hi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Bg[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Us, charCode: function(e) {
    return e.type === "keypress" ? Hi(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Hi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Hg = ft(Wg), Kg = G({}, Gi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ec = ft(Kg), Gg = G({}, Br, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Us }), Yg = ft(Gg), qg = G({}, Qn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xg = ft(qg), Qg = G({}, Gi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Zg = ft(Qg), Jg = [9, 13, 27, 32], Ws = p && "CompositionEvent" in window, Ur = null;
  p && "documentMode" in document && (Ur = document.documentMode);
  var ey = p && "TextEvent" in window && !Ur, Pc = p && (!Ws || Ur && 8 < Ur && 11 >= Ur), jc = " ", Mc = !1;
  function Rc(e, t) {
    switch (e) {
      case "keyup":
        return Jg.indexOf(t.keyCode) !== -1;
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
  function Ac(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Zn = !1;
  function ty(e, t) {
    switch (e) {
      case "compositionend":
        return Ac(t);
      case "keypress":
        return t.which !== 32 ? null : (Mc = !0, jc);
      case "textInput":
        return e = t.data, e === jc && Mc ? null : e;
      default:
        return null;
    }
  }
  function ny(e, t) {
    if (Zn) return e === "compositionend" || !Ws && Rc(e, t) ? (e = kc(), Wi = Is = sn = null, Zn = !1, e) : null;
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
        return Pc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ry = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function zc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ry[e.type] : t === "textarea";
  }
  function Lc(e, t, i, s) {
    Ju(s), t = Zi(t, "onChange"), 0 < t.length && (i = new Fs("onChange", "change", null, i, s), e.push({ event: i, listeners: t }));
  }
  var Wr = null, Hr = null;
  function iy(e) {
    Qc(e, 0);
  }
  function Yi(e) {
    var t = rr(e);
    if (Bu(t)) return e;
  }
  function oy(e, t) {
    if (e === "change") return t;
  }
  var Dc = !1;
  if (p) {
    var Hs;
    if (p) {
      var Ks = "oninput" in document;
      if (!Ks) {
        var Vc = document.createElement("div");
        Vc.setAttribute("oninput", "return;"), Ks = typeof Vc.oninput == "function";
      }
      Hs = Ks;
    } else Hs = !1;
    Dc = Hs && (!document.documentMode || 9 < document.documentMode);
  }
  function Nc() {
    Wr && (Wr.detachEvent("onpropertychange", _c), Hr = Wr = null);
  }
  function _c(e) {
    if (e.propertyName === "value" && Yi(Hr)) {
      var t = [];
      Lc(t, Hr, e, Ts(e)), rc(iy, t);
    }
  }
  function sy(e, t, i) {
    e === "focusin" ? (Nc(), Wr = t, Hr = i, Wr.attachEvent("onpropertychange", _c)) : e === "focusout" && Nc();
  }
  function ay(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Yi(Hr);
  }
  function ly(e, t) {
    if (e === "click") return Yi(t);
  }
  function uy(e, t) {
    if (e === "input" || e === "change") return Yi(t);
  }
  function cy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : cy;
  function Kr(e, t) {
    if (Tt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var i = Object.keys(e), s = Object.keys(t);
    if (i.length !== s.length) return !1;
    for (s = 0; s < i.length; s++) {
      var l = i[s];
      if (!g.call(t, l) || !Tt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Ic(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Fc(e, t) {
    var i = Ic(e);
    e = 0;
    for (var s; i; ) {
      if (i.nodeType === 3) {
        if (s = e + i.textContent.length, e <= t && s >= t) return { node: i, offset: t - e };
        e = s;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = Ic(i);
    }
  }
  function Oc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Oc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Bc() {
    for (var e = window, t = Ai(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = Ai(e.document);
    }
    return t;
  }
  function Gs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function dy(e) {
    var t = Bc(), i = e.focusedElem, s = e.selectionRange;
    if (t !== i && i && i.ownerDocument && Oc(i.ownerDocument.documentElement, i)) {
      if (s !== null && Gs(i)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in i) i.selectionStart = t, i.selectionEnd = Math.min(e, i.value.length);
        else if (e = (t = i.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = i.textContent.length, c = Math.min(s.start, l);
          s = s.end === void 0 ? c : Math.min(s.end, l), !e.extend && c > s && (l = s, s = c, c = l), l = Fc(i, c);
          var h = Fc(
            i,
            s
          );
          l && h && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), c > s ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = i; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof i.focus == "function" && i.focus(), i = 0; i < t.length; i++) e = t[i], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var fy = p && "documentMode" in document && 11 >= document.documentMode, Jn = null, Ys = null, Gr = null, qs = !1;
  function $c(e, t, i) {
    var s = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    qs || Jn == null || Jn !== Ai(s) || (s = Jn, "selectionStart" in s && Gs(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Gr && Kr(Gr, s) || (Gr = s, s = Zi(Ys, "onSelect"), 0 < s.length && (t = new Fs("onSelect", "select", null, t, i), e.push({ event: t, listeners: s }), t.target = Jn)));
  }
  function qi(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var er = { animationend: qi("Animation", "AnimationEnd"), animationiteration: qi("Animation", "AnimationIteration"), animationstart: qi("Animation", "AnimationStart"), transitionend: qi("Transition", "TransitionEnd") }, Xs = {}, Uc = {};
  p && (Uc = document.createElement("div").style, "AnimationEvent" in window || (delete er.animationend.animation, delete er.animationiteration.animation, delete er.animationstart.animation), "TransitionEvent" in window || delete er.transitionend.transition);
  function Xi(e) {
    if (Xs[e]) return Xs[e];
    if (!er[e]) return e;
    var t = er[e], i;
    for (i in t) if (t.hasOwnProperty(i) && i in Uc) return Xs[e] = t[i];
    return e;
  }
  var Wc = Xi("animationend"), Hc = Xi("animationiteration"), Kc = Xi("animationstart"), Gc = Xi("transitionend"), Yc = /* @__PURE__ */ new Map(), qc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function an(e, t) {
    Yc.set(e, t), f(t, [e]);
  }
  for (var Qs = 0; Qs < qc.length; Qs++) {
    var Zs = qc[Qs], py = Zs.toLowerCase(), hy = Zs[0].toUpperCase() + Zs.slice(1);
    an(py, "on" + hy);
  }
  an(Wc, "onAnimationEnd"), an(Hc, "onAnimationIteration"), an(Kc, "onAnimationStart"), an("dblclick", "onDoubleClick"), an("focusin", "onFocus"), an("focusout", "onBlur"), an(Gc, "onTransitionEnd"), d("onMouseEnter", ["mouseout", "mouseover"]), d("onMouseLeave", ["mouseout", "mouseover"]), d("onPointerEnter", ["pointerout", "pointerover"]), d("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Yr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), my = new Set("cancel close invalid load scroll toggle".split(" ").concat(Yr));
  function Xc(e, t, i) {
    var s = e.type || "unknown-event";
    e.currentTarget = i, pg(s, t, void 0, e), e.currentTarget = null;
  }
  function Qc(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var s = e[i], l = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (t) for (var h = s.length - 1; 0 <= h; h--) {
          var b = s[h], k = b.instance, M = b.currentTarget;
          if (b = b.listener, k !== c && l.isPropagationStopped()) break e;
          Xc(l, b, M), c = k;
        }
        else for (h = 0; h < s.length; h++) {
          if (b = s[h], k = b.instance, M = b.currentTarget, b = b.listener, k !== c && l.isPropagationStopped()) break e;
          Xc(l, b, M), c = k;
        }
      }
    }
    if (Di) throw e = Ms, Di = !1, Ms = null, e;
  }
  function je(e, t) {
    var i = t[sa];
    i === void 0 && (i = t[sa] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    i.has(s) || (Zc(t, e, 2, !1), i.add(s));
  }
  function Js(e, t, i) {
    var s = 0;
    t && (s |= 4), Zc(i, e, s, t);
  }
  var Qi = "_reactListening" + Math.random().toString(36).slice(2);
  function qr(e) {
    if (!e[Qi]) {
      e[Qi] = !0, a.forEach(function(i) {
        i !== "selectionchange" && (my.has(i) || Js(i, !1, e), Js(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Qi] || (t[Qi] = !0, Js("selectionchange", !1, t));
    }
  }
  function Zc(e, t, i, s) {
    switch (bc(t)) {
      case 1:
        var l = Mg;
        break;
      case 4:
        l = Rg;
        break;
      default:
        l = Ns;
    }
    i = l.bind(null, t, i, e), l = void 0, !js || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, i, { capture: !0, passive: l }) : e.addEventListener(t, i, !0) : l !== void 0 ? e.addEventListener(t, i, { passive: l }) : e.addEventListener(t, i, !1);
  }
  function ea(e, t, i, s, l) {
    var c = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var h = s.tag;
      if (h === 3 || h === 4) {
        var b = s.stateNode.containerInfo;
        if (b === l || b.nodeType === 8 && b.parentNode === l) break;
        if (h === 4) for (h = s.return; h !== null; ) {
          var k = h.tag;
          if ((k === 3 || k === 4) && (k = h.stateNode.containerInfo, k === l || k.nodeType === 8 && k.parentNode === l)) return;
          h = h.return;
        }
        for (; b !== null; ) {
          if (h = jn(b), h === null) return;
          if (k = h.tag, k === 5 || k === 6) {
            s = c = h;
            continue e;
          }
          b = b.parentNode;
        }
      }
      s = s.return;
    }
    rc(function() {
      var M = c, _ = Ts(i), F = [];
      e: {
        var N = Yc.get(e);
        if (N !== void 0) {
          var q = Fs, Z = e;
          switch (e) {
            case "keypress":
              if (Hi(i) === 0) break e;
            case "keydown":
            case "keyup":
              q = Hg;
              break;
            case "focusin":
              Z = "focus", q = $s;
              break;
            case "focusout":
              Z = "blur", q = $s;
              break;
            case "beforeblur":
            case "afterblur":
              q = $s;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              q = Cc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = Lg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = Yg;
              break;
            case Wc:
            case Hc:
            case Kc:
              q = Ng;
              break;
            case Gc:
              q = Xg;
              break;
            case "scroll":
              q = Ag;
              break;
            case "wheel":
              q = Zg;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = Ig;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = Ec;
          }
          var te = (t & 4) !== 0, Ne = !te && e === "scroll", E = te ? N !== null ? N + "Capture" : null : N;
          te = [];
          for (var S = M, P; S !== null; ) {
            P = S;
            var H = P.stateNode;
            if (P.tag === 5 && H !== null && (P = H, E !== null && (H = Ar(S, E), H != null && te.push(Xr(S, H, P)))), Ne) break;
            S = S.return;
          }
          0 < te.length && (N = new q(N, Z, null, i, _), F.push({ event: N, listeners: te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", q = e === "mouseout" || e === "pointerout", N && i !== Cs && (Z = i.relatedTarget || i.fromElement) && (jn(Z) || Z[Ht])) break e;
          if ((q || N) && (N = _.window === _ ? _ : (N = _.ownerDocument) ? N.defaultView || N.parentWindow : window, q ? (Z = i.relatedTarget || i.toElement, q = M, Z = Z ? jn(Z) : null, Z !== null && (Ne = Pn(Z), Z !== Ne || Z.tag !== 5 && Z.tag !== 6) && (Z = null)) : (q = null, Z = M), q !== Z)) {
            if (te = Cc, H = "onMouseLeave", E = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (te = Ec, H = "onPointerLeave", E = "onPointerEnter", S = "pointer"), Ne = q == null ? N : rr(q), P = Z == null ? N : rr(Z), N = new te(H, S + "leave", q, i, _), N.target = Ne, N.relatedTarget = P, H = null, jn(_) === M && (te = new te(E, S + "enter", Z, i, _), te.target = P, te.relatedTarget = Ne, H = te), Ne = H, q && Z) t: {
              for (te = q, E = Z, S = 0, P = te; P; P = tr(P)) S++;
              for (P = 0, H = E; H; H = tr(H)) P++;
              for (; 0 < S - P; ) te = tr(te), S--;
              for (; 0 < P - S; ) E = tr(E), P--;
              for (; S--; ) {
                if (te === E || E !== null && te === E.alternate) break t;
                te = tr(te), E = tr(E);
              }
              te = null;
            }
            else te = null;
            q !== null && Jc(F, N, q, te, !1), Z !== null && Ne !== null && Jc(F, Ne, Z, te, !0);
          }
        }
        e: {
          if (N = M ? rr(M) : window, q = N.nodeName && N.nodeName.toLowerCase(), q === "select" || q === "input" && N.type === "file") var ne = oy;
          else if (zc(N)) if (Dc) ne = uy;
          else {
            ne = ay;
            var ae = sy;
          }
          else (q = N.nodeName) && q.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (ne = ly);
          if (ne && (ne = ne(e, M))) {
            Lc(F, ne, i, _);
            break e;
          }
          ae && ae(e, N, M), e === "focusout" && (ae = N._wrapperState) && ae.controlled && N.type === "number" && xs(N, "number", N.value);
        }
        switch (ae = M ? rr(M) : window, e) {
          case "focusin":
            (zc(ae) || ae.contentEditable === "true") && (Jn = ae, Ys = M, Gr = null);
            break;
          case "focusout":
            Gr = Ys = Jn = null;
            break;
          case "mousedown":
            qs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qs = !1, $c(F, i, _);
            break;
          case "selectionchange":
            if (fy) break;
          case "keydown":
          case "keyup":
            $c(F, i, _);
        }
        var le;
        if (Ws) e: {
          switch (e) {
            case "compositionstart":
              var ce = "onCompositionStart";
              break e;
            case "compositionend":
              ce = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ce = "onCompositionUpdate";
              break e;
          }
          ce = void 0;
        }
        else Zn ? Rc(e, i) && (ce = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (ce = "onCompositionStart");
        ce && (Pc && i.locale !== "ko" && (Zn || ce !== "onCompositionStart" ? ce === "onCompositionEnd" && Zn && (le = kc()) : (sn = _, Is = "value" in sn ? sn.value : sn.textContent, Zn = !0)), ae = Zi(M, ce), 0 < ae.length && (ce = new Tc(ce, e, null, i, _), F.push({ event: ce, listeners: ae }), le ? ce.data = le : (le = Ac(i), le !== null && (ce.data = le)))), (le = ey ? ty(e, i) : ny(e, i)) && (M = Zi(M, "onBeforeInput"), 0 < M.length && (_ = new Tc("onBeforeInput", "beforeinput", null, i, _), F.push({ event: _, listeners: M }), _.data = le));
      }
      Qc(F, t);
    });
  }
  function Xr(e, t, i) {
    return { instance: e, listener: t, currentTarget: i };
  }
  function Zi(e, t) {
    for (var i = t + "Capture", s = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = Ar(e, i), c != null && s.unshift(Xr(e, c, l)), c = Ar(e, t), c != null && s.push(Xr(e, c, l))), e = e.return;
    }
    return s;
  }
  function tr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Jc(e, t, i, s, l) {
    for (var c = t._reactName, h = []; i !== null && i !== s; ) {
      var b = i, k = b.alternate, M = b.stateNode;
      if (k !== null && k === s) break;
      b.tag === 5 && M !== null && (b = M, l ? (k = Ar(i, c), k != null && h.unshift(Xr(i, k, b))) : l || (k = Ar(i, c), k != null && h.push(Xr(i, k, b)))), i = i.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var gy = /\r\n?/g, yy = /\u0000|\uFFFD/g;
  function ed(e) {
    return (typeof e == "string" ? e : "" + e).replace(gy, `
`).replace(yy, "");
  }
  function Ji(e, t, i) {
    if (t = ed(t), ed(e) !== t && i) throw Error(o(425));
  }
  function eo() {
  }
  var ta = null, na = null;
  function ra(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ia = typeof setTimeout == "function" ? setTimeout : void 0, vy = typeof clearTimeout == "function" ? clearTimeout : void 0, td = typeof Promise == "function" ? Promise : void 0, xy = typeof queueMicrotask == "function" ? queueMicrotask : typeof td < "u" ? function(e) {
    return td.resolve(null).then(e).catch(wy);
  } : ia;
  function wy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function oa(e, t) {
    var i = t, s = 0;
    do {
      var l = i.nextSibling;
      if (e.removeChild(i), l && l.nodeType === 8) if (i = l.data, i === "/$") {
        if (s === 0) {
          e.removeChild(l), Or(t);
          return;
        }
        s--;
      } else i !== "$" && i !== "$?" && i !== "$!" || s++;
      i = l;
    } while (i);
    Or(t);
  }
  function ln(e) {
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
  function nd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "$" || i === "$!" || i === "$?") {
          if (t === 0) return e;
          t--;
        } else i === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var nr = Math.random().toString(36).slice(2), _t = "__reactFiber$" + nr, Qr = "__reactProps$" + nr, Ht = "__reactContainer$" + nr, sa = "__reactEvents$" + nr, by = "__reactListeners$" + nr, ky = "__reactHandles$" + nr;
  function jn(e) {
    var t = e[_t];
    if (t) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[Ht] || i[_t]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null) for (e = nd(e); e !== null; ) {
          if (i = e[_t]) return i;
          e = nd(e);
        }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function Zr(e) {
    return e = e[_t] || e[Ht], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function rr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function to(e) {
    return e[Qr] || null;
  }
  var aa = [], ir = -1;
  function un(e) {
    return { current: e };
  }
  function Me(e) {
    0 > ir || (e.current = aa[ir], aa[ir] = null, ir--);
  }
  function Pe(e, t) {
    ir++, aa[ir] = e.current, e.current = t;
  }
  var cn = {}, qe = un(cn), ot = un(!1), Mn = cn;
  function or(e, t) {
    var i = e.type.contextTypes;
    if (!i) return cn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in i) l[c] = t[c];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function st(e) {
    return e = e.childContextTypes, e != null;
  }
  function no() {
    Me(ot), Me(qe);
  }
  function rd(e, t, i) {
    if (qe.current !== cn) throw Error(o(168));
    Pe(qe, t), Pe(ot, i);
  }
  function id(e, t, i) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return i;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, he(e) || "Unknown", l));
    return G({}, i, s);
  }
  function ro(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || cn, Mn = qe.current, Pe(qe, e), Pe(ot, ot.current), !0;
  }
  function od(e, t, i) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    i ? (e = id(e, t, Mn), s.__reactInternalMemoizedMergedChildContext = e, Me(ot), Me(qe), Pe(qe, e)) : Me(ot), Pe(ot, i);
  }
  var Kt = null, io = !1, la = !1;
  function sd(e) {
    Kt === null ? Kt = [e] : Kt.push(e);
  }
  function Sy(e) {
    io = !0, sd(e);
  }
  function dn() {
    if (!la && Kt !== null) {
      la = !0;
      var e = 0, t = Se;
      try {
        var i = Kt;
        for (Se = 1; e < i.length; e++) {
          var s = i[e];
          do
            s = s(!0);
          while (s !== null);
        }
        Kt = null, io = !1;
      } catch (l) {
        throw Kt !== null && (Kt = Kt.slice(e + 1)), lc(Rs, dn), l;
      } finally {
        Se = t, la = !1;
      }
    }
    return null;
  }
  var sr = [], ar = 0, oo = null, so = 0, gt = [], yt = 0, Rn = null, Gt = 1, Yt = "";
  function An(e, t) {
    sr[ar++] = so, sr[ar++] = oo, oo = e, so = t;
  }
  function ad(e, t, i) {
    gt[yt++] = Gt, gt[yt++] = Yt, gt[yt++] = Rn, Rn = e;
    var s = Gt;
    e = Yt;
    var l = 32 - Ct(s) - 1;
    s &= ~(1 << l), i += 1;
    var c = 32 - Ct(t) + l;
    if (30 < c) {
      var h = l - l % 5;
      c = (s & (1 << h) - 1).toString(32), s >>= h, l -= h, Gt = 1 << 32 - Ct(t) + l | i << l | s, Yt = c + e;
    } else Gt = 1 << c | i << l | s, Yt = e;
  }
  function ua(e) {
    e.return !== null && (An(e, 1), ad(e, 1, 0));
  }
  function ca(e) {
    for (; e === oo; ) oo = sr[--ar], sr[ar] = null, so = sr[--ar], sr[ar] = null;
    for (; e === Rn; ) Rn = gt[--yt], gt[yt] = null, Yt = gt[--yt], gt[yt] = null, Gt = gt[--yt], gt[yt] = null;
  }
  var pt = null, ht = null, Re = !1, Et = null;
  function ld(e, t) {
    var i = bt(5, null, null, 0);
    i.elementType = "DELETED", i.stateNode = t, i.return = e, t = e.deletions, t === null ? (e.deletions = [i], e.flags |= 16) : t.push(i);
  }
  function ud(e, t) {
    switch (e.tag) {
      case 5:
        var i = e.type;
        return t = t.nodeType !== 1 || i.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, pt = e, ht = ln(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, pt = e, ht = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (i = Rn !== null ? { id: Gt, overflow: Yt } : null, e.memoizedState = { dehydrated: t, treeContext: i, retryLane: 1073741824 }, i = bt(18, null, null, 0), i.stateNode = t, i.return = e, e.child = i, pt = e, ht = null, !0) : !1;
      default:
        return !1;
    }
  }
  function da(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function fa(e) {
    if (Re) {
      var t = ht;
      if (t) {
        var i = t;
        if (!ud(e, t)) {
          if (da(e)) throw Error(o(418));
          t = ln(i.nextSibling);
          var s = pt;
          t && ud(e, t) ? ld(s, i) : (e.flags = e.flags & -4097 | 2, Re = !1, pt = e);
        }
      } else {
        if (da(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Re = !1, pt = e;
      }
    }
  }
  function cd(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    pt = e;
  }
  function ao(e) {
    if (e !== pt) return !1;
    if (!Re) return cd(e), Re = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ra(e.type, e.memoizedProps)), t && (t = ht)) {
      if (da(e)) throw dd(), Error(o(418));
      for (; t; ) ld(e, t), t = ln(t.nextSibling);
    }
    if (cd(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var i = e.data;
            if (i === "/$") {
              if (t === 0) {
                ht = ln(e.nextSibling);
                break e;
              }
              t--;
            } else i !== "$" && i !== "$!" && i !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ht = null;
      }
    } else ht = pt ? ln(e.stateNode.nextSibling) : null;
    return !0;
  }
  function dd() {
    for (var e = ht; e; ) e = ln(e.nextSibling);
  }
  function lr() {
    ht = pt = null, Re = !1;
  }
  function pa(e) {
    Et === null ? Et = [e] : Et.push(e);
  }
  var Cy = $.ReactCurrentBatchConfig;
  function Jr(e, t, i) {
    if (e = i.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (i._owner) {
        if (i = i._owner, i) {
          if (i.tag !== 1) throw Error(o(309));
          var s = i.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(h) {
          var b = l.refs;
          h === null ? delete b[c] : b[c] = h;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!i._owner) throw Error(o(290, e));
    }
    return e;
  }
  function lo(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function fd(e) {
    var t = e._init;
    return t(e._payload);
  }
  function pd(e) {
    function t(E, S) {
      if (e) {
        var P = E.deletions;
        P === null ? (E.deletions = [S], E.flags |= 16) : P.push(S);
      }
    }
    function i(E, S) {
      if (!e) return null;
      for (; S !== null; ) t(E, S), S = S.sibling;
      return null;
    }
    function s(E, S) {
      for (E = /* @__PURE__ */ new Map(); S !== null; ) S.key !== null ? E.set(S.key, S) : E.set(S.index, S), S = S.sibling;
      return E;
    }
    function l(E, S) {
      return E = xn(E, S), E.index = 0, E.sibling = null, E;
    }
    function c(E, S, P) {
      return E.index = P, e ? (P = E.alternate, P !== null ? (P = P.index, P < S ? (E.flags |= 2, S) : P) : (E.flags |= 2, S)) : (E.flags |= 1048576, S);
    }
    function h(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function b(E, S, P, H) {
      return S === null || S.tag !== 6 ? (S = il(P, E.mode, H), S.return = E, S) : (S = l(S, P), S.return = E, S);
    }
    function k(E, S, P, H) {
      var ne = P.type;
      return ne === re ? _(E, S, P.props.children, H, P.key) : S !== null && (S.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === ye && fd(ne) === S.type) ? (H = l(S, P.props), H.ref = Jr(E, S, P), H.return = E, H) : (H = Lo(P.type, P.key, P.props, null, E.mode, H), H.ref = Jr(E, S, P), H.return = E, H);
    }
    function M(E, S, P, H) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== P.containerInfo || S.stateNode.implementation !== P.implementation ? (S = ol(P, E.mode, H), S.return = E, S) : (S = l(S, P.children || []), S.return = E, S);
    }
    function _(E, S, P, H, ne) {
      return S === null || S.tag !== 7 ? (S = Fn(P, E.mode, H, ne), S.return = E, S) : (S = l(S, P), S.return = E, S);
    }
    function F(E, S, P) {
      if (typeof S == "string" && S !== "" || typeof S == "number") return S = il("" + S, E.mode, P), S.return = E, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ee:
            return P = Lo(S.type, S.key, S.props, null, E.mode, P), P.ref = Jr(E, null, S), P.return = E, P;
          case se:
            return S = ol(S, E.mode, P), S.return = E, S;
          case ye:
            var H = S._init;
            return F(E, H(S._payload), P);
        }
        if (jr(S) || Q(S)) return S = Fn(S, E.mode, P, null), S.return = E, S;
        lo(E, S);
      }
      return null;
    }
    function N(E, S, P, H) {
      var ne = S !== null ? S.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number") return ne !== null ? null : b(E, S, "" + P, H);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case ee:
            return P.key === ne ? k(E, S, P, H) : null;
          case se:
            return P.key === ne ? M(E, S, P, H) : null;
          case ye:
            return ne = P._init, N(
              E,
              S,
              ne(P._payload),
              H
            );
        }
        if (jr(P) || Q(P)) return ne !== null ? null : _(E, S, P, H, null);
        lo(E, P);
      }
      return null;
    }
    function q(E, S, P, H, ne) {
      if (typeof H == "string" && H !== "" || typeof H == "number") return E = E.get(P) || null, b(S, E, "" + H, ne);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case ee:
            return E = E.get(H.key === null ? P : H.key) || null, k(S, E, H, ne);
          case se:
            return E = E.get(H.key === null ? P : H.key) || null, M(S, E, H, ne);
          case ye:
            var ae = H._init;
            return q(E, S, P, ae(H._payload), ne);
        }
        if (jr(H) || Q(H)) return E = E.get(P) || null, _(S, E, H, ne, null);
        lo(S, H);
      }
      return null;
    }
    function Z(E, S, P, H) {
      for (var ne = null, ae = null, le = S, ce = S = 0, We = null; le !== null && ce < P.length; ce++) {
        le.index > ce ? (We = le, le = null) : We = le.sibling;
        var we = N(E, le, P[ce], H);
        if (we === null) {
          le === null && (le = We);
          break;
        }
        e && le && we.alternate === null && t(E, le), S = c(we, S, ce), ae === null ? ne = we : ae.sibling = we, ae = we, le = We;
      }
      if (ce === P.length) return i(E, le), Re && An(E, ce), ne;
      if (le === null) {
        for (; ce < P.length; ce++) le = F(E, P[ce], H), le !== null && (S = c(le, S, ce), ae === null ? ne = le : ae.sibling = le, ae = le);
        return Re && An(E, ce), ne;
      }
      for (le = s(E, le); ce < P.length; ce++) We = q(le, E, ce, P[ce], H), We !== null && (e && We.alternate !== null && le.delete(We.key === null ? ce : We.key), S = c(We, S, ce), ae === null ? ne = We : ae.sibling = We, ae = We);
      return e && le.forEach(function(wn) {
        return t(E, wn);
      }), Re && An(E, ce), ne;
    }
    function te(E, S, P, H) {
      var ne = Q(P);
      if (typeof ne != "function") throw Error(o(150));
      if (P = ne.call(P), P == null) throw Error(o(151));
      for (var ae = ne = null, le = S, ce = S = 0, We = null, we = P.next(); le !== null && !we.done; ce++, we = P.next()) {
        le.index > ce ? (We = le, le = null) : We = le.sibling;
        var wn = N(E, le, we.value, H);
        if (wn === null) {
          le === null && (le = We);
          break;
        }
        e && le && wn.alternate === null && t(E, le), S = c(wn, S, ce), ae === null ? ne = wn : ae.sibling = wn, ae = wn, le = We;
      }
      if (we.done) return i(
        E,
        le
      ), Re && An(E, ce), ne;
      if (le === null) {
        for (; !we.done; ce++, we = P.next()) we = F(E, we.value, H), we !== null && (S = c(we, S, ce), ae === null ? ne = we : ae.sibling = we, ae = we);
        return Re && An(E, ce), ne;
      }
      for (le = s(E, le); !we.done; ce++, we = P.next()) we = q(le, E, ce, we.value, H), we !== null && (e && we.alternate !== null && le.delete(we.key === null ? ce : we.key), S = c(we, S, ce), ae === null ? ne = we : ae.sibling = we, ae = we);
      return e && le.forEach(function(rv) {
        return t(E, rv);
      }), Re && An(E, ce), ne;
    }
    function Ne(E, S, P, H) {
      if (typeof P == "object" && P !== null && P.type === re && P.key === null && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case ee:
            e: {
              for (var ne = P.key, ae = S; ae !== null; ) {
                if (ae.key === ne) {
                  if (ne = P.type, ne === re) {
                    if (ae.tag === 7) {
                      i(E, ae.sibling), S = l(ae, P.props.children), S.return = E, E = S;
                      break e;
                    }
                  } else if (ae.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === ye && fd(ne) === ae.type) {
                    i(E, ae.sibling), S = l(ae, P.props), S.ref = Jr(E, ae, P), S.return = E, E = S;
                    break e;
                  }
                  i(E, ae);
                  break;
                } else t(E, ae);
                ae = ae.sibling;
              }
              P.type === re ? (S = Fn(P.props.children, E.mode, H, P.key), S.return = E, E = S) : (H = Lo(P.type, P.key, P.props, null, E.mode, H), H.ref = Jr(E, S, P), H.return = E, E = H);
            }
            return h(E);
          case se:
            e: {
              for (ae = P.key; S !== null; ) {
                if (S.key === ae) if (S.tag === 4 && S.stateNode.containerInfo === P.containerInfo && S.stateNode.implementation === P.implementation) {
                  i(E, S.sibling), S = l(S, P.children || []), S.return = E, E = S;
                  break e;
                } else {
                  i(E, S);
                  break;
                }
                else t(E, S);
                S = S.sibling;
              }
              S = ol(P, E.mode, H), S.return = E, E = S;
            }
            return h(E);
          case ye:
            return ae = P._init, Ne(E, S, ae(P._payload), H);
        }
        if (jr(P)) return Z(E, S, P, H);
        if (Q(P)) return te(E, S, P, H);
        lo(E, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" ? (P = "" + P, S !== null && S.tag === 6 ? (i(E, S.sibling), S = l(S, P), S.return = E, E = S) : (i(E, S), S = il(P, E.mode, H), S.return = E, E = S), h(E)) : i(E, S);
    }
    return Ne;
  }
  var ur = pd(!0), hd = pd(!1), uo = un(null), co = null, cr = null, ha = null;
  function ma() {
    ha = cr = co = null;
  }
  function ga(e) {
    var t = uo.current;
    Me(uo), e._currentValue = t;
  }
  function ya(e, t, i) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function dr(e, t) {
    co = e, ha = cr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (at = !0), e.firstContext = null);
  }
  function vt(e) {
    var t = e._currentValue;
    if (ha !== e) if (e = { context: e, memoizedValue: t, next: null }, cr === null) {
      if (co === null) throw Error(o(308));
      cr = e, co.dependencies = { lanes: 0, firstContext: e };
    } else cr = cr.next = e;
    return t;
  }
  var zn = null;
  function va(e) {
    zn === null ? zn = [e] : zn.push(e);
  }
  function md(e, t, i, s) {
    var l = t.interleaved;
    return l === null ? (i.next = i, va(t)) : (i.next = l.next, l.next = i), t.interleaved = i, qt(e, s);
  }
  function qt(e, t) {
    e.lanes |= t;
    var i = e.alternate;
    for (i !== null && (i.lanes |= t), i = e, e = e.return; e !== null; ) e.childLanes |= t, i = e.alternate, i !== null && (i.childLanes |= t), i = e, e = e.return;
    return i.tag === 3 ? i.stateNode : null;
  }
  var fn = !1;
  function xa(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function gd(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Xt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function pn(e, t, i) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (xe & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, qt(e, i);
    }
    return l = s.interleaved, l === null ? (t.next = t, va(s)) : (t.next = l.next, l.next = t), s.interleaved = t, qt(e, i);
  }
  function fo(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, i |= s, t.lanes = i, Ls(e, i);
    }
  }
  function yd(e, t) {
    var i = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, i === s)) {
      var l = null, c = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var h = { eventTime: i.eventTime, lane: i.lane, tag: i.tag, payload: i.payload, callback: i.callback, next: null };
          c === null ? l = c = h : c = c.next = h, i = i.next;
        } while (i !== null);
        c === null ? l = c = t : c = c.next = t;
      } else l = c = t;
      i = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: c, shared: s.shared, effects: s.effects }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t;
  }
  function po(e, t, i, s) {
    var l = e.updateQueue;
    fn = !1;
    var c = l.firstBaseUpdate, h = l.lastBaseUpdate, b = l.shared.pending;
    if (b !== null) {
      l.shared.pending = null;
      var k = b, M = k.next;
      k.next = null, h === null ? c = M : h.next = M, h = k;
      var _ = e.alternate;
      _ !== null && (_ = _.updateQueue, b = _.lastBaseUpdate, b !== h && (b === null ? _.firstBaseUpdate = M : b.next = M, _.lastBaseUpdate = k));
    }
    if (c !== null) {
      var F = l.baseState;
      h = 0, _ = M = k = null, b = c;
      do {
        var N = b.lane, q = b.eventTime;
        if ((s & N) === N) {
          _ !== null && (_ = _.next = {
            eventTime: q,
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          });
          e: {
            var Z = e, te = b;
            switch (N = t, q = i, te.tag) {
              case 1:
                if (Z = te.payload, typeof Z == "function") {
                  F = Z.call(q, F, N);
                  break e;
                }
                F = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = te.payload, N = typeof Z == "function" ? Z.call(q, F, N) : Z, N == null) break e;
                F = G({}, F, N);
                break e;
              case 2:
                fn = !0;
            }
          }
          b.callback !== null && b.lane !== 0 && (e.flags |= 64, N = l.effects, N === null ? l.effects = [b] : N.push(b));
        } else q = { eventTime: q, lane: N, tag: b.tag, payload: b.payload, callback: b.callback, next: null }, _ === null ? (M = _ = q, k = F) : _ = _.next = q, h |= N;
        if (b = b.next, b === null) {
          if (b = l.shared.pending, b === null) break;
          N = b, b = N.next, N.next = null, l.lastBaseUpdate = N, l.shared.pending = null;
        }
      } while (!0);
      if (_ === null && (k = F), l.baseState = k, l.firstBaseUpdate = M, l.lastBaseUpdate = _, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      Vn |= h, e.lanes = h, e.memoizedState = F;
    }
  }
  function vd(e, t, i) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = i, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var ei = {}, It = un(ei), ti = un(ei), ni = un(ei);
  function Ln(e) {
    if (e === ei) throw Error(o(174));
    return e;
  }
  function wa(e, t) {
    switch (Pe(ni, t), Pe(ti, e), Pe(It, ei), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : bs(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = bs(t, e);
    }
    Me(It), Pe(It, t);
  }
  function fr() {
    Me(It), Me(ti), Me(ni);
  }
  function xd(e) {
    Ln(ni.current);
    var t = Ln(It.current), i = bs(t, e.type);
    t !== i && (Pe(ti, e), Pe(It, i));
  }
  function ba(e) {
    ti.current === e && (Me(It), Me(ti));
  }
  var Ae = un(0);
  function ho(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || i.data === "$?" || i.data === "$!")) return t;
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
  var ka = [];
  function Sa() {
    for (var e = 0; e < ka.length; e++) ka[e]._workInProgressVersionPrimary = null;
    ka.length = 0;
  }
  var mo = $.ReactCurrentDispatcher, Ca = $.ReactCurrentBatchConfig, Dn = 0, ze = null, Fe = null, $e = null, go = !1, ri = !1, ii = 0, Ty = 0;
  function Xe() {
    throw Error(o(321));
  }
  function Ta(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++) if (!Tt(e[i], t[i])) return !1;
    return !0;
  }
  function Ea(e, t, i, s, l, c) {
    if (Dn = c, ze = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, mo.current = e === null || e.memoizedState === null ? My : Ry, e = i(s, l), ri) {
      c = 0;
      do {
        if (ri = !1, ii = 0, 25 <= c) throw Error(o(301));
        c += 1, $e = Fe = null, t.updateQueue = null, mo.current = Ay, e = i(s, l);
      } while (ri);
    }
    if (mo.current = xo, t = Fe !== null && Fe.next !== null, Dn = 0, $e = Fe = ze = null, go = !1, t) throw Error(o(300));
    return e;
  }
  function Pa() {
    var e = ii !== 0;
    return ii = 0, e;
  }
  function Ft() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return $e === null ? ze.memoizedState = $e = e : $e = $e.next = e, $e;
  }
  function xt() {
    if (Fe === null) {
      var e = ze.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Fe.next;
    var t = $e === null ? ze.memoizedState : $e.next;
    if (t !== null) $e = t, Fe = e;
    else {
      if (e === null) throw Error(o(310));
      Fe = e, e = { memoizedState: Fe.memoizedState, baseState: Fe.baseState, baseQueue: Fe.baseQueue, queue: Fe.queue, next: null }, $e === null ? ze.memoizedState = $e = e : $e = $e.next = e;
    }
    return $e;
  }
  function oi(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ja(e) {
    var t = xt(), i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var s = Fe, l = s.baseQueue, c = i.pending;
    if (c !== null) {
      if (l !== null) {
        var h = l.next;
        l.next = c.next, c.next = h;
      }
      s.baseQueue = l = c, i.pending = null;
    }
    if (l !== null) {
      c = l.next, s = s.baseState;
      var b = h = null, k = null, M = c;
      do {
        var _ = M.lane;
        if ((Dn & _) === _) k !== null && (k = k.next = { lane: 0, action: M.action, hasEagerState: M.hasEagerState, eagerState: M.eagerState, next: null }), s = M.hasEagerState ? M.eagerState : e(s, M.action);
        else {
          var F = {
            lane: _,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          };
          k === null ? (b = k = F, h = s) : k = k.next = F, ze.lanes |= _, Vn |= _;
        }
        M = M.next;
      } while (M !== null && M !== c);
      k === null ? h = s : k.next = b, Tt(s, t.memoizedState) || (at = !0), t.memoizedState = s, t.baseState = h, t.baseQueue = k, i.lastRenderedState = s;
    }
    if (e = i.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, ze.lanes |= c, Vn |= c, l = l.next;
      while (l !== e);
    } else l === null && (i.lanes = 0);
    return [t.memoizedState, i.dispatch];
  }
  function Ma(e) {
    var t = xt(), i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var s = i.dispatch, l = i.pending, c = t.memoizedState;
    if (l !== null) {
      i.pending = null;
      var h = l = l.next;
      do
        c = e(c, h.action), h = h.next;
      while (h !== l);
      Tt(c, t.memoizedState) || (at = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), i.lastRenderedState = c;
    }
    return [c, s];
  }
  function wd() {
  }
  function bd(e, t) {
    var i = ze, s = xt(), l = t(), c = !Tt(s.memoizedState, l);
    if (c && (s.memoizedState = l, at = !0), s = s.queue, Ra(Cd.bind(null, i, s, e), [e]), s.getSnapshot !== t || c || $e !== null && $e.memoizedState.tag & 1) {
      if (i.flags |= 2048, si(9, Sd.bind(null, i, s, l, t), void 0, null), Ue === null) throw Error(o(349));
      (Dn & 30) !== 0 || kd(i, t, l);
    }
    return l;
  }
  function kd(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = ze.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ze.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function Sd(e, t, i, s) {
    t.value = i, t.getSnapshot = s, Td(t) && Ed(e);
  }
  function Cd(e, t, i) {
    return i(function() {
      Td(t) && Ed(e);
    });
  }
  function Td(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !Tt(e, i);
    } catch {
      return !0;
    }
  }
  function Ed(e) {
    var t = qt(e, 1);
    t !== null && Rt(t, e, 1, -1);
  }
  function Pd(e) {
    var t = Ft();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: oi, lastRenderedState: e }, t.queue = e, e = e.dispatch = jy.bind(null, ze, e), [t.memoizedState, e];
  }
  function si(e, t, i, s) {
    return e = { tag: e, create: t, destroy: i, deps: s, next: null }, t = ze.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ze.updateQueue = t, t.lastEffect = e.next = e) : (i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (s = i.next, i.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function jd() {
    return xt().memoizedState;
  }
  function yo(e, t, i, s) {
    var l = Ft();
    ze.flags |= e, l.memoizedState = si(1 | t, i, void 0, s === void 0 ? null : s);
  }
  function vo(e, t, i, s) {
    var l = xt();
    s = s === void 0 ? null : s;
    var c = void 0;
    if (Fe !== null) {
      var h = Fe.memoizedState;
      if (c = h.destroy, s !== null && Ta(s, h.deps)) {
        l.memoizedState = si(t, i, c, s);
        return;
      }
    }
    ze.flags |= e, l.memoizedState = si(1 | t, i, c, s);
  }
  function Md(e, t) {
    return yo(8390656, 8, e, t);
  }
  function Ra(e, t) {
    return vo(2048, 8, e, t);
  }
  function Rd(e, t) {
    return vo(4, 2, e, t);
  }
  function Ad(e, t) {
    return vo(4, 4, e, t);
  }
  function zd(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ld(e, t, i) {
    return i = i != null ? i.concat([e]) : null, vo(4, 4, zd.bind(null, t, e), i);
  }
  function Aa() {
  }
  function Dd(e, t) {
    var i = xt();
    t = t === void 0 ? null : t;
    var s = i.memoizedState;
    return s !== null && t !== null && Ta(t, s[1]) ? s[0] : (i.memoizedState = [e, t], e);
  }
  function Vd(e, t) {
    var i = xt();
    t = t === void 0 ? null : t;
    var s = i.memoizedState;
    return s !== null && t !== null && Ta(t, s[1]) ? s[0] : (e = e(), i.memoizedState = [e, t], e);
  }
  function Nd(e, t, i) {
    return (Dn & 21) === 0 ? (e.baseState && (e.baseState = !1, at = !0), e.memoizedState = i) : (Tt(i, t) || (i = fc(), ze.lanes |= i, Vn |= i, e.baseState = !0), t);
  }
  function Ey(e, t) {
    var i = Se;
    Se = i !== 0 && 4 > i ? i : 4, e(!0);
    var s = Ca.transition;
    Ca.transition = {};
    try {
      e(!1), t();
    } finally {
      Se = i, Ca.transition = s;
    }
  }
  function _d() {
    return xt().memoizedState;
  }
  function Py(e, t, i) {
    var s = yn(e);
    if (i = { lane: s, action: i, hasEagerState: !1, eagerState: null, next: null }, Id(e)) Fd(t, i);
    else if (i = md(e, t, i, s), i !== null) {
      var l = nt();
      Rt(i, e, s, l), Od(i, t, s);
    }
  }
  function jy(e, t, i) {
    var s = yn(e), l = { lane: s, action: i, hasEagerState: !1, eagerState: null, next: null };
    if (Id(e)) Fd(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var h = t.lastRenderedState, b = c(h, i);
        if (l.hasEagerState = !0, l.eagerState = b, Tt(b, h)) {
          var k = t.interleaved;
          k === null ? (l.next = l, va(t)) : (l.next = k.next, k.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      i = md(e, t, l, s), i !== null && (l = nt(), Rt(i, e, s, l), Od(i, t, s));
    }
  }
  function Id(e) {
    var t = e.alternate;
    return e === ze || t !== null && t === ze;
  }
  function Fd(e, t) {
    ri = go = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function Od(e, t, i) {
    if ((i & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, i |= s, t.lanes = i, Ls(e, i);
    }
  }
  var xo = { readContext: vt, useCallback: Xe, useContext: Xe, useEffect: Xe, useImperativeHandle: Xe, useInsertionEffect: Xe, useLayoutEffect: Xe, useMemo: Xe, useReducer: Xe, useRef: Xe, useState: Xe, useDebugValue: Xe, useDeferredValue: Xe, useTransition: Xe, useMutableSource: Xe, useSyncExternalStore: Xe, useId: Xe, unstable_isNewReconciler: !1 }, My = { readContext: vt, useCallback: function(e, t) {
    return Ft().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: vt, useEffect: Md, useImperativeHandle: function(e, t, i) {
    return i = i != null ? i.concat([e]) : null, yo(
      4194308,
      4,
      zd.bind(null, t, e),
      i
    );
  }, useLayoutEffect: function(e, t) {
    return yo(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return yo(4, 2, e, t);
  }, useMemo: function(e, t) {
    var i = Ft();
    return t = t === void 0 ? null : t, e = e(), i.memoizedState = [e, t], e;
  }, useReducer: function(e, t, i) {
    var s = Ft();
    return t = i !== void 0 ? i(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = Py.bind(null, ze, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = Ft();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Pd, useDebugValue: Aa, useDeferredValue: function(e) {
    return Ft().memoizedState = e;
  }, useTransition: function() {
    var e = Pd(!1), t = e[0];
    return e = Ey.bind(null, e[1]), Ft().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, i) {
    var s = ze, l = Ft();
    if (Re) {
      if (i === void 0) throw Error(o(407));
      i = i();
    } else {
      if (i = t(), Ue === null) throw Error(o(349));
      (Dn & 30) !== 0 || kd(s, t, i);
    }
    l.memoizedState = i;
    var c = { value: i, getSnapshot: t };
    return l.queue = c, Md(Cd.bind(
      null,
      s,
      c,
      e
    ), [e]), s.flags |= 2048, si(9, Sd.bind(null, s, c, i, t), void 0, null), i;
  }, useId: function() {
    var e = Ft(), t = Ue.identifierPrefix;
    if (Re) {
      var i = Yt, s = Gt;
      i = (s & ~(1 << 32 - Ct(s) - 1)).toString(32) + i, t = ":" + t + "R" + i, i = ii++, 0 < i && (t += "H" + i.toString(32)), t += ":";
    } else i = Ty++, t = ":" + t + "r" + i.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Ry = {
    readContext: vt,
    useCallback: Dd,
    useContext: vt,
    useEffect: Ra,
    useImperativeHandle: Ld,
    useInsertionEffect: Rd,
    useLayoutEffect: Ad,
    useMemo: Vd,
    useReducer: ja,
    useRef: jd,
    useState: function() {
      return ja(oi);
    },
    useDebugValue: Aa,
    useDeferredValue: function(e) {
      var t = xt();
      return Nd(t, Fe.memoizedState, e);
    },
    useTransition: function() {
      var e = ja(oi)[0], t = xt().memoizedState;
      return [e, t];
    },
    useMutableSource: wd,
    useSyncExternalStore: bd,
    useId: _d,
    unstable_isNewReconciler: !1
  }, Ay = { readContext: vt, useCallback: Dd, useContext: vt, useEffect: Ra, useImperativeHandle: Ld, useInsertionEffect: Rd, useLayoutEffect: Ad, useMemo: Vd, useReducer: Ma, useRef: jd, useState: function() {
    return Ma(oi);
  }, useDebugValue: Aa, useDeferredValue: function(e) {
    var t = xt();
    return Fe === null ? t.memoizedState = e : Nd(t, Fe.memoizedState, e);
  }, useTransition: function() {
    var e = Ma(oi)[0], t = xt().memoizedState;
    return [e, t];
  }, useMutableSource: wd, useSyncExternalStore: bd, useId: _d, unstable_isNewReconciler: !1 };
  function Pt(e, t) {
    if (e && e.defaultProps) {
      t = G({}, t), e = e.defaultProps;
      for (var i in e) t[i] === void 0 && (t[i] = e[i]);
      return t;
    }
    return t;
  }
  function za(e, t, i, s) {
    t = e.memoizedState, i = i(s, t), i = i == null ? t : G({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var wo = { isMounted: function(e) {
    return (e = e._reactInternals) ? Pn(e) === e : !1;
  }, enqueueSetState: function(e, t, i) {
    e = e._reactInternals;
    var s = nt(), l = yn(e), c = Xt(s, l);
    c.payload = t, i != null && (c.callback = i), t = pn(e, c, l), t !== null && (Rt(t, e, l, s), fo(t, e, l));
  }, enqueueReplaceState: function(e, t, i) {
    e = e._reactInternals;
    var s = nt(), l = yn(e), c = Xt(s, l);
    c.tag = 1, c.payload = t, i != null && (c.callback = i), t = pn(e, c, l), t !== null && (Rt(t, e, l, s), fo(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var i = nt(), s = yn(e), l = Xt(i, s);
    l.tag = 2, t != null && (l.callback = t), t = pn(e, l, s), t !== null && (Rt(t, e, s, i), fo(t, e, s));
  } };
  function Bd(e, t, i, s, l, c, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, h) : t.prototype && t.prototype.isPureReactComponent ? !Kr(i, s) || !Kr(l, c) : !0;
  }
  function $d(e, t, i) {
    var s = !1, l = cn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = vt(c) : (l = st(t) ? Mn : qe.current, s = t.contextTypes, c = (s = s != null) ? or(e, l) : cn), t = new t(i, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = wo, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Ud(e, t, i, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, s), t.state !== e && wo.enqueueReplaceState(t, t.state, null);
  }
  function La(e, t, i, s) {
    var l = e.stateNode;
    l.props = i, l.state = e.memoizedState, l.refs = {}, xa(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = vt(c) : (c = st(t) ? Mn : qe.current, l.context = or(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (za(e, t, c, i), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && wo.enqueueReplaceState(l, l.state, null), po(e, i, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function pr(e, t) {
    try {
      var i = "", s = t;
      do
        i += ie(s), s = s.return;
      while (s);
      var l = i;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Da(e, t, i) {
    return { value: e, source: null, stack: i ?? null, digest: t ?? null };
  }
  function Va(e, t) {
    try {
      console.error(t.value);
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  var zy = typeof WeakMap == "function" ? WeakMap : Map;
  function Wd(e, t, i) {
    i = Xt(-1, i), i.tag = 3, i.payload = { element: null };
    var s = t.value;
    return i.callback = function() {
      Po || (Po = !0, Xa = s), Va(e, t);
    }, i;
  }
  function Hd(e, t, i) {
    i = Xt(-1, i), i.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      i.payload = function() {
        return s(l);
      }, i.callback = function() {
        Va(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (i.callback = function() {
      Va(e, t), typeof s != "function" && (mn === null ? mn = /* @__PURE__ */ new Set([this]) : mn.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), i;
  }
  function Kd(e, t, i) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new zy();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(i) || (l.add(i), e = Ky.bind(null, e, t, i), t.then(e, e));
  }
  function Gd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Yd(e, t, i, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, i.flags |= 131072, i.flags &= -52805, i.tag === 1 && (i.alternate === null ? i.tag = 17 : (t = Xt(-1, 1), t.tag = 2, pn(i, t, 1))), i.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Ly = $.ReactCurrentOwner, at = !1;
  function tt(e, t, i, s) {
    t.child = e === null ? hd(t, null, i, s) : ur(t, e.child, i, s);
  }
  function qd(e, t, i, s, l) {
    i = i.render;
    var c = t.ref;
    return dr(t, l), s = Ea(e, t, i, s, c, l), i = Pa(), e !== null && !at ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Re && i && ua(t), t.flags |= 1, tt(e, t, s, l), t.child);
  }
  function Xd(e, t, i, s, l) {
    if (e === null) {
      var c = i.type;
      return typeof c == "function" && !rl(c) && c.defaultProps === void 0 && i.compare === null && i.defaultProps === void 0 ? (t.tag = 15, t.type = c, Qd(e, t, c, s, l)) : (e = Lo(i.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var h = c.memoizedProps;
      if (i = i.compare, i = i !== null ? i : Kr, i(h, s) && e.ref === t.ref) return Qt(e, t, l);
    }
    return t.flags |= 1, e = xn(c, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Qd(e, t, i, s, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Kr(c, s) && e.ref === t.ref) if (at = !1, t.pendingProps = s = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (at = !0);
      else return t.lanes = e.lanes, Qt(e, t, l);
    }
    return Na(e, t, i, s, l);
  }
  function Zd(e, t, i) {
    var s = t.pendingProps, l = s.children, c = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Pe(mr, mt), mt |= i;
    else {
      if ((i & 1073741824) === 0) return e = c !== null ? c.baseLanes | i : i, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Pe(mr, mt), mt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = c !== null ? c.baseLanes : i, Pe(mr, mt), mt |= s;
    }
    else c !== null ? (s = c.baseLanes | i, t.memoizedState = null) : s = i, Pe(mr, mt), mt |= s;
    return tt(e, t, l, i), t.child;
  }
  function Jd(e, t) {
    var i = t.ref;
    (e === null && i !== null || e !== null && e.ref !== i) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Na(e, t, i, s, l) {
    var c = st(i) ? Mn : qe.current;
    return c = or(t, c), dr(t, l), i = Ea(e, t, i, s, c, l), s = Pa(), e !== null && !at ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Re && s && ua(t), t.flags |= 1, tt(e, t, i, l), t.child);
  }
  function ef(e, t, i, s, l) {
    if (st(i)) {
      var c = !0;
      ro(t);
    } else c = !1;
    if (dr(t, l), t.stateNode === null) ko(e, t), $d(t, i, s), La(t, i, s, l), s = !0;
    else if (e === null) {
      var h = t.stateNode, b = t.memoizedProps;
      h.props = b;
      var k = h.context, M = i.contextType;
      typeof M == "object" && M !== null ? M = vt(M) : (M = st(i) ? Mn : qe.current, M = or(t, M));
      var _ = i.getDerivedStateFromProps, F = typeof _ == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      F || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (b !== s || k !== M) && Ud(t, h, s, M), fn = !1;
      var N = t.memoizedState;
      h.state = N, po(t, s, h, l), k = t.memoizedState, b !== s || N !== k || ot.current || fn ? (typeof _ == "function" && (za(t, i, _, s), k = t.memoizedState), (b = fn || Bd(t, i, b, s, N, k, M)) ? (F || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = k), h.props = s, h.state = k, h.context = M, s = b) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      h = t.stateNode, gd(e, t), b = t.memoizedProps, M = t.type === t.elementType ? b : Pt(t.type, b), h.props = M, F = t.pendingProps, N = h.context, k = i.contextType, typeof k == "object" && k !== null ? k = vt(k) : (k = st(i) ? Mn : qe.current, k = or(t, k));
      var q = i.getDerivedStateFromProps;
      (_ = typeof q == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (b !== F || N !== k) && Ud(t, h, s, k), fn = !1, N = t.memoizedState, h.state = N, po(t, s, h, l);
      var Z = t.memoizedState;
      b !== F || N !== Z || ot.current || fn ? (typeof q == "function" && (za(t, i, q, s), Z = t.memoizedState), (M = fn || Bd(t, i, M, s, N, Z, k) || !1) ? (_ || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(s, Z, k), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(s, Z, k)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || b === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Z), h.props = s, h.state = Z, h.context = k, s = M) : (typeof h.componentDidUpdate != "function" || b === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return _a(e, t, i, s, c, l);
  }
  function _a(e, t, i, s, l, c) {
    Jd(e, t);
    var h = (t.flags & 128) !== 0;
    if (!s && !h) return l && od(t, i, !1), Qt(e, t, c);
    s = t.stateNode, Ly.current = t;
    var b = h && typeof i.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && h ? (t.child = ur(t, e.child, null, c), t.child = ur(t, null, b, c)) : tt(e, t, b, c), t.memoizedState = s.state, l && od(t, i, !0), t.child;
  }
  function tf(e) {
    var t = e.stateNode;
    t.pendingContext ? rd(e, t.pendingContext, t.pendingContext !== t.context) : t.context && rd(e, t.context, !1), wa(e, t.containerInfo);
  }
  function nf(e, t, i, s, l) {
    return lr(), pa(l), t.flags |= 256, tt(e, t, i, s), t.child;
  }
  var Ia = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Fa(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function rf(e, t, i) {
    var s = t.pendingProps, l = Ae.current, c = !1, h = (t.flags & 128) !== 0, b;
    if ((b = h) || (b = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), b ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Pe(Ae, l & 1), e === null)
      return fa(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = s.children, e = s.fallback, c ? (s = t.mode, c = t.child, h = { mode: "hidden", children: h }, (s & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = h) : c = Do(h, s, 0, null), e = Fn(e, s, i, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Fa(i), t.memoizedState = Ia, e) : Oa(t, h));
    if (l = e.memoizedState, l !== null && (b = l.dehydrated, b !== null)) return Dy(e, t, h, s, b, l, i);
    if (c) {
      c = s.fallback, h = t.mode, l = e.child, b = l.sibling;
      var k = { mode: "hidden", children: s.children };
      return (h & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = k, t.deletions = null) : (s = xn(l, k), s.subtreeFlags = l.subtreeFlags & 14680064), b !== null ? c = xn(b, c) : (c = Fn(c, h, i, null), c.flags |= 2), c.return = t, s.return = t, s.sibling = c, t.child = s, s = c, c = t.child, h = e.child.memoizedState, h = h === null ? Fa(i) : { baseLanes: h.baseLanes | i, cachePool: null, transitions: h.transitions }, c.memoizedState = h, c.childLanes = e.childLanes & ~i, t.memoizedState = Ia, s;
    }
    return c = e.child, e = c.sibling, s = xn(c, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = i), s.return = t, s.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Oa(e, t) {
    return t = Do({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function bo(e, t, i, s) {
    return s !== null && pa(s), ur(t, e.child, null, i), e = Oa(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Dy(e, t, i, s, l, c, h) {
    if (i)
      return t.flags & 256 ? (t.flags &= -257, s = Da(Error(o(422))), bo(e, t, h, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = s.fallback, l = t.mode, s = Do({ mode: "visible", children: s.children }, l, 0, null), c = Fn(c, l, h, null), c.flags |= 2, s.return = t, c.return = t, s.sibling = c, t.child = s, (t.mode & 1) !== 0 && ur(t, e.child, null, h), t.child.memoizedState = Fa(h), t.memoizedState = Ia, c);
    if ((t.mode & 1) === 0) return bo(e, t, h, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var b = s.dgst;
      return s = b, c = Error(o(419)), s = Da(c, s, void 0), bo(e, t, h, s);
    }
    if (b = (h & e.childLanes) !== 0, at || b) {
      if (s = Ue, s !== null) {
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
        l = (l & (s.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, qt(e, l), Rt(s, e, l, -1));
      }
      return nl(), s = Da(Error(o(421))), bo(e, t, h, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Gy.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, ht = ln(l.nextSibling), pt = t, Re = !0, Et = null, e !== null && (gt[yt++] = Gt, gt[yt++] = Yt, gt[yt++] = Rn, Gt = e.id, Yt = e.overflow, Rn = t), t = Oa(t, s.children), t.flags |= 4096, t);
  }
  function of(e, t, i) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), ya(e.return, t, i);
  }
  function Ba(e, t, i, s, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: i, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = s, c.tail = i, c.tailMode = l);
  }
  function sf(e, t, i) {
    var s = t.pendingProps, l = s.revealOrder, c = s.tail;
    if (tt(e, t, s.children, i), s = Ae.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && of(e, i, t);
        else if (e.tag === 19) of(e, i, t);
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
    if (Pe(Ae, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (i = t.child, l = null; i !== null; ) e = i.alternate, e !== null && ho(e) === null && (l = i), i = i.sibling;
        i = l, i === null ? (l = t.child, t.child = null) : (l = i.sibling, i.sibling = null), Ba(t, !1, l, i, c);
        break;
      case "backwards":
        for (i = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ho(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = i, i = l, l = e;
        }
        Ba(t, !0, i, null, c);
        break;
      case "together":
        Ba(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ko(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Qt(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), Vn |= t.lanes, (i & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, i = xn(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; ) e = e.sibling, i = i.sibling = xn(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function Vy(e, t, i) {
    switch (t.tag) {
      case 3:
        tf(t), lr();
        break;
      case 5:
        xd(t);
        break;
      case 1:
        st(t.type) && ro(t);
        break;
      case 4:
        wa(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        Pe(uo, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (Pe(Ae, Ae.current & 1), t.flags |= 128, null) : (i & t.child.childLanes) !== 0 ? rf(e, t, i) : (Pe(Ae, Ae.current & 1), e = Qt(e, t, i), e !== null ? e.sibling : null);
        Pe(Ae, Ae.current & 1);
        break;
      case 19:
        if (s = (i & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return sf(e, t, i);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Pe(Ae, Ae.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Zd(e, t, i);
    }
    return Qt(e, t, i);
  }
  var af, $a, lf, uf;
  af = function(e, t) {
    for (var i = t.child; i !== null; ) {
      if (i.tag === 5 || i.tag === 6) e.appendChild(i.stateNode);
      else if (i.tag !== 4 && i.child !== null) {
        i.child.return = i, i = i.child;
        continue;
      }
      if (i === t) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === t) return;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
  }, $a = function() {
  }, lf = function(e, t, i, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, Ln(It.current);
      var c = null;
      switch (i) {
        case "input":
          l = ys(e, l), s = ys(e, s), c = [];
          break;
        case "select":
          l = G({}, l, { value: void 0 }), s = G({}, s, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = ws(e, l), s = ws(e, s), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = eo);
      }
      ks(i, s);
      var h;
      i = null;
      for (M in l) if (!s.hasOwnProperty(M) && l.hasOwnProperty(M) && l[M] != null) if (M === "style") {
        var b = l[M];
        for (h in b) b.hasOwnProperty(h) && (i || (i = {}), i[h] = "");
      } else M !== "dangerouslySetInnerHTML" && M !== "children" && M !== "suppressContentEditableWarning" && M !== "suppressHydrationWarning" && M !== "autoFocus" && (u.hasOwnProperty(M) ? c || (c = []) : (c = c || []).push(M, null));
      for (M in s) {
        var k = s[M];
        if (b = l != null ? l[M] : void 0, s.hasOwnProperty(M) && k !== b && (k != null || b != null)) if (M === "style") if (b) {
          for (h in b) !b.hasOwnProperty(h) || k && k.hasOwnProperty(h) || (i || (i = {}), i[h] = "");
          for (h in k) k.hasOwnProperty(h) && b[h] !== k[h] && (i || (i = {}), i[h] = k[h]);
        } else i || (c || (c = []), c.push(
          M,
          i
        )), i = k;
        else M === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, b = b ? b.__html : void 0, k != null && b !== k && (c = c || []).push(M, k)) : M === "children" ? typeof k != "string" && typeof k != "number" || (c = c || []).push(M, "" + k) : M !== "suppressContentEditableWarning" && M !== "suppressHydrationWarning" && (u.hasOwnProperty(M) ? (k != null && M === "onScroll" && je("scroll", e), c || b === k || (c = [])) : (c = c || []).push(M, k));
      }
      i && (c = c || []).push("style", i);
      var M = c;
      (t.updateQueue = M) && (t.flags |= 4);
    }
  }, uf = function(e, t, i, s) {
    i !== s && (t.flags |= 4);
  };
  function ai(e, t) {
    if (!Re) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var i = null; t !== null; ) t.alternate !== null && (i = t), t = t.sibling;
        i === null ? e.tail = null : i.sibling = null;
        break;
      case "collapsed":
        i = e.tail;
        for (var s = null; i !== null; ) i.alternate !== null && (s = i), i = i.sibling;
        s === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null;
    }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, s = 0;
    if (t) for (var l = e.child; l !== null; ) i |= l.lanes | l.childLanes, s |= l.subtreeFlags & 14680064, s |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) i |= l.lanes | l.childLanes, s |= l.subtreeFlags, s |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= s, e.childLanes = i, t;
  }
  function Ny(e, t, i) {
    var s = t.pendingProps;
    switch (ca(t), t.tag) {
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
        return st(t.type) && no(), Qe(t), null;
      case 3:
        return s = t.stateNode, fr(), Me(ot), Me(qe), Sa(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (ao(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Et !== null && (Ja(Et), Et = null))), $a(e, t), Qe(t), null;
      case 5:
        ba(t);
        var l = Ln(ni.current);
        if (i = t.type, e !== null && t.stateNode != null) lf(e, t, i, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Qe(t), null;
          }
          if (e = Ln(It.current), ao(t)) {
            s = t.stateNode, i = t.type;
            var c = t.memoizedProps;
            switch (s[_t] = t, s[Qr] = c, e = (t.mode & 1) !== 0, i) {
              case "dialog":
                je("cancel", s), je("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                je("load", s);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Yr.length; l++) je(Yr[l], s);
                break;
              case "source":
                je("error", s);
                break;
              case "img":
              case "image":
              case "link":
                je(
                  "error",
                  s
                ), je("load", s);
                break;
              case "details":
                je("toggle", s);
                break;
              case "input":
                $u(s, c), je("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!c.multiple }, je("invalid", s);
                break;
              case "textarea":
                Hu(s, c), je("invalid", s);
            }
            ks(i, c), l = null;
            for (var h in c) if (c.hasOwnProperty(h)) {
              var b = c[h];
              h === "children" ? typeof b == "string" ? s.textContent !== b && (c.suppressHydrationWarning !== !0 && Ji(s.textContent, b, e), l = ["children", b]) : typeof b == "number" && s.textContent !== "" + b && (c.suppressHydrationWarning !== !0 && Ji(
                s.textContent,
                b,
                e
              ), l = ["children", "" + b]) : u.hasOwnProperty(h) && b != null && h === "onScroll" && je("scroll", s);
            }
            switch (i) {
              case "input":
                Ri(s), Wu(s, c, !0);
                break;
              case "textarea":
                Ri(s), Gu(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (s.onclick = eo);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Yu(i)), e === "http://www.w3.org/1999/xhtml" ? i === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = h.createElement(i, { is: s.is }) : (e = h.createElement(i), i === "select" && (h = e, s.multiple ? h.multiple = !0 : s.size && (h.size = s.size))) : e = h.createElementNS(e, i), e[_t] = t, e[Qr] = s, af(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = Ss(i, s), i) {
                case "dialog":
                  je("cancel", e), je("close", e), l = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  je("load", e), l = s;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Yr.length; l++) je(Yr[l], e);
                  l = s;
                  break;
                case "source":
                  je("error", e), l = s;
                  break;
                case "img":
                case "image":
                case "link":
                  je(
                    "error",
                    e
                  ), je("load", e), l = s;
                  break;
                case "details":
                  je("toggle", e), l = s;
                  break;
                case "input":
                  $u(e, s), l = ys(e, s), je("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = G({}, s, { value: void 0 }), je("invalid", e);
                  break;
                case "textarea":
                  Hu(e, s), l = ws(e, s), je("invalid", e);
                  break;
                default:
                  l = s;
              }
              ks(i, l), b = l;
              for (c in b) if (b.hasOwnProperty(c)) {
                var k = b[c];
                c === "style" ? Qu(e, k) : c === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && qu(e, k)) : c === "children" ? typeof k == "string" ? (i !== "textarea" || k !== "") && Mr(e, k) : typeof k == "number" && Mr(e, "" + k) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (u.hasOwnProperty(c) ? k != null && c === "onScroll" && je("scroll", e) : k != null && B(e, c, k, h));
              }
              switch (i) {
                case "input":
                  Ri(e), Wu(e, s, !1);
                  break;
                case "textarea":
                  Ri(e), Gu(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + ve(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, c = s.value, c != null ? Gn(e, !!s.multiple, c, !1) : s.defaultValue != null && Gn(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = eo);
              }
              switch (i) {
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
        return Qe(t), null;
      case 6:
        if (e && t.stateNode != null) uf(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (i = Ln(ni.current), Ln(It.current), ao(t)) {
            if (s = t.stateNode, i = t.memoizedProps, s[_t] = t, (c = s.nodeValue !== i) && (e = pt, e !== null)) switch (e.tag) {
              case 3:
                Ji(s.nodeValue, i, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ji(s.nodeValue, i, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else s = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(s), s[_t] = t, t.stateNode = s;
        }
        return Qe(t), null;
      case 13:
        if (Me(Ae), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Re && ht !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) dd(), lr(), t.flags |= 98560, c = !1;
          else if (c = ao(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(o(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
              c[_t] = t;
            } else lr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), c = !1;
          } else Et !== null && (Ja(Et), Et = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = i, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ae.current & 1) !== 0 ? Oe === 0 && (Oe = 3) : nl())), t.updateQueue !== null && (t.flags |= 4), Qe(t), null);
      case 4:
        return fr(), $a(e, t), e === null && qr(t.stateNode.containerInfo), Qe(t), null;
      case 10:
        return ga(t.type._context), Qe(t), null;
      case 17:
        return st(t.type) && no(), Qe(t), null;
      case 19:
        if (Me(Ae), c = t.memoizedState, c === null) return Qe(t), null;
        if (s = (t.flags & 128) !== 0, h = c.rendering, h === null) if (s) ai(c, !1);
        else {
          if (Oe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = ho(e), h !== null) {
              for (t.flags |= 128, ai(c, !1), s = h.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = i, i = t.child; i !== null; ) c = i, e = s, c.flags &= 14680066, h = c.alternate, h === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = h.childLanes, c.lanes = h.lanes, c.child = h.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = h.memoizedProps, c.memoizedState = h.memoizedState, c.updateQueue = h.updateQueue, c.type = h.type, e = h.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), i = i.sibling;
              return Pe(Ae, Ae.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && Ve() > gr && (t.flags |= 128, s = !0, ai(c, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = ho(h), e !== null) {
            if (t.flags |= 128, s = !0, i = e.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), ai(c, !0), c.tail === null && c.tailMode === "hidden" && !h.alternate && !Re) return Qe(t), null;
          } else 2 * Ve() - c.renderingStartTime > gr && i !== 1073741824 && (t.flags |= 128, s = !0, ai(c, !1), t.lanes = 4194304);
          c.isBackwards ? (h.sibling = t.child, t.child = h) : (i = c.last, i !== null ? i.sibling = h : t.child = h, c.last = h);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = Ve(), t.sibling = null, i = Ae.current, Pe(Ae, s ? i & 1 | 2 : i & 1), t) : (Qe(t), null);
      case 22:
      case 23:
        return tl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (mt & 1073741824) !== 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function _y(e, t) {
    switch (ca(t), t.tag) {
      case 1:
        return st(t.type) && no(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return fr(), Me(ot), Me(qe), Sa(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ba(t), null;
      case 13:
        if (Me(Ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          lr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Me(Ae), null;
      case 4:
        return fr(), null;
      case 10:
        return ga(t.type._context), null;
      case 22:
      case 23:
        return tl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var So = !1, Ze = !1, Iy = typeof WeakSet == "function" ? WeakSet : Set, X = null;
  function hr(e, t) {
    var i = e.ref;
    if (i !== null) if (typeof i == "function") try {
      i(null);
    } catch (s) {
      De(e, t, s);
    }
    else i.current = null;
  }
  function Ua(e, t, i) {
    try {
      i();
    } catch (s) {
      De(e, t, s);
    }
  }
  var cf = !1;
  function Fy(e, t) {
    if (ta = $i, e = Bc(), Gs(e)) {
      if ("selectionStart" in e) var i = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        i = (i = e.ownerDocument) && i.defaultView || window;
        var s = i.getSelection && i.getSelection();
        if (s && s.rangeCount !== 0) {
          i = s.anchorNode;
          var l = s.anchorOffset, c = s.focusNode;
          s = s.focusOffset;
          try {
            i.nodeType, c.nodeType;
          } catch {
            i = null;
            break e;
          }
          var h = 0, b = -1, k = -1, M = 0, _ = 0, F = e, N = null;
          t: for (; ; ) {
            for (var q; F !== i || l !== 0 && F.nodeType !== 3 || (b = h + l), F !== c || s !== 0 && F.nodeType !== 3 || (k = h + s), F.nodeType === 3 && (h += F.nodeValue.length), (q = F.firstChild) !== null; )
              N = F, F = q;
            for (; ; ) {
              if (F === e) break t;
              if (N === i && ++M === l && (b = h), N === c && ++_ === s && (k = h), (q = F.nextSibling) !== null) break;
              F = N, N = F.parentNode;
            }
            F = q;
          }
          i = b === -1 || k === -1 ? null : { start: b, end: k };
        } else i = null;
      }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (na = { focusedElem: e, selectionRange: i }, $i = !1, X = t; X !== null; ) if (t = X, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, X = e;
    else for (; X !== null; ) {
      t = X;
      try {
        var Z = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Z !== null) {
              var te = Z.memoizedProps, Ne = Z.memoizedState, E = t.stateNode, S = E.getSnapshotBeforeUpdate(t.elementType === t.type ? te : Pt(t.type, te), Ne);
              E.__reactInternalSnapshotBeforeUpdate = S;
            }
            break;
          case 3:
            var P = t.stateNode.containerInfo;
            P.nodeType === 1 ? P.textContent = "" : P.nodeType === 9 && P.documentElement && P.removeChild(P.documentElement);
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
        De(t, t.return, H);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, X = e;
        break;
      }
      X = t.return;
    }
    return Z = cf, cf = !1, Z;
  }
  function li(e, t, i) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && Ua(t, i, c);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function Co(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var i = t = t.next;
      do {
        if ((i.tag & e) === e) {
          var s = i.create;
          i.destroy = s();
        }
        i = i.next;
      } while (i !== t);
    }
  }
  function Wa(e) {
    var t = e.ref;
    if (t !== null) {
      var i = e.stateNode;
      switch (e.tag) {
        case 5:
          e = i;
          break;
        default:
          e = i;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function df(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, df(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[_t], delete t[Qr], delete t[sa], delete t[by], delete t[ky])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ff(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function pf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ff(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ha(e, t, i) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? i.nodeType === 8 ? i.parentNode.insertBefore(e, t) : i.insertBefore(e, t) : (i.nodeType === 8 ? (t = i.parentNode, t.insertBefore(e, i)) : (t = i, t.appendChild(e)), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = eo));
    else if (s !== 4 && (e = e.child, e !== null)) for (Ha(e, t, i), e = e.sibling; e !== null; ) Ha(e, t, i), e = e.sibling;
  }
  function Ka(e, t, i) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? i.insertBefore(e, t) : i.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (Ka(e, t, i), e = e.sibling; e !== null; ) Ka(e, t, i), e = e.sibling;
  }
  var He = null, jt = !1;
  function hn(e, t, i) {
    for (i = i.child; i !== null; ) hf(e, t, i), i = i.sibling;
  }
  function hf(e, t, i) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(Ni, i);
    } catch {
    }
    switch (i.tag) {
      case 5:
        Ze || hr(i, t);
      case 6:
        var s = He, l = jt;
        He = null, hn(e, t, i), He = s, jt = l, He !== null && (jt ? (e = He, i = i.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(i) : e.removeChild(i)) : He.removeChild(i.stateNode));
        break;
      case 18:
        He !== null && (jt ? (e = He, i = i.stateNode, e.nodeType === 8 ? oa(e.parentNode, i) : e.nodeType === 1 && oa(e, i), Or(e)) : oa(He, i.stateNode));
        break;
      case 4:
        s = He, l = jt, He = i.stateNode.containerInfo, jt = !0, hn(e, t, i), He = s, jt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (s = i.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var c = l, h = c.destroy;
            c = c.tag, h !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Ua(i, t, h), l = l.next;
          } while (l !== s);
        }
        hn(e, t, i);
        break;
      case 1:
        if (!Ze && (hr(i, t), s = i.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = i.memoizedProps, s.state = i.memoizedState, s.componentWillUnmount();
        } catch (b) {
          De(i, t, b);
        }
        hn(e, t, i);
        break;
      case 21:
        hn(e, t, i);
        break;
      case 22:
        i.mode & 1 ? (Ze = (s = Ze) || i.memoizedState !== null, hn(e, t, i), Ze = s) : hn(e, t, i);
        break;
      default:
        hn(e, t, i);
    }
  }
  function mf(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var i = e.stateNode;
      i === null && (i = e.stateNode = new Iy()), t.forEach(function(s) {
        var l = Yy.bind(null, e, s);
        i.has(s) || (i.add(s), s.then(l, l));
      });
    }
  }
  function Mt(e, t) {
    var i = t.deletions;
    if (i !== null) for (var s = 0; s < i.length; s++) {
      var l = i[s];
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
        if (He === null) throw Error(o(160));
        hf(c, h, l), He = null, jt = !1;
        var k = l.alternate;
        k !== null && (k.return = null), l.return = null;
      } catch (M) {
        De(l, t, M);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) gf(t, e), t = t.sibling;
  }
  function gf(e, t) {
    var i = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Mt(t, e), Ot(e), s & 4) {
          try {
            li(3, e, e.return), Co(3, e);
          } catch (te) {
            De(e, e.return, te);
          }
          try {
            li(5, e, e.return);
          } catch (te) {
            De(e, e.return, te);
          }
        }
        break;
      case 1:
        Mt(t, e), Ot(e), s & 512 && i !== null && hr(i, i.return);
        break;
      case 5:
        if (Mt(t, e), Ot(e), s & 512 && i !== null && hr(i, i.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Mr(l, "");
          } catch (te) {
            De(e, e.return, te);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, h = i !== null ? i.memoizedProps : c, b = e.type, k = e.updateQueue;
          if (e.updateQueue = null, k !== null) try {
            b === "input" && c.type === "radio" && c.name != null && Uu(l, c), Ss(b, h);
            var M = Ss(b, c);
            for (h = 0; h < k.length; h += 2) {
              var _ = k[h], F = k[h + 1];
              _ === "style" ? Qu(l, F) : _ === "dangerouslySetInnerHTML" ? qu(l, F) : _ === "children" ? Mr(l, F) : B(l, _, F, M);
            }
            switch (b) {
              case "input":
                vs(l, c);
                break;
              case "textarea":
                Ku(l, c);
                break;
              case "select":
                var N = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var q = c.value;
                q != null ? Gn(l, !!c.multiple, q, !1) : N !== !!c.multiple && (c.defaultValue != null ? Gn(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Gn(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[Qr] = c;
          } catch (te) {
            De(e, e.return, te);
          }
        }
        break;
      case 6:
        if (Mt(t, e), Ot(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (te) {
            De(e, e.return, te);
          }
        }
        break;
      case 3:
        if (Mt(t, e), Ot(e), s & 4 && i !== null && i.memoizedState.isDehydrated) try {
          Or(t.containerInfo);
        } catch (te) {
          De(e, e.return, te);
        }
        break;
      case 4:
        Mt(t, e), Ot(e);
        break;
      case 13:
        Mt(t, e), Ot(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (qa = Ve())), s & 4 && mf(e);
        break;
      case 22:
        if (_ = i !== null && i.memoizedState !== null, e.mode & 1 ? (Ze = (M = Ze) || _, Mt(t, e), Ze = M) : Mt(t, e), Ot(e), s & 8192) {
          if (M = e.memoizedState !== null, (e.stateNode.isHidden = M) && !_ && (e.mode & 1) !== 0) for (X = e, _ = e.child; _ !== null; ) {
            for (F = X = _; X !== null; ) {
              switch (N = X, q = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  li(4, N, N.return);
                  break;
                case 1:
                  hr(N, N.return);
                  var Z = N.stateNode;
                  if (typeof Z.componentWillUnmount == "function") {
                    s = N, i = N.return;
                    try {
                      t = s, Z.props = t.memoizedProps, Z.state = t.memoizedState, Z.componentWillUnmount();
                    } catch (te) {
                      De(s, i, te);
                    }
                  }
                  break;
                case 5:
                  hr(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    xf(F);
                    continue;
                  }
              }
              q !== null ? (q.return = N, X = q) : xf(F);
            }
            _ = _.sibling;
          }
          e: for (_ = null, F = e; ; ) {
            if (F.tag === 5) {
              if (_ === null) {
                _ = F;
                try {
                  l = F.stateNode, M ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (b = F.stateNode, k = F.memoizedProps.style, h = k != null && k.hasOwnProperty("display") ? k.display : null, b.style.display = Xu("display", h));
                } catch (te) {
                  De(e, e.return, te);
                }
              }
            } else if (F.tag === 6) {
              if (_ === null) try {
                F.stateNode.nodeValue = M ? "" : F.memoizedProps;
              } catch (te) {
                De(e, e.return, te);
              }
            } else if ((F.tag !== 22 && F.tag !== 23 || F.memoizedState === null || F === e) && F.child !== null) {
              F.child.return = F, F = F.child;
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              _ === F && (_ = null), F = F.return;
            }
            _ === F && (_ = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        Mt(t, e), Ot(e), s & 4 && mf(e);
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
          for (var i = e.return; i !== null; ) {
            if (ff(i)) {
              var s = i;
              break e;
            }
            i = i.return;
          }
          throw Error(o(160));
        }
        switch (s.tag) {
          case 5:
            var l = s.stateNode;
            s.flags & 32 && (Mr(l, ""), s.flags &= -33);
            var c = pf(e);
            Ka(e, c, l);
            break;
          case 3:
          case 4:
            var h = s.stateNode.containerInfo, b = pf(e);
            Ha(e, b, h);
            break;
          default:
            throw Error(o(161));
        }
      } catch (k) {
        De(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Oy(e, t, i) {
    X = e, yf(e);
  }
  function yf(e, t, i) {
    for (var s = (e.mode & 1) !== 0; X !== null; ) {
      var l = X, c = l.child;
      if (l.tag === 22 && s) {
        var h = l.memoizedState !== null || So;
        if (!h) {
          var b = l.alternate, k = b !== null && b.memoizedState !== null || Ze;
          b = So;
          var M = Ze;
          if (So = h, (Ze = k) && !M) for (X = l; X !== null; ) h = X, k = h.child, h.tag === 22 && h.memoizedState !== null ? wf(l) : k !== null ? (k.return = h, X = k) : wf(l);
          for (; c !== null; ) X = c, yf(c), c = c.sibling;
          X = l, So = b, Ze = M;
        }
        vf(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, X = c) : vf(e);
    }
  }
  function vf(e) {
    for (; X !== null; ) {
      var t = X;
      if ((t.flags & 8772) !== 0) {
        var i = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ze || Co(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Ze) if (i === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? i.memoizedProps : Pt(t.type, i.memoizedProps);
                s.componentDidUpdate(l, i.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && vd(t, c, s);
              break;
            case 3:
              var h = t.updateQueue;
              if (h !== null) {
                if (i = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    i = t.child.stateNode;
                    break;
                  case 1:
                    i = t.child.stateNode;
                }
                vd(t, h, i);
              }
              break;
            case 5:
              var b = t.stateNode;
              if (i === null && t.flags & 4) {
                i = b;
                var k = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    k.autoFocus && i.focus();
                    break;
                  case "img":
                    k.src && (i.src = k.src);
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
                var M = t.alternate;
                if (M !== null) {
                  var _ = M.memoizedState;
                  if (_ !== null) {
                    var F = _.dehydrated;
                    F !== null && Or(F);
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
          Ze || t.flags & 512 && Wa(t);
        } catch (N) {
          De(t, t.return, N);
        }
      }
      if (t === e) {
        X = null;
        break;
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, X = i;
        break;
      }
      X = t.return;
    }
  }
  function xf(e) {
    for (; X !== null; ) {
      var t = X;
      if (t === e) {
        X = null;
        break;
      }
      var i = t.sibling;
      if (i !== null) {
        i.return = t.return, X = i;
        break;
      }
      X = t.return;
    }
  }
  function wf(e) {
    for (; X !== null; ) {
      var t = X;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var i = t.return;
            try {
              Co(4, t);
            } catch (k) {
              De(t, i, k);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (k) {
                De(t, l, k);
              }
            }
            var c = t.return;
            try {
              Wa(t);
            } catch (k) {
              De(t, c, k);
            }
            break;
          case 5:
            var h = t.return;
            try {
              Wa(t);
            } catch (k) {
              De(t, h, k);
            }
        }
      } catch (k) {
        De(t, t.return, k);
      }
      if (t === e) {
        X = null;
        break;
      }
      var b = t.sibling;
      if (b !== null) {
        b.return = t.return, X = b;
        break;
      }
      X = t.return;
    }
  }
  var By = Math.ceil, To = $.ReactCurrentDispatcher, Ga = $.ReactCurrentOwner, wt = $.ReactCurrentBatchConfig, xe = 0, Ue = null, _e = null, Ke = 0, mt = 0, mr = un(0), Oe = 0, ui = null, Vn = 0, Eo = 0, Ya = 0, ci = null, lt = null, qa = 0, gr = 1 / 0, Zt = null, Po = !1, Xa = null, mn = null, jo = !1, gn = null, Mo = 0, di = 0, Qa = null, Ro = -1, Ao = 0;
  function nt() {
    return (xe & 6) !== 0 ? Ve() : Ro !== -1 ? Ro : Ro = Ve();
  }
  function yn(e) {
    return (e.mode & 1) === 0 ? 1 : (xe & 2) !== 0 && Ke !== 0 ? Ke & -Ke : Cy.transition !== null ? (Ao === 0 && (Ao = fc()), Ao) : (e = Se, e !== 0 || (e = window.event, e = e === void 0 ? 16 : bc(e.type)), e);
  }
  function Rt(e, t, i, s) {
    if (50 < di) throw di = 0, Qa = null, Error(o(185));
    Vr(e, i, s), ((xe & 2) === 0 || e !== Ue) && (e === Ue && ((xe & 2) === 0 && (Eo |= i), Oe === 4 && vn(e, Ke)), ut(e, s), i === 1 && xe === 0 && (t.mode & 1) === 0 && (gr = Ve() + 500, io && dn()));
  }
  function ut(e, t) {
    var i = e.callbackNode;
    Cg(e, t);
    var s = Fi(e, e === Ue ? Ke : 0);
    if (s === 0) i !== null && uc(i), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (i != null && uc(i), t === 1) e.tag === 0 ? Sy(kf.bind(null, e)) : sd(kf.bind(null, e)), xy(function() {
        (xe & 6) === 0 && dn();
      }), i = null;
      else {
        switch (pc(s)) {
          case 1:
            i = Rs;
            break;
          case 4:
            i = cc;
            break;
          case 16:
            i = Vi;
            break;
          case 536870912:
            i = dc;
            break;
          default:
            i = Vi;
        }
        i = Rf(i, bf.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = i;
    }
  }
  function bf(e, t) {
    if (Ro = -1, Ao = 0, (xe & 6) !== 0) throw Error(o(327));
    var i = e.callbackNode;
    if (yr() && e.callbackNode !== i) return null;
    var s = Fi(e, e === Ue ? Ke : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = zo(e, s);
    else {
      t = s;
      var l = xe;
      xe |= 2;
      var c = Cf();
      (Ue !== e || Ke !== t) && (Zt = null, gr = Ve() + 500, _n(e, t));
      do
        try {
          Wy();
          break;
        } catch (b) {
          Sf(e, b);
        }
      while (!0);
      ma(), To.current = c, xe = l, _e !== null ? t = 0 : (Ue = null, Ke = 0, t = Oe);
    }
    if (t !== 0) {
      if (t === 2 && (l = As(e), l !== 0 && (s = l, t = Za(e, l))), t === 1) throw i = ui, _n(e, 0), vn(e, s), ut(e, Ve()), i;
      if (t === 6) vn(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !$y(l) && (t = zo(e, s), t === 2 && (c = As(e), c !== 0 && (s = c, t = Za(e, c))), t === 1)) throw i = ui, _n(e, 0), vn(e, s), ut(e, Ve()), i;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            In(e, lt, Zt);
            break;
          case 3:
            if (vn(e, s), (s & 130023424) === s && (t = qa + 500 - Ve(), 10 < t)) {
              if (Fi(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                nt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = ia(In.bind(null, e, lt, Zt), t);
              break;
            }
            In(e, lt, Zt);
            break;
          case 4:
            if (vn(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var h = 31 - Ct(s);
              c = 1 << h, h = t[h], h > l && (l = h), s &= ~c;
            }
            if (s = l, s = Ve() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * By(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = ia(In.bind(null, e, lt, Zt), s);
              break;
            }
            In(e, lt, Zt);
            break;
          case 5:
            In(e, lt, Zt);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return ut(e, Ve()), e.callbackNode === i ? bf.bind(null, e) : null;
  }
  function Za(e, t) {
    var i = ci;
    return e.current.memoizedState.isDehydrated && (_n(e, t).flags |= 256), e = zo(e, t), e !== 2 && (t = lt, lt = i, t !== null && Ja(t)), e;
  }
  function Ja(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function $y(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var i = t.updateQueue;
        if (i !== null && (i = i.stores, i !== null)) for (var s = 0; s < i.length; s++) {
          var l = i[s], c = l.getSnapshot;
          l = l.value;
          try {
            if (!Tt(c(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (i = t.child, t.subtreeFlags & 16384 && i !== null) i.return = t, t = i;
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
  function vn(e, t) {
    for (t &= ~Ya, t &= ~Eo, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var i = 31 - Ct(t), s = 1 << i;
      e[i] = -1, t &= ~s;
    }
  }
  function kf(e) {
    if ((xe & 6) !== 0) throw Error(o(327));
    yr();
    var t = Fi(e, 0);
    if ((t & 1) === 0) return ut(e, Ve()), null;
    var i = zo(e, t);
    if (e.tag !== 0 && i === 2) {
      var s = As(e);
      s !== 0 && (t = s, i = Za(e, s));
    }
    if (i === 1) throw i = ui, _n(e, 0), vn(e, t), ut(e, Ve()), i;
    if (i === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, In(e, lt, Zt), ut(e, Ve()), null;
  }
  function el(e, t) {
    var i = xe;
    xe |= 1;
    try {
      return e(t);
    } finally {
      xe = i, xe === 0 && (gr = Ve() + 500, io && dn());
    }
  }
  function Nn(e) {
    gn !== null && gn.tag === 0 && (xe & 6) === 0 && yr();
    var t = xe;
    xe |= 1;
    var i = wt.transition, s = Se;
    try {
      if (wt.transition = null, Se = 1, e) return e();
    } finally {
      Se = s, wt.transition = i, xe = t, (xe & 6) === 0 && dn();
    }
  }
  function tl() {
    mt = mr.current, Me(mr);
  }
  function _n(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var i = e.timeoutHandle;
    if (i !== -1 && (e.timeoutHandle = -1, vy(i)), _e !== null) for (i = _e.return; i !== null; ) {
      var s = i;
      switch (ca(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && no();
          break;
        case 3:
          fr(), Me(ot), Me(qe), Sa();
          break;
        case 5:
          ba(s);
          break;
        case 4:
          fr();
          break;
        case 13:
          Me(Ae);
          break;
        case 19:
          Me(Ae);
          break;
        case 10:
          ga(s.type._context);
          break;
        case 22:
        case 23:
          tl();
      }
      i = i.return;
    }
    if (Ue = e, _e = e = xn(e.current, null), Ke = mt = t, Oe = 0, ui = null, Ya = Eo = Vn = 0, lt = ci = null, zn !== null) {
      for (t = 0; t < zn.length; t++) if (i = zn[t], s = i.interleaved, s !== null) {
        i.interleaved = null;
        var l = s.next, c = i.pending;
        if (c !== null) {
          var h = c.next;
          c.next = l, s.next = h;
        }
        i.pending = s;
      }
      zn = null;
    }
    return e;
  }
  function Sf(e, t) {
    do {
      var i = _e;
      try {
        if (ma(), mo.current = xo, go) {
          for (var s = ze.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          go = !1;
        }
        if (Dn = 0, $e = Fe = ze = null, ri = !1, ii = 0, Ga.current = null, i === null || i.return === null) {
          Oe = 1, ui = t, _e = null;
          break;
        }
        e: {
          var c = e, h = i.return, b = i, k = t;
          if (t = Ke, b.flags |= 32768, k !== null && typeof k == "object" && typeof k.then == "function") {
            var M = k, _ = b, F = _.tag;
            if ((_.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var N = _.alternate;
              N ? (_.updateQueue = N.updateQueue, _.memoizedState = N.memoizedState, _.lanes = N.lanes) : (_.updateQueue = null, _.memoizedState = null);
            }
            var q = Gd(h);
            if (q !== null) {
              q.flags &= -257, Yd(q, h, b, c, t), q.mode & 1 && Kd(c, M, t), t = q, k = M;
              var Z = t.updateQueue;
              if (Z === null) {
                var te = /* @__PURE__ */ new Set();
                te.add(k), t.updateQueue = te;
              } else Z.add(k);
              break e;
            } else {
              if ((t & 1) === 0) {
                Kd(c, M, t), nl();
                break e;
              }
              k = Error(o(426));
            }
          } else if (Re && b.mode & 1) {
            var Ne = Gd(h);
            if (Ne !== null) {
              (Ne.flags & 65536) === 0 && (Ne.flags |= 256), Yd(Ne, h, b, c, t), pa(pr(k, b));
              break e;
            }
          }
          c = k = pr(k, b), Oe !== 4 && (Oe = 2), ci === null ? ci = [c] : ci.push(c), c = h;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var E = Wd(c, k, t);
                yd(c, E);
                break e;
              case 1:
                b = k;
                var S = c.type, P = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof S.getDerivedStateFromError == "function" || P !== null && typeof P.componentDidCatch == "function" && (mn === null || !mn.has(P)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var H = Hd(c, b, t);
                  yd(c, H);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        Ef(i);
      } catch (ne) {
        t = ne, _e === i && i !== null && (_e = i = i.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Cf() {
    var e = To.current;
    return To.current = xo, e === null ? xo : e;
  }
  function nl() {
    (Oe === 0 || Oe === 3 || Oe === 2) && (Oe = 4), Ue === null || (Vn & 268435455) === 0 && (Eo & 268435455) === 0 || vn(Ue, Ke);
  }
  function zo(e, t) {
    var i = xe;
    xe |= 2;
    var s = Cf();
    (Ue !== e || Ke !== t) && (Zt = null, _n(e, t));
    do
      try {
        Uy();
        break;
      } catch (l) {
        Sf(e, l);
      }
    while (!0);
    if (ma(), xe = i, To.current = s, _e !== null) throw Error(o(261));
    return Ue = null, Ke = 0, Oe;
  }
  function Uy() {
    for (; _e !== null; ) Tf(_e);
  }
  function Wy() {
    for (; _e !== null && !mg(); ) Tf(_e);
  }
  function Tf(e) {
    var t = Mf(e.alternate, e, mt);
    e.memoizedProps = e.pendingProps, t === null ? Ef(e) : _e = t, Ga.current = null;
  }
  function Ef(e) {
    var t = e;
    do {
      var i = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (i = Ny(i, t, mt), i !== null) {
          _e = i;
          return;
        }
      } else {
        if (i = _y(i, t), i !== null) {
          i.flags &= 32767, _e = i;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Oe = 6, _e = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        _e = t;
        return;
      }
      _e = t = e;
    } while (t !== null);
    Oe === 0 && (Oe = 5);
  }
  function In(e, t, i) {
    var s = Se, l = wt.transition;
    try {
      wt.transition = null, Se = 1, Hy(e, t, i, s);
    } finally {
      wt.transition = l, Se = s;
    }
    return null;
  }
  function Hy(e, t, i, s) {
    do
      yr();
    while (gn !== null);
    if ((xe & 6) !== 0) throw Error(o(327));
    i = e.finishedWork;
    var l = e.finishedLanes;
    if (i === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, i === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = i.lanes | i.childLanes;
    if (Tg(e, c), e === Ue && (_e = Ue = null, Ke = 0), (i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0 || jo || (jo = !0, Rf(Vi, function() {
      return yr(), null;
    })), c = (i.flags & 15990) !== 0, (i.subtreeFlags & 15990) !== 0 || c) {
      c = wt.transition, wt.transition = null;
      var h = Se;
      Se = 1;
      var b = xe;
      xe |= 4, Ga.current = null, Fy(e, i), gf(i, e), dy(na), $i = !!ta, na = ta = null, e.current = i, Oy(i), gg(), xe = b, Se = h, wt.transition = c;
    } else e.current = i;
    if (jo && (jo = !1, gn = e, Mo = l), c = e.pendingLanes, c === 0 && (mn = null), xg(i.stateNode), ut(e, Ve()), t !== null) for (s = e.onRecoverableError, i = 0; i < t.length; i++) l = t[i], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (Po) throw Po = !1, e = Xa, Xa = null, e;
    return (Mo & 1) !== 0 && e.tag !== 0 && yr(), c = e.pendingLanes, (c & 1) !== 0 ? e === Qa ? di++ : (di = 0, Qa = e) : di = 0, dn(), null;
  }
  function yr() {
    if (gn !== null) {
      var e = pc(Mo), t = wt.transition, i = Se;
      try {
        if (wt.transition = null, Se = 16 > e ? 16 : e, gn === null) var s = !1;
        else {
          if (e = gn, gn = null, Mo = 0, (xe & 6) !== 0) throw Error(o(331));
          var l = xe;
          for (xe |= 4, X = e.current; X !== null; ) {
            var c = X, h = c.child;
            if ((X.flags & 16) !== 0) {
              var b = c.deletions;
              if (b !== null) {
                for (var k = 0; k < b.length; k++) {
                  var M = b[k];
                  for (X = M; X !== null; ) {
                    var _ = X;
                    switch (_.tag) {
                      case 0:
                      case 11:
                      case 15:
                        li(8, _, c);
                    }
                    var F = _.child;
                    if (F !== null) F.return = _, X = F;
                    else for (; X !== null; ) {
                      _ = X;
                      var N = _.sibling, q = _.return;
                      if (df(_), _ === M) {
                        X = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = q, X = N;
                        break;
                      }
                      X = q;
                    }
                  }
                }
                var Z = c.alternate;
                if (Z !== null) {
                  var te = Z.child;
                  if (te !== null) {
                    Z.child = null;
                    do {
                      var Ne = te.sibling;
                      te.sibling = null, te = Ne;
                    } while (te !== null);
                  }
                }
                X = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && h !== null) h.return = c, X = h;
            else e: for (; X !== null; ) {
              if (c = X, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  li(9, c, c.return);
              }
              var E = c.sibling;
              if (E !== null) {
                E.return = c.return, X = E;
                break e;
              }
              X = c.return;
            }
          }
          var S = e.current;
          for (X = S; X !== null; ) {
            h = X;
            var P = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && P !== null) P.return = h, X = P;
            else e: for (h = S; X !== null; ) {
              if (b = X, (b.flags & 2048) !== 0) try {
                switch (b.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Co(9, b);
                }
              } catch (ne) {
                De(b, b.return, ne);
              }
              if (b === h) {
                X = null;
                break e;
              }
              var H = b.sibling;
              if (H !== null) {
                H.return = b.return, X = H;
                break e;
              }
              X = b.return;
            }
          }
          if (xe = l, dn(), Nt && typeof Nt.onPostCommitFiberRoot == "function") try {
            Nt.onPostCommitFiberRoot(Ni, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        Se = i, wt.transition = t;
      }
    }
    return !1;
  }
  function Pf(e, t, i) {
    t = pr(i, t), t = Wd(e, t, 1), e = pn(e, t, 1), t = nt(), e !== null && (Vr(e, 1, t), ut(e, t));
  }
  function De(e, t, i) {
    if (e.tag === 3) Pf(e, e, i);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Pf(t, e, i);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (mn === null || !mn.has(s))) {
          e = pr(i, e), e = Hd(t, e, 1), t = pn(t, e, 1), e = nt(), t !== null && (Vr(t, 1, e), ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ky(e, t, i) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = nt(), e.pingedLanes |= e.suspendedLanes & i, Ue === e && (Ke & i) === i && (Oe === 4 || Oe === 3 && (Ke & 130023424) === Ke && 500 > Ve() - qa ? _n(e, 0) : Ya |= i), ut(e, t);
  }
  function jf(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ii, Ii <<= 1, (Ii & 130023424) === 0 && (Ii = 4194304)));
    var i = nt();
    e = qt(e, t), e !== null && (Vr(e, t, i), ut(e, i));
  }
  function Gy(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), jf(e, i);
  }
  function Yy(e, t) {
    var i = 0;
    switch (e.tag) {
      case 13:
        var s = e.stateNode, l = e.memoizedState;
        l !== null && (i = l.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    s !== null && s.delete(t), jf(e, i);
  }
  var Mf;
  Mf = function(e, t, i) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || ot.current) at = !0;
    else {
      if ((e.lanes & i) === 0 && (t.flags & 128) === 0) return at = !1, Vy(e, t, i);
      at = (e.flags & 131072) !== 0;
    }
    else at = !1, Re && (t.flags & 1048576) !== 0 && ad(t, so, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ko(e, t), e = t.pendingProps;
        var l = or(t, qe.current);
        dr(t, i), l = Ea(null, t, s, e, l, i);
        var c = Pa();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, st(s) ? (c = !0, ro(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, xa(t), l.updater = wo, t.stateNode = l, l._reactInternals = t, La(t, s, e, i), t = _a(null, t, s, !0, c, i)) : (t.tag = 0, Re && c && ua(t), tt(null, t, l, i), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ko(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = Xy(s), e = Pt(s, e), l) {
            case 0:
              t = Na(null, t, s, e, i);
              break e;
            case 1:
              t = ef(null, t, s, e, i);
              break e;
            case 11:
              t = qd(null, t, s, e, i);
              break e;
            case 14:
              t = Xd(null, t, s, Pt(s.type, e), i);
              break e;
          }
          throw Error(o(
            306,
            s,
            ""
          ));
        }
        return t;
      case 0:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Pt(s, l), Na(e, t, s, l, i);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Pt(s, l), ef(e, t, s, l, i);
      case 3:
        e: {
          if (tf(t), e === null) throw Error(o(387));
          s = t.pendingProps, c = t.memoizedState, l = c.element, gd(e, t), po(t, s, null, i);
          var h = t.memoizedState;
          if (s = h.element, c.isDehydrated) if (c = { element: s, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = pr(Error(o(423)), t), t = nf(e, t, s, i, l);
            break e;
          } else if (s !== l) {
            l = pr(Error(o(424)), t), t = nf(e, t, s, i, l);
            break e;
          } else for (ht = ln(t.stateNode.containerInfo.firstChild), pt = t, Re = !0, Et = null, i = hd(t, null, s, i), t.child = i; i; ) i.flags = i.flags & -3 | 4096, i = i.sibling;
          else {
            if (lr(), s === l) {
              t = Qt(e, t, i);
              break e;
            }
            tt(e, t, s, i);
          }
          t = t.child;
        }
        return t;
      case 5:
        return xd(t), e === null && fa(t), s = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, h = l.children, ra(s, l) ? h = null : c !== null && ra(s, c) && (t.flags |= 32), Jd(e, t), tt(e, t, h, i), t.child;
      case 6:
        return e === null && fa(t), null;
      case 13:
        return rf(e, t, i);
      case 4:
        return wa(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = ur(t, null, s, i) : tt(e, t, s, i), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Pt(s, l), qd(e, t, s, l, i);
      case 7:
        return tt(e, t, t.pendingProps, i), t.child;
      case 8:
        return tt(e, t, t.pendingProps.children, i), t.child;
      case 12:
        return tt(e, t, t.pendingProps.children, i), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, c = t.memoizedProps, h = l.value, Pe(uo, s._currentValue), s._currentValue = h, c !== null) if (Tt(c.value, h)) {
            if (c.children === l.children && !ot.current) {
              t = Qt(e, t, i);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var b = c.dependencies;
            if (b !== null) {
              h = c.child;
              for (var k = b.firstContext; k !== null; ) {
                if (k.context === s) {
                  if (c.tag === 1) {
                    k = Xt(-1, i & -i), k.tag = 2;
                    var M = c.updateQueue;
                    if (M !== null) {
                      M = M.shared;
                      var _ = M.pending;
                      _ === null ? k.next = k : (k.next = _.next, _.next = k), M.pending = k;
                    }
                  }
                  c.lanes |= i, k = c.alternate, k !== null && (k.lanes |= i), ya(
                    c.return,
                    i,
                    t
                  ), b.lanes |= i;
                  break;
                }
                k = k.next;
              }
            } else if (c.tag === 10) h = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (h = c.return, h === null) throw Error(o(341));
              h.lanes |= i, b = h.alternate, b !== null && (b.lanes |= i), ya(h, i, t), h = c.sibling;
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
          tt(e, t, l.children, i), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, dr(t, i), l = vt(l), s = s(l), t.flags |= 1, tt(e, t, s, i), t.child;
      case 14:
        return s = t.type, l = Pt(s, t.pendingProps), l = Pt(s.type, l), Xd(e, t, s, l, i);
      case 15:
        return Qd(e, t, t.type, t.pendingProps, i);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Pt(s, l), ko(e, t), t.tag = 1, st(s) ? (e = !0, ro(t)) : e = !1, dr(t, i), $d(t, s, l), La(t, s, l, i), _a(null, t, s, !0, e, i);
      case 19:
        return sf(e, t, i);
      case 22:
        return Zd(e, t, i);
    }
    throw Error(o(156, t.tag));
  };
  function Rf(e, t) {
    return lc(e, t);
  }
  function qy(e, t, i, s) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function bt(e, t, i, s) {
    return new qy(e, t, i, s);
  }
  function rl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Xy(e) {
    if (typeof e == "function") return rl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ue) return 11;
      if (e === fe) return 14;
    }
    return 2;
  }
  function xn(e, t) {
    var i = e.alternate;
    return i === null ? (i = bt(e.tag, t, e.key, e.mode), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 14680064, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i;
  }
  function Lo(e, t, i, s, l, c) {
    var h = 2;
    if (s = e, typeof e == "function") rl(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case re:
        return Fn(i.children, l, c, t);
      case D:
        h = 8, l |= 8;
        break;
      case K:
        return e = bt(12, i, t, l | 2), e.elementType = K, e.lanes = c, e;
      case pe:
        return e = bt(13, i, t, l), e.elementType = pe, e.lanes = c, e;
      case de:
        return e = bt(19, i, t, l), e.elementType = de, e.lanes = c, e;
      case ke:
        return Do(i, l, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case I:
            h = 10;
            break e;
          case me:
            h = 9;
            break e;
          case ue:
            h = 11;
            break e;
          case fe:
            h = 14;
            break e;
          case ye:
            h = 16, s = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = bt(h, i, t, l), t.elementType = e, t.type = s, t.lanes = c, t;
  }
  function Fn(e, t, i, s) {
    return e = bt(7, e, s, t), e.lanes = i, e;
  }
  function Do(e, t, i, s) {
    return e = bt(22, e, s, t), e.elementType = ke, e.lanes = i, e.stateNode = { isHidden: !1 }, e;
  }
  function il(e, t, i) {
    return e = bt(6, e, null, t), e.lanes = i, e;
  }
  function ol(e, t, i) {
    return t = bt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = i, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Qy(e, t, i, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = zs(0), this.expirationTimes = zs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = zs(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function sl(e, t, i, s, l, c, h, b, k) {
    return e = new Qy(e, t, i, b, k), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = bt(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: s, isDehydrated: i, cache: null, transitions: null, pendingSuspenseBoundaries: null }, xa(c), e;
  }
  function Zy(e, t, i) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: se, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: i };
  }
  function Af(e) {
    if (!e) return cn;
    e = e._reactInternals;
    e: {
      if (Pn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (st(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var i = e.type;
      if (st(i)) return id(e, i, t);
    }
    return t;
  }
  function zf(e, t, i, s, l, c, h, b, k) {
    return e = sl(i, s, !0, e, l, c, h, b, k), e.context = Af(null), i = e.current, s = nt(), l = yn(i), c = Xt(s, l), c.callback = t ?? null, pn(i, c, l), e.current.lanes = l, Vr(e, l, s), ut(e, s), e;
  }
  function Vo(e, t, i, s) {
    var l = t.current, c = nt(), h = yn(l);
    return i = Af(i), t.context === null ? t.context = i : t.pendingContext = i, t = Xt(c, h), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = pn(l, t, h), e !== null && (Rt(e, l, h, c), fo(e, l, h)), h;
  }
  function No(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Lf(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function al(e, t) {
    Lf(e, t), (e = e.alternate) && Lf(e, t);
  }
  function Jy() {
    return null;
  }
  var Df = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ll(e) {
    this._internalRoot = e;
  }
  _o.prototype.render = ll.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Vo(e, t, null, null);
  }, _o.prototype.unmount = ll.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nn(function() {
        Vo(null, e, null, null);
      }), t[Ht] = null;
    }
  };
  function _o(e) {
    this._internalRoot = e;
  }
  _o.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = gc();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < on.length && t !== 0 && t < on[i].priority; i++) ;
      on.splice(i, 0, e), i === 0 && xc(e);
    }
  };
  function ul(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Io(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Vf() {
  }
  function ev(e, t, i, s, l) {
    if (l) {
      if (typeof s == "function") {
        var c = s;
        s = function() {
          var M = No(h);
          c.call(M);
        };
      }
      var h = zf(t, s, e, 0, null, !1, !1, "", Vf);
      return e._reactRootContainer = h, e[Ht] = h.current, qr(e.nodeType === 8 ? e.parentNode : e), Nn(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var b = s;
      s = function() {
        var M = No(k);
        b.call(M);
      };
    }
    var k = sl(e, 0, !1, null, null, !1, !1, "", Vf);
    return e._reactRootContainer = k, e[Ht] = k.current, qr(e.nodeType === 8 ? e.parentNode : e), Nn(function() {
      Vo(t, k, i, s);
    }), k;
  }
  function Fo(e, t, i, s, l) {
    var c = i._reactRootContainer;
    if (c) {
      var h = c;
      if (typeof l == "function") {
        var b = l;
        l = function() {
          var k = No(h);
          b.call(k);
        };
      }
      Vo(t, h, e, l);
    } else h = ev(i, t, e, l, s);
    return No(h);
  }
  hc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var i = Dr(t.pendingLanes);
          i !== 0 && (Ls(t, i | 1), ut(t, Ve()), (xe & 6) === 0 && (gr = Ve() + 500, dn()));
        }
        break;
      case 13:
        Nn(function() {
          var s = qt(e, 1);
          if (s !== null) {
            var l = nt();
            Rt(s, e, 1, l);
          }
        }), al(e, 1);
    }
  }, Ds = function(e) {
    if (e.tag === 13) {
      var t = qt(e, 134217728);
      if (t !== null) {
        var i = nt();
        Rt(t, e, 134217728, i);
      }
      al(e, 134217728);
    }
  }, mc = function(e) {
    if (e.tag === 13) {
      var t = yn(e), i = qt(e, t);
      if (i !== null) {
        var s = nt();
        Rt(i, e, t, s);
      }
      al(e, t);
    }
  }, gc = function() {
    return Se;
  }, yc = function(e, t) {
    var i = Se;
    try {
      return Se = e, t();
    } finally {
      Se = i;
    }
  }, Es = function(e, t, i) {
    switch (t) {
      case "input":
        if (vs(e, i), t = i.name, i.type === "radio" && t != null) {
          for (i = e; i.parentNode; ) i = i.parentNode;
          for (i = i.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < i.length; t++) {
            var s = i[t];
            if (s !== e && s.form === e.form) {
              var l = to(s);
              if (!l) throw Error(o(90));
              Bu(s), vs(s, l);
            }
          }
        }
        break;
      case "textarea":
        Ku(e, i);
        break;
      case "select":
        t = i.value, t != null && Gn(e, !!i.multiple, t, !1);
    }
  }, tc = el, nc = Nn;
  var tv = { usingClientEntryPoint: !1, Events: [Zr, rr, to, Ju, ec, el] }, fi = { findFiberByHostInstance: jn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, nv = { bundleType: fi.bundleType, version: fi.version, rendererPackageName: fi.rendererPackageName, rendererConfig: fi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: $.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = sc(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: fi.findFiberByHostInstance || Jy, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Oo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Oo.isDisabled && Oo.supportsFiber) try {
      Ni = Oo.inject(nv), Nt = Oo;
    } catch {
    }
  }
  return ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tv, ct.createPortal = function(e, t) {
    var i = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ul(t)) throw Error(o(200));
    return Zy(e, t, null, i);
  }, ct.createRoot = function(e, t) {
    if (!ul(e)) throw Error(o(299));
    var i = !1, s = "", l = Df;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = sl(e, 1, !1, null, null, i, !1, s, l), e[Ht] = t.current, qr(e.nodeType === 8 ? e.parentNode : e), new ll(t);
  }, ct.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = sc(t), e = e === null ? null : e.stateNode, e;
  }, ct.flushSync = function(e) {
    return Nn(e);
  }, ct.hydrate = function(e, t, i) {
    if (!Io(t)) throw Error(o(200));
    return Fo(null, e, t, !0, i);
  }, ct.hydrateRoot = function(e, t, i) {
    if (!ul(e)) throw Error(o(405));
    var s = i != null && i.hydratedSources || null, l = !1, c = "", h = Df;
    if (i != null && (i.unstable_strictMode === !0 && (l = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onRecoverableError !== void 0 && (h = i.onRecoverableError)), t = zf(t, null, e, 1, i ?? null, l, !1, c, h), e[Ht] = t.current, qr(e), s) for (e = 0; e < s.length; e++) i = s[e], l = i._getVersion, l = l(i._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [i, l] : t.mutableSourceEagerHydrationData.push(
      i,
      l
    );
    return new _o(t);
  }, ct.render = function(e, t, i) {
    if (!Io(t)) throw Error(o(200));
    return Fo(null, e, t, !1, i);
  }, ct.unmountComponentAtNode = function(e) {
    if (!Io(e)) throw Error(o(40));
    return e._reactRootContainer ? (Nn(function() {
      Fo(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ht] = null;
      });
    }), !0) : !1;
  }, ct.unstable_batchedUpdates = el, ct.unstable_renderSubtreeIntoContainer = function(e, t, i, s) {
    if (!Io(i)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Fo(e, t, i, !1, s);
  }, ct.version = "18.3.1-next-f1338f8080-20240426", ct;
}
var Uf;
function cv() {
  if (Uf) return fl.exports;
  Uf = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), fl.exports = uv(), fl.exports;
}
var Wf;
function dv() {
  if (Wf) return Bo;
  Wf = 1;
  var n = cv();
  return Bo.createRoot = n.createRoot, Bo.hydrateRoot = n.hydrateRoot, Bo;
}
var fv = dv(), z = su();
const au = z.createContext({});
function lu(n) {
  const r = z.useRef(null);
  return r.current === null && (r.current = n()), r.current;
}
const pv = typeof window < "u", uu = pv ? z.useLayoutEffect : z.useEffect, fs = /* @__PURE__ */ z.createContext(null);
function cu(n, r) {
  n.indexOf(r) === -1 && n.push(r);
}
function ts(n, r) {
  const o = n.indexOf(r);
  o > -1 && n.splice(o, 1);
}
const Wt = (n, r, o) => o > r ? r : o < n ? n : o;
function Hf(n, r) {
  return r ? `${n}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${r}` : n;
}
let Ti = () => {
}, Sn = () => {
};
var gh;
typeof process < "u" && ((gh = process.env) == null ? void 0 : gh.NODE_ENV) !== "production" && (Ti = (n, r, o) => {
  !n && typeof console < "u" && console.warn(Hf(r, o));
}, Sn = (n, r, o) => {
  if (!n)
    throw new Error(Hf(r, o));
});
const Cn = {}, yh = (n) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n), vh = (n) => typeof n == "object" && n !== null, xh = (n) => /^0[^.\s]+$/u.test(n);
// @__NO_SIDE_EFFECTS__
function wh(n) {
  let r;
  return () => (r === void 0 && (r = n()), r);
}
const St = /* @__NO_SIDE_EFFECTS__ */ (n) => n, Ei = (...n) => n.reduce((r, o) => (a) => o(r(a))), bi = /* @__NO_SIDE_EFFECTS__ */ (n, r, o) => {
  const a = r - n;
  return a ? (o - n) / a : 1;
};
class du {
  constructor() {
    this.subscriptions = [];
  }
  add(r) {
    return cu(this.subscriptions, r), () => ts(this.subscriptions, r);
  }
  notify(r, o, a) {
    const u = this.subscriptions.length;
    if (u)
      if (u === 1)
        this.subscriptions[0](r, o, a);
      else
        for (let f = 0; f < u; f++) {
          const d = this.subscriptions[f];
          d && d(r, o, a);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const dt = /* @__NO_SIDE_EFFECTS__ */ (n) => n * 1e3, kt = /* @__NO_SIDE_EFFECTS__ */ (n) => n / 1e3, bh = /* @__NO_SIDE_EFFECTS__ */ (n, r) => r ? n * (1e3 / r) : 0, kh = (n, r, o) => (((1 - 3 * o + 3 * r) * n + (3 * o - 6 * r)) * n + 3 * r) * n, hv = 1e-7, mv = 12;
function gv(n, r, o, a, u) {
  let f, d, p = 0;
  do
    d = r + (o - r) / 2, f = kh(d, a, u) - n, f > 0 ? o = d : r = d;
  while (Math.abs(f) > hv && ++p < mv);
  return d;
}
// @__NO_SIDE_EFFECTS__
function Pi(n, r, o, a) {
  if (n === r && o === a)
    return St;
  const u = (f) => gv(f, 0, 1, n, o);
  return (f) => f === 0 || f === 1 ? f : kh(u(f), r, a);
}
const Sh = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => r <= 0.5 ? n(2 * r) / 2 : (2 - n(2 * (1 - r))) / 2, Ch = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => 1 - n(1 - r), Th = /* @__PURE__ */ Pi(0.33, 1.53, 0.69, 0.99), fu = /* @__PURE__ */ Ch(Th), Eh = /* @__PURE__ */ Sh(fu), Ph = (n) => n >= 1 ? 1 : (n *= 2) < 1 ? 0.5 * fu(n) : 0.5 * (2 - Math.pow(2, -10 * (n - 1))), pu = (n) => 1 - Math.sin(Math.acos(n)), jh = /* @__PURE__ */ Ch(pu), Mh = /* @__PURE__ */ Sh(pu), yv = /* @__PURE__ */ Pi(0.42, 0, 1, 1), vv = /* @__PURE__ */ Pi(0, 0, 0.58, 1), Rh = /* @__PURE__ */ Pi(0.42, 0, 0.58, 1), xv = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] != "number", Ah = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] == "number", Kf = {
  linear: St,
  easeIn: yv,
  easeInOut: Rh,
  easeOut: vv,
  circIn: pu,
  circInOut: Mh,
  circOut: jh,
  backIn: fu,
  backInOut: Eh,
  backOut: Th,
  anticipate: Ph
}, wv = (n) => typeof n == "string", Gf = (n) => {
  if (/* @__PURE__ */ Ah(n)) {
    Sn(n.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [r, o, a, u] = n;
    return /* @__PURE__ */ Pi(r, o, a, u);
  } else if (wv(n))
    return Sn(Kf[n] !== void 0, `Invalid easing type '${n}'`, "invalid-easing-type"), Kf[n];
  return n;
}, $o = [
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
function bv(n) {
  let r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), a = !1, u = !1;
  const f = /* @__PURE__ */ new WeakSet();
  let d = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function p(y) {
    f.has(y) && (g.schedule(y), n()), y(d);
  }
  const g = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (y, v = !1, w = !1) => {
      const T = w && a ? r : o;
      return v && f.add(y), T.add(y), y;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (y) => {
      o.delete(y), f.delete(y);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (y) => {
      if (d = y, a) {
        u = !0;
        return;
      }
      a = !0;
      const v = r;
      r = o, o = v, r.forEach(p), r.clear(), a = !1, u && (u = !1, g.process(y));
    }
  };
  return g;
}
const kv = 40;
function zh(n, r) {
  let o = !1, a = !0;
  const u = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, f = () => o = !0, d = $o.reduce((B, $) => (B[$] = bv(f), B), {}), { setup: p, read: g, resolveKeyframes: y, preUpdate: v, update: w, preRender: x, render: T, postRender: j } = d, A = () => {
    const B = Cn.useManualTiming, $ = B ? u.timestamp : performance.now();
    o = !1, B || (u.delta = a ? 1e3 / 60 : Math.max(Math.min($ - u.timestamp, kv), 1)), u.timestamp = $, u.isProcessing = !0, p.process(u), g.process(u), y.process(u), v.process(u), w.process(u), x.process(u), T.process(u), j.process(u), u.isProcessing = !1, o && r && (a = !1, n(A));
  }, R = () => {
    o = !0, a = !0, u.isProcessing || n(A);
  };
  return { schedule: $o.reduce((B, $) => {
    const ee = d[$];
    return B[$] = (se, re = !1, D = !1) => (o || R(), ee.schedule(se, re, D)), B;
  }, {}), cancel: (B) => {
    for (let $ = 0; $ < $o.length; $++)
      d[$o[$]].cancel(B);
  }, state: u, steps: d };
}
const { schedule: Ee, cancel: Tn, state: Ge, steps: ml } = /* @__PURE__ */ zh(typeof requestAnimationFrame < "u" ? requestAnimationFrame : St, !0);
let Go;
function Sv() {
  Go = void 0;
}
const rt = {
  now: () => (Go === void 0 && rt.set(Ge.isProcessing || Cn.useManualTiming ? Ge.timestamp : performance.now()), Go),
  set: (n) => {
    Go = n, queueMicrotask(Sv);
  }
}, Lh = (n) => (r) => typeof r == "string" && r.startsWith(n), Dh = /* @__PURE__ */ Lh("--"), Cv = /* @__PURE__ */ Lh("var(--"), hu = (n) => Cv(n) ? Tv.test(n.split("/*")[0].trim()) : !1, Tv = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Yf(n) {
  return typeof n != "string" ? !1 : n.split("/*")[0].includes("var(--");
}
const Tr = {
  test: (n) => typeof n == "number",
  parse: parseFloat,
  transform: (n) => n
}, ki = {
  ...Tr,
  transform: (n) => Wt(0, 1, n)
}, Uo = {
  ...Tr,
  default: 1
}, yi = (n) => Math.round(n * 1e5) / 1e5, mu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ev(n) {
  return n == null;
}
const Pv = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, gu = (n, r) => (o) => !!(typeof o == "string" && Pv.test(o) && o.startsWith(n) || r && !Ev(o) && Object.prototype.hasOwnProperty.call(o, r)), Vh = (n, r, o) => (a) => {
  if (typeof a != "string")
    return a;
  const [u, f, d, p] = a.match(mu);
  return {
    [n]: parseFloat(u),
    [r]: parseFloat(f),
    [o]: parseFloat(d),
    alpha: p !== void 0 ? parseFloat(p) : 1
  };
}, jv = (n) => Wt(0, 255, n), gl = {
  ...Tr,
  transform: (n) => Math.round(jv(n))
}, Un = {
  test: /* @__PURE__ */ gu("rgb", "red"),
  parse: /* @__PURE__ */ Vh("red", "green", "blue"),
  transform: ({ red: n, green: r, blue: o, alpha: a = 1 }) => "rgba(" + gl.transform(n) + ", " + gl.transform(r) + ", " + gl.transform(o) + ", " + yi(ki.transform(a)) + ")"
};
function Mv(n) {
  let r = "", o = "", a = "", u = "";
  return n.length > 5 ? (r = n.substring(1, 3), o = n.substring(3, 5), a = n.substring(5, 7), u = n.substring(7, 9)) : (r = n.substring(1, 2), o = n.substring(2, 3), a = n.substring(3, 4), u = n.substring(4, 5), r += r, o += o, a += a, u += u), {
    red: parseInt(r, 16),
    green: parseInt(o, 16),
    blue: parseInt(a, 16),
    alpha: u ? parseInt(u, 16) / 255 : 1
  };
}
const zl = {
  test: /* @__PURE__ */ gu("#"),
  parse: Mv,
  transform: Un.transform
}, ji = /* @__NO_SIDE_EFFECTS__ */ (n) => ({
  test: (r) => typeof r == "string" && r.endsWith(n) && r.split(" ").length === 1,
  parse: parseFloat,
  transform: (r) => `${r}${n}`
}), en = /* @__PURE__ */ ji("deg"), Ut = /* @__PURE__ */ ji("%"), J = /* @__PURE__ */ ji("px"), Rv = /* @__PURE__ */ ji("vh"), Av = /* @__PURE__ */ ji("vw"), qf = {
  ...Ut,
  parse: (n) => Ut.parse(n) / 100,
  transform: (n) => Ut.transform(n * 100)
}, xr = {
  test: /* @__PURE__ */ gu("hsl", "hue"),
  parse: /* @__PURE__ */ Vh("hue", "saturation", "lightness"),
  transform: ({ hue: n, saturation: r, lightness: o, alpha: a = 1 }) => "hsla(" + Math.round(n) + ", " + Ut.transform(yi(r)) + ", " + Ut.transform(yi(o)) + ", " + yi(ki.transform(a)) + ")"
}, Ie = {
  test: (n) => Un.test(n) || zl.test(n) || xr.test(n),
  parse: (n) => Un.test(n) ? Un.parse(n) : xr.test(n) ? xr.parse(n) : zl.parse(n),
  transform: (n) => typeof n == "string" ? n : n.hasOwnProperty("red") ? Un.transform(n) : xr.transform(n),
  getAnimatableNone: (n) => {
    const r = Ie.parse(n);
    return r.alpha = 0, Ie.transform(r);
  }
}, zv = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Lv(n) {
  var r, o;
  return isNaN(n) && typeof n == "string" && (((r = n.match(mu)) == null ? void 0 : r.length) || 0) + (((o = n.match(zv)) == null ? void 0 : o.length) || 0) > 0;
}
const Nh = "number", _h = "color", Dv = "var", Vv = "var(", Xf = "${}", Nv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Sr(n) {
  const r = n.toString(), o = [], a = {
    color: [],
    number: [],
    var: []
  }, u = [];
  let f = 0;
  const p = r.replace(Nv, (g) => (Ie.test(g) ? (a.color.push(f), u.push(_h), o.push(Ie.parse(g))) : g.startsWith(Vv) ? (a.var.push(f), u.push(Dv), o.push(g)) : (a.number.push(f), u.push(Nh), o.push(parseFloat(g))), ++f, Xf)).split(Xf);
  return { values: o, split: p, indexes: a, types: u };
}
function _v(n) {
  return Sr(n).values;
}
function Ih({ split: n, types: r }) {
  const o = n.length;
  return (a) => {
    let u = "";
    for (let f = 0; f < o; f++)
      if (u += n[f], a[f] !== void 0) {
        const d = r[f];
        d === Nh ? u += yi(a[f]) : d === _h ? u += Ie.transform(a[f]) : u += a[f];
      }
    return u;
  };
}
function Iv(n) {
  return Ih(Sr(n));
}
const Fv = (n) => typeof n == "number" ? 0 : Ie.test(n) ? Ie.getAnimatableNone(n) : n, Ov = (n, r) => typeof n == "number" ? r != null && r.trim().endsWith("/") ? n : 0 : Fv(n);
function Bv(n) {
  const r = Sr(n);
  return Ih(r)(r.values.map((a, u) => Ov(a, r.split[u])));
}
const Vt = {
  test: Lv,
  parse: _v,
  createTransformer: Iv,
  getAnimatableNone: Bv
};
function yl(n, r, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? n + (r - n) * 6 * o : o < 1 / 2 ? r : o < 2 / 3 ? n + (r - n) * (2 / 3 - o) * 6 : n;
}
function $v({ hue: n, saturation: r, lightness: o, alpha: a }) {
  n /= 360, r /= 100, o /= 100;
  let u = 0, f = 0, d = 0;
  if (!r)
    u = f = d = o;
  else {
    const p = o < 0.5 ? o * (1 + r) : o + r - o * r, g = 2 * o - p;
    u = yl(g, p, n + 1 / 3), f = yl(g, p, n), d = yl(g, p, n - 1 / 3);
  }
  return {
    red: Math.round(u * 255),
    green: Math.round(f * 255),
    blue: Math.round(d * 255),
    alpha: a
  };
}
function ns(n, r) {
  return (o) => o > 0 ? r : n;
}
const Te = (n, r, o) => n + (r - n) * o, vl = (n, r, o) => {
  const a = n * n, u = o * (r * r - a) + a;
  return u < 0 ? 0 : Math.sqrt(u);
}, Uv = [zl, Un, xr], Wv = (n) => Uv.find((r) => r.test(n));
function Qf(n) {
  const r = Wv(n);
  if (Ti(!!r, `'${n}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !r)
    return !1;
  let o = r.parse(n);
  return r === xr && (o = $v(o)), o;
}
const Zf = (n, r) => {
  const o = Qf(n), a = Qf(r);
  if (!o || !a)
    return ns(n, r);
  const u = { ...o };
  return (f) => (u.red = vl(o.red, a.red, f), u.green = vl(o.green, a.green, f), u.blue = vl(o.blue, a.blue, f), u.alpha = Te(o.alpha, a.alpha, f), Un.transform(u));
}, Ll = /* @__PURE__ */ new Set(["none", "hidden"]);
function Hv(n, r) {
  return Ll.has(n) ? (o) => o <= 0 ? n : r : (o) => o >= 1 ? r : n;
}
function Kv(n, r) {
  return (o) => Te(n, r, o);
}
function yu(n) {
  return typeof n == "number" ? Kv : typeof n == "string" ? hu(n) ? ns : Ie.test(n) ? Zf : qv : Array.isArray(n) ? Fh : typeof n == "object" ? Ie.test(n) ? Zf : Gv : ns;
}
function Fh(n, r) {
  const o = [...n], a = o.length, u = n.map((f, d) => yu(f)(f, r[d]));
  return (f) => {
    for (let d = 0; d < a; d++)
      o[d] = u[d](f);
    return o;
  };
}
function Gv(n, r) {
  const o = { ...n, ...r }, a = {};
  for (const u in o)
    n[u] !== void 0 && r[u] !== void 0 && (a[u] = yu(n[u])(n[u], r[u]));
  return (u) => {
    for (const f in a)
      o[f] = a[f](u);
    return o;
  };
}
function Yv(n, r) {
  const o = [], a = { color: 0, var: 0, number: 0 };
  for (let u = 0; u < r.values.length; u++) {
    const f = r.types[u], d = n.indexes[f][a[f]], p = n.values[d] ?? 0;
    o[u] = p, a[f]++;
  }
  return o;
}
const qv = (n, r) => {
  const o = Vt.createTransformer(r), a = Sr(n), u = Sr(r);
  return a.indexes.var.length === u.indexes.var.length && a.indexes.color.length === u.indexes.color.length && a.indexes.number.length >= u.indexes.number.length ? Ll.has(n) && !u.values.length || Ll.has(r) && !a.values.length ? Hv(n, r) : Ei(Fh(Yv(a, u), u.values), o) : (Ti(!0, `Complex values '${n}' and '${r}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), ns(n, r));
};
function Oh(n, r, o) {
  return typeof n == "number" && typeof r == "number" && typeof o == "number" ? Te(n, r, o) : yu(n)(n, r);
}
const Xv = (n) => {
  const r = ({ timestamp: o }) => n(o);
  return {
    start: (o = !0) => Ee.update(r, o),
    stop: () => Tn(r),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ge.isProcessing ? Ge.timestamp : rt.now()
  };
}, Bh = (n, r, o = 10) => {
  let a = "";
  const u = Math.max(Math.round(r / o), 2);
  for (let f = 0; f < u; f++)
    a += Math.round(n(f / (u - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, rs = 2e4;
function vu(n) {
  let r = 0;
  const o = 50;
  let a = n.next(r);
  for (; !a.done && r < rs; )
    r += o, a = n.next(r);
  return r >= rs ? 1 / 0 : r;
}
function Qv(n, r = 100, o) {
  const a = o({ ...n, keyframes: [0, r] }), u = Math.min(vu(a), rs);
  return {
    type: "keyframes",
    ease: (f) => a.next(u * f).value / r,
    duration: /* @__PURE__ */ kt(u)
  };
}
const Le = {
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
function Dl(n, r) {
  return n * Math.sqrt(1 - r * r);
}
const Zv = 12;
function Jv(n, r, o) {
  let a = o;
  for (let u = 1; u < Zv; u++)
    a = a - n(a) / r(a);
  return a;
}
const xl = 1e-3;
function e0({ duration: n = Le.duration, bounce: r = Le.bounce, velocity: o = Le.velocity, mass: a = Le.mass }) {
  let u, f;
  Ti(n <= /* @__PURE__ */ dt(Le.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let d = 1 - r;
  d = Wt(Le.minDamping, Le.maxDamping, d), n = Wt(Le.minDuration, Le.maxDuration, /* @__PURE__ */ kt(n)), d < 1 ? (u = (y) => {
    const v = y * d, w = v * n, x = v - o, T = Dl(y, d), j = Math.exp(-w);
    return xl - x / T * j;
  }, f = (y) => {
    const w = y * d * n, x = w * o + o, T = Math.pow(d, 2) * Math.pow(y, 2) * n, j = Math.exp(-w), A = Dl(Math.pow(y, 2), d);
    return (-u(y) + xl > 0 ? -1 : 1) * ((x - T) * j) / A;
  }) : (u = (y) => {
    const v = Math.exp(-y * n), w = (y - o) * n + 1;
    return -xl + v * w;
  }, f = (y) => {
    const v = Math.exp(-y * n), w = (o - y) * (n * n);
    return v * w;
  });
  const p = 5 / n, g = Jv(u, f, p);
  if (n = /* @__PURE__ */ dt(n), isNaN(g))
    return {
      stiffness: Le.stiffness,
      damping: Le.damping,
      duration: n
    };
  {
    const y = Math.pow(g, 2) * a;
    return {
      stiffness: y,
      damping: d * 2 * Math.sqrt(a * y),
      duration: n
    };
  }
}
const t0 = ["duration", "bounce"], n0 = ["stiffness", "damping", "mass"];
function Jf(n, r) {
  return r.some((o) => n[o] !== void 0);
}
function r0(n) {
  let r = {
    velocity: Le.velocity,
    stiffness: Le.stiffness,
    damping: Le.damping,
    mass: Le.mass,
    isResolvedFromDuration: !1,
    ...n
  };
  if (!Jf(n, n0) && Jf(n, t0))
    if (r.velocity = 0, n.visualDuration) {
      const o = n.visualDuration, a = 2 * Math.PI / (o * 1.2), u = a * a, f = 2 * Wt(0.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(u);
      r = {
        ...r,
        mass: Le.mass,
        stiffness: u,
        damping: f
      };
    } else {
      const o = e0({ ...n, velocity: 0 });
      r = {
        ...r,
        ...o,
        mass: Le.mass
      }, r.isResolvedFromDuration = !0;
    }
  return r;
}
function is(n = Le.visualDuration, r = Le.bounce) {
  const o = typeof n != "object" ? {
    visualDuration: n,
    keyframes: [0, 1],
    bounce: r
  } : n;
  let { restSpeed: a, restDelta: u } = o;
  const f = o.keyframes[0], d = o.keyframes[o.keyframes.length - 1], p = { done: !1, value: f }, { stiffness: g, damping: y, mass: v, duration: w, velocity: x, isResolvedFromDuration: T } = r0({
    ...o,
    velocity: -/* @__PURE__ */ kt(o.velocity || 0)
  }), j = x || 0, A = y / (2 * Math.sqrt(g * v)), R = d - f, L = /* @__PURE__ */ kt(Math.sqrt(g / v)), O = Math.abs(R) < 5;
  a || (a = O ? Le.restSpeed.granular : Le.restSpeed.default), u || (u = O ? Le.restDelta.granular : Le.restDelta.default);
  let B, $, ee, se, re, D;
  if (A < 1)
    ee = Dl(L, A), se = (j + A * L * R) / ee, B = (I) => {
      const me = Math.exp(-A * L * I);
      return d - me * (se * Math.sin(ee * I) + R * Math.cos(ee * I));
    }, re = A * L * se + R * ee, D = A * L * R - se * ee, $ = (I) => Math.exp(-A * L * I) * (re * Math.sin(ee * I) + D * Math.cos(ee * I));
  else if (A === 1) {
    B = (me) => d - Math.exp(-L * me) * (R + (j + L * R) * me);
    const I = j + L * R;
    $ = (me) => Math.exp(-L * me) * (L * I * me - j);
  } else {
    const I = L * Math.sqrt(A * A - 1);
    B = (de) => {
      const fe = Math.exp(-A * L * de), ye = Math.min(I * de, 300);
      return d - fe * ((j + A * L * R) * Math.sinh(ye) + I * R * Math.cosh(ye)) / I;
    };
    const me = (j + A * L * R) / I, ue = A * L * me - R * I, pe = A * L * R - me * I;
    $ = (de) => {
      const fe = Math.exp(-A * L * de), ye = Math.min(I * de, 300);
      return fe * (ue * Math.sinh(ye) + pe * Math.cosh(ye));
    };
  }
  const K = {
    calculatedDuration: T && w || null,
    velocity: (I) => /* @__PURE__ */ dt($(I)),
    next: (I) => {
      if (!T && A < 1) {
        const ue = Math.exp(-A * L * I), pe = Math.sin(ee * I), de = Math.cos(ee * I), fe = d - ue * (se * pe + R * de), ye = /* @__PURE__ */ dt(ue * (re * pe + D * de));
        return p.done = Math.abs(ye) <= a && Math.abs(d - fe) <= u, p.value = p.done ? d : fe, p;
      }
      const me = B(I);
      if (T)
        p.done = I >= w;
      else {
        const ue = /* @__PURE__ */ dt($(I));
        p.done = Math.abs(ue) <= a && Math.abs(d - me) <= u;
      }
      return p.value = p.done ? d : me, p;
    },
    toString: () => {
      const I = Math.min(vu(K), rs), me = Bh((ue) => K.next(I * ue).value, I, 30);
      return I + "ms " + me;
    },
    toTransition: () => {
    }
  };
  return K;
}
is.applyToOptions = (n) => {
  const r = Qv(n, 100, is);
  return n.ease = r.ease, n.duration = /* @__PURE__ */ dt(r.duration), n.type = "keyframes", n;
};
const i0 = 5;
function $h(n, r, o) {
  const a = Math.max(r - i0, 0);
  return /* @__PURE__ */ bh(o - n(a), r - a);
}
function Vl({ keyframes: n, velocity: r = 0, power: o = 0.8, timeConstant: a = 325, bounceDamping: u = 10, bounceStiffness: f = 500, modifyTarget: d, min: p, max: g, restDelta: y = 0.5, restSpeed: v }) {
  const w = n[0], x = {
    done: !1,
    value: w
  }, T = (D) => p !== void 0 && D < p || g !== void 0 && D > g, j = (D) => p === void 0 ? g : g === void 0 || Math.abs(p - D) < Math.abs(g - D) ? p : g;
  let A = o * r;
  const R = w + A, L = d === void 0 ? R : d(R);
  L !== R && (A = L - w);
  const O = (D) => -A * Math.exp(-D / a), B = (D) => L + O(D), $ = (D) => {
    const K = O(D), I = B(D);
    x.done = Math.abs(K) <= y, x.value = x.done ? L : I;
  };
  let ee, se;
  const re = (D) => {
    T(x.value) && (ee = D, se = is({
      keyframes: [x.value, j(x.value)],
      velocity: $h(B, D, x.value),
      // TODO: This should be passing * 1000
      damping: u,
      stiffness: f,
      restDelta: y,
      restSpeed: v
    }));
  };
  return re(0), {
    calculatedDuration: null,
    next: (D) => {
      let K = !1;
      return !se && ee === void 0 && (K = !0, $(D), re(D)), ee !== void 0 && D >= ee ? se.next(D - ee) : (!K && $(D), x);
    }
  };
}
function o0(n, r, o) {
  const a = [], u = o || Cn.mix || Oh, f = n.length - 1;
  for (let d = 0; d < f; d++) {
    let p = u(n[d], n[d + 1]);
    if (r) {
      const g = Array.isArray(r) ? r[d] || St : r;
      p = Ei(g, p);
    }
    a.push(p);
  }
  return a;
}
function s0(n, r, { clamp: o = !0, ease: a, mixer: u } = {}) {
  const f = n.length;
  if (Sn(f === r.length, "Both input and output ranges must be the same length", "range-length"), f === 1)
    return () => r[0];
  if (f === 2 && r[0] === r[1])
    return () => r[1];
  const d = n[0] === n[1];
  n[0] > n[f - 1] && (n = [...n].reverse(), r = [...r].reverse());
  const p = o0(r, a, u), g = p.length, y = (v) => {
    if (d && v < n[0])
      return r[0];
    let w = 0;
    if (g > 1)
      for (; w < n.length - 2 && !(v < n[w + 1]); w++)
        ;
    const x = /* @__PURE__ */ bi(n[w], n[w + 1], v);
    return p[w](x);
  };
  return o ? (v) => y(Wt(n[0], n[f - 1], v)) : y;
}
function a0(n, r) {
  const o = n[n.length - 1];
  for (let a = 1; a <= r; a++) {
    const u = /* @__PURE__ */ bi(0, r, a);
    n.push(Te(o, 1, u));
  }
}
function l0(n) {
  const r = [0];
  return a0(r, n.length - 1), r;
}
function u0(n, r) {
  return n.map((o) => o * r);
}
function c0(n, r) {
  return n.map(() => r || Rh).splice(0, n.length - 1);
}
function vi({ duration: n = 300, keyframes: r, times: o, ease: a = "easeInOut" }) {
  const u = /* @__PURE__ */ xv(a) ? a.map(Gf) : Gf(a), f = {
    done: !1,
    value: r[0]
  }, d = u0(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    o && o.length === r.length ? o : l0(r),
    n
  ), p = s0(d, r, {
    ease: Array.isArray(u) ? u : c0(r, u)
  });
  return {
    calculatedDuration: n,
    next: (g) => (f.value = p(g), f.done = g >= n, f)
  };
}
const d0 = (n) => n !== null;
function ps(n, { repeat: r, repeatType: o = "loop" }, a, u = 1) {
  const f = n.filter(d0), p = u < 0 || r && o !== "loop" && r % 2 === 1 ? 0 : f.length - 1;
  return !p || a === void 0 ? f[p] : a;
}
const f0 = {
  decay: Vl,
  inertia: Vl,
  tween: vi,
  keyframes: vi,
  spring: is
};
function Uh(n) {
  typeof n.type == "string" && (n.type = f0[n.type]);
}
class xu {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((r) => {
      this.resolve = r;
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
  then(r, o) {
    return this.finished.then(r, o);
  }
}
const p0 = (n) => n / 100;
class os extends xu {
  constructor(r) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var a, u;
      const { motionValue: o } = this.options;
      o && o.updatedAt !== rt.now() && this.tick(rt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (u = (a = this.options).onStop) == null || u.call(a));
    }, this.options = r, this.initAnimation(), this.play(), r.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: r } = this;
    Uh(r);
    const { type: o = vi, repeat: a = 0, repeatDelay: u = 0, repeatType: f, velocity: d = 0 } = r;
    let { keyframes: p } = r;
    const g = o || vi;
    g !== vi && typeof p[0] != "number" && (this.mixKeyframes = Ei(p0, Oh(p[0], p[1])), p = [0, 100]);
    const y = g({ ...r, keyframes: p });
    f === "mirror" && (this.mirroredGenerator = g({
      ...r,
      keyframes: [...p].reverse(),
      velocity: -d
    })), y.calculatedDuration === null && (y.calculatedDuration = vu(y));
    const { calculatedDuration: v } = y;
    this.calculatedDuration = v, this.resolvedDuration = v + u, this.totalDuration = this.resolvedDuration * (a + 1) - u, this.generator = y;
  }
  updateTime(r) {
    const o = Math.round(r - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = o;
  }
  tick(r, o = !1) {
    const { generator: a, totalDuration: u, mixKeyframes: f, mirroredGenerator: d, resolvedDuration: p, calculatedDuration: g } = this;
    if (this.startTime === null)
      return a.next(0);
    const { delay: y = 0, keyframes: v, repeat: w, repeatType: x, repeatDelay: T, type: j, onUpdate: A, finalKeyframe: R } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, r) : this.speed < 0 && (this.startTime = Math.min(r - u / this.speed, this.startTime)), o ? this.currentTime = r : this.updateTime(r);
    const L = this.currentTime - y * (this.playbackSpeed >= 0 ? 1 : -1), O = this.playbackSpeed >= 0 ? L < 0 : L > u;
    this.currentTime = Math.max(L, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = u);
    let B = this.currentTime, $ = a;
    if (w) {
      const D = Math.min(this.currentTime, u) / p;
      let K = Math.floor(D), I = D % 1;
      !I && D >= 1 && (I = 1), I === 1 && K--, K = Math.min(K, w + 1), !!(K % 2) && (x === "reverse" ? (I = 1 - I, T && (I -= T / p)) : x === "mirror" && ($ = d)), B = Wt(0, 1, I) * p;
    }
    let ee;
    O ? (this.delayState.value = v[0], ee = this.delayState) : ee = $.next(B), f && !O && (ee.value = f(ee.value));
    let { done: se } = ee;
    !O && g !== null && (se = this.playbackSpeed >= 0 ? this.currentTime >= u : this.currentTime <= 0);
    const re = this.holdTime === null && (this.state === "finished" || this.state === "running" && se);
    return re && j !== Vl && (ee.value = ps(v, this.options, R, this.speed)), A && A(ee.value), re && this.finish(), ee;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(r, o) {
    return this.finished.then(r, o);
  }
  get duration() {
    return /* @__PURE__ */ kt(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ kt(r);
  }
  get time() {
    return /* @__PURE__ */ kt(this.currentTime);
  }
  set time(r) {
    r = /* @__PURE__ */ dt(r), this.currentTime = r, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = r : this.driver && (this.startTime = this.driver.now() - r / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = r, this.tick(r));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const r = this.currentTime;
    if (r <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(r);
    const o = this.generator.next(r).value;
    return $h((a) => this.generator.next(a).value, r, o);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(r) {
    const o = this.playbackSpeed !== r;
    o && this.driver && this.updateTime(rt.now()), this.playbackSpeed = r, o && this.driver && (this.time = /* @__PURE__ */ kt(this.currentTime));
  }
  play() {
    var u, f;
    if (this.isStopped)
      return;
    const { driver: r = Xv, startTime: o } = this.options;
    this.driver || (this.driver = r((d) => this.tick(d))), (f = (u = this.options).onPlay) == null || f.call(u);
    const a = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = a) : this.holdTime !== null ? this.startTime = a - this.holdTime : this.startTime || (this.startTime = o ?? a), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(rt.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var r, o;
    this.notifyFinished(), this.teardown(), this.state = "finished", (o = (r = this.options).onComplete) == null || o.call(r);
  }
  cancel() {
    var r, o;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (o = (r = this.options).onCancel) == null || o.call(r);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(r) {
    return this.startTime = 0, this.tick(r, !0);
  }
  attachTimeline(r) {
    var o;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (o = this.driver) == null || o.stop(), r.observe(this);
  }
}
function h0(n) {
  for (let r = 1; r < n.length; r++)
    n[r] ?? (n[r] = n[r - 1]);
}
const Wn = (n) => n * 180 / Math.PI, Nl = (n) => {
  const r = Wn(Math.atan2(n[1], n[0]));
  return _l(r);
}, m0 = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (n) => (Math.abs(n[0]) + Math.abs(n[3])) / 2,
  rotate: Nl,
  rotateZ: Nl,
  skewX: (n) => Wn(Math.atan(n[1])),
  skewY: (n) => Wn(Math.atan(n[2])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[2])) / 2
}, _l = (n) => (n = n % 360, n < 0 && (n += 360), n), ep = Nl, tp = (n) => Math.sqrt(n[0] * n[0] + n[1] * n[1]), np = (n) => Math.sqrt(n[4] * n[4] + n[5] * n[5]), g0 = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: tp,
  scaleY: np,
  scale: (n) => (tp(n) + np(n)) / 2,
  rotateX: (n) => _l(Wn(Math.atan2(n[6], n[5]))),
  rotateY: (n) => _l(Wn(Math.atan2(-n[2], n[0]))),
  rotateZ: ep,
  rotate: ep,
  skewX: (n) => Wn(Math.atan(n[4])),
  skewY: (n) => Wn(Math.atan(n[1])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[4])) / 2
};
function Il(n) {
  return n.includes("scale") ? 1 : 0;
}
function Fl(n, r) {
  if (!n || n === "none")
    return Il(r);
  const o = n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let a, u;
  if (o)
    a = g0, u = o;
  else {
    const p = n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    a = m0, u = p;
  }
  if (!u)
    return Il(r);
  const f = a[r], d = u[1].split(",").map(v0);
  return typeof f == "function" ? f(d) : d[f];
}
const y0 = (n, r) => {
  const { transform: o = "none" } = getComputedStyle(n);
  return Fl(o, r);
};
function v0(n) {
  return parseFloat(n.trim());
}
const Er = [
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
], Pr = /* @__PURE__ */ new Set([...Er, "pathRotation"]), rp = (n) => n === Tr || n === J, x0 = /* @__PURE__ */ new Set(["x", "y", "z"]), w0 = Er.filter((n) => !x0.has(n));
function b0(n) {
  const r = [];
  return w0.forEach((o) => {
    const a = n.getValue(o);
    a !== void 0 && (r.push([o, a.get()]), a.set(o.startsWith("scale") ? 1 : 0));
  }), r;
}
const kn = {
  // Dimensions
  width: ({ x: n }, { paddingLeft: r = "0", paddingRight: o = "0", boxSizing: a }) => {
    const u = n.max - n.min;
    return a === "border-box" ? u : u - parseFloat(r) - parseFloat(o);
  },
  height: ({ y: n }, { paddingTop: r = "0", paddingBottom: o = "0", boxSizing: a }) => {
    const u = n.max - n.min;
    return a === "border-box" ? u : u - parseFloat(r) - parseFloat(o);
  },
  top: (n, { top: r }) => parseFloat(r),
  left: (n, { left: r }) => parseFloat(r),
  bottom: ({ y: n }, { top: r }) => parseFloat(r) + (n.max - n.min),
  right: ({ x: n }, { left: r }) => parseFloat(r) + (n.max - n.min),
  // Transform
  x: (n, { transform: r }) => Fl(r, "x"),
  y: (n, { transform: r }) => Fl(r, "y")
};
kn.translateX = kn.x;
kn.translateY = kn.y;
const Hn = /* @__PURE__ */ new Set();
let Ol = !1, Bl = !1, $l = !1;
function Wh() {
  if (Bl) {
    const n = Array.from(Hn).filter((a) => a.needsMeasurement), r = new Set(n.map((a) => a.element)), o = /* @__PURE__ */ new Map();
    r.forEach((a) => {
      const u = b0(a);
      u.length && (o.set(a, u), a.render());
    }), n.forEach((a) => a.measureInitialState()), r.forEach((a) => {
      a.render();
      const u = o.get(a);
      u && u.forEach(([f, d]) => {
        var p;
        (p = a.getValue(f)) == null || p.set(d);
      });
    }), n.forEach((a) => a.measureEndState()), n.forEach((a) => {
      a.suspendedScrollY !== void 0 && window.scrollTo(0, a.suspendedScrollY);
    });
  }
  Bl = !1, Ol = !1, Hn.forEach((n) => n.complete($l)), Hn.clear();
}
function Hh() {
  Hn.forEach((n) => {
    n.readKeyframes(), n.needsMeasurement && (Bl = !0);
  });
}
function k0() {
  $l = !0, Hh(), Wh(), $l = !1;
}
class wu {
  constructor(r, o, a, u, f, d = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...r], this.onComplete = o, this.name = a, this.motionValue = u, this.element = f, this.isAsync = d;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Hn.add(this), Ol || (Ol = !0, Ee.read(Hh), Ee.resolveKeyframes(Wh))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, name: o, element: a, motionValue: u } = this;
    if (r[0] === null) {
      const f = u == null ? void 0 : u.get(), d = r[r.length - 1];
      if (f !== void 0)
        r[0] = f;
      else if (a && o) {
        const p = a.readValue(o, d);
        p != null && (r[0] = p);
      }
      r[0] === void 0 && (r[0] = d), u && f === void 0 && u.set(r[0]);
    }
    h0(r);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(r = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, r), Hn.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Hn.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const S0 = (n) => n.startsWith("--");
function Kh(n, r, o) {
  S0(r) ? n.style.setProperty(r, o) : n.style[r] = o;
}
const C0 = {};
function Gh(n, r) {
  const o = /* @__PURE__ */ wh(n);
  return () => C0[r] ?? o();
}
const T0 = /* @__PURE__ */ Gh(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Yh = /* @__PURE__ */ Gh(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), mi = ([n, r, o, a]) => `cubic-bezier(${n}, ${r}, ${o}, ${a})`, ip = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ mi([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ mi([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ mi([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ mi([0.33, 1.53, 0.69, 0.99])
};
function qh(n, r) {
  if (n)
    return typeof n == "function" ? Yh() ? Bh(n, r) : "ease-out" : /* @__PURE__ */ Ah(n) ? mi(n) : Array.isArray(n) ? n.map((o) => qh(o, r) || ip.easeOut) : ip[n];
}
function E0(n, r, o, { delay: a = 0, duration: u = 300, repeat: f = 0, repeatType: d = "loop", ease: p = "easeOut", times: g } = {}, y = void 0) {
  const v = {
    [r]: o
  };
  g && (v.offset = g);
  const w = qh(p, u);
  Array.isArray(w) && (v.easing = w);
  const x = {
    delay: a,
    duration: u,
    easing: Array.isArray(w) ? "linear" : w,
    fill: "both",
    iterations: f + 1,
    direction: d === "reverse" ? "alternate" : "normal"
  };
  return y && (x.pseudoElement = y), n.animate(v, x);
}
function Xh(n) {
  return typeof n == "function" && "applyToOptions" in n;
}
function P0({ type: n, ...r }) {
  return Xh(n) && Yh() ? n.applyToOptions(r) : (r.duration ?? (r.duration = 300), r.ease ?? (r.ease = "easeOut"), r);
}
class Qh extends xu {
  constructor(r) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !r)
      return;
    const { element: o, name: a, keyframes: u, pseudoElement: f, allowFlatten: d = !1, finalKeyframe: p, onComplete: g } = r;
    this.isPseudoElement = !!f, this.allowFlatten = d, this.options = r, Sn(typeof r.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const y = P0(r);
    this.animation = E0(o, a, u, y, f), y.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !f) {
        const v = ps(u, this.options, p, this.speed);
        this.updateMotionValue && this.updateMotionValue(v), Kh(o, a, v), this.animation.cancel();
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
    var r, o;
    (o = (r = this.animation).finish) == null || o.call(r);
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
    const { state: r } = this;
    r === "idle" || r === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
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
    var o, a, u;
    const r = (o = this.options) == null ? void 0 : o.element;
    !this.isPseudoElement && (r != null && r.isConnected) && ((u = (a = this.animation).commitStyles) == null || u.call(a));
  }
  get duration() {
    var o, a;
    const r = ((a = (o = this.animation.effect) == null ? void 0 : o.getComputedTiming) == null ? void 0 : a.call(o).duration) || 0;
    return /* @__PURE__ */ kt(Number(r));
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ kt(r);
  }
  get time() {
    return /* @__PURE__ */ kt(Number(this.animation.currentTime) || 0);
  }
  set time(r) {
    const o = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ dt(r), o && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(r) {
    r < 0 && (this.finishedTime = null), this.animation.playbackRate = r;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(r) {
    this.manualStartTime = this.animation.startTime = r;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: r, rangeStart: o, rangeEnd: a, observe: u }) {
    var f;
    return this.allowFlatten && ((f = this.animation.effect) == null || f.updateTiming({ easing: "linear" })), this.animation.onfinish = null, r && T0() ? (this.animation.timeline = r, o && (this.animation.rangeStart = o), a && (this.animation.rangeEnd = a), St) : u(this);
  }
}
const Zh = {
  anticipate: Ph,
  backInOut: Eh,
  circInOut: Mh
};
function j0(n) {
  return n in Zh;
}
function M0(n) {
  typeof n.ease == "string" && j0(n.ease) && (n.ease = Zh[n.ease]);
}
const wl = 10;
class R0 extends Qh {
  constructor(r) {
    M0(r), Uh(r), super(r), r.startTime !== void 0 && r.autoplay !== !1 && (this.startTime = r.startTime), this.options = r;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(r) {
    const { motionValue: o, onUpdate: a, onComplete: u, element: f, ...d } = this.options;
    if (!o)
      return;
    if (r !== void 0) {
      o.set(r);
      return;
    }
    const p = new os({
      ...d,
      autoplay: !1
    }), g = Math.max(wl, rt.now() - this.startTime), y = Wt(0, wl, g - wl), v = p.sample(g).value, { name: w } = this.options;
    f && w && Kh(f, w, v), o.setWithVelocity(p.sample(Math.max(0, g - y)).value, v, y), p.stop();
  }
}
const op = (n, r) => r === "zIndex" ? !1 : !!(typeof n == "number" || Array.isArray(n) || typeof n == "string" && // It's animatable if we have a string
(Vt.test(n) || n === "0") && // And it contains numbers and/or colors
!n.startsWith("url("));
function A0(n) {
  const r = n[0];
  if (n.length === 1)
    return !0;
  for (let o = 0; o < n.length; o++)
    if (n[o] !== r)
      return !0;
}
function z0(n, r, o, a) {
  const u = n[0];
  if (u === null)
    return !1;
  if (r === "display" || r === "visibility")
    return !0;
  const f = n[n.length - 1], d = op(u, r), p = op(f, r);
  return Ti(d === p, `You are trying to animate ${r} from "${u}" to "${f}". "${d ? f : u}" is not an animatable value.`, "value-not-animatable"), !d || !p ? !1 : A0(n) || (o === "spring" || Xh(o)) && a;
}
function Ul(n) {
  n.duration = 0, n.type = "keyframes";
}
const Jh = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), L0 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function D0(n) {
  for (let r = 0; r < n.length; r++)
    if (typeof n[r] == "string" && L0.test(n[r]))
      return !0;
  return !1;
}
const V0 = /* @__PURE__ */ new Set([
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
]), N0 = /* @__PURE__ */ wh(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function _0(n) {
  var w;
  const { motionValue: r, name: o, repeatDelay: a, repeatType: u, damping: f, type: d, keyframes: p } = n, g = (w = r == null ? void 0 : r.owner) == null ? void 0 : w.current;
  if (!(g instanceof HTMLElement) && !(g instanceof SVGElement))
    return !1;
  const { onUpdate: y, transformTemplate: v } = r.owner.getProps();
  return N0() && o && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Jh.has(o) || V0.has(o) && D0(p)) && (o !== "transform" || !v) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !y && !a && u !== "mirror" && f !== 0 && d !== "inertia";
}
const I0 = 40;
class F0 extends xu {
  constructor({ autoplay: r = !0, delay: o = 0, type: a = "keyframes", repeat: u = 0, repeatDelay: f = 0, repeatType: d = "loop", keyframes: p, name: g, motionValue: y, element: v, ...w }) {
    var j;
    super(), this.stop = () => {
      var A, R;
      this._animation && (this._animation.stop(), (A = this.stopTimeline) == null || A.call(this)), (R = this.keyframeResolver) == null || R.cancel();
    }, this.createdAt = rt.now();
    const x = {
      autoplay: r,
      delay: o,
      type: a,
      repeat: u,
      repeatDelay: f,
      repeatType: d,
      name: g,
      motionValue: y,
      element: v,
      ...w
    }, T = (v == null ? void 0 : v.KeyframeResolver) || wu;
    this.keyframeResolver = new T(p, (A, R, L) => this.onKeyframesResolved(A, R, x, !L), g, y, v), (j = this.keyframeResolver) == null || j.scheduleResolve();
  }
  onKeyframesResolved(r, o, a, u) {
    var L, O;
    this.keyframeResolver = void 0;
    const { name: f, type: d, velocity: p, delay: g, isHandoff: y, onUpdate: v } = a;
    this.resolvedAt = rt.now();
    let w = !0;
    z0(r, f, d, p) || (w = !1, (Cn.instantAnimations || !g) && (v == null || v(ps(r, a, o))), r[0] = r[r.length - 1], Ul(a), a.repeat = 0);
    const T = {
      startTime: u ? this.resolvedAt ? this.resolvedAt - this.createdAt > I0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: o,
      ...a,
      keyframes: r
    }, j = w && !y && _0(T), A = (O = (L = T.motionValue) == null ? void 0 : L.owner) == null ? void 0 : O.current;
    let R;
    if (j)
      try {
        R = new R0({
          ...T,
          element: A
        });
      } catch {
        R = new os(T);
      }
    else
      R = new os(T);
    R.finished.then(() => {
      this.notifyFinished();
    }).catch(St), this.pendingTimeline && (this.stopTimeline = R.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = R;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(r, o) {
    return this.finished.finally(r).then(() => {
    });
  }
  get animation() {
    var r;
    return this._animation || ((r = this.keyframeResolver) == null || r.resume(), k0()), this._animation;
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
  set time(r) {
    this.animation.time = r;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(r) {
    this.animation.speed = r;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(r) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(r) : this.pendingTimeline = r, () => this.stop();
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
    var r;
    this._animation && this.animation.cancel(), (r = this.keyframeResolver) == null || r.cancel();
  }
}
function em(n, r, o, a = 0, u = 1) {
  const f = Array.from(n).sort((y, v) => y.sortNodePosition(v)).indexOf(r), d = n.size, p = (d - 1) * a;
  return typeof o == "function" ? o(f, d) : u === 1 ? f * a : p - f * a;
}
const sp = 30, O0 = (n) => !isNaN(parseFloat(n));
class B0 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(r, o = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (a) => {
      var f;
      const u = rt.now();
      if (this.updatedAt !== u && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(a), this.current !== this.prev && ((f = this.events.change) == null || f.notify(this.current), this.dependents))
        for (const d of this.dependents)
          d.dirty();
    }, this.hasAnimated = !1, this.setCurrent(r), this.owner = o.owner;
  }
  setCurrent(r) {
    this.current = r, this.updatedAt = rt.now(), this.canTrackVelocity === null && r !== void 0 && (this.canTrackVelocity = O0(this.current));
  }
  setPrevFrameValue(r = this.current) {
    this.prevFrameValue = r, this.prevUpdatedAt = this.updatedAt;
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
  onChange(r) {
    return this.on("change", r);
  }
  on(r, o) {
    this.events[r] || (this.events[r] = new du());
    const a = this.events[r].add(o);
    return r === "change" ? () => {
      a(), Ee.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : a;
  }
  clearListeners() {
    for (const r in this.events)
      this.events[r].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(r, o) {
    this.passiveEffect = r, this.stopPassiveEffect = o;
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
  set(r) {
    this.passiveEffect ? this.passiveEffect(r, this.updateAndNotify) : this.updateAndNotify(r);
  }
  setWithVelocity(r, o, a) {
    this.set(o), this.prev = void 0, this.prevFrameValue = r, this.prevUpdatedAt = this.updatedAt - a;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(r, o = !0) {
    this.updateAndNotify(r), this.prev = r, this.prevUpdatedAt = this.prevFrameValue = void 0, o && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var r;
    (r = this.events.change) == null || r.notify(this.current);
  }
  addDependent(r) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(r);
  }
  removeDependent(r) {
    this.dependents && this.dependents.delete(r);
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
    const r = rt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || r - this.updatedAt > sp)
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, sp);
    return /* @__PURE__ */ bh(parseFloat(this.current) - parseFloat(this.prevFrameValue), o);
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
  start(r) {
    return this.stop(), new Promise((o) => {
      this.hasAnimated = !0, this.animation = r(o), this.events.animationStart && this.events.animationStart.notify();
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
    var r, o;
    (r = this.dependents) == null || r.clear(), (o = this.events.destroy) == null || o.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Cr(n, r) {
  return new B0(n, r);
}
function tm(n, r) {
  if (n != null && n.inherit && r) {
    const { inherit: o, ...a } = n;
    return { ...r, ...a };
  }
  return n;
}
function bu(n, r) {
  const o = (n == null ? void 0 : n[r]) ?? (n == null ? void 0 : n.default) ?? n;
  return o !== n ? tm(o, n) : o;
}
const $0 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, U0 = (n) => ({
  type: "spring",
  stiffness: 550,
  damping: n === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), W0 = {
  type: "keyframes",
  duration: 0.8
}, H0 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, K0 = (n, { keyframes: r }) => r.length > 2 ? W0 : Pr.has(n) ? n.startsWith("scale") ? U0(r[1]) : $0 : H0, G0 = /* @__PURE__ */ new Set([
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
function Y0(n) {
  for (const r in n)
    if (!G0.has(r))
      return !0;
  return !1;
}
const ku = (n, r, o, a = {}, u, f) => (d) => {
  const p = bu(a, n) || {}, g = p.delay || a.delay || 0;
  let { elapsed: y = 0 } = a;
  y = y - /* @__PURE__ */ dt(g);
  const v = {
    keyframes: Array.isArray(o) ? o : [null, o],
    ease: "easeOut",
    velocity: r.getVelocity(),
    ...p,
    delay: -y,
    onUpdate: (x) => {
      r.set(x), p.onUpdate && p.onUpdate(x);
    },
    onComplete: () => {
      d(), p.onComplete && p.onComplete();
    },
    name: n,
    motionValue: r,
    element: f ? void 0 : u
  };
  Y0(p) || Object.assign(v, K0(n, v)), v.duration && (v.duration = /* @__PURE__ */ dt(v.duration)), v.repeatDelay && (v.repeatDelay = /* @__PURE__ */ dt(v.repeatDelay)), v.from !== void 0 && (v.keyframes[0] = v.from);
  let w = !1;
  if ((v.type === !1 || v.duration === 0 && !v.repeatDelay) && (Ul(v), v.delay === 0 && (w = !0)), (Cn.instantAnimations || Cn.skipAnimations || u != null && u.shouldSkipAnimations || p.skipAnimations) && (w = !0, Ul(v), v.delay = 0), v.allowFlatten = !p.type && !p.ease, w && !f && r.get() !== void 0) {
    const x = ps(v.keyframes, p);
    if (x !== void 0) {
      Ee.update(() => {
        v.onUpdate(x), v.onComplete();
      });
      return;
    }
  }
  return p.isSync ? new os(v) : new F0(v);
}, q0 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function X0(n) {
  const r = q0.exec(n);
  if (!r)
    return [,];
  const [, o, a, u] = r;
  return [`--${o ?? a}`, u];
}
const Q0 = 4;
function nm(n, r, o = 1) {
  Sn(o <= Q0, `Max CSS variable fallback depth detected in property "${n}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [a, u] = X0(n);
  if (!a)
    return;
  const f = window.getComputedStyle(r).getPropertyValue(a);
  if (f) {
    const d = f.trim();
    return yh(d) ? parseFloat(d) : d;
  }
  return hu(u) ? nm(u, r, o + 1) : u;
}
function ap(n) {
  const r = [{}, {}];
  return n == null || n.values.forEach((o, a) => {
    r[0][a] = o.get(), r[1][a] = o.getVelocity();
  }), r;
}
function Su(n, r, o, a) {
  if (typeof r == "function") {
    const [u, f] = ap(a);
    r = r(o !== void 0 ? o : n.custom, u, f);
  }
  if (typeof r == "string" && (r = n.variants && n.variants[r]), typeof r == "function") {
    const [u, f] = ap(a);
    r = r(o !== void 0 ? o : n.custom, u, f);
  }
  return r;
}
function Kn(n, r, o) {
  const a = n.getProps();
  return Su(a, r, o !== void 0 ? o : a.custom, n);
}
const rm = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Er
]), Wl = (n) => Array.isArray(n);
function Z0(n, r, o) {
  n.hasValue(r) ? n.getValue(r).set(o) : n.addValue(r, Cr(o));
}
function J0(n) {
  return Wl(n) ? n[n.length - 1] || 0 : n;
}
function ex(n, r) {
  const o = Kn(n, r);
  let { transitionEnd: a = {}, transition: u = {}, ...f } = o || {};
  f = { ...f, ...a };
  for (const d in f) {
    const p = J0(f[d]);
    Z0(n, d, p);
  }
}
const Ye = (n) => !!(n && n.getVelocity);
function tx(n) {
  return !!(Ye(n) && n.add);
}
function Hl(n, r) {
  const o = n.getValue("willChange");
  if (tx(o))
    return o.add(r);
  if (!o && Cn.WillChange) {
    const a = new Cn.WillChange("auto");
    n.addValue("willChange", a), a.add(r);
  }
}
function Cu(n) {
  return n.replace(/([A-Z])/g, (r) => `-${r.toLowerCase()}`);
}
const nx = "framerAppearId", im = "data-" + Cu(nx);
function om(n) {
  return n.props[im];
}
function rx({ protectedKeys: n, needsAnimating: r }, o) {
  const a = n.hasOwnProperty(o) && r[o] !== !0;
  return r[o] = !1, a;
}
function sm(n, r, { delay: o = 0, transitionOverride: a, type: u } = {}) {
  let { transition: f, transitionEnd: d, ...p } = r;
  const g = n.getDefaultTransition();
  f = f ? tm(f, g) : g;
  const y = f == null ? void 0 : f.reduceMotion, v = f == null ? void 0 : f.skipAnimations;
  a && (f = a);
  const w = [], x = u && n.animationState && n.animationState.getState()[u], T = f == null ? void 0 : f.path;
  T && T.animateVisualElement(n, p, f, o, w);
  for (const j in p) {
    const A = n.getValue(j, n.latestValues[j] ?? null), R = p[j];
    if (R === void 0 || x && rx(x, j))
      continue;
    const L = {
      delay: o,
      ...bu(f || {}, j)
    };
    v && (L.skipAnimations = !0);
    const O = A.get();
    if (O !== void 0 && !A.isAnimating() && !Array.isArray(R) && R === O && !L.velocity) {
      Ee.update(() => A.set(R));
      continue;
    }
    let B = !1;
    if (window.MotionHandoffAnimation) {
      const se = om(n);
      if (se) {
        const re = window.MotionHandoffAnimation(se, j, Ee);
        re !== null && (L.startTime = re, B = !0);
      }
    }
    Hl(n, j);
    const $ = y ?? n.shouldReduceMotion;
    A.start(ku(j, A, R, $ && rm.has(j) ? { type: !1 } : L, n, B));
    const ee = A.animation;
    ee && w.push(ee);
  }
  if (d) {
    const j = () => Ee.update(() => {
      d && ex(n, d);
    });
    w.length ? Promise.all(w).then(j) : j();
  }
  return w;
}
function Kl(n, r, o = {}) {
  var g;
  const a = Kn(n, r, o.type === "exit" ? (g = n.presenceContext) == null ? void 0 : g.custom : void 0);
  let { transition: u = n.getDefaultTransition() || {} } = a || {};
  o.transitionOverride && (u = o.transitionOverride);
  const f = a ? () => Promise.all(sm(n, a, o)) : () => Promise.resolve(), d = n.variantChildren && n.variantChildren.size ? (y = 0) => {
    const { delayChildren: v = 0, staggerChildren: w, staggerDirection: x } = u;
    return ix(n, r, y, v, w, x, o);
  } : () => Promise.resolve(), { when: p } = u;
  if (p) {
    const [y, v] = p === "beforeChildren" ? [f, d] : [d, f];
    return y().then(() => v());
  } else
    return Promise.all([f(), d(o.delay)]);
}
function ix(n, r, o = 0, a = 0, u = 0, f = 1, d) {
  const p = [];
  for (const g of n.variantChildren)
    g.notify("AnimationStart", r), p.push(Kl(g, r, {
      ...d,
      delay: o + (typeof a == "function" ? 0 : a) + em(n.variantChildren, g, a, u, f)
    }).then(() => g.notify("AnimationComplete", r)));
  return Promise.all(p);
}
function ox(n, r, o = {}) {
  n.notify("AnimationStart", r);
  let a;
  if (Array.isArray(r)) {
    const u = r.map((f) => Kl(n, f, o));
    a = Promise.all(u);
  } else if (typeof r == "string")
    a = Kl(n, r, o);
  else {
    const u = typeof r == "function" ? Kn(n, r, o.custom) : r;
    a = Promise.all(sm(n, u, o));
  }
  return a.then(() => {
    n.notify("AnimationComplete", r);
  });
}
const sx = {
  test: (n) => n === "auto",
  parse: (n) => n
}, am = (n) => (r) => r.test(n), lm = [Tr, J, Ut, en, Av, Rv, sx], lp = (n) => lm.find(am(n));
function ax(n) {
  return typeof n == "number" ? n === 0 : n !== null ? n === "none" || n === "0" || xh(n) : !0;
}
const lx = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function ux(n) {
  const [r, o] = n.slice(0, -1).split("(");
  if (r === "drop-shadow")
    return n;
  const [a] = o.match(mu) || [];
  if (!a)
    return n;
  const u = o.replace(a, "");
  let f = lx.has(r) ? 1 : 0;
  return a !== o && (f *= 100), r + "(" + f + u + ")";
}
const cx = /\b([a-z-]*)\(.*?\)/gu, Gl = {
  ...Vt,
  getAnimatableNone: (n) => {
    const r = n.match(cx);
    return r ? r.map(ux).join(" ") : n;
  }
}, Yl = {
  ...Vt,
  getAnimatableNone: (n) => {
    const r = Vt.parse(n);
    return Vt.createTransformer(n)(r.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
}, up = {
  ...Tr,
  transform: Math.round
}, dx = {
  rotate: en,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: en,
  rotateX: en,
  rotateY: en,
  rotateZ: en,
  scale: Uo,
  scaleX: Uo,
  scaleY: Uo,
  scaleZ: Uo,
  skew: en,
  skewX: en,
  skewY: en,
  distance: J,
  translateX: J,
  translateY: J,
  translateZ: J,
  x: J,
  y: J,
  z: J,
  perspective: J,
  transformPerspective: J,
  opacity: ki,
  originX: qf,
  originY: qf,
  originZ: J
}, ss = {
  // Border props
  borderWidth: J,
  borderTopWidth: J,
  borderRightWidth: J,
  borderBottomWidth: J,
  borderLeftWidth: J,
  borderRadius: J,
  borderTopLeftRadius: J,
  borderTopRightRadius: J,
  borderBottomRightRadius: J,
  borderBottomLeftRadius: J,
  // Positioning props
  width: J,
  maxWidth: J,
  height: J,
  maxHeight: J,
  top: J,
  right: J,
  bottom: J,
  left: J,
  inset: J,
  insetBlock: J,
  insetBlockStart: J,
  insetBlockEnd: J,
  insetInline: J,
  insetInlineStart: J,
  insetInlineEnd: J,
  // Spacing props
  padding: J,
  paddingTop: J,
  paddingRight: J,
  paddingBottom: J,
  paddingLeft: J,
  paddingBlock: J,
  paddingBlockStart: J,
  paddingBlockEnd: J,
  paddingInline: J,
  paddingInlineStart: J,
  paddingInlineEnd: J,
  margin: J,
  marginTop: J,
  marginRight: J,
  marginBottom: J,
  marginLeft: J,
  marginBlock: J,
  marginBlockStart: J,
  marginBlockEnd: J,
  marginInline: J,
  marginInlineStart: J,
  marginInlineEnd: J,
  // Typography
  fontSize: J,
  // Misc
  backgroundPositionX: J,
  backgroundPositionY: J,
  ...dx,
  zIndex: up,
  // SVG
  fillOpacity: ki,
  strokeOpacity: ki,
  numOctaves: up
}, fx = {
  ...ss,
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
  filter: Gl,
  WebkitFilter: Gl,
  mask: Yl,
  WebkitMask: Yl
}, um = (n) => fx[n], px = /* @__PURE__ */ new Set([Gl, Yl]);
function cm(n, r) {
  let o = um(n);
  return px.has(o) || (o = Vt), o.getAnimatableNone ? o.getAnimatableNone(r) : void 0;
}
const hx = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function mx(n, r, o) {
  let a = 0, u;
  for (; a < n.length && !u; ) {
    const f = n[a];
    typeof f == "string" && !hx.has(f) && Sr(f).values.length && (u = n[a]), a++;
  }
  if (u && o)
    for (const f of r)
      n[f] = cm(o, u);
}
class gx extends wu {
  constructor(r, o, a, u, f) {
    super(r, o, a, u, f, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, element: o, name: a } = this;
    if (!o || !o.current)
      return;
    super.readKeyframes();
    for (let v = 0; v < r.length; v++) {
      let w = r[v];
      if (typeof w == "string" && (w = w.trim(), hu(w))) {
        const x = nm(w, o.current);
        x !== void 0 && (r[v] = x), v === r.length - 1 && (this.finalKeyframe = w);
      }
    }
    if (this.resolveNoneKeyframes(), !rm.has(a) || r.length !== 2)
      return;
    const [u, f] = r, d = lp(u), p = lp(f), g = Yf(u), y = Yf(f);
    if (g !== y && kn[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (d !== p)
      if (rp(d) && rp(p))
        for (let v = 0; v < r.length; v++) {
          const w = r[v];
          typeof w == "string" && (r[v] = parseFloat(w));
        }
      else kn[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: r, name: o } = this, a = [];
    for (let u = 0; u < r.length; u++)
      (r[u] === null || ax(r[u])) && a.push(u);
    a.length && mx(r, a, o);
  }
  measureInitialState() {
    const { element: r, unresolvedKeyframes: o, name: a } = this;
    if (!r || !r.current)
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = kn[a](r.measureViewportBox(), window.getComputedStyle(r.current)), o[0] = this.measuredOrigin;
    const u = o[o.length - 1];
    u !== void 0 && r.getValue(a, u).jump(u, !1);
  }
  measureEndState() {
    var p;
    const { element: r, name: o, unresolvedKeyframes: a } = this;
    if (!r || !r.current)
      return;
    const u = r.getValue(o);
    u && u.jump(this.measuredOrigin, !1);
    const f = a.length - 1, d = a[f];
    a[f] = kn[o](r.measureViewportBox(), window.getComputedStyle(r.current)), d !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = d), (p = this.removedTransforms) != null && p.length && this.removedTransforms.forEach(([g, y]) => {
      r.getValue(g).set(y);
    }), this.resolveNoneKeyframes();
  }
}
const Tu = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Eu(n, r, o) {
  if (n == null)
    return [];
  if (n instanceof EventTarget)
    return [n];
  if (typeof n == "string") {
    const u = document.querySelectorAll(n);
    return u ? Array.from(u) : [];
  }
  return Array.from(n).filter((a) => a != null);
}
const ql = (n, r) => r && typeof n == "number" ? r.transform(n) : n;
function Yo(n) {
  return vh(n) && "offsetHeight" in n && !("ownerSVGElement" in n);
}
const { schedule: Pu } = /* @__PURE__ */ zh(queueMicrotask, !1), Dt = {
  x: !1,
  y: !1
};
function dm() {
  return Dt.x || Dt.y;
}
function yx(n) {
  return n === "x" || n === "y" ? Dt[n] ? null : (Dt[n] = !0, () => {
    Dt[n] = !1;
  }) : Dt.x || Dt.y ? null : (Dt.x = Dt.y = !0, () => {
    Dt.x = Dt.y = !1;
  });
}
function fm(n, r) {
  const o = Eu(n), a = new AbortController(), u = {
    passive: !0,
    ...r,
    signal: a.signal
  };
  return [o, u, () => a.abort()];
}
function vx(n) {
  return !(n.pointerType === "touch" || dm());
}
function xx(n, r, o = {}) {
  const [a, u, f] = fm(n, o);
  return a.forEach((d) => {
    let p = !1, g = !1, y;
    const v = () => {
      d.removeEventListener("pointerleave", j);
    }, w = (R) => {
      y && (y(R), y = void 0), v();
    }, x = (R) => {
      p = !1, window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", x), g && (g = !1, w(R));
    }, T = () => {
      p = !0, window.addEventListener("pointerup", x, u), window.addEventListener("pointercancel", x, u);
    }, j = (R) => {
      if (R.pointerType !== "touch") {
        if (p) {
          g = !0;
          return;
        }
        w(R);
      }
    }, A = (R) => {
      if (!vx(R))
        return;
      g = !1;
      const L = r(d, R);
      typeof L == "function" && (y = L, d.addEventListener("pointerleave", j, u));
    };
    d.addEventListener("pointerenter", A, u), d.addEventListener("pointerdown", T, u);
  }), f;
}
const pm = (n, r) => r ? n === r ? !0 : pm(n, r.parentElement) : !1, ju = (n) => n.pointerType === "mouse" ? typeof n.button != "number" || n.button <= 0 : n.isPrimary !== !1, wx = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function bx(n) {
  return wx.has(n.tagName) || n.isContentEditable === !0;
}
const kx = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Sx(n) {
  return kx.has(n.tagName) || n.isContentEditable === !0;
}
const qo = /* @__PURE__ */ new WeakSet();
function cp(n) {
  return (r) => {
    r.key === "Enter" && n(r);
  };
}
function bl(n, r) {
  n.dispatchEvent(new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 }));
}
const Cx = (n, r) => {
  const o = n.currentTarget;
  if (!o)
    return;
  const a = cp(() => {
    if (qo.has(o))
      return;
    bl(o, "down");
    const u = cp(() => {
      bl(o, "up");
    }), f = () => bl(o, "cancel");
    o.addEventListener("keyup", u, r), o.addEventListener("blur", f, r);
  });
  o.addEventListener("keydown", a, r), o.addEventListener("blur", () => o.removeEventListener("keydown", a), r);
};
function dp(n) {
  return ju(n) && !dm();
}
const fp = /* @__PURE__ */ new WeakSet();
function Tx(n, r, o = {}) {
  const [a, u, f] = fm(n, o), d = (p) => {
    const g = p.currentTarget;
    if (!dp(p) || fp.has(p))
      return;
    qo.add(g), o.stopPropagation && fp.add(p);
    const y = r(g, p), v = { ...u, capture: !0 }, w = (j, A) => {
      window.removeEventListener("pointerup", x, v), window.removeEventListener("pointercancel", T, v), qo.has(g) && qo.delete(g), dp(j) && typeof y == "function" && y(j, { success: A });
    }, x = (j) => {
      w(j, g === window || g === document || o.useGlobalTarget || pm(g, j.target));
    }, T = (j) => {
      w(j, !1);
    };
    window.addEventListener("pointerup", x, v), window.addEventListener("pointercancel", T, v);
  };
  return a.forEach((p) => {
    (o.useGlobalTarget ? window : p).addEventListener("pointerdown", d, u), Yo(p) && (p.addEventListener("focus", (y) => Cx(y, u)), !bx(p) && !p.hasAttribute("tabindex") && (p.tabIndex = 0));
  }), f;
}
function Mu(n) {
  return vh(n) && "ownerSVGElement" in n;
}
const Xo = /* @__PURE__ */ new WeakMap();
let bn;
const hm = (n, r, o) => (a, u) => u && u[0] ? u[0][n + "Size"] : Mu(a) && "getBBox" in a ? a.getBBox()[r] : a[o], Ex = /* @__PURE__ */ hm("inline", "width", "offsetWidth"), Px = /* @__PURE__ */ hm("block", "height", "offsetHeight");
function jx({ target: n, borderBoxSize: r }) {
  var o;
  (o = Xo.get(n)) == null || o.forEach((a) => {
    a(n, {
      get width() {
        return Ex(n, r);
      },
      get height() {
        return Px(n, r);
      }
    });
  });
}
function Mx(n) {
  n.forEach(jx);
}
function Rx() {
  typeof ResizeObserver > "u" || (bn = new ResizeObserver(Mx));
}
function Ax(n, r) {
  bn || Rx();
  const o = Eu(n);
  return o.forEach((a) => {
    let u = Xo.get(a);
    u || (u = /* @__PURE__ */ new Set(), Xo.set(a, u)), u.add(r), bn == null || bn.observe(a);
  }), () => {
    o.forEach((a) => {
      const u = Xo.get(a);
      u == null || u.delete(r), u != null && u.size || bn == null || bn.unobserve(a);
    });
  };
}
const Qo = /* @__PURE__ */ new Set();
let wr;
function zx() {
  wr = () => {
    const n = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Qo.forEach((r) => r(n));
  }, window.addEventListener("resize", wr);
}
function Lx(n) {
  return Qo.add(n), wr || zx(), () => {
    Qo.delete(n), !Qo.size && typeof wr == "function" && (window.removeEventListener("resize", wr), wr = void 0);
  };
}
function pp(n, r) {
  return typeof n == "function" ? Lx(n) : Ax(n, r);
}
function Dx(n) {
  return Mu(n) && n.tagName === "svg";
}
const Vx = [...lm, Ie, Vt], Nx = (n) => Vx.find(am(n)), hp = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), br = () => ({
  x: hp(),
  y: hp()
}), mp = () => ({ min: 0, max: 0 }), Be = () => ({
  x: mp(),
  y: mp()
}), _x = /* @__PURE__ */ new WeakMap();
function hs(n) {
  return n !== null && typeof n == "object" && typeof n.start == "function";
}
function Si(n) {
  return typeof n == "string" || Array.isArray(n);
}
const Ru = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Au = ["initial", ...Ru];
function ms(n) {
  return hs(n.animate) || Au.some((r) => Si(n[r]));
}
function mm(n) {
  return !!(ms(n) || n.variants);
}
function Ix(n, r, o) {
  for (const a in r) {
    const u = r[a], f = o[a];
    if (Ye(u))
      n.addValue(a, u);
    else if (Ye(f))
      n.addValue(a, Cr(u, { owner: n }));
    else if (f !== u)
      if (n.hasValue(a)) {
        const d = n.getValue(a);
        d.liveStyle === !0 ? d.jump(u) : d.hasAnimated || d.set(u);
      } else {
        const d = n.getStaticValue(a);
        n.addValue(a, Cr(d !== void 0 ? d : u, { owner: n }));
      }
  }
  for (const a in o)
    r[a] === void 0 && n.removeValue(a);
  return r;
}
const as = { current: null }, zu = { current: !1 }, Fx = typeof window < "u";
function gm() {
  if (zu.current = !0, !!Fx)
    if (window.matchMedia) {
      const n = window.matchMedia("(prefers-reduced-motion)"), r = () => as.current = n.matches;
      n.addEventListener("change", r), r();
    } else
      as.current = !1;
}
const gp = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let ls = {};
function ym(n) {
  ls = n;
}
function Ox() {
  return ls;
}
class Bx {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(r, o, a) {
    return {};
  }
  constructor({ parent: r, props: o, presenceContext: a, reducedMotionConfig: u, skipAnimations: f, blockInitialAnimation: d, visualState: p }, g = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = wu, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const T = rt.now();
      this.renderScheduledAt < T && (this.renderScheduledAt = T, Ee.render(this.render, !1, !0));
    };
    const { latestValues: y, renderState: v } = p;
    this.latestValues = y, this.baseTarget = { ...y }, this.initialValues = o.initial ? { ...y } : {}, this.renderState = v, this.parent = r, this.props = o, this.presenceContext = a, this.depth = r ? r.depth + 1 : 0, this.reducedMotionConfig = u, this.skipAnimationsConfig = f, this.options = g, this.blockInitialAnimation = !!d, this.isControllingVariants = ms(o), this.isVariantNode = mm(o), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(r && r.current);
    const { willChange: w, ...x } = this.scrapeMotionValuesFromProps(o, {}, this);
    for (const T in x) {
      const j = x[T];
      y[T] !== void 0 && Ye(j) && j.set(y[T]);
    }
  }
  mount(r) {
    var o, a;
    if (this.hasBeenMounted)
      for (const u in this.initialValues)
        (o = this.values.get(u)) == null || o.jump(this.initialValues[u]), this.latestValues[u] = this.initialValues[u];
    this.current = r, _x.set(r, this), this.projection && !this.projection.instance && this.projection.mount(r), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((u, f) => this.bindToMotionValue(f, u)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (zu.current || gm(), this.shouldReduceMotion = as.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (a = this.parent) == null || a.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var r;
    this.projection && this.projection.unmount(), Tn(this.notifyUpdate), Tn(this.render), this.valueSubscriptions.forEach((o) => o()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (r = this.parent) == null || r.removeChild(this);
    for (const o in this.events)
      this.events[o].clear();
    for (const o in this.features) {
      const a = this.features[o];
      a && (a.unmount(), a.isMounted = !1);
    }
    this.current = null;
  }
  addChild(r) {
    this.children.add(r), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(r);
  }
  removeChild(r) {
    this.children.delete(r), this.enteringChildren && this.enteringChildren.delete(r);
  }
  bindToMotionValue(r, o) {
    if (this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)(), o.accelerate && Jh.has(r) && this.current instanceof HTMLElement) {
      const { factory: d, keyframes: p, times: g, ease: y, duration: v } = o.accelerate, w = new Qh({
        element: this.current,
        name: r,
        keyframes: p,
        times: g,
        ease: y,
        duration: /* @__PURE__ */ dt(v)
      }), x = d(w);
      this.valueSubscriptions.set(r, () => {
        x(), w.cancel();
      });
      return;
    }
    const a = Pr.has(r);
    a && this.onBindTransform && this.onBindTransform();
    const u = o.on("change", (d) => {
      this.latestValues[r] = d, this.props.onUpdate && Ee.preRender(this.notifyUpdate), a && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let f;
    typeof window < "u" && window.MotionCheckAppearSync && (f = window.MotionCheckAppearSync(this, r, o)), this.valueSubscriptions.set(r, () => {
      u(), f && f();
    });
  }
  sortNodePosition(r) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== r.type ? 0 : this.sortInstanceNodePosition(this.current, r.current);
  }
  updateFeatures() {
    let r = "animation";
    for (r in ls) {
      const o = ls[r];
      if (!o)
        continue;
      const { isEnabled: a, Feature: u } = o;
      if (!this.features[r] && u && a(this.props) && (this.features[r] = new u(this)), this.features[r]) {
        const f = this.features[r];
        f.isMounted ? f.update() : (f.mount(), f.isMounted = !0);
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
  getStaticValue(r) {
    return this.latestValues[r];
  }
  setStaticValue(r, o) {
    this.latestValues[r] = o;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(r, o) {
    (r.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = r, this.prevPresenceContext = this.presenceContext, this.presenceContext = o;
    for (let a = 0; a < gp.length; a++) {
      const u = gp[a];
      this.propEventSubscriptions[u] && (this.propEventSubscriptions[u](), delete this.propEventSubscriptions[u]);
      const f = "on" + u, d = r[f];
      d && (this.propEventSubscriptions[u] = this.on(u, d));
    }
    this.prevMotionValues = Ix(this, this.scrapeMotionValuesFromProps(r, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(r) {
    return this.props.variants ? this.props.variants[r] : void 0;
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
  addVariantChild(r) {
    const o = this.getClosestVariantNode();
    if (o)
      return o.variantChildren && o.variantChildren.add(r), () => o.variantChildren.delete(r);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(r, o) {
    const a = this.values.get(r);
    o !== a && (a && this.removeValue(r), this.bindToMotionValue(r, o), this.values.set(r, o), this.latestValues[r] = o.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(r) {
    this.values.delete(r);
    const o = this.valueSubscriptions.get(r);
    o && (o(), this.valueSubscriptions.delete(r)), delete this.latestValues[r], this.removeValueFromRenderState(r, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(r) {
    return this.values.has(r);
  }
  getValue(r, o) {
    if (this.props.values && this.props.values[r])
      return this.props.values[r];
    let a = this.values.get(r);
    return a === void 0 && o !== void 0 && (a = Cr(o === null ? void 0 : o, { owner: this }), this.addValue(r, a)), a;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(r, o) {
    let a = this.latestValues[r] !== void 0 || !this.current ? this.latestValues[r] : this.getBaseTargetFromProps(this.props, r) ?? this.readValueFromInstance(this.current, r, this.options);
    return a != null && (typeof a == "string" && (yh(a) || xh(a)) ? a = parseFloat(a) : !Nx(a) && Vt.test(o) && (a = cm(r, o)), this.setBaseTarget(r, Ye(a) ? a.get() : a)), Ye(a) ? a.get() : a;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(r, o) {
    this.baseTarget[r] = o;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(r) {
    var f;
    const { initial: o } = this.props;
    let a;
    if (typeof o == "string" || typeof o == "object") {
      const d = Su(this.props, o, (f = this.presenceContext) == null ? void 0 : f.custom);
      d && (a = d[r]);
    }
    if (o && a !== void 0)
      return a;
    const u = this.getBaseTargetFromProps(this.props, r);
    return u !== void 0 && !Ye(u) ? u : this.initialValues[r] !== void 0 && a === void 0 ? void 0 : this.baseTarget[r];
  }
  on(r, o) {
    return this.events[r] || (this.events[r] = new du()), this.events[r].add(o);
  }
  notify(r, ...o) {
    this.events[r] && this.events[r].notify(...o);
  }
  scheduleRenderMicrotask() {
    Pu.render(this.render);
  }
}
class vm extends Bx {
  constructor() {
    super(...arguments), this.KeyframeResolver = gx;
  }
  sortInstanceNodePosition(r, o) {
    return r.compareDocumentPosition(o) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(r, o) {
    const a = r.style;
    return a ? a[o] : void 0;
  }
  removeValueFromRenderState(r, { vars: o, style: a }) {
    delete o[r], delete a[r];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: r } = this.props;
    Ye(r) && (this.childSubscription = r.on("change", (o) => {
      this.current && (this.current.textContent = `${o}`);
    }));
  }
}
class En {
  constructor(r) {
    this.isMounted = !1, this.node = r;
  }
  update() {
  }
}
function xm({ top: n, left: r, right: o, bottom: a }) {
  return {
    x: { min: r, max: o },
    y: { min: n, max: a }
  };
}
function $x({ x: n, y: r }) {
  return { top: r.min, right: n.max, bottom: r.max, left: n.min };
}
function Ux(n, r) {
  if (!r)
    return n;
  const o = r({ x: n.left, y: n.top }), a = r({ x: n.right, y: n.bottom });
  return {
    top: o.y,
    left: o.x,
    bottom: a.y,
    right: a.x
  };
}
function kl(n) {
  return n === void 0 || n === 1;
}
function Xl({ scale: n, scaleX: r, scaleY: o }) {
  return !kl(n) || !kl(r) || !kl(o);
}
function Bn(n) {
  return Xl(n) || wm(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY;
}
function wm(n) {
  return yp(n.x) || yp(n.y);
}
function yp(n) {
  return n && n !== "0%";
}
function us(n, r, o) {
  const a = n - o, u = r * a;
  return o + u;
}
function vp(n, r, o, a, u) {
  return u !== void 0 && (n = us(n, u, a)), us(n, o, a) + r;
}
function Ql(n, r = 0, o = 1, a, u) {
  n.min = vp(n.min, r, o, a, u), n.max = vp(n.max, r, o, a, u);
}
function bm(n, { x: r, y: o }) {
  Ql(n.x, r.translate, r.scale, r.originPoint), Ql(n.y, o.translate, o.scale, o.originPoint);
}
const xp = 0.999999999999, wp = 1.0000000000001;
function Wx(n, r, o, a = !1) {
  var p;
  const u = o.length;
  if (!u)
    return;
  r.x = r.y = 1;
  let f, d;
  for (let g = 0; g < u; g++) {
    f = o[g], d = f.projectionDelta;
    const { visualElement: y } = f.options;
    y && y.props.style && y.props.style.display === "contents" || (a && f.options.layoutScroll && f.scroll && f !== f.root && ($t(n.x, -f.scroll.offset.x), $t(n.y, -f.scroll.offset.y)), d && (r.x *= d.x.scale, r.y *= d.y.scale, bm(n, d)), a && Bn(f.latestValues) && Zo(n, f.latestValues, (p = f.layout) == null ? void 0 : p.layoutBox));
  }
  r.x < wp && r.x > xp && (r.x = 1), r.y < wp && r.y > xp && (r.y = 1);
}
function $t(n, r) {
  n.min += r, n.max += r;
}
function bp(n, r, o, a, u = 0.5) {
  const f = Te(n.min, n.max, u);
  Ql(n, r, o, f, a);
}
function kp(n, r) {
  return typeof n == "string" ? parseFloat(n) / 100 * (r.max - r.min) : n;
}
function Zo(n, r, o) {
  const a = o ?? n;
  bp(n.x, kp(r.x, a.x), r.scaleX, r.scale, r.originX), bp(n.y, kp(r.y, a.y), r.scaleY, r.scale, r.originY);
}
function km(n, r) {
  return xm(Ux(n.getBoundingClientRect(), r));
}
function Hx(n, r, o) {
  const a = km(n, o), { scroll: u } = r;
  return u && ($t(a.x, u.offset.x), $t(a.y, u.offset.y)), a;
}
const Kx = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Gx = Er.length;
function Yx(n, r, o) {
  let a = "", u = !0;
  for (let d = 0; d < Gx; d++) {
    const p = Er[d], g = n[p];
    if (g === void 0)
      continue;
    let y = !0;
    if (typeof g == "number")
      y = g === (p.startsWith("scale") ? 1 : 0);
    else {
      const v = parseFloat(g);
      y = p.startsWith("scale") ? v === 1 : v === 0;
    }
    if (!y || o) {
      const v = ql(g, ss[p]);
      if (!y) {
        u = !1;
        const w = Kx[p] || p;
        a += `${w}(${v}) `;
      }
      o && (r[p] = v);
    }
  }
  const f = n.pathRotation;
  return f && (u = !1, a += `rotate(${ql(f, ss.pathRotation)}) `), a = a.trim(), o ? a = o(r, u ? "" : a) : u && (a = "none"), a;
}
function Lu(n, r, o) {
  const { style: a, vars: u, transformOrigin: f } = n;
  let d = !1, p = !1;
  for (const g in r) {
    const y = r[g];
    if (Pr.has(g)) {
      d = !0;
      continue;
    } else if (Dh(g)) {
      u[g] = y;
      continue;
    } else {
      const v = ql(y, ss[g]);
      g.startsWith("origin") ? (p = !0, f[g] = v) : a[g] = v;
    }
  }
  if (r.transform || (d || o ? a.transform = Yx(r, n.transform, o) : a.transform && (a.transform = "none")), p) {
    const { originX: g = "50%", originY: y = "50%", originZ: v = 0 } = f;
    a.transformOrigin = `${g} ${y} ${v}`;
  }
}
function Sm(n, { style: r, vars: o }, a, u) {
  const f = n.style;
  let d;
  for (d in r)
    f[d] = r[d];
  u == null || u.applyProjectionStyles(f, a);
  for (d in o)
    f.setProperty(d, o[d]);
}
function Sp(n, r) {
  return r.max === r.min ? 0 : n / (r.max - r.min) * 100;
}
const hi = {
  correct: (n, r) => {
    if (!r.target)
      return n;
    if (typeof n == "string")
      if (J.test(n))
        n = parseFloat(n);
      else
        return n;
    const o = Sp(n, r.target.x), a = Sp(n, r.target.y);
    return `${o}% ${a}%`;
  }
}, qx = {
  correct: (n, { treeScale: r, projectionDelta: o }) => {
    const a = n, u = Vt.parse(n);
    if (u.length > 5)
      return a;
    const f = Vt.createTransformer(n), d = typeof u[0] != "number" ? 1 : 0, p = o.x.scale * r.x, g = o.y.scale * r.y;
    u[0 + d] /= p, u[1 + d] /= g;
    const y = Te(p, g, 0.5);
    return typeof u[2 + d] == "number" && (u[2 + d] /= y), typeof u[3 + d] == "number" && (u[3 + d] /= y), f(u);
  }
}, Zl = {
  borderRadius: {
    ...hi,
    applyTo: [...Tu]
  },
  borderTopLeftRadius: hi,
  borderTopRightRadius: hi,
  borderBottomLeftRadius: hi,
  borderBottomRightRadius: hi,
  boxShadow: qx
};
function Cm(n, { layout: r, layoutId: o }) {
  return Pr.has(n) || n.startsWith("origin") || (r || o !== void 0) && (!!Zl[n] || n === "opacity");
}
function Du(n, r, o) {
  var d;
  const a = n.style, u = r == null ? void 0 : r.style, f = {};
  if (!a)
    return f;
  for (const p in a)
    (Ye(a[p]) || u && Ye(u[p]) || Cm(p, n) || ((d = o == null ? void 0 : o.getValue(p)) == null ? void 0 : d.liveStyle) !== void 0) && (f[p] = a[p]);
  return f;
}
function Xx(n) {
  return window.getComputedStyle(n);
}
class Qx extends vm {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Sm;
  }
  mount(r) {
    Sn(!!r.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(r);
  }
  readValueFromInstance(r, o) {
    var a;
    if (Pr.has(o))
      return (a = this.projection) != null && a.isProjecting ? Il(o) : y0(r, o);
    {
      const u = Xx(r), f = (Dh(o) ? u.getPropertyValue(o) : u[o]) || 0;
      return typeof f == "string" ? f.trim() : f;
    }
  }
  measureInstanceViewportBox(r, { transformPagePoint: o }) {
    return km(r, o);
  }
  build(r, o, a) {
    Lu(r, o, a.transformTemplate);
  }
  scrapeMotionValuesFromProps(r, o, a) {
    return Du(r, o, a);
  }
}
const Zx = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Jx = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function e1(n, r, o = 1, a = 0, u = !0) {
  n.pathLength = 1;
  const f = u ? Zx : Jx;
  n[f.offset] = `${-a}`, n[f.array] = `${r} ${o}`;
}
const t1 = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Tm(n, {
  attrX: r,
  attrY: o,
  attrScale: a,
  pathLength: u,
  pathSpacing: f = 1,
  pathOffset: d = 0,
  // This is object creation, which we try to avoid per-frame.
  ...p
}, g, y, v) {
  if (Lu(n, p, y), g) {
    n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
    return;
  }
  n.attrs = n.style, n.style = {};
  const { attrs: w, style: x } = n;
  w.transform && (x.transform = w.transform, delete w.transform), (x.transform || w.transformOrigin) && (x.transformOrigin = w.transformOrigin ?? "50% 50%", delete w.transformOrigin), x.transform && (x.transformBox = (v == null ? void 0 : v.transformBox) ?? "fill-box", delete w.transformBox);
  for (const T of t1)
    w[T] !== void 0 && (x[T] = w[T], delete w[T]);
  r !== void 0 && (w.x = r), o !== void 0 && (w.y = o), a !== void 0 && (w.scale = a), u !== void 0 && e1(w, u, f, d, !1);
}
const Em = /* @__PURE__ */ new Set([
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
]), Pm = (n) => typeof n == "string" && n.toLowerCase() === "svg";
function n1(n, r, o, a) {
  Sm(n, r, void 0, a);
  for (const u in r.attrs)
    n.setAttribute(Em.has(u) ? u : Cu(u), r.attrs[u]);
}
function jm(n, r, o) {
  const a = Du(n, r, o);
  for (const u in n)
    if (Ye(n[u]) || Ye(r[u])) {
      const f = Er.indexOf(u) !== -1 ? "attr" + u.charAt(0).toUpperCase() + u.substring(1) : u;
      a[f] = n[u];
    }
  return a;
}
class r1 extends vm {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Be;
  }
  getBaseTargetFromProps(r, o) {
    return r[o];
  }
  readValueFromInstance(r, o) {
    if (Pr.has(o)) {
      const a = um(o);
      return a && a.default || 0;
    }
    return o = Em.has(o) ? o : Cu(o), r.getAttribute(o);
  }
  scrapeMotionValuesFromProps(r, o, a) {
    return jm(r, o, a);
  }
  build(r, o, a) {
    Tm(r, o, this.isSVGTag, a.transformTemplate, a.style);
  }
  renderInstance(r, o, a, u) {
    n1(r, o, a, u);
  }
  mount(r) {
    this.isSVGTag = Pm(r.tagName), super.mount(r);
  }
}
const i1 = Au.length;
function Mm(n) {
  if (!n)
    return;
  if (!n.isControllingVariants) {
    const o = n.parent ? Mm(n.parent) || {} : {};
    return n.props.initial !== void 0 && (o.initial = n.props.initial), o;
  }
  const r = {};
  for (let o = 0; o < i1; o++) {
    const a = Au[o], u = n.props[a];
    (Si(u) || u === !1) && (r[a] = u);
  }
  return r;
}
function Rm(n, r) {
  if (!Array.isArray(r))
    return !1;
  const o = r.length;
  if (o !== n.length)
    return !1;
  for (let a = 0; a < o; a++)
    if (r[a] !== n[a])
      return !1;
  return !0;
}
const o1 = [...Ru].reverse(), s1 = Ru.length;
function a1(n) {
  return (r) => Promise.all(r.map(({ animation: o, options: a }) => ox(n, o, a)));
}
function l1(n) {
  let r = a1(n), o = Cp(), a = !0, u = !1;
  const f = (y) => (v, w) => {
    var T;
    const x = Kn(n, w, y === "exit" ? (T = n.presenceContext) == null ? void 0 : T.custom : void 0);
    if (x) {
      const { transition: j, transitionEnd: A, ...R } = x;
      v = { ...v, ...R, ...A };
    }
    return v;
  };
  function d(y) {
    r = y(n);
  }
  function p(y) {
    const { props: v } = n, w = Mm(n.parent) || {}, x = [], T = /* @__PURE__ */ new Set();
    let j = {}, A = 1 / 0;
    for (let L = 0; L < s1; L++) {
      const O = o1[L], B = o[O], $ = v[O] !== void 0 ? v[O] : w[O], ee = Si($), se = O === y ? B.isActive : null;
      se === !1 && (A = L);
      let re = $ === w[O] && $ !== v[O] && ee;
      if (re && (a || u) && n.manuallyAnimateOnMount && (re = !1), B.protectedKeys = { ...j }, // If it isn't active and hasn't *just* been set as inactive
      !B.isActive && se === null || // If we didn't and don't have any defined prop for this animation type
      !$ && !B.prevProp || // Or if the prop doesn't define an animation
      hs($) || typeof $ == "boolean")
        continue;
      if (O === "exit" && B.isActive && se !== !0) {
        B.prevResolvedValues && (j = {
          ...j,
          ...B.prevResolvedValues
        });
        continue;
      }
      const D = u1(B.prevProp, $);
      let K = D || // If we're making this variant active, we want to always make it active
      O === y && B.isActive && !re && ee || // If we removed a higher-priority variant (i is in reverse order)
      L > A && ee, I = !1;
      const me = Array.isArray($) ? $ : [$];
      let ue = me.reduce(f(O), {});
      se === !1 && (ue = {});
      const { prevResolvedValues: pe = {} } = B, de = {
        ...pe,
        ...ue
      }, fe = (U) => {
        K = !0, T.has(U) && (I = !0, T.delete(U)), B.needsAnimating[U] = !0;
        const Q = n.getValue(U);
        Q && (Q.liveStyle = !1);
      };
      for (const U in de) {
        const Q = ue[U], G = pe[U];
        if (j.hasOwnProperty(U))
          continue;
        let C = !1;
        Wl(Q) && Wl(G) ? C = !Rm(Q, G) || D : C = Q !== G, C ? Q != null ? fe(U) : T.add(U) : Q !== void 0 && T.has(U) ? fe(U) : B.protectedKeys[U] = !0;
      }
      B.prevProp = $, B.prevResolvedValues = ue, B.isActive && (j = { ...j, ...ue }), (a || u) && n.blockInitialAnimation && (K = !1);
      const ye = re && D;
      K && (!ye || I) && x.push(...me.map((U) => {
        const Q = { type: O };
        if (typeof U == "string" && (a || u) && !ye && n.manuallyAnimateOnMount && n.parent) {
          const { parent: G } = n, C = Kn(G, U);
          if (G.enteringChildren && C) {
            const { delayChildren: V } = C.transition || {};
            Q.delay = em(G.enteringChildren, n, V);
          }
        }
        return {
          animation: U,
          options: Q
        };
      }));
    }
    if (T.size) {
      const L = {};
      if (typeof v.initial != "boolean") {
        const O = Kn(n, Array.isArray(v.initial) ? v.initial[0] : v.initial);
        O && O.transition && (L.transition = O.transition);
      }
      T.forEach((O) => {
        const B = n.getBaseTarget(O), $ = n.getValue(O);
        $ && ($.liveStyle = !0), L[O] = B ?? null;
      }), x.push({ animation: L });
    }
    let R = !!x.length;
    return a && (v.initial === !1 || v.initial === v.animate) && !n.manuallyAnimateOnMount && (R = !1), a = !1, u = !1, R ? r(x) : Promise.resolve();
  }
  function g(y, v) {
    var x;
    if (o[y].isActive === v)
      return Promise.resolve();
    (x = n.variantChildren) == null || x.forEach((T) => {
      var j;
      return (j = T.animationState) == null ? void 0 : j.setActive(y, v);
    }), o[y].isActive = v;
    const w = p(y);
    for (const T in o)
      o[T].protectedKeys = {};
    return w;
  }
  return {
    animateChanges: p,
    setActive: g,
    setAnimateFunction: d,
    getState: () => o,
    reset: () => {
      o = Cp(), u = !0;
    }
  };
}
function u1(n, r) {
  return typeof r == "string" ? r !== n : Array.isArray(r) ? !Rm(r, n) : !1;
}
function On(n = !1) {
  return {
    isActive: n,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Cp() {
  return {
    animate: On(!0),
    whileInView: On(),
    whileHover: On(),
    whileTap: On(),
    whileDrag: On(),
    whileFocus: On(),
    exit: On()
  };
}
function Jl(n, r) {
  n.min = r.min, n.max = r.max;
}
function At(n, r) {
  Jl(n.x, r.x), Jl(n.y, r.y);
}
function Tp(n, r) {
  n.translate = r.translate, n.scale = r.scale, n.originPoint = r.originPoint, n.origin = r.origin;
}
const Am = 1e-4, c1 = 1 - Am, d1 = 1 + Am, zm = 0.01, f1 = 0 - zm, p1 = 0 + zm;
function it(n) {
  return n.max - n.min;
}
function h1(n, r, o) {
  return Math.abs(n - r) <= o;
}
function Ep(n, r, o, a = 0.5) {
  n.origin = a, n.originPoint = Te(r.min, r.max, n.origin), n.scale = it(o) / it(r), n.translate = Te(o.min, o.max, n.origin) - n.originPoint, (n.scale >= c1 && n.scale <= d1 || isNaN(n.scale)) && (n.scale = 1), (n.translate >= f1 && n.translate <= p1 || isNaN(n.translate)) && (n.translate = 0);
}
function xi(n, r, o, a) {
  Ep(n.x, r.x, o.x, a ? a.originX : void 0), Ep(n.y, r.y, o.y, a ? a.originY : void 0);
}
function Pp(n, r, o, a = 0) {
  const u = a ? Te(o.min, o.max, a) : o.min;
  n.min = u + r.min, n.max = n.min + it(r);
}
function m1(n, r, o, a) {
  Pp(n.x, r.x, o.x, a == null ? void 0 : a.x), Pp(n.y, r.y, o.y, a == null ? void 0 : a.y);
}
function jp(n, r, o, a = 0) {
  const u = a ? Te(o.min, o.max, a) : o.min;
  n.min = r.min - u, n.max = n.min + it(r);
}
function cs(n, r, o, a) {
  jp(n.x, r.x, o.x, a == null ? void 0 : a.x), jp(n.y, r.y, o.y, a == null ? void 0 : a.y);
}
function Mp(n, r, o, a, u) {
  return n -= r, n = us(n, 1 / o, a), u !== void 0 && (n = us(n, 1 / u, a)), n;
}
function g1(n, r = 0, o = 1, a = 0.5, u, f = n, d = n) {
  if (Ut.test(r) && (r = parseFloat(r), r = Te(d.min, d.max, r / 100) - d.min), typeof r != "number")
    return;
  let p = Te(f.min, f.max, a);
  n === f && (p -= r), n.min = Mp(n.min, r, o, p, u), n.max = Mp(n.max, r, o, p, u);
}
function Rp(n, r, [o, a, u], f, d) {
  g1(n, r[o], r[a], r[u], r.scale, f, d);
}
const y1 = ["x", "scaleX", "originX"], v1 = ["y", "scaleY", "originY"];
function Ap(n, r, o, a) {
  Rp(n.x, r, y1, o ? o.x : void 0, a ? a.x : void 0), Rp(n.y, r, v1, o ? o.y : void 0, a ? a.y : void 0);
}
function zp(n) {
  return n.translate === 0 && n.scale === 1;
}
function Lm(n) {
  return zp(n.x) && zp(n.y);
}
function Lp(n, r) {
  return n.min === r.min && n.max === r.max;
}
function x1(n, r) {
  return Lp(n.x, r.x) && Lp(n.y, r.y);
}
function Dp(n, r) {
  return Math.round(n.min) === Math.round(r.min) && Math.round(n.max) === Math.round(r.max);
}
function Dm(n, r) {
  return Dp(n.x, r.x) && Dp(n.y, r.y);
}
function Vp(n) {
  return it(n.x) / it(n.y);
}
function Np(n, r) {
  return n.translate === r.translate && n.scale === r.scale && n.originPoint === r.originPoint;
}
function Bt(n) {
  return [n("x"), n("y")];
}
function w1(n, r, o) {
  let a = "";
  const u = n.x.translate / r.x, f = n.y.translate / r.y, d = (o == null ? void 0 : o.z) || 0;
  if ((u || f || d) && (a = `translate3d(${u}px, ${f}px, ${d}px) `), (r.x !== 1 || r.y !== 1) && (a += `scale(${1 / r.x}, ${1 / r.y}) `), o) {
    const { transformPerspective: y, rotate: v, pathRotation: w, rotateX: x, rotateY: T, skewX: j, skewY: A } = o;
    y && (a = `perspective(${y}px) ${a}`), v && (a += `rotate(${v}deg) `), w && (a += `rotate(${w}deg) `), x && (a += `rotateX(${x}deg) `), T && (a += `rotateY(${T}deg) `), j && (a += `skewX(${j}deg) `), A && (a += `skewY(${A}deg) `);
  }
  const p = n.x.scale * r.x, g = n.y.scale * r.y;
  return (p !== 1 || g !== 1) && (a += `scale(${p}, ${g})`), a || "none";
}
const b1 = Tu.length, _p = (n) => typeof n == "string" ? parseFloat(n) : n, Ip = (n) => typeof n == "number" || J.test(n);
function k1(n, r, o, a, u, f) {
  u ? (n.opacity = Te(0, o.opacity ?? 1, S1(a)), n.opacityExit = Te(r.opacity ?? 1, 0, C1(a))) : f && (n.opacity = Te(r.opacity ?? 1, o.opacity ?? 1, a));
  for (let d = 0; d < b1; d++) {
    const p = Tu[d];
    let g = Fp(r, p), y = Fp(o, p);
    if (g === void 0 && y === void 0)
      continue;
    g || (g = 0), y || (y = 0), g === 0 || y === 0 || Ip(g) === Ip(y) ? (n[p] = Math.max(Te(_p(g), _p(y), a), 0), (Ut.test(y) || Ut.test(g)) && (n[p] += "%")) : n[p] = y;
  }
  (r.rotate || o.rotate) && (n.rotate = Te(r.rotate || 0, o.rotate || 0, a));
}
function Fp(n, r) {
  return n[r] !== void 0 ? n[r] : n.borderRadius;
}
const S1 = /* @__PURE__ */ Vm(0, 0.5, jh), C1 = /* @__PURE__ */ Vm(0.5, 0.95, St);
function Vm(n, r, o) {
  return (a) => a < n ? 0 : a > r ? 1 : o(/* @__PURE__ */ bi(n, r, a));
}
function T1(n, r, o) {
  const a = Ye(n) ? n : Cr(n);
  return a.start(ku("", a, r, o)), a.animation;
}
function Ci(n, r, o, a = { passive: !0 }) {
  return n.addEventListener(r, o, a), () => n.removeEventListener(r, o, a);
}
const E1 = (n, r) => n.depth - r.depth;
class P1 {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(r) {
    cu(this.children, r), this.isDirty = !0;
  }
  remove(r) {
    ts(this.children, r), this.isDirty = !0;
  }
  forEach(r) {
    this.isDirty && this.children.sort(E1), this.isDirty = !1, this.children.forEach(r);
  }
}
function j1(n, r) {
  const o = rt.now(), a = ({ timestamp: u }) => {
    const f = u - o;
    f >= r && (Tn(a), n(f - r));
  };
  return Ee.setup(a, !0), () => Tn(a);
}
function Jo(n) {
  return Ye(n) ? n.get() : n;
}
class M1 {
  constructor() {
    this.members = [];
  }
  add(r) {
    cu(this.members, r);
    for (let o = this.members.length - 1; o >= 0; o--) {
      const a = this.members[o];
      if (a === r || a === this.lead || a === this.prevLead)
        continue;
      const u = a.instance;
      (!u || u.isConnected === !1) && !a.snapshot && (ts(this.members, a), a.unmount());
    }
    r.scheduleRender();
  }
  remove(r) {
    if (ts(this.members, r), r === this.prevLead && (this.prevLead = void 0), r === this.lead) {
      const o = this.members[this.members.length - 1];
      o && this.promote(o);
    }
  }
  relegate(r) {
    var o;
    for (let a = this.members.indexOf(r) - 1; a >= 0; a--) {
      const u = this.members[a];
      if (u.isPresent !== !1 && ((o = u.instance) == null ? void 0 : o.isConnected) !== !1)
        return this.promote(u), !0;
    }
    return !1;
  }
  promote(r, o) {
    var u;
    const a = this.lead;
    if (r !== a && (this.prevLead = a, this.lead = r, r.show(), a)) {
      a.updateSnapshot(), r.scheduleRender();
      const { layoutDependency: f } = a.options, { layoutDependency: d } = r.options;
      (f === void 0 || f !== d) && (r.resumeFrom = a, o && (a.preserveOpacity = !0), a.snapshot && (r.snapshot = a.snapshot, r.snapshot.latestValues = a.animationValues || a.latestValues), (u = r.root) != null && u.isUpdating && (r.isLayoutDirty = !0)), r.options.crossfade === !1 && a.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((r) => {
      var o, a, u, f, d;
      (a = (o = r.options).onExitComplete) == null || a.call(o), (d = (u = r.resumingFrom) == null ? void 0 : (f = u.options).onExitComplete) == null || d.call(f);
    });
  }
  scheduleRender() {
    this.members.forEach((r) => r.instance && r.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var r;
    (r = this.lead) != null && r.snapshot && (this.lead.snapshot = void 0);
  }
}
const es = {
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
}, Sl = ["", "X", "Y", "Z"], R1 = 1e3;
let A1 = 0;
function Cl(n, r, o, a) {
  const { latestValues: u } = r;
  u[n] && (o[n] = u[n], r.setStaticValue(n, 0), a && (a[n] = 0));
}
function Nm(n) {
  if (n.hasCheckedOptimisedAppear = !0, n.root === n)
    return;
  const { visualElement: r } = n.options;
  if (!r)
    return;
  const o = om(r);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: u, layoutId: f } = n.options;
    window.MotionCancelOptimisedAnimation(o, "transform", Ee, !(u || f));
  }
  const { parent: a } = n;
  a && !a.hasCheckedOptimisedAppear && Nm(a);
}
function _m({ attachResizeListener: n, defaultParent: r, measureScroll: o, checkIsScrollRoot: a, resetTransform: u }) {
  return class {
    constructor(d = {}, p = r == null ? void 0 : r()) {
      this.id = A1++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(D1), this.nodes.forEach(O1), this.nodes.forEach(B1), this.nodes.forEach(V1);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = d, this.root = p ? p.root || p : this, this.path = p ? [...p.path, p] : [], this.parent = p, this.depth = p ? p.depth + 1 : 0;
      for (let g = 0; g < this.path.length; g++)
        this.path[g].shouldResetTransform = !0;
      this.root === this && (this.nodes = new P1());
    }
    addEventListener(d, p) {
      return this.eventHandlers.has(d) || this.eventHandlers.set(d, new du()), this.eventHandlers.get(d).add(p);
    }
    notifyListeners(d, ...p) {
      const g = this.eventHandlers.get(d);
      g && g.notify(...p);
    }
    hasListeners(d) {
      return this.eventHandlers.has(d);
    }
    /**
     * Lifecycles
     */
    mount(d) {
      if (this.instance)
        return;
      this.isSVG = Mu(d) && !Dx(d), this.instance = d;
      const { layoutId: p, layout: g, visualElement: y } = this.options;
      if (y && !y.current && y.mount(d), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (g || p) && (this.isLayoutDirty = !0), n) {
        let v, w = 0;
        const x = () => this.root.updateBlockedByResize = !1;
        Ee.read(() => {
          w = window.innerWidth;
        }), n(d, () => {
          const T = window.innerWidth;
          T !== w && (w = T, this.root.updateBlockedByResize = !0, v && v(), v = j1(x, 250), es.hasAnimatedSinceResize && (es.hasAnimatedSinceResize = !1, this.nodes.forEach($p)));
        });
      }
      p && this.root.registerSharedNode(p, this), this.options.animate !== !1 && y && (p || g) && this.addEventListener("didUpdate", ({ delta: v, hasLayoutChanged: w, hasRelativeLayoutChanged: x, layout: T }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const j = this.options.transition || y.getDefaultTransition() || K1, { onLayoutAnimationStart: A, onLayoutAnimationComplete: R } = y.getProps(), L = !this.targetLayout || !Dm(this.targetLayout, T), O = !w && x;
        if (this.options.layoutRoot || this.resumeFrom || O || w && (L || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const B = {
            ...bu(j, "layout"),
            onPlay: A,
            onComplete: R
          };
          (y.shouldReduceMotion || this.options.layoutRoot) && (B.delay = 0, B.type = !1), this.startAnimation(B), this.setAnimationOrigin(v, O, B.path);
        } else
          w || $p(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = T;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const d = this.getStack();
      d && d.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Tn(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach($1), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: d } = this.options;
      return d && d.getProps().transformTemplate;
    }
    willUpdate(d = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Nm(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let v = 0; v < this.path.length; v++) {
        const w = this.path[v];
        w.shouldResetTransform = !0, (typeof w.latestValues.x == "string" || typeof w.latestValues.y == "string") && (w.isLayoutDirty = !0), w.updateScroll("snapshot"), w.options.layoutRoot && w.willUpdate(!1);
      }
      const { layoutId: p, layout: g } = this.options;
      if (p === void 0 && !g)
        return;
      const y = this.getTransformTemplate();
      this.prevTransformTemplateValue = y ? y(this.latestValues, "") : void 0, this.updateSnapshot(), d && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const g = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), g && this.nodes.forEach(_1), this.nodes.forEach(Op);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Bp);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(I1), this.nodes.forEach(F1), this.nodes.forEach(z1), this.nodes.forEach(L1)) : this.nodes.forEach(Bp), this.clearAllSnapshots();
      const p = rt.now();
      Ge.delta = Wt(0, 1e3 / 60, p - Ge.timestamp), Ge.timestamp = p, Ge.isProcessing = !0, ml.update.process(Ge), ml.preRender.process(Ge), ml.render.process(Ge), Ge.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Pu.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(N1), this.sharedNodes.forEach(U1);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Ee.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Ee.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !it(this.snapshot.measuredBox.x) && !it(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let g = 0; g < this.path.length; g++)
          this.path[g].updateScroll();
      const d = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Be()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: p } = this.options;
      p && p.notify("LayoutMeasure", this.layout.layoutBox, d ? d.layoutBox : void 0);
    }
    updateScroll(d = "measure") {
      let p = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === d && (p = !1), p && this.instance) {
        const g = a(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: d,
          isRoot: g,
          offset: o(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : g
        };
      }
    }
    resetTransform() {
      if (!u)
        return;
      const d = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, p = this.projectionDelta && !Lm(this.projectionDelta), g = this.getTransformTemplate(), y = g ? g(this.latestValues, "") : void 0, v = y !== this.prevTransformTemplateValue;
      d && this.instance && (p || Bn(this.latestValues) || v) && (u(this.instance, y), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(d = !0) {
      const p = this.measurePageBox();
      let g = this.removeElementScroll(p);
      return d && (g = this.removeTransform(g)), G1(g), {
        animationId: this.root.animationId,
        measuredBox: p,
        layoutBox: g,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var y;
      const { visualElement: d } = this.options;
      if (!d)
        return Be();
      const p = d.measureViewportBox();
      if (!(((y = this.scroll) == null ? void 0 : y.wasRoot) || this.path.some(Y1))) {
        const { scroll: v } = this.root;
        v && ($t(p.x, v.offset.x), $t(p.y, v.offset.y));
      }
      return p;
    }
    removeElementScroll(d) {
      var g;
      const p = Be();
      if (At(p, d), (g = this.scroll) != null && g.wasRoot)
        return p;
      for (let y = 0; y < this.path.length; y++) {
        const v = this.path[y], { scroll: w, options: x } = v;
        v !== this.root && w && x.layoutScroll && (w.wasRoot && At(p, d), $t(p.x, w.offset.x), $t(p.y, w.offset.y));
      }
      return p;
    }
    applyTransform(d, p = !1, g) {
      var v, w;
      const y = g || Be();
      At(y, d);
      for (let x = 0; x < this.path.length; x++) {
        const T = this.path[x];
        !p && T.options.layoutScroll && T.scroll && T !== T.root && ($t(y.x, -T.scroll.offset.x), $t(y.y, -T.scroll.offset.y)), Bn(T.latestValues) && Zo(y, T.latestValues, (v = T.layout) == null ? void 0 : v.layoutBox);
      }
      return Bn(this.latestValues) && Zo(y, this.latestValues, (w = this.layout) == null ? void 0 : w.layoutBox), y;
    }
    removeTransform(d) {
      var g;
      const p = Be();
      At(p, d);
      for (let y = 0; y < this.path.length; y++) {
        const v = this.path[y];
        if (!Bn(v.latestValues))
          continue;
        let w;
        v.instance && (Xl(v.latestValues) && v.updateSnapshot(), w = Be(), At(w, v.measurePageBox())), Ap(p, v.latestValues, (g = v.snapshot) == null ? void 0 : g.layoutBox, w);
      }
      return Bn(this.latestValues) && Ap(p, this.latestValues), p;
    }
    setTargetDelta(d) {
      this.targetDelta = d, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(d) {
      this.options = {
        ...this.options,
        ...d,
        crossfade: d.crossfade !== void 0 ? d.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ge.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(d = !1) {
      var T;
      const p = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = p.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = p.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = p.isSharedProjectionDirty);
      const g = !!this.resumingFrom || this !== p;
      if (!(d || g && this.isSharedProjectionDirty || this.isProjectionDirty || (T = this.parent) != null && T.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: v, layoutId: w } = this.options;
      if (!this.layout || !(v || w))
        return;
      this.resolvedRelativeTargetAt = Ge.timestamp;
      const x = this.getClosestProjectingParent();
      x && this.linkedParentVersion !== x.layoutVersion && !x.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && x && x.layout ? this.createRelativeTarget(x, this.layout.layoutBox, x.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Be(), this.targetWithTransforms = Be()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), m1(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : At(this.target, this.layout.layoutBox), bm(this.target, this.targetDelta)) : At(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && x && !!x.resumingFrom == !!this.resumingFrom && !x.options.layoutScroll && x.target && this.animationProgress !== 1 ? this.createRelativeTarget(x, this.target, x.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Xl(this.parent.latestValues) || wm(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(d, p, g) {
      this.relativeParent = d, this.linkedParentVersion = d.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Be(), this.relativeTargetOrigin = Be(), cs(this.relativeTargetOrigin, p, g, this.options.layoutAnchor || void 0), At(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var j;
      const d = this.getLead(), p = !!this.resumingFrom || this !== d;
      let g = !0;
      if ((this.isProjectionDirty || (j = this.parent) != null && j.isProjectionDirty) && (g = !1), p && (this.isSharedProjectionDirty || this.isTransformDirty) && (g = !1), this.resolvedRelativeTargetAt === Ge.timestamp && (g = !1), g)
        return;
      const { layout: y, layoutId: v } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(y || v))
        return;
      At(this.layoutCorrected, this.layout.layoutBox);
      const w = this.treeScale.x, x = this.treeScale.y;
      Wx(this.layoutCorrected, this.treeScale, this.path, p), d.layout && !d.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (d.target = d.layout.layoutBox, d.targetWithTransforms = Be());
      const { target: T } = d;
      if (!T) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Tp(this.prevProjectionDelta.x, this.projectionDelta.x), Tp(this.prevProjectionDelta.y, this.projectionDelta.y)), xi(this.projectionDelta, this.layoutCorrected, T, this.latestValues), (this.treeScale.x !== w || this.treeScale.y !== x || !Np(this.projectionDelta.x, this.prevProjectionDelta.x) || !Np(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", T));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(d = !0) {
      var p;
      if ((p = this.options.visualElement) == null || p.scheduleRender(), d) {
        const g = this.getStack();
        g && g.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = br(), this.projectionDelta = br(), this.projectionDeltaWithTransform = br();
    }
    setAnimationOrigin(d, p = !1, g) {
      const y = this.snapshot, v = y ? y.latestValues : {}, w = { ...this.latestValues }, x = br();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !p;
      const T = Be(), j = y ? y.source : void 0, A = this.layout ? this.layout.source : void 0, R = j !== A, L = this.getStack(), O = !L || L.members.length <= 1, B = !!(R && !O && this.options.crossfade === !0 && !this.path.some(H1));
      this.animationProgress = 0;
      let $;
      const ee = g == null ? void 0 : g.interpolateProjection(d);
      this.mixTargetDelta = (se) => {
        const re = se / 1e3, D = ee == null ? void 0 : ee(re);
        D ? (x.x.translate = D.x, x.x.scale = Te(d.x.scale, 1, re), x.x.origin = d.x.origin, x.x.originPoint = d.x.originPoint, x.y.translate = D.y, x.y.scale = Te(d.y.scale, 1, re), x.y.origin = d.y.origin, x.y.originPoint = d.y.originPoint) : (Up(x.x, d.x, re), Up(x.y, d.y, re)), this.setTargetDelta(x), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (cs(T, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), W1(this.relativeTarget, this.relativeTargetOrigin, T, re), $ && x1(this.relativeTarget, $) && (this.isProjectionDirty = !1), $ || ($ = Be()), At($, this.relativeTarget)), R && (this.animationValues = w, k1(w, v, this.latestValues, re, B, O)), D && D.rotate !== void 0 && (this.animationValues || (this.animationValues = w), this.animationValues.pathRotation = D.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = re;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(d) {
      var p, g, y;
      this.notifyListeners("animationStart"), (p = this.currentAnimation) == null || p.stop(), (y = (g = this.resumingFrom) == null ? void 0 : g.currentAnimation) == null || y.stop(), this.pendingAnimation && (Tn(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Ee.update(() => {
        es.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Cr(0)), this.motionValue.jump(0, !1), this.currentAnimation = T1(this.motionValue, [0, 1e3], {
          ...d,
          velocity: 0,
          isSync: !0,
          onUpdate: (v) => {
            this.mixTargetDelta(v), d.onUpdate && d.onUpdate(v);
          },
          onComplete: () => {
            d.onComplete && d.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const d = this.getStack();
      d && d.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(R1), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const d = this.getLead();
      let { targetWithTransforms: p, target: g, layout: y, latestValues: v } = d;
      if (!(!p || !g || !y)) {
        if (this !== d && this.layout && y && Im(this.options.animationType, this.layout.layoutBox, y.layoutBox)) {
          g = this.target || Be();
          const w = it(this.layout.layoutBox.x);
          g.x.min = d.target.x.min, g.x.max = g.x.min + w;
          const x = it(this.layout.layoutBox.y);
          g.y.min = d.target.y.min, g.y.max = g.y.min + x;
        }
        At(p, g), Zo(p, v), xi(this.projectionDeltaWithTransform, this.layoutCorrected, p, v);
      }
    }
    registerSharedNode(d, p) {
      this.sharedNodes.has(d) || this.sharedNodes.set(d, new M1()), this.sharedNodes.get(d).add(p);
      const y = p.options.initialPromotionConfig;
      p.promote({
        transition: y ? y.transition : void 0,
        preserveFollowOpacity: y && y.shouldPreserveFollowOpacity ? y.shouldPreserveFollowOpacity(p) : void 0
      });
    }
    isLead() {
      const d = this.getStack();
      return d ? d.lead === this : !0;
    }
    getLead() {
      var p;
      const { layoutId: d } = this.options;
      return d ? ((p = this.getStack()) == null ? void 0 : p.lead) || this : this;
    }
    getPrevLead() {
      var p;
      const { layoutId: d } = this.options;
      return d ? (p = this.getStack()) == null ? void 0 : p.prevLead : void 0;
    }
    getStack() {
      const { layoutId: d } = this.options;
      if (d)
        return this.root.sharedNodes.get(d);
    }
    promote({ needsReset: d, transition: p, preserveFollowOpacity: g } = {}) {
      const y = this.getStack();
      y && y.promote(this, g), d && (this.projectionDelta = void 0, this.needsReset = !0), p && this.setOptions({ transition: p });
    }
    relegate() {
      const d = this.getStack();
      return d ? d.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: d } = this.options;
      if (!d)
        return;
      let p = !1;
      const { latestValues: g } = d;
      if ((g.z || g.rotate || g.rotateX || g.rotateY || g.rotateZ || g.skewX || g.skewY) && (p = !0), !p)
        return;
      const y = {};
      g.z && Cl("z", d, y, this.animationValues);
      for (let v = 0; v < Sl.length; v++)
        Cl(`rotate${Sl[v]}`, d, y, this.animationValues), Cl(`skew${Sl[v]}`, d, y, this.animationValues);
      d.render();
      for (const v in y)
        d.setStaticValue(v, y[v]), this.animationValues && (this.animationValues[v] = y[v]);
      d.scheduleRender();
    }
    applyProjectionStyles(d, p) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        d.visibility = "hidden";
        return;
      }
      const g = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, d.visibility = "", d.opacity = "", d.pointerEvents = Jo(p == null ? void 0 : p.pointerEvents) || "", d.transform = g ? g(this.latestValues, "") : "none";
        return;
      }
      const y = this.getLead();
      if (!this.projectionDelta || !this.layout || !y.target) {
        this.options.layoutId && (d.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, d.pointerEvents = Jo(p == null ? void 0 : p.pointerEvents) || ""), this.hasProjected && !Bn(this.latestValues) && (d.transform = g ? g({}, "") : "none", this.hasProjected = !1);
        return;
      }
      d.visibility = "";
      const v = y.animationValues || y.latestValues;
      this.applyTransformsToTarget();
      let w = w1(this.projectionDeltaWithTransform, this.treeScale, v);
      g && (w = g(v, w)), d.transform = w;
      const { x, y: T } = this.projectionDelta;
      d.transformOrigin = `${x.origin * 100}% ${T.origin * 100}% 0`, y.animationValues ? d.opacity = y === this ? v.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : v.opacityExit : d.opacity = y === this ? v.opacity !== void 0 ? v.opacity : "" : v.opacityExit !== void 0 ? v.opacityExit : 0;
      for (const j in Zl) {
        if (v[j] === void 0)
          continue;
        const { correct: A, applyTo: R, isCSSVariable: L } = Zl[j], O = w === "none" ? v[j] : A(v[j], y);
        if (R) {
          const B = R.length;
          for (let $ = 0; $ < B; $++)
            d[R[$]] = O;
        } else
          L ? this.options.visualElement.renderState.vars[j] = O : d[j] = O;
      }
      this.options.layoutId && (d.pointerEvents = y === this ? Jo(p == null ? void 0 : p.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((d) => {
        var p;
        return (p = d.currentAnimation) == null ? void 0 : p.stop();
      }), this.root.nodes.forEach(Op), this.root.sharedNodes.clear();
    }
  };
}
function z1(n) {
  n.updateLayout();
}
function L1(n) {
  var o;
  const r = ((o = n.resumeFrom) == null ? void 0 : o.snapshot) || n.snapshot;
  if (n.isLead() && n.layout && r && n.hasListeners("didUpdate")) {
    const { layoutBox: a, measuredBox: u } = n.layout, { animationType: f } = n.options, d = r.source !== n.layout.source;
    if (f === "size")
      Bt((w) => {
        const x = d ? r.measuredBox[w] : r.layoutBox[w], T = it(x);
        x.min = a[w].min, x.max = x.min + T;
      });
    else if (f === "x" || f === "y") {
      const w = f === "x" ? "y" : "x";
      Jl(d ? r.measuredBox[w] : r.layoutBox[w], a[w]);
    } else Im(f, r.layoutBox, a) && Bt((w) => {
      const x = d ? r.measuredBox[w] : r.layoutBox[w], T = it(a[w]);
      x.max = x.min + T, n.relativeTarget && !n.currentAnimation && (n.isProjectionDirty = !0, n.relativeTarget[w].max = n.relativeTarget[w].min + T);
    });
    const p = br();
    xi(p, a, r.layoutBox);
    const g = br();
    d ? xi(g, n.applyTransform(u, !0), r.measuredBox) : xi(g, a, r.layoutBox);
    const y = !Lm(p);
    let v = !1;
    if (!n.resumeFrom) {
      const w = n.getClosestProjectingParent();
      if (w && !w.resumeFrom) {
        const { snapshot: x, layout: T } = w;
        if (x && T) {
          const j = n.options.layoutAnchor || void 0, A = Be();
          cs(A, r.layoutBox, x.layoutBox, j);
          const R = Be();
          cs(R, a, T.layoutBox, j), Dm(A, R) || (v = !0), w.options.layoutRoot && (n.relativeTarget = R, n.relativeTargetOrigin = A, n.relativeParent = w);
        }
      }
    }
    n.notifyListeners("didUpdate", {
      layout: a,
      snapshot: r,
      delta: g,
      layoutDelta: p,
      hasLayoutChanged: y,
      hasRelativeLayoutChanged: v
    });
  } else if (n.isLead()) {
    const { onExitComplete: a } = n.options;
    a && a();
  }
  n.options.transition = void 0;
}
function D1(n) {
  n.parent && (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty), n.isSharedProjectionDirty || (n.isSharedProjectionDirty = !!(n.isProjectionDirty || n.parent.isProjectionDirty || n.parent.isSharedProjectionDirty)), n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty));
}
function V1(n) {
  n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1;
}
function N1(n) {
  n.clearSnapshot();
}
function Op(n) {
  n.clearMeasurements();
}
function _1(n) {
  n.isLayoutDirty = !0, n.updateLayout();
}
function Bp(n) {
  n.isLayoutDirty = !1;
}
function I1(n) {
  n.isAnimationBlocked && n.layout && !n.isLayoutDirty && (n.snapshot = n.layout, n.isLayoutDirty = !0);
}
function F1(n) {
  const { visualElement: r } = n.options;
  r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"), n.resetTransform();
}
function $p(n) {
  n.finishAnimation(), n.targetDelta = n.relativeTarget = n.target = void 0, n.isProjectionDirty = !0;
}
function O1(n) {
  n.resolveTargetDelta();
}
function B1(n) {
  n.calcProjection();
}
function $1(n) {
  n.resetSkewAndRotation();
}
function U1(n) {
  n.removeLeadSnapshot();
}
function Up(n, r, o) {
  n.translate = Te(r.translate, 0, o), n.scale = Te(r.scale, 1, o), n.origin = r.origin, n.originPoint = r.originPoint;
}
function Wp(n, r, o, a) {
  n.min = Te(r.min, o.min, a), n.max = Te(r.max, o.max, a);
}
function W1(n, r, o, a) {
  Wp(n.x, r.x, o.x, a), Wp(n.y, r.y, o.y, a);
}
function H1(n) {
  return n.animationValues && n.animationValues.opacityExit !== void 0;
}
const K1 = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Hp = (n) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n), Kp = Hp("applewebkit/") && !Hp("chrome/") ? Math.round : St;
function Gp(n) {
  n.min = Kp(n.min), n.max = Kp(n.max);
}
function G1(n) {
  Gp(n.x), Gp(n.y);
}
function Im(n, r, o) {
  return n === "position" || n === "preserve-aspect" && !h1(Vp(r), Vp(o), 0.2);
}
function Y1(n) {
  var r;
  return n !== n.root && ((r = n.scroll) == null ? void 0 : r.wasRoot);
}
const q1 = _m({
  attachResizeListener: (n, r) => Ci(n, "resize", r),
  measureScroll: () => {
    var n, r;
    return {
      x: document.documentElement.scrollLeft || ((n = document.body) == null ? void 0 : n.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((r = document.body) == null ? void 0 : r.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), Tl = {
  current: void 0
}, Fm = _m({
  measureScroll: (n) => ({
    x: n.scrollLeft,
    y: n.scrollTop
  }),
  defaultParent: () => {
    if (!Tl.current) {
      const n = new q1({});
      n.mount(window), n.setOptions({ layoutScroll: !0 }), Tl.current = n;
    }
    return Tl.current;
  },
  resetTransform: (n, r) => {
    n.style.transform = r !== void 0 ? r : "none";
  },
  checkIsScrollRoot: (n) => window.getComputedStyle(n).position === "fixed"
}), Vu = z.createContext({
  transformPagePoint: (n) => n,
  isStatic: !1,
  reducedMotion: "never"
});
function Yp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
function X1(...n) {
  return (r) => {
    let o = !1;
    const a = n.map((u) => {
      const f = Yp(u, r);
      return !o && typeof f == "function" && (o = !0), f;
    });
    if (o)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : Yp(n[u], null);
        }
      };
  };
}
function Q1(...n) {
  return z.useCallback(X1(...n), n);
}
class Z1 extends z.Component {
  getSnapshotBeforeUpdate(r) {
    const o = this.props.childRef.current;
    if (Yo(o) && r.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const a = o.offsetParent, u = Yo(a) && a.offsetWidth || 0, f = Yo(a) && a.offsetHeight || 0, d = getComputedStyle(o), p = this.props.sizeRef.current;
      p.height = parseFloat(d.height), p.width = parseFloat(d.width), p.top = o.offsetTop, p.left = o.offsetLeft, p.right = u - p.width - p.left, p.bottom = f - p.height - p.top, p.direction = d.direction;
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
function J1({ children: n, isPresent: r, anchorX: o, anchorY: a, root: u, pop: f }) {
  var x;
  const d = z.useId(), p = z.useRef(null), g = z.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: y } = z.useContext(Vu), v = f !== !1 ? ((x = n.props) == null ? void 0 : x.ref) ?? (n == null ? void 0 : n.ref) : void 0, w = Q1(p, v);
  return z.useInsertionEffect(() => {
    const { width: T, height: j, top: A, left: R, right: L, bottom: O, direction: B } = g.current;
    if (r || f === !1 || !p.current || !T || !j)
      return;
    const $ = B === "rtl", ee = o === "left" ? $ ? `right: ${L}` : `left: ${R}` : $ ? `left: ${R}` : `right: ${L}`, se = a === "bottom" ? `bottom: ${O}` : `top: ${A}`;
    p.current.dataset.motionPopId = d;
    const re = document.createElement("style");
    y && (re.nonce = y);
    const D = u ?? document.head;
    return D.appendChild(re), re.sheet && re.sheet.insertRule(`
          [data-motion-pop-id="${d}"] {
            position: absolute !important;
            width: ${T}px !important;
            height: ${j}px !important;
            ${ee}px !important;
            ${se}px !important;
          }
        `), () => {
      var K;
      (K = p.current) == null || K.removeAttribute("data-motion-pop-id"), D.contains(re) && D.removeChild(re);
    };
  }, [r]), m.jsx(Z1, { isPresent: r, childRef: p, sizeRef: g, pop: f, children: f === !1 ? n : z.cloneElement(n, { ref: w }) });
}
const ew = ({ children: n, initial: r, isPresent: o, onExitComplete: a, custom: u, presenceAffectsLayout: f, mode: d, anchorX: p, anchorY: g, root: y }) => {
  const v = lu(tw), w = z.useId(), x = z.useRef(o), T = z.useRef(a);
  uu(() => {
    x.current = o, T.current = a;
  });
  let j = !0, A = z.useMemo(() => (j = !1, {
    id: w,
    initial: r,
    isPresent: o,
    custom: u,
    onExitComplete: (R) => {
      v.set(R, !0);
      for (const L of v.values())
        if (!L)
          return;
      a && a();
    },
    register: (R) => (v.set(R, !1), () => {
      var L;
      v.delete(R), !x.current && !v.size && ((L = T.current) == null || L.call(T));
    })
  }), [o, v, a]);
  return f && j && (A = { ...A }), z.useMemo(() => {
    v.forEach((R, L) => v.set(L, !1));
  }, [o]), z.useEffect(() => {
    !o && !v.size && a && a();
  }, [o]), n = m.jsx(J1, { pop: d === "popLayout", isPresent: o, anchorX: p, anchorY: g, root: y, children: n }), m.jsx(fs.Provider, { value: A, children: n });
};
function tw() {
  return /* @__PURE__ */ new Map();
}
function Om(n = !0) {
  const r = z.useContext(fs);
  if (r === null)
    return [!0, null];
  const { isPresent: o, onExitComplete: a, register: u } = r, f = z.useId();
  z.useEffect(() => {
    if (n)
      return u(f);
  }, [n]);
  const d = z.useCallback(() => n && a && a(f), [f, a, n]);
  return !o && a ? [!1, d] : [!0];
}
const Wo = (n) => n.key || "";
function qp(n) {
  const r = [];
  return z.Children.forEach(n, (o) => {
    z.isValidElement(o) && r.push(o);
  }), r;
}
const nw = ({ children: n, custom: r, initial: o = !0, onExitComplete: a, presenceAffectsLayout: u = !0, mode: f = "sync", propagate: d = !1, anchorX: p = "left", anchorY: g = "top", root: y }) => {
  const [v, w] = Om(d), x = z.useMemo(() => qp(n), [n]), T = d && !v ? [] : x.map(Wo), j = z.useRef(!0), A = z.useRef(x), R = lu(() => /* @__PURE__ */ new Map()), L = z.useRef(/* @__PURE__ */ new Set()), [O, B] = z.useState(x), [$, ee] = z.useState(x);
  uu(() => {
    j.current = !1, A.current = x;
    for (let D = 0; D < $.length; D++) {
      const K = Wo($[D]);
      T.includes(K) ? (R.delete(K), L.current.delete(K)) : R.get(K) !== !0 && R.set(K, !1);
    }
  }, [$, T.length, T.join("-")]);
  const se = [];
  if (x !== O) {
    let D = [...x];
    for (let K = 0; K < $.length; K++) {
      const I = $[K], me = Wo(I);
      T.includes(me) || (D.splice(K, 0, I), se.push(I));
    }
    return f === "wait" && se.length && (D = se), ee(qp(D)), B(x), null;
  }
  const { forceRender: re } = z.useContext(au);
  return m.jsx(m.Fragment, { children: $.map((D) => {
    const K = Wo(D), I = d && !v ? !1 : x === $ || T.includes(K), me = () => {
      if (L.current.has(K))
        return;
      if (R.has(K))
        L.current.add(K), R.set(K, !0);
      else
        return;
      let ue = !0;
      R.forEach((pe) => {
        pe || (ue = !1);
      }), ue && (re == null || re(), ee(A.current), d && (w == null || w()), a && a());
    };
    return m.jsx(ew, { isPresent: I, initial: !j.current || o ? void 0 : !1, custom: r, presenceAffectsLayout: u, mode: f, root: y, onExitComplete: I ? void 0 : me, anchorX: p, anchorY: g, children: D }, K);
  }) });
}, Bm = z.createContext({ strict: !1 }), Xp = {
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
let Qp = !1;
function rw() {
  if (Qp)
    return;
  const n = {};
  for (const r in Xp)
    n[r] = {
      isEnabled: (o) => Xp[r].some((a) => !!o[a])
    };
  ym(n), Qp = !0;
}
function $m() {
  return rw(), Ox();
}
function iw(n) {
  const r = $m();
  for (const o in n)
    r[o] = {
      ...r[o],
      ...n[o]
    };
  ym(r);
}
const ow = /* @__PURE__ */ new Set([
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
function ds(n) {
  return n.startsWith("while") || n.startsWith("drag") && n !== "draggable" || n.startsWith("layout") || n.startsWith("onTap") || n.startsWith("onPan") || n.startsWith("onLayout") || ow.has(n);
}
let Um = (n) => !ds(n);
function sw(n) {
  typeof n == "function" && (Um = (r) => r.startsWith("on") ? !ds(r) : n(r));
}
try {
  sw(require("@emotion/is-prop-valid").default);
} catch {
}
function aw(n, r, o) {
  const a = {};
  for (const u in n)
    u === "values" && typeof n.values == "object" || Ye(n[u]) || (Um(u) || o === !0 && ds(u) || !r && !ds(u) || // If trying to use native HTML drag events, forward drag listeners
    n.draggable && u.startsWith("onDrag")) && (a[u] = n[u]);
  return a;
}
const gs = /* @__PURE__ */ z.createContext({});
function lw(n, r) {
  if (ms(n)) {
    const { initial: o, animate: a } = n;
    return {
      initial: o === !1 || Si(o) ? o : void 0,
      animate: Si(a) ? a : void 0
    };
  }
  return n.inherit !== !1 ? r : {};
}
function uw(n) {
  const { initial: r, animate: o } = lw(n, z.useContext(gs));
  return z.useMemo(() => ({ initial: r, animate: o }), [Zp(r), Zp(o)]);
}
function Zp(n) {
  return Array.isArray(n) ? n.join(" ") : n;
}
const Nu = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Wm(n, r, o) {
  for (const a in r)
    !Ye(r[a]) && !Cm(a, o) && (n[a] = r[a]);
}
function cw({ transformTemplate: n }, r) {
  return z.useMemo(() => {
    const o = Nu();
    return Lu(o, r, n), Object.assign({}, o.vars, o.style);
  }, [r]);
}
function dw(n, r) {
  const o = n.style || {}, a = {};
  return Wm(a, o, n), Object.assign(a, cw(n, r)), a;
}
function fw(n, r) {
  const o = {}, a = dw(n, r);
  return n.drag && n.dragListener !== !1 && (o.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = n.drag === !0 ? "none" : `pan-${n.drag === "x" ? "y" : "x"}`), n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (o.tabIndex = 0), o.style = a, o;
}
const Hm = () => ({
  ...Nu(),
  attrs: {}
});
function pw(n, r, o, a) {
  const u = z.useMemo(() => {
    const f = Hm();
    return Tm(f, r, Pm(a), n.transformTemplate, n.style), {
      ...f.attrs,
      style: { ...f.style }
    };
  }, [r]);
  if (n.style) {
    const f = {};
    Wm(f, n.style, n), u.style = { ...f, ...u.style };
  }
  return u;
}
const hw = [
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
function _u(n) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof n != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    n.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(hw.indexOf(n) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(n))
    )
  );
}
function mw(n, r, o, { latestValues: a }, u, f = !1, d) {
  const g = (d ?? _u(n) ? pw : fw)(r, a, u, n), y = aw(r, typeof n == "string", f), v = n !== z.Fragment ? { ...y, ...g, ref: o } : {}, { children: w } = r, x = z.useMemo(() => Ye(w) ? w.get() : w, [w]);
  return z.createElement(n, {
    ...v,
    children: x
  });
}
function gw({ scrapeMotionValuesFromProps: n, createRenderState: r }, o, a, u) {
  return {
    latestValues: yw(o, a, u, n),
    renderState: r()
  };
}
function yw(n, r, o, a) {
  const u = {}, f = a(n, {});
  for (const x in f)
    u[x] = Jo(f[x]);
  let { initial: d, animate: p } = n;
  const g = ms(n), y = mm(n);
  r && y && !g && n.inherit !== !1 && (d === void 0 && (d = r.initial), p === void 0 && (p = r.animate));
  let v = o ? o.initial === !1 : !1;
  v = v || d === !1;
  const w = v ? p : d;
  if (w && typeof w != "boolean" && !hs(w)) {
    const x = Array.isArray(w) ? w : [w];
    for (let T = 0; T < x.length; T++) {
      const j = Su(n, x[T]);
      if (j) {
        const { transitionEnd: A, transition: R, ...L } = j;
        for (const O in L) {
          let B = L[O];
          if (Array.isArray(B)) {
            const $ = v ? B.length - 1 : 0;
            B = B[$];
          }
          B !== null && (u[O] = B);
        }
        for (const O in A)
          u[O] = A[O];
      }
    }
  }
  return u;
}
const Km = (n) => (r, o) => {
  const a = z.useContext(gs), u = z.useContext(fs), f = () => gw(n, r, a, u);
  return o ? f() : lu(f);
}, vw = /* @__PURE__ */ Km({
  scrapeMotionValuesFromProps: Du,
  createRenderState: Nu
}), xw = /* @__PURE__ */ Km({
  scrapeMotionValuesFromProps: jm,
  createRenderState: Hm
}), ww = Symbol.for("motionComponentSymbol");
function bw(n, r, o) {
  const a = z.useRef(o);
  z.useInsertionEffect(() => {
    a.current = o;
  });
  const u = z.useRef(null);
  return z.useCallback((f) => {
    var p;
    f && ((p = n.onMount) == null || p.call(n, f)), r && (f ? r.mount(f) : r.unmount());
    const d = a.current;
    if (typeof d == "function")
      if (f) {
        const g = d(f);
        typeof g == "function" && (u.current = g);
      } else u.current ? (u.current(), u.current = null) : d(f);
    else d && (d.current = f);
  }, [r]);
}
const Gm = z.createContext({});
function vr(n) {
  return n && typeof n == "object" && Object.prototype.hasOwnProperty.call(n, "current");
}
function kw(n, r, o, a, u, f) {
  var B, $;
  const { visualElement: d } = z.useContext(gs), p = z.useContext(Bm), g = z.useContext(fs), y = z.useContext(Vu), v = y.reducedMotion, w = y.skipAnimations, x = z.useRef(null), T = z.useRef(!1);
  a = a || p.renderer, !x.current && a && (x.current = a(n, {
    visualState: r,
    parent: d,
    props: o,
    presenceContext: g,
    blockInitialAnimation: g ? g.initial === !1 : !1,
    reducedMotionConfig: v,
    skipAnimations: w,
    isSVG: f
  }), T.current && x.current && (x.current.manuallyAnimateOnMount = !0));
  const j = x.current, A = z.useContext(Gm);
  j && !j.projection && u && (j.type === "html" || j.type === "svg") && Sw(x.current, o, u, A);
  const R = z.useRef(!1);
  z.useInsertionEffect(() => {
    j && R.current && j.update(o, g);
  });
  const L = o[im], O = z.useRef(!!L && typeof window < "u" && !((B = window.MotionHandoffIsComplete) != null && B.call(window, L)) && (($ = window.MotionHasOptimisedAnimation) == null ? void 0 : $.call(window, L)));
  return uu(() => {
    T.current = !0, j && (R.current = !0, window.MotionIsMounted = !0, j.updateFeatures(), j.scheduleRenderMicrotask(), O.current && j.animationState && j.animationState.animateChanges());
  }), z.useEffect(() => {
    j && (!O.current && j.animationState && j.animationState.animateChanges(), O.current && (queueMicrotask(() => {
      var ee;
      (ee = window.MotionHandoffMarkAsComplete) == null || ee.call(window, L);
    }), O.current = !1), j.enteringChildren = void 0);
  }), j;
}
function Sw(n, r, o, a) {
  const { layoutId: u, layout: f, drag: d, dragConstraints: p, layoutScroll: g, layoutRoot: y, layoutAnchor: v, layoutCrossfade: w } = r;
  n.projection = new o(n.latestValues, r["data-framer-portal-id"] ? void 0 : Ym(n.parent)), n.projection.setOptions({
    layoutId: u,
    layout: f,
    alwaysMeasureLayout: !!d || p && vr(p),
    visualElement: n,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof f == "string" ? f : "both",
    initialPromotionConfig: a,
    crossfade: w,
    layoutScroll: g,
    layoutRoot: y,
    layoutAnchor: v
  });
}
function Ym(n) {
  if (n)
    return n.options.allowProjection !== !1 ? n.projection : Ym(n.parent);
}
function El(n, { forwardMotionProps: r = !1, type: o } = {}, a, u) {
  a && iw(a);
  const f = o ? o === "svg" : _u(n), d = f ? xw : vw;
  function p(y, v) {
    let w;
    const x = {
      ...z.useContext(Vu),
      ...y,
      layoutId: Cw(y)
    }, { isStatic: T } = x, j = uw(y), A = d(y, T);
    if (!T && typeof window < "u") {
      Tw();
      const R = Ew(x);
      w = R.MeasureLayout, j.visualElement = kw(n, A, x, u, R.ProjectionNode, f);
    }
    return m.jsxs(gs.Provider, { value: j, children: [w && j.visualElement ? m.jsx(w, { visualElement: j.visualElement, ...x }) : null, mw(n, y, bw(A, j.visualElement, v), A, T, r, f)] });
  }
  p.displayName = `motion.${typeof n == "string" ? n : `create(${n.displayName ?? n.name ?? ""})`}`;
  const g = z.forwardRef(p);
  return g[ww] = n, g;
}
function Cw({ layoutId: n }) {
  const r = z.useContext(au).id;
  return r && n !== void 0 ? r + "-" + n : n;
}
function Tw(n, r) {
  z.useContext(Bm).strict;
}
function Ew(n) {
  const r = $m(), { drag: o, layout: a } = r;
  if (!o && !a)
    return {};
  const u = { ...o, ...a };
  return {
    MeasureLayout: o != null && o.isEnabled(n) || a != null && a.isEnabled(n) ? u.MeasureLayout : void 0,
    ProjectionNode: u.ProjectionNode
  };
}
function Pw(n, r) {
  if (typeof Proxy > "u")
    return El;
  const o = /* @__PURE__ */ new Map(), a = (f, d) => El(f, d, n, r), u = (f, d) => a(f, d);
  return new Proxy(u, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (f, d) => d === "create" ? a : (o.has(d) || o.set(d, El(d, void 0, n, r)), o.get(d))
  });
}
const jw = (n, r) => r.isSVG ?? _u(n) ? new r1(r) : new Qx(r, {
  allowProjection: n !== z.Fragment
});
class Mw extends En {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(r) {
    super(r), r.animationState || (r.animationState = l1(r));
  }
  updateAnimationControlsSubscription() {
    const { animate: r } = this.node.getProps();
    hs(r) && (this.unmountControls = r.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: r } = this.node.getProps(), { animate: o } = this.node.prevProps || {};
    r !== o && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var r;
    this.node.animationState.reset(), (r = this.unmountControls) == null || r.call(this);
  }
}
let Rw = 0;
class Aw extends En {
  constructor() {
    super(...arguments), this.id = Rw++, this.isExitComplete = !1;
  }
  update() {
    var f;
    if (!this.node.presenceContext)
      return;
    const { isPresent: r, onExitComplete: o } = this.node.presenceContext, { isPresent: a } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || r === a)
      return;
    if (r && a === !1) {
      if (this.isExitComplete) {
        const { initial: d, custom: p } = this.node.getProps();
        if (typeof d == "string" || typeof d == "object" && d !== null && !Array.isArray(d)) {
          const g = Kn(this.node, d, p);
          if (g) {
            const { transition: y, transitionEnd: v, ...w } = g;
            for (const x in w)
              (f = this.node.getValue(x)) == null || f.jump(w[x]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const u = this.node.animationState.setActive("exit", !r);
    o && !r && u.then(() => {
      this.isExitComplete = !0, o(this.id);
    });
  }
  mount() {
    const { register: r, onExitComplete: o } = this.node.presenceContext || {};
    o && o(this.id), r && (this.unmount = r(this.id));
  }
  unmount() {
  }
}
const zw = {
  animation: {
    Feature: Mw
  },
  exit: {
    Feature: Aw
  }
};
function Mi(n) {
  return {
    point: {
      x: n.pageX,
      y: n.pageY
    }
  };
}
const Lw = (n) => (r) => ju(r) && n(r, Mi(r));
function wi(n, r, o, a) {
  return Ci(n, r, Lw(o), a);
}
const qm = ({ current: n }) => n ? n.ownerDocument.defaultView : null, Jp = (n, r) => Math.abs(n - r);
function Dw(n, r) {
  const o = Jp(n.x, r.x), a = Jp(n.y, r.y);
  return Math.sqrt(o ** 2 + a ** 2);
}
const eh = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Xm {
  constructor(r, o, { transformPagePoint: a, contextWindow: u = window, dragSnapToOrigin: f = !1, distanceThreshold: d = 3, element: p } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (j) => {
      this.handleScroll(j.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ho(this.lastRawMoveEventInfo, this.transformPagePoint));
      const j = Pl(this.lastMoveEventInfo, this.history), A = this.startEvent !== null, R = Dw(j.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!A && !R)
        return;
      const { point: L } = j, { timestamp: O } = Ge;
      this.history.push({ ...L, timestamp: O });
      const { onStart: B, onMove: $ } = this.handlers;
      A || (B && B(this.lastMoveEvent, j), this.startEvent = this.lastMoveEvent), $ && $(this.lastMoveEvent, j);
    }, this.handlePointerMove = (j, A) => {
      this.lastMoveEvent = j, this.lastRawMoveEventInfo = A, this.lastMoveEventInfo = Ho(A, this.transformPagePoint), Ee.update(this.updatePoint, !0);
    }, this.handlePointerUp = (j, A) => {
      this.end();
      const { onEnd: R, onSessionEnd: L, resumeAnimation: O } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && O && O(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const B = Pl(j.type === "pointercancel" ? this.lastMoveEventInfo : Ho(A, this.transformPagePoint), this.history);
      this.startEvent && R && R(j, B), L && L(j, B);
    }, !ju(r))
      return;
    this.dragSnapToOrigin = f, this.handlers = o, this.transformPagePoint = a, this.distanceThreshold = d, this.contextWindow = u || window;
    const g = Mi(r), y = Ho(g, this.transformPagePoint), { point: v } = y, { timestamp: w } = Ge;
    this.history = [{ ...v, timestamp: w }];
    const { onSessionStart: x } = o;
    x && x(r, Pl(y, this.history));
    const T = { passive: !0, capture: !0 };
    this.removeListeners = Ei(wi(this.contextWindow, "pointermove", this.handlePointerMove, T), wi(this.contextWindow, "pointerup", this.handlePointerUp, T), wi(this.contextWindow, "pointercancel", this.handlePointerUp, T)), p && this.startScrollTracking(p);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(r) {
    let o = r.parentElement;
    for (; o; ) {
      const a = getComputedStyle(o);
      (eh.has(a.overflowX) || eh.has(a.overflowY)) && this.scrollPositions.set(o, {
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
  handleScroll(r) {
    const o = this.scrollPositions.get(r);
    if (!o)
      return;
    const a = r === window, u = a ? { x: window.scrollX, y: window.scrollY } : {
      x: r.scrollLeft,
      y: r.scrollTop
    }, f = { x: u.x - o.x, y: u.y - o.y };
    f.x === 0 && f.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += f.x, this.lastMoveEventInfo.point.y += f.y) : this.history.length > 0 && (this.history[0].x -= f.x, this.history[0].y -= f.y), this.scrollPositions.set(r, u), Ee.update(this.updatePoint, !0));
  }
  updateHandlers(r) {
    this.handlers = r;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Tn(this.updatePoint);
  }
}
function Ho(n, r) {
  return r ? { point: r(n.point) } : n;
}
function th(n, r) {
  return { x: n.x - r.x, y: n.y - r.y };
}
function Pl({ point: n }, r) {
  return {
    point: n,
    delta: th(n, Qm(r)),
    offset: th(n, Vw(r)),
    velocity: Nw(r, 0.1)
  };
}
function Vw(n) {
  return n[0];
}
function Qm(n) {
  return n[n.length - 1];
}
function Nw(n, r) {
  if (n.length < 2)
    return { x: 0, y: 0 };
  let o = n.length - 1, a = null;
  const u = Qm(n);
  for (; o >= 0 && (a = n[o], !(u.timestamp - a.timestamp > /* @__PURE__ */ dt(r))); )
    o--;
  if (!a)
    return { x: 0, y: 0 };
  a === n[0] && n.length > 2 && u.timestamp - a.timestamp > /* @__PURE__ */ dt(r) * 2 && (a = n[1]);
  const f = /* @__PURE__ */ kt(u.timestamp - a.timestamp);
  if (f === 0)
    return { x: 0, y: 0 };
  const d = {
    x: (u.x - a.x) / f,
    y: (u.y - a.y) / f
  };
  return d.x === 1 / 0 && (d.x = 0), d.y === 1 / 0 && (d.y = 0), d;
}
function _w(n, { min: r, max: o }, a) {
  return r !== void 0 && n < r ? n = a ? Te(r, n, a.min) : Math.max(n, r) : o !== void 0 && n > o && (n = a ? Te(o, n, a.max) : Math.min(n, o)), n;
}
function nh(n, r, o) {
  return {
    min: r !== void 0 ? n.min + r : void 0,
    max: o !== void 0 ? n.max + o - (n.max - n.min) : void 0
  };
}
function Iw(n, { top: r, left: o, bottom: a, right: u }) {
  return {
    x: nh(n.x, o, u),
    y: nh(n.y, r, a)
  };
}
function rh(n, r) {
  let o = r.min - n.min, a = r.max - n.max;
  return r.max - r.min < n.max - n.min && ([o, a] = [a, o]), { min: o, max: a };
}
function Fw(n, r) {
  return {
    x: rh(n.x, r.x),
    y: rh(n.y, r.y)
  };
}
function Ow(n, r) {
  let o = 0.5;
  const a = it(n), u = it(r);
  return u > a ? o = /* @__PURE__ */ bi(r.min, r.max - a, n.min) : a > u && (o = /* @__PURE__ */ bi(n.min, n.max - u, r.min)), Wt(0, 1, o);
}
function Bw(n, r) {
  const o = {};
  return r.min !== void 0 && (o.min = r.min - n.min), r.max !== void 0 && (o.max = r.max - n.min), o;
}
const eu = 0.35;
function $w(n = eu) {
  return n === !1 ? n = 0 : n === !0 && (n = eu), {
    x: ih(n, "left", "right"),
    y: ih(n, "top", "bottom")
  };
}
function ih(n, r, o) {
  return {
    min: oh(n, r),
    max: oh(n, o)
  };
}
function oh(n, r) {
  return typeof n == "number" ? n : n[r] || 0;
}
const Uw = /* @__PURE__ */ new WeakMap();
class Ww {
  constructor(r) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Be(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = r;
  }
  start(r, { snapToCursor: o = !1, distanceThreshold: a } = {}) {
    const { presenceContext: u } = this.visualElement;
    if (u && u.isPresent === !1)
      return;
    const f = (w) => {
      o && this.snapToCursor(Mi(w).point), this.stopAnimation();
    }, d = (w, x) => {
      const { drag: T, dragPropagation: j, onDragStart: A } = this.getProps();
      if (T && !j && (this.openDragLock && this.openDragLock(), this.openDragLock = yx(T), !this.openDragLock))
        return;
      this.latestPointerEvent = w, this.latestPanInfo = x, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Bt((L) => {
        let O = this.getAxisMotionValue(L).get() || 0;
        if (Ut.test(O)) {
          const { projection: B } = this.visualElement;
          if (B && B.layout) {
            const $ = B.layout.layoutBox[L];
            $ && (O = it($) * (parseFloat(O) / 100));
          }
        }
        this.originPoint[L] = O;
      }), A && Ee.update(() => A(w, x), !1, !0), Hl(this.visualElement, "transform");
      const { animationState: R } = this.visualElement;
      R && R.setActive("whileDrag", !0);
    }, p = (w, x) => {
      this.latestPointerEvent = w, this.latestPanInfo = x;
      const { dragPropagation: T, dragDirectionLock: j, onDirectionLock: A, onDrag: R } = this.getProps();
      if (!T && !this.openDragLock)
        return;
      const { offset: L } = x;
      if (j && this.currentDirection === null) {
        this.currentDirection = Kw(L), this.currentDirection !== null && A && A(this.currentDirection);
        return;
      }
      this.updateAxis("x", x.point, L), this.updateAxis("y", x.point, L), this.visualElement.render(), R && Ee.update(() => R(w, x), !1, !0);
    }, g = (w, x) => {
      this.latestPointerEvent = w, this.latestPanInfo = x, this.stop(w, x), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, y = () => {
      const { dragSnapToOrigin: w } = this.getProps();
      (w || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: v } = this.getProps();
    this.panSession = new Xm(r, {
      onSessionStart: f,
      onStart: d,
      onMove: p,
      onSessionEnd: g,
      resumeAnimation: y
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: v,
      distanceThreshold: a,
      contextWindow: qm(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(r, o) {
    const a = r || this.latestPointerEvent, u = o || this.latestPanInfo, f = this.isDragging;
    if (this.cancel(), !f || !u || !a)
      return;
    const { velocity: d } = u;
    this.startAnimation(d);
    const { onDragEnd: p } = this.getProps();
    p && Ee.postRender(() => p(a, u));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: r, animationState: o } = this.visualElement;
    r && (r.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: a } = this.getProps();
    !a && this.openDragLock && (this.openDragLock(), this.openDragLock = null), o && o.setActive("whileDrag", !1);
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
  updateAxis(r, o, a) {
    const { drag: u } = this.getProps();
    if (!a || !Ko(r, u, this.currentDirection))
      return;
    const f = this.getAxisMotionValue(r);
    let d = this.originPoint[r] + a[r];
    this.constraints && this.constraints[r] && (d = _w(d, this.constraints[r], this.elastic[r])), f.set(d);
  }
  resolveConstraints() {
    var f;
    const { dragConstraints: r, dragElastic: o } = this.getProps(), a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (f = this.visualElement.projection) == null ? void 0 : f.layout, u = this.constraints;
    r && vr(r) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : r && a ? this.constraints = Iw(a.layoutBox, r) : this.constraints = !1, this.elastic = $w(o), u !== this.constraints && !vr(r) && a && this.constraints && !this.hasMutatedConstraints && Bt((d) => {
      this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = Bw(a.layoutBox[d], this.constraints[d]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: r, onMeasureDragConstraints: o } = this.getProps();
    if (!r || !vr(r))
      return !1;
    const a = r.current;
    Sn(a !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: u } = this.visualElement;
    if (!u || !u.layout)
      return !1;
    u.root && (u.root.scroll = void 0, u.root.updateScroll());
    const f = Hx(a, u.root, this.visualElement.getTransformPagePoint());
    let d = Fw(u.layout.layoutBox, f);
    if (o) {
      const p = o($x(d));
      this.hasMutatedConstraints = !!p, p && (d = xm(p));
    }
    return d;
  }
  startAnimation(r) {
    const { drag: o, dragMomentum: a, dragElastic: u, dragTransition: f, dragSnapToOrigin: d, onDragTransitionEnd: p } = this.getProps(), g = this.constraints || {}, y = Bt((v) => {
      if (!Ko(v, o, this.currentDirection))
        return;
      let w = g && g[v] || {};
      (d === !0 || d === v) && (w = { min: 0, max: 0 });
      const x = u ? 200 : 1e6, T = u ? 40 : 1e7, j = {
        type: "inertia",
        velocity: a ? r[v] : 0,
        bounceStiffness: x,
        bounceDamping: T,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...f,
        ...w
      };
      return this.startAxisValueAnimation(v, j);
    });
    return Promise.all(y).then(p);
  }
  startAxisValueAnimation(r, o) {
    const a = this.getAxisMotionValue(r);
    return Hl(this.visualElement, r), a.start(ku(r, a, 0, o, this.visualElement, !1));
  }
  stopAnimation() {
    Bt((r) => this.getAxisMotionValue(r).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(r) {
    const o = `_drag${r.toUpperCase()}`, u = this.visualElement.getProps()[o];
    return u || this.visualElement.getValue(r, this.visualElement.latestValues[r] ?? 0);
  }
  snapToCursor(r) {
    Bt((o) => {
      const { drag: a } = this.getProps();
      if (!Ko(o, a, this.currentDirection))
        return;
      const { projection: u } = this.visualElement, f = this.getAxisMotionValue(o);
      if (u && u.layout) {
        const { min: d, max: p } = u.layout.layoutBox[o], g = f.get() || 0;
        f.set(r[o] - Te(d, p, 0.5) + g);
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
    const { drag: r, dragConstraints: o } = this.getProps(), { projection: a } = this.visualElement;
    if (!vr(o) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const u = { x: 0, y: 0 };
    Bt((d) => {
      const p = this.getAxisMotionValue(d);
      if (p && this.constraints !== !1) {
        const g = p.get();
        u[d] = Ow({ min: g, max: g }, this.constraints[d]);
      }
    });
    const { transformTemplate: f } = this.visualElement.getProps();
    this.visualElement.current.style.transform = f ? f({}, "") : "none", a.root && a.root.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), Bt((d) => {
      if (!Ko(d, r, null))
        return;
      const p = this.getAxisMotionValue(d), { min: g, max: y } = this.constraints[d];
      p.set(Te(g, y, u[d]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    Uw.set(this.visualElement, this);
    const r = this.visualElement.current, o = wi(r, "pointerdown", (y) => {
      const { drag: v, dragListener: w = !0 } = this.getProps(), x = y.target, T = x !== r && Sx(x);
      v && w && !T && this.start(y);
    });
    let a;
    const u = () => {
      const { dragConstraints: y } = this.getProps();
      vr(y) && y.current && (this.constraints = this.resolveRefConstraints(), a || (a = Hw(r, y.current, () => this.scalePositionWithinConstraints())));
    }, { projection: f } = this.visualElement, d = f.addEventListener("measure", u);
    f && !f.layout && (f.root && f.root.updateScroll(), f.updateLayout()), Ee.read(u);
    const p = Ci(window, "resize", () => this.scalePositionWithinConstraints()), g = f.addEventListener("didUpdate", (({ delta: y, hasLayoutChanged: v }) => {
      this.isDragging && v && (Bt((w) => {
        const x = this.getAxisMotionValue(w);
        x && (this.originPoint[w] += y[w].translate, x.set(x.get() + y[w].translate));
      }), this.visualElement.render());
    }));
    return () => {
      p(), o(), d(), g && g(), a && a();
    };
  }
  getProps() {
    const r = this.visualElement.getProps(), { drag: o = !1, dragDirectionLock: a = !1, dragPropagation: u = !1, dragConstraints: f = !1, dragElastic: d = eu, dragMomentum: p = !0 } = r;
    return {
      ...r,
      drag: o,
      dragDirectionLock: a,
      dragPropagation: u,
      dragConstraints: f,
      dragElastic: d,
      dragMomentum: p
    };
  }
}
function sh(n) {
  let r = !0;
  return () => {
    if (r) {
      r = !1;
      return;
    }
    n();
  };
}
function Hw(n, r, o) {
  const a = pp(n, sh(o)), u = pp(r, sh(o));
  return () => {
    a(), u();
  };
}
function Ko(n, r, o) {
  return (r === !0 || r === n) && (o === null || o === n);
}
function Kw(n, r = 10) {
  let o = null;
  return Math.abs(n.y) > r ? o = "y" : Math.abs(n.x) > r && (o = "x"), o;
}
class Gw extends En {
  constructor(r) {
    super(r), this.removeGroupControls = St, this.removeListeners = St, this.controls = new Ww(r);
  }
  mount() {
    const { dragControls: r } = this.node.getProps();
    r && (this.removeGroupControls = r.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || St;
  }
  update() {
    const { dragControls: r } = this.node.getProps(), { dragControls: o } = this.node.prevProps || {};
    r !== o && (this.removeGroupControls(), r && (this.removeGroupControls = r.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const jl = (n) => (r, o) => {
  n && Ee.update(() => n(r, o), !1, !0);
};
class Yw extends En {
  constructor() {
    super(...arguments), this.removePointerDownListener = St;
  }
  onPointerDown(r) {
    this.session = new Xm(r, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: qm(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: r, onPanStart: o, onPan: a, onPanEnd: u } = this.node.getProps();
    return {
      onSessionStart: jl(r),
      onStart: jl(o),
      onMove: jl(a),
      onEnd: (f, d) => {
        delete this.session, u && Ee.postRender(() => u(f, d));
      }
    };
  }
  mount() {
    this.removePointerDownListener = wi(this.node.current, "pointerdown", (r) => this.onPointerDown(r));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Ml = !1;
class qw extends z.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: r, layoutGroup: o, switchLayoutGroup: a, layoutId: u } = this.props, { projection: f } = r;
    f && (o.group && o.group.add(f), a && a.register && u && a.register(f), Ml && f.root.didUpdate(), f.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), f.setOptions({
      ...f.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), es.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(r) {
    const { layoutDependency: o, visualElement: a, drag: u, isPresent: f } = this.props, { projection: d } = a;
    return d && (d.isPresent = f, r.layoutDependency !== o && d.setOptions({
      ...d.options,
      layoutDependency: o
    }), Ml = !0, u || r.layoutDependency !== o || o === void 0 || r.isPresent !== f ? d.willUpdate() : this.safeToRemove(), r.isPresent !== f && (f ? d.promote() : d.relegate() || Ee.postRender(() => {
      const p = d.getStack();
      (!p || !p.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: r, layoutAnchor: o } = this.props, { projection: a } = r;
    a && (a.options.layoutAnchor = o, a.root.didUpdate(), Pu.postRender(() => {
      !a.currentAnimation && a.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: r, layoutGroup: o, switchLayoutGroup: a } = this.props, { projection: u } = r;
    Ml = !0, u && (u.scheduleCheckAfterUnmount(), o && o.group && o.group.remove(u), a && a.deregister && a.deregister(u));
  }
  safeToRemove() {
    const { safeToRemove: r } = this.props;
    r && r();
  }
  render() {
    return null;
  }
}
function Zm(n) {
  const [r, o] = Om(), a = z.useContext(au);
  return m.jsx(qw, { ...n, layoutGroup: a, switchLayoutGroup: z.useContext(Gm), isPresent: r, safeToRemove: o });
}
const Xw = {
  pan: {
    Feature: Yw
  },
  drag: {
    Feature: Gw,
    ProjectionNode: Fm,
    MeasureLayout: Zm
  }
};
function ah(n, r, o) {
  const { props: a } = n;
  n.animationState && a.whileHover && n.animationState.setActive("whileHover", o === "Start");
  const u = "onHover" + o, f = a[u];
  f && Ee.postRender(() => f(r, Mi(r)));
}
class Qw extends En {
  mount() {
    const { current: r } = this.node;
    r && (this.unmount = xx(r, (o, a) => (ah(this.node, a, "Start"), (u) => ah(this.node, u, "End"))));
  }
  unmount() {
  }
}
class Zw extends En {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let r = !1;
    try {
      r = this.node.current.matches(":focus-visible");
    } catch {
      r = !0;
    }
    !r || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = Ei(Ci(this.node.current, "focus", () => this.onFocus()), Ci(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function lh(n, r, o) {
  const { props: a } = n;
  if (n.current instanceof HTMLButtonElement && n.current.disabled)
    return;
  n.animationState && a.whileTap && n.animationState.setActive("whileTap", o === "Start");
  const u = "onTap" + (o === "End" ? "" : o), f = a[u];
  f && Ee.postRender(() => f(r, Mi(r)));
}
class Jw extends En {
  mount() {
    const { current: r } = this.node;
    if (!r)
      return;
    const { globalTapTarget: o, propagate: a } = this.node.props;
    this.unmount = Tx(r, (u, f) => (lh(this.node, f, "Start"), (d, { success: p }) => lh(this.node, d, p ? "End" : "Cancel")), {
      useGlobalTarget: o,
      stopPropagation: (a == null ? void 0 : a.tap) === !1
    });
  }
  unmount() {
  }
}
const tu = /* @__PURE__ */ new WeakMap(), Rl = /* @__PURE__ */ new WeakMap(), eb = (n) => {
  const r = tu.get(n.target);
  r && r(n);
}, tb = (n) => {
  n.forEach(eb);
};
function nb({ root: n, ...r }) {
  const o = n || document;
  Rl.has(o) || Rl.set(o, {});
  const a = Rl.get(o), u = JSON.stringify(r);
  return a[u] || (a[u] = new IntersectionObserver(tb, { root: n, ...r })), a[u];
}
function rb(n, r, o) {
  const a = nb(r);
  return tu.set(n, o), a.observe(n), () => {
    tu.delete(n), a.unobserve(n);
  };
}
const ib = {
  some: 0,
  all: 1
};
class ob extends En {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var g;
    (g = this.stopObserver) == null || g.call(this);
    const { viewport: r = {} } = this.node.getProps(), { root: o, margin: a, amount: u = "some", once: f } = r, d = {
      root: o ? o.current : void 0,
      rootMargin: a,
      threshold: typeof u == "number" ? u : ib[u]
    }, p = (y) => {
      const { isIntersecting: v } = y;
      if (this.isInView === v || (this.isInView = v, f && !v && this.hasEnteredView))
        return;
      v && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", v);
      const { onViewportEnter: w, onViewportLeave: x } = this.node.getProps(), T = v ? w : x;
      T && T(y);
    };
    this.stopObserver = rb(this.node.current, d, p);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: r, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(sb(r, o)) && this.startObserver();
  }
  unmount() {
    var r;
    (r = this.stopObserver) == null || r.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function sb({ viewport: n = {} }, { viewport: r = {} } = {}) {
  return (o) => n[o] !== r[o];
}
const ab = {
  inView: {
    Feature: ob
  },
  tap: {
    Feature: Jw
  },
  focus: {
    Feature: Zw
  },
  hover: {
    Feature: Qw
  }
}, lb = {
  layout: {
    ProjectionNode: Fm,
    MeasureLayout: Zm
  }
}, ub = {
  ...zw,
  ...ab,
  ...Xw,
  ...lb
}, Je = /* @__PURE__ */ Pw(ub, jw);
function Iu() {
  !zu.current && gm();
  const [n] = z.useState(as.current);
  return n;
}
const cb = {
  some: 0,
  all: 1
};
function db(n, r, { root: o, margin: a, amount: u = "some" } = {}) {
  const f = Eu(n), d = /* @__PURE__ */ new WeakMap(), p = (y) => {
    y.forEach((v) => {
      const w = d.get(v.target);
      if (v.isIntersecting !== !!w)
        if (v.isIntersecting) {
          const x = r(v.target, v);
          typeof x == "function" ? d.set(v.target, x) : g.unobserve(v.target);
        } else typeof w == "function" && (w(v), d.delete(v.target));
    });
  }, g = new IntersectionObserver(p, {
    root: o,
    rootMargin: a,
    threshold: typeof u == "number" ? u : cb[u]
  });
  return f.forEach((y) => g.observe(y)), () => g.disconnect();
}
function uh(n, { root: r, margin: o, amount: a, once: u = !1, initial: f = !1 } = {}) {
  const [d, p] = z.useState(f);
  return z.useEffect(() => {
    if (!n.current || u && d)
      return;
    const g = () => (p(!0), u ? void 0 : () => p(!1)), y = {
      root: r && r.current || void 0,
      margin: o,
      amount: a
    };
    return db(n.current, g, y);
  }, [r, n, o, u, a]), d;
}
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fb = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Jm = (...n) => n.filter((r, o, a) => !!r && r.trim() !== "" && a.indexOf(r) === o).join(" ").trim();
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var pb = {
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
const hb = z.forwardRef(
  ({
    color: n = "currentColor",
    size: r = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: a,
    className: u = "",
    children: f,
    iconNode: d,
    ...p
  }, g) => z.createElement(
    "svg",
    {
      ref: g,
      ...pb,
      width: r,
      height: r,
      stroke: n,
      strokeWidth: a ? Number(o) * 24 / Number(r) : o,
      className: Jm("lucide", u),
      ...p
    },
    [
      ...d.map(([y, v]) => z.createElement(y, v)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ce = (n, r) => {
  const o = z.forwardRef(
    ({ className: a, ...u }, f) => z.createElement(hb, {
      ref: f,
      iconNode: r,
      className: Jm(`lucide-${fb(n)}`, a),
      ...u
    })
  );
  return o.displayName = `${n}`, o;
};
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ch = Ce("Activity", [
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
const mb = Ce("ArrowDownToLine", [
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
const gb = Ce("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yb = Ce("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fu = Ce("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vb = Ce("BookOpen", [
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
const xb = Ce("Brain", [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r"
    }
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nu = Ce("CalendarDays", [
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
const kr = Ce("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ou = Ce("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wb = Ce("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bb = Ce("Dumbbell", [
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
const eg = Ce("FileText", [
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
const kb = Ce("HeartPulse", [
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
const Sb = Ce("LayoutDashboard", [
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
const Cb = Ce("Maximize2", [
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
const tg = Ce("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ru = Ce("Pill", [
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
const ng = Ce("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tb = Ce("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eb = Ce("ScanLine", [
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
const Pb = Ce("ShieldAlert", [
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
const jb = Ce("Users", [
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
const iu = Ce("Wallet", [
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
const rg = Ce("Wind", [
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
const Mb = Ce("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rb = Ce("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ab = Ce("ZoomIn", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zb = Ce("ZoomOut", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), Lb = [
  { key: "mon", day: "Monday" },
  { key: "tue", day: "Tuesday" },
  { key: "wed", day: "Wednesday" },
  { key: "thu", day: "Thursday" },
  { key: "fri", day: "Friday" },
  { key: "sat", day: "Saturday" },
  { key: "sun", day: "Sunday" }
];
function Al(n, r, o, a = !1) {
  const u = Lb.map((d, p) => ({
    ...d,
    value: n[p],
    x: 12 + p * 116,
    y: 232 - (n[p] - r) / (o - r) * 208
  })), f = u.reduce((d, p, g) => {
    if (g === 0) return `M${p.x} ${p.y}`;
    const y = u[g - 1];
    if (a) return `${d} H${(y.x + p.x) / 2} V${p.y} H${p.x}`;
    const v = (y.x + p.x) / 2;
    return `${d} C${v} ${y.y} ${v} ${p.y} ${p.x} ${p.y}`;
  }, "");
  return {
    points: Object.fromEntries(u.map((d) => [d.key, d])),
    path: f
  };
}
const dh = {
  pain: {
    name: "Pain & CRPS",
    title: "Pain level · 0–10",
    metric: "Pain level",
    included: { heading: "What changed during a flare?", text: "Rate your pain from 0 to 10 and note where it hurts. Record swelling or changes in skin colour and temperature so you can show your specialist how a flare unfolded." },
    description: "Illustrative daily pain entries on a scale from 0 to 10.",
    format: (n) => `${n}/10`,
    ...Al([3, 7, 4, 8, 5, 6, 4], 0, 10)
  },
  asthma: {
    name: "Asthma",
    title: "Peak flow · L/min",
    metric: "Peak flow",
    included: { heading: "When did breathing feel harder?", text: "Log your peak flow, symptoms and inhaler use alongside possible triggers like pollen or exercise. Review these notes with your GP to see when symptoms were worse." },
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (n) => `${n} L/min`,
    ...Al([360, 390, 350, 420, 400, 440, 410], 200, 600)
  },
  epilepsy: {
    name: "Epilepsy",
    title: "Seizure entries · per day",
    metric: "Seizures recorded",
    included: { heading: "What happened before and after a seizure?", text: "Record the seizure type, how long it lasted and any possible triggers. Add notes about your recovery so you can give your neurologist a clearer timeline." },
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (n) => `${n} ${n === 1 ? "seizure" : "seizures"}`,
    ...Al([0, 1, 0, 2, 1, 0, 1], 0, 4, !0)
  }
}, Db = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" }, ou = [0.42, 0, 0.58, 1], fh = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 }
}, Jt = {
  hidden: { opacity: 0 },
  visible: (n) => ({
    opacity: 1,
    transition: { delay: Math.max(0, n), duration: n < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }
  })
}, Vb = {
  hidden: { opacity: 0 },
  visible: (n) => ({
    opacity: 1,
    transition: { delay: n ? 0 : 0.55, duration: n ? 0 : 0.95, ease: ou }
  })
};
function Nb({ onPreview: n }) {
  const [r, o] = z.useState("pain"), [a, u] = z.useState(!0), [f, d] = z.useState(null), [p, g] = z.useState(null), y = z.useRef(null), v = uh(y, { once: !0, amount: 0.4 }), w = uh(y, { amount: 0.25 }), x = Iu(), [T, j] = z.useState(() => !x), [A, R] = z.useState(!1), [L, O] = z.useState(!1), [B, $] = z.useState(() => document.visibilityState === "visible");
  z.useEffect(() => {
    const fe = () => $(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", fe), () => document.removeEventListener("visibilitychange", fe);
  }, []), z.useEffect(() => {
    if (!T || !w || !B || A || L) return;
    const fe = window.setTimeout(() => {
      d(null), g(null), o((ye) => Db[ye]);
    }, 7e3);
    return () => window.clearTimeout(fe);
  }, [r, T, w, B, A, L]);
  function ee(fe) {
    d(null), g(null), o(fe);
  }
  const se = v || x ? "visible" : "hidden", re = {
    pathLength: { delay: x ? 0 : 0.08, duration: x ? 0 : 1.8, ease: ou },
    opacity: { duration: x ? 0 : 0.42, ease: ou }
  }, D = z.useId().replace(/:/g, ""), K = dh[r], I = K.points, me = K.path, ue = f ?? p, pe = ue ? I[ue] : null, de = pe ?? I.sat;
  return /* @__PURE__ */ m.jsx(
    "article",
    {
      "aria-labelledby": `${D}-heading`,
      onPointerEnter: (fe) => {
        fe.pointerType !== "touch" && R(!0);
      },
      onPointerLeave: () => R(!1),
      onFocusCapture: () => O(!0),
      onBlurCapture: (fe) => {
        fe.currentTarget.contains(fe.relatedTarget) || O(!1);
      },
      className: "tracker",
      children: /* @__PURE__ */ m.jsxs("div", { className: "tracker-layout", children: [
        /* @__PURE__ */ m.jsxs("div", { className: "tracker-copy", children: [
          /* @__PURE__ */ m.jsxs("header", { children: [
            /* @__PURE__ */ m.jsxs("svg", { className: "pulse-art", viewBox: "0 0 210 146", "aria-hidden": "true", fill: "none", children: [
              /* @__PURE__ */ m.jsx("defs", { children: /* @__PURE__ */ m.jsxs("linearGradient", { id: D + "-heart", x2: ".5", y2: "1", children: [
                /* @__PURE__ */ m.jsx("stop", { stopColor: "#f6ffd6" }),
                /* @__PURE__ */ m.jsx("stop", { offset: "1", stopColor: "#bdef68" })
              ] }) }),
              /* @__PURE__ */ m.jsxs("g", { transform: "rotate(-22 105 72)", stroke: "#d8ffac", opacity: ".23", children: [
                /* @__PURE__ */ m.jsx("ellipse", { cx: "105", cy: "72", rx: "98", ry: "43" }),
                /* @__PURE__ */ m.jsx("ellipse", { cx: "105", cy: "72", rx: "111", ry: "55" }),
                /* @__PURE__ */ m.jsx("ellipse", { cx: "105", cy: "72", rx: "124", ry: "67" })
              ] }),
              /* @__PURE__ */ m.jsxs("g", { transform: "rotate(-10 105 74)", children: [
                /* @__PURE__ */ m.jsx("path", { d: "M105 135C91 126 43 91 43 60a35 35 0 0 1 62-23 35 35 0 0 1 62 23c0 31-48 66-62 75", fill: "#5bb580" }),
                /* @__PURE__ */ m.jsx("path", { d: "M105 127C91 118 43 83 43 52a35 35 0 0 1 62-23 35 35 0 0 1 62 23c0 31-48 66-62 75", fill: `url(#${D}-heart)` }),
                /* @__PURE__ */ m.jsx("path", { d: "M56 45q5-16 23-17", stroke: "white", strokeWidth: "6", strokeLinecap: "round" }),
                /* @__PURE__ */ m.jsx("path", { d: "M64 68h19l10-20 13 42 11-30 6 8h20", stroke: "#166346", strokeWidth: "6", strokeLinecap: "round", strokeLinejoin: "round" })
              ] }),
              /* @__PURE__ */ m.jsx("path", { fill: "#e5ffa8", d: "M23 35q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M179 8q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M42 111q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7" }),
              /* @__PURE__ */ m.jsx("circle", { cx: "157", cy: "102", r: "23", fill: "#f6fff9", stroke: "#b6e7c8", strokeWidth: "3" }),
              /* @__PURE__ */ m.jsx("path", { d: "M147 102h20m-10-10v20", stroke: "#20795a", strokeWidth: "7", strokeLinecap: "round" })
            ] }),
            /* @__PURE__ */ m.jsxs("p", { children: [
              /* @__PURE__ */ m.jsx(ch, { "aria-hidden": "true" }),
              "Condition by condition. Day by day."
            ] }),
            /* @__PURE__ */ m.jsxs("h3", { id: `${D}-heading`, children: [
              "Track each condition ",
              /* @__PURE__ */ m.jsx("span", { children: "in detail." })
            ] })
          ] }),
          /* @__PURE__ */ m.jsx("div", { role: "group", "aria-label": "Choose a condition to explore", className: "conditions", children: ["pain", "asthma", "epilepsy"].map((fe) => {
            const ye = { pain: ch, asthma: rg, epilepsy: xb }[fe];
            return /* @__PURE__ */ m.jsxs("button", { type: "button", "aria-pressed": r === fe, onClick: () => ee(fe), children: [
              /* @__PURE__ */ m.jsx(ye, { "aria-hidden": "true" }),
              dh[fe].name
            ] }, fe);
          }) }),
          /* @__PURE__ */ m.jsx("div", { id: `${D}-included`, hidden: !a, className: "included", children: /* @__PURE__ */ m.jsx(nw, { mode: "wait", initial: !1, children: /* @__PURE__ */ m.jsxs(
            Je.div,
            {
              "aria-live": "polite",
              initial: x ? !1 : { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              exit: x ? { opacity: 0 } : { opacity: 0, y: -6 },
              transition: { duration: x ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
              className: "flex items-start gap-ds-sm",
              children: [
                /* @__PURE__ */ m.jsx("span", { className: "mt-px flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ m.jsx(kr, { "aria-hidden": "true", className: "size-4" }) }),
                /* @__PURE__ */ m.jsxs("div", { children: [
                  /* @__PURE__ */ m.jsx("p", { className: "type-label text-secondary-foreground", children: K.included.heading }),
                  /* @__PURE__ */ m.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: K.included.text })
                ] })
              ]
            },
            r
          ) }) }),
          /* @__PURE__ */ m.jsxs("div", { className: "tracker-actions", children: [
            /* @__PURE__ */ m.jsxs("button", { type: "button", onClick: n, className: "ds-button ds-button-primary", children: [
              "Explore symptom tracking ",
              /* @__PURE__ */ m.jsx(Fu, { size: 18, "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ m.jsxs(
              "button",
              {
                type: "button",
                "aria-expanded": a,
                "aria-controls": `${D}-included`,
                onClick: () => u(!a),
                className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary",
                children: [
                  "What’s included",
                  /* @__PURE__ */ m.jsx(Ou, { "aria-hidden": "true", "data-expanded": a, className: "size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ m.jsxs("figure", { ref: y, className: "relative min-w-0 rounded-lg border border-secondary-foreground/10 bg-secondary/35 p-ds-md md:p-ds-lg", children: [
          /* @__PURE__ */ m.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm", children: [
            /* @__PURE__ */ m.jsxs("p", { className: "type-label flex items-center gap-ds-sm text-secondary-foreground", children: [
              /* @__PURE__ */ m.jsx("span", { "aria-hidden": "true", className: "size-2 rounded-full bg-primary" }),
              /* @__PURE__ */ m.jsx("span", { children: K.title })
            ] }),
            /* @__PURE__ */ m.jsxs("div", { className: "flex items-center gap-ds-xs", children: [
              /* @__PURE__ */ m.jsx("span", { className: "type-caption rounded-full border border-secondary-foreground/15 px-ds-sm py-ds-xs text-secondary-foreground/65", children: "Example data" }),
              /* @__PURE__ */ m.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => j((fe) => !fe),
                  "aria-label": T ? "Pause automatic condition cycling" : "Start automatic condition cycling",
                  title: T ? "Pause cycling · pauses while exploring" : "Start cycling",
                  className: "ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary",
                  children: T ? /* @__PURE__ */ m.jsx(tg, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ m.jsx(ng, { "aria-hidden": "true", className: "size-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ m.jsxs("div", { className: "relative mt-ds-md max-sm:pt-ds-md", children: [
            /* @__PURE__ */ m.jsxs("div", { className: "relative", onKeyDown: (fe) => {
              fe.key === "Escape" && (d(null), g(null));
            }, children: [
              /* @__PURE__ */ m.jsxs(Je.svg, { initial: x ? !1 : "hidden", animate: se, viewBox: "0 0 720 250", role: "img", "aria-labelledby": `${D}-chart-title ${D}-chart-desc`, className: "block h-auto w-full overflow-visible", children: [
                /* @__PURE__ */ m.jsx("title", { id: `${D}-chart-title`, children: `${K.name}: example entries from Monday to Sunday` }),
                /* @__PURE__ */ m.jsx("desc", { id: `${D}-chart-desc`, children: `${K.description} These are example data, not medical advice or predicted outcomes.` }),
                /* @__PURE__ */ m.jsxs("defs", { children: [
                  /* @__PURE__ */ m.jsxs("linearGradient", { id: `${D}-area`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ m.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.38" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "65%", stopColor: "var(--primary)", stopOpacity: "0.12" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                  ] }),
                  /* @__PURE__ */ m.jsxs("linearGradient", { id: `${D}-grid`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ m.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "12%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "88%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                  ] }),
                  /* @__PURE__ */ m.jsxs("linearGradient", { id: `${D}-vertical-grid`, x1: "0", y1: "24", x2: "0", y2: "232", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ m.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "45%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.04" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                  ] }),
                  /* @__PURE__ */ m.jsxs("linearGradient", { id: `${D}-line`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ m.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.65" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "48%", stopColor: "var(--primary)", stopOpacity: "0.9" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "84%", stopColor: "var(--primary)" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.85" })
                  ] }),
                  /* @__PURE__ */ m.jsxs("linearGradient", { id: `${D}-guide`, x1: "0", y1: de.y, x2: "0", y2: "250", gradientUnits: "userSpaceOnUse", children: [
                    /* @__PURE__ */ m.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.03" })
                  ] }),
                  /* @__PURE__ */ m.jsxs("radialGradient", { id: `${D}-point-halo`, children: [
                    /* @__PURE__ */ m.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.25" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "55%", stopColor: "var(--primary)", stopOpacity: "0.1" }),
                    /* @__PURE__ */ m.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                  ] }),
                  /* @__PURE__ */ m.jsx("filter", { id: `${D}-line-glow`, x: "-10%", y: "-25%", width: "120%", height: "150%", colorInterpolationFilters: "sRGB", children: /* @__PURE__ */ m.jsx("feGaussianBlur", { stdDeviation: "3.5" }) })
                ] }),
                /* @__PURE__ */ m.jsx("g", { stroke: `url(#${D}-grid)`, strokeWidth: "1", fill: "none", children: /* @__PURE__ */ m.jsx("path", { d: "M12 48H708 M12 116H708 M12 184H708" }) }),
                /* @__PURE__ */ m.jsx("path", { d: "M128 24V232 M244 24V232 M360 24V232 M476 24V232 M592 24V232", stroke: `url(#${D}-vertical-grid)`, strokeWidth: "1", fill: "none" }),
                /* @__PURE__ */ m.jsx(Je.path, { variants: Vb, custom: !!x, d: `${me} L708 232 L12 232Z`, fill: `url(#${D}-area)` }),
                /* @__PURE__ */ m.jsx(Je.path, { variants: Jt, custom: x ? -1 : 1.4, d: `M${de.x} ${de.y}V250`, stroke: `url(#${D}-guide)`, strokeWidth: "1" }),
                /* @__PURE__ */ m.jsx(Je.path, { variants: fh, transition: re, d: me, fill: "none", stroke: "var(--primary)", strokeOpacity: "0.28", strokeWidth: "7", strokeLinecap: "round", filter: `url(#${D}-line-glow)` }),
                /* @__PURE__ */ m.jsx(Je.path, { variants: fh, transition: re, d: me, fill: "none", stroke: `url(#${D}-line)`, strokeWidth: "3", vectorEffect: "non-scaling-stroke", strokeLinecap: "round", strokeLinejoin: "round" }),
                /* @__PURE__ */ m.jsxs("g", { fill: "var(--secondary)", stroke: "var(--primary)", strokeWidth: "2", strokeOpacity: "0.8", children: [
                  /* @__PURE__ */ m.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.08, cx: "12", cy: I.mon.y, r: "4" }),
                  /* @__PURE__ */ m.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.52, cx: "128", cy: I.tue.y, r: "4" }),
                  /* @__PURE__ */ m.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.78, cx: "244", cy: I.wed.y, r: "4" }),
                  /* @__PURE__ */ m.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 0.98, cx: "360", cy: I.thu.y, r: "4" }),
                  /* @__PURE__ */ m.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 1.18, cx: "476", cy: I.fri.y, r: "4" }),
                  /* @__PURE__ */ m.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 1.4, cx: "592", cy: I.sat.y, r: "4" }),
                  /* @__PURE__ */ m.jsx(Je.circle, { variants: Jt, custom: x ? -1 : 1.82, cx: "708", cy: I.sun.y, r: "4" })
                ] }),
                /* @__PURE__ */ m.jsxs(Je.g, { variants: Jt, custom: x ? -1 : 1.4, children: [
                  /* @__PURE__ */ m.jsx("circle", { cx: de.x, cy: de.y, r: "30", fill: `url(#${D}-point-halo)` }),
                  /* @__PURE__ */ m.jsx("circle", { cx: de.x, cy: de.y, r: "14", fill: "var(--primary)", fillOpacity: "0.05", stroke: "var(--primary)", strokeOpacity: "0.3", strokeWidth: "1" }),
                  /* @__PURE__ */ m.jsx("circle", { cx: de.x, cy: de.y, r: "7", fill: "var(--primary)", stroke: "var(--secondary)", strokeWidth: "3" }),
                  /* @__PURE__ */ m.jsx("circle", { cx: de.x, cy: de.y, r: "2", fill: "var(--secondary-foreground)", fillOpacity: "0.9" })
                ] })
              ] }, r),
              /* @__PURE__ */ m.jsxs("div", { role: "group", "aria-label": `${K.name}: explore example entries`, className: "pointer-events-none absolute inset-0", children: [
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Monday, ${K.metric}: ${K.format(I.mon.value)}, example entry`,
                    "aria-describedby": ue === "mon" ? `${D}-point-tooltip` : void 0,
                    "data-active": ue === "mon",
                    onPointerEnter: () => d("mon"),
                    onPointerLeave: () => d(null),
                    onFocus: () => g("mon"),
                    onBlur: () => g(null),
                    onClick: () => g("mon"),
                    style: { left: `${I.mon.x / 720 * 100}%`, top: `${I.mon.y / 250 * 100}%` },
                    className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  }
                ),
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Tuesday, ${K.metric}: ${K.format(I.tue.value)}, example entry`,
                    "aria-describedby": ue === "tue" ? `${D}-point-tooltip` : void 0,
                    "data-active": ue === "tue",
                    onPointerEnter: () => d("tue"),
                    onPointerLeave: () => d(null),
                    onFocus: () => g("tue"),
                    onBlur: () => g(null),
                    onClick: () => g("tue"),
                    style: { left: `${I.tue.x / 720 * 100}%`, top: `${I.tue.y / 250 * 100}%` },
                    className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  }
                ),
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Wednesday, ${K.metric}: ${K.format(I.wed.value)}, example entry`,
                    "aria-describedby": ue === "wed" ? `${D}-point-tooltip` : void 0,
                    "data-active": ue === "wed",
                    onPointerEnter: () => d("wed"),
                    onPointerLeave: () => d(null),
                    onFocus: () => g("wed"),
                    onBlur: () => g(null),
                    onClick: () => g("wed"),
                    style: { left: `${I.wed.x / 720 * 100}%`, top: `${I.wed.y / 250 * 100}%` },
                    className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  }
                ),
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Thursday, ${K.metric}: ${K.format(I.thu.value)}, example entry`,
                    "aria-describedby": ue === "thu" ? `${D}-point-tooltip` : void 0,
                    "data-active": ue === "thu",
                    onPointerEnter: () => d("thu"),
                    onPointerLeave: () => d(null),
                    onFocus: () => g("thu"),
                    onBlur: () => g(null),
                    onClick: () => g("thu"),
                    style: { left: `${I.thu.x / 720 * 100}%`, top: `${I.thu.y / 250 * 100}%` },
                    className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  }
                ),
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Friday, ${K.metric}: ${K.format(I.fri.value)}, example entry`,
                    "aria-describedby": ue === "fri" ? `${D}-point-tooltip` : void 0,
                    "data-active": ue === "fri",
                    onPointerEnter: () => d("fri"),
                    onPointerLeave: () => d(null),
                    onFocus: () => g("fri"),
                    onBlur: () => g(null),
                    onClick: () => g("fri"),
                    style: { left: `${I.fri.x / 720 * 100}%`, top: `${I.fri.y / 250 * 100}%` },
                    className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  }
                ),
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Saturday, ${K.metric}: ${K.format(I.sat.value)}, example entry`,
                    "aria-describedby": ue === "sat" ? `${D}-point-tooltip` : void 0,
                    "data-active": ue === "sat",
                    onPointerEnter: () => d("sat"),
                    onPointerLeave: () => d(null),
                    onFocus: () => g("sat"),
                    onBlur: () => g(null),
                    onClick: () => g("sat"),
                    style: { left: `${I.sat.x / 720 * 100}%`, top: `${I.sat.y / 250 * 100}%` },
                    className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  }
                ),
                /* @__PURE__ */ m.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Sunday, ${K.metric}: ${K.format(I.sun.value)}, example entry`,
                    "aria-describedby": ue === "sun" ? `${D}-point-tooltip` : void 0,
                    "data-active": ue === "sun",
                    onPointerEnter: () => d("sun"),
                    onPointerLeave: () => d(null),
                    onFocus: () => g("sun"),
                    onBlur: () => g(null),
                    onClick: () => g("sun"),
                    style: { left: `${I.sun.x / 720 * 100}%`, top: `${I.sun.y / 250 * 100}%` },
                    className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  }
                )
              ] }),
              /* @__PURE__ */ m.jsxs(
                "div",
                {
                  id: `${D}-point-tooltip`,
                  role: "tooltip",
                  "aria-hidden": !pe,
                  "data-open": !!pe,
                  style: { left: `clamp(var(--ds-space-3xl), ${((pe == null ? void 0 : pe.x) ?? 360) / 720 * 100}%, calc(100% - var(--ds-space-3xl)))`, top: `${((pe == null ? void 0 : pe.y) ?? 125) / 250 * 100}%` },
                  className: "pointer-events-none absolute z-10 -mt-ds-lg w-max -translate-x-1/2 -translate-y-full rounded-md border border-primary/25 bg-secondary px-ds-md py-ds-sm opacity-0 shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_40%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_8%,transparent)] transition-opacity duration-150 data-[open=true]:opacity-100 motion-reduce:transition-none",
                  children: [
                    /* @__PURE__ */ m.jsx("p", { className: "type-label text-primary", children: (pe == null ? void 0 : pe.day) ?? "Monday" }),
                    /* @__PURE__ */ m.jsx("p", { className: "type-caption text-secondary-foreground/70", children: pe ? `${K.metric}: ${K.format(pe.value)}` : "Example entry" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ m.jsxs("div", { "aria-hidden": "true", className: "flex justify-between px-ds-xs", children: [
              /* @__PURE__ */ m.jsx("span", { "data-active": de.key === "mon", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Mon" }),
              /* @__PURE__ */ m.jsx("span", { "data-active": de.key === "tue", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Tue" }),
              /* @__PURE__ */ m.jsx("span", { "data-active": de.key === "wed", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Wed" }),
              /* @__PURE__ */ m.jsx("span", { "data-active": de.key === "thu", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Thu" }),
              /* @__PURE__ */ m.jsx("span", { "data-active": de.key === "fri", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Fri" }),
              /* @__PURE__ */ m.jsx("span", { "data-active": de.key === "sat", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sat" }),
              /* @__PURE__ */ m.jsx("span", { "data-active": de.key === "sun", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sun" })
            ] })
          ] }),
          /* @__PURE__ */ m.jsxs("figcaption", { children: [
            /* @__PURE__ */ m.jsxs("div", { children: [
              /* @__PURE__ */ m.jsx("strong", { children: K.name }),
              /* @__PURE__ */ m.jsxs("span", { children: [
                de.day,
                " · ",
                K.metric
              ] })
            ] }),
            /* @__PURE__ */ m.jsx("b", { children: K.format(de.value) })
          ] })
        ] })
      ] })
    }
  );
}
const _b = {
  hidden: { opacity: 0, y: "var(--ds-space-lg)" },
  visible: { opacity: 1, y: 0 }
}, Ib = {
  hidden: { opacity: 0, y: "var(--ds-space-sm)" },
  visible: { opacity: 1, y: 0 }
};
function ig() {
  const n = Iu(), [r, o] = z.useState(
    () => typeof window < "u" && window.matchMedia("(max-width: 639px)").matches
  );
  return z.useEffect(() => {
    const a = window.matchMedia("(max-width: 639px)"), u = () => o(a.matches);
    return u(), a.addEventListener("change", u), () => a.removeEventListener("change", u);
  }, []), {
    variants: r ? Ib : _b,
    initial: n ? !1 : "hidden",
    animate: n ? "visible" : void 0,
    whileInView: "visible",
    viewport: { once: !0, amount: 0.06 },
    transition: {
      duration: n ? 0 : r ? 0.48 : 0.72,
      ease: [0.16, 1, 0.3, 1]
    }
  };
}
function Fb(n) {
  const r = n === "week" ? "12-18 August 2026" : "1-30 August 2026", o = (y) => y.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"), a = (y, v, w, x = 11) => `BT /F1 ${x} Tf ${v} ${w} Td (${o(y)}) Tj ET`, u = [
    a("WELLNEST / HEALTH SUMMARY", 48, 782, 12),
    a("Your health story, ready to share.", 48, 733, 24),
    a("EXAMPLE DATA ONLY - Not a medical record or medical advice.", 48, 704, 10),
    "0.8 G 48 684 m 547 684 l S 0 G",
    a(`Report period: ${r}`, 48, 654, 12),
    a("Illustrative symptom record", 48, 610, 16),
    a("Sample entries use a self-reported scale from 0 to 10.", 48, 586),
    a("Date                 Symptom level       Example note", 48, 551),
    a("12 August            6 / 10              Morning check-in", 48, 526),
    a("14 August            4 / 10              Added a sleep note", 48, 501),
    a("16 August            7 / 10              Noted an afternoon flare", 48, 476),
    a("18 August            5 / 10              Prepared appointment questions", 48, 451),
    a("Medication and everyday-care notes", 48, 399, 16),
    a("Example: Daily medication recorded as prescribed.", 48, 373),
    a("Example: GP review on 20 August at 10:30 am.", 48, 349),
    a("Questions for the next appointment", 48, 297, 16),
    a("- Which changes would be useful to keep recording?", 48, 270),
    a("- What should I bring to the next review?", 48, 246),
    "0.8 G 48 100 m 547 100 l S 0 G",
    a("This sample demonstrates a dated, printable summary. No personal data is included.", 48, 78, 9),
    a("WellNest / Illustrative report / Page 1 of 1", 48, 59, 9)
  ].join(`
`), f = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${u.length} >>
stream
${u}
endstream`
  ];
  let d = `%PDF-1.4
`;
  const p = [0];
  f.forEach((y, v) => {
    p.push(d.length), d += `${v + 1} 0 obj
${y}
endobj
`;
  });
  const g = d.length;
  return d += `xref
0 ${f.length + 1}
0000000000 65535 f 
`, p.slice(1).forEach((y) => {
    d += `${String(y).padStart(10, "0")} 00000 n 
`;
  }), d += `trailer
<< /Size ${f.length + 1} /Root 1 0 R >>
startxref
${g}
%%EOF`, new Blob([d], { type: "application/pdf" });
}
function og({ kind: n }) {
  const r = n === "report", o = r ? "#25855e" : "#e0ff95";
  return /* @__PURE__ */ m.jsxs("svg", { "aria-hidden": "true", className: "card-art", viewBox: "0 0 212 150", fill: "none", children: [
    /* @__PURE__ */ m.jsxs("defs", { children: [
      /* @__PURE__ */ m.jsxs("linearGradient", { id: n + "-paper", x2: ".4", y2: "1", children: [
        /* @__PURE__ */ m.jsx("stop", { stopColor: "#fff" }),
        /* @__PURE__ */ m.jsx("stop", { offset: "1", stopColor: "#e3f4e6" })
      ] }),
      /* @__PURE__ */ m.jsxs("linearGradient", { id: n + "-lime", x2: ".7", y2: "1", children: [
        /* @__PURE__ */ m.jsx("stop", { stopColor: "#eeffbc" }),
        /* @__PURE__ */ m.jsx("stop", { offset: "1", stopColor: "#b4ec66" })
      ] })
    ] }),
    /* @__PURE__ */ m.jsxs("g", { stroke: o, opacity: ".2", transform: "rotate(-22 110 78)", children: [
      /* @__PURE__ */ m.jsx("ellipse", { cx: "110", cy: "78", rx: "112", ry: "51" }),
      /* @__PURE__ */ m.jsx("ellipse", { cx: "110", cy: "78", rx: "129", ry: "66" }),
      /* @__PURE__ */ m.jsx("ellipse", { cx: "110", cy: "78", rx: "147", ry: "81" })
    ] }),
    /* @__PURE__ */ m.jsx("path", { fill: o, d: "M28 32q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M177 12q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M35 114q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7" }),
    r ? /* @__PURE__ */ m.jsxs("g", { className: "paper-shadow", children: [
      /* @__PURE__ */ m.jsx("rect", { x: "56", y: "22", width: "91", height: "113", rx: "11", fill: "#57aa83", transform: "rotate(-14 101 78)" }),
      /* @__PURE__ */ m.jsx("rect", { x: "65", y: "20", width: "91", height: "114", rx: "10", fill: "url(#report-lime)", transform: "rotate(-4 110 77)" }),
      /* @__PURE__ */ m.jsxs("g", { transform: "rotate(10 118 76)", children: [
        /* @__PURE__ */ m.jsx("rect", { x: "73", y: "13", width: "90", height: "117", rx: "10", fill: "#b5d7c4" }),
        /* @__PURE__ */ m.jsx("rect", { x: "73", y: "10", width: "90", height: "117", rx: "10", fill: "url(#report-paper)", stroke: "#fff", strokeWidth: "2" }),
        /* @__PURE__ */ m.jsx("path", { d: "M89 29h12m-6-6v12", stroke: "#218361", strokeWidth: "5", strokeLinecap: "round" }),
        /* @__PURE__ */ m.jsx("path", { d: "M112 27h35", stroke: "#225b49", strokeWidth: "5", strokeLinecap: "round" }),
        /* @__PURE__ */ m.jsx("path", { d: "M112 36h23M88 94h58m-58 10h38", stroke: "#afcfc0", strokeWidth: "4", strokeLinecap: "round" }),
        /* @__PURE__ */ m.jsx("path", { d: "M87 71l14-9 11 6 19-20 15 9v24H87Z", fill: "#c6f18d" }),
        /* @__PURE__ */ m.jsx("path", { d: "M87 71l14-9 11 6 19-20 15 9", stroke: "#1b8566", strokeWidth: "3.5", strokeLinejoin: "round", strokeLinecap: "round" })
      ] }),
      /* @__PURE__ */ m.jsx("circle", { cx: "158", cy: "109", r: "25", fill: "#15523f", stroke: "#f3ffe8", strokeWidth: "3" }),
      /* @__PURE__ */ m.jsx("path", { d: "M147 109l7 7 15-16", stroke: "#dfff94", strokeWidth: "5", strokeLinecap: "round", strokeLinejoin: "round" })
    ] }) : /* @__PURE__ */ m.jsxs("g", { className: "paper-shadow", children: [
      /* @__PURE__ */ m.jsxs("g", { transform: "rotate(-9 107 79)", children: [
        /* @__PURE__ */ m.jsx("rect", { x: "47", y: "35", width: "119", height: "95", rx: "14", fill: "#8cbaa8" }),
        /* @__PURE__ */ m.jsx("rect", { x: "47", y: "31", width: "119", height: "95", rx: "14", fill: "#c1dfd2" }),
        /* @__PURE__ */ m.jsx("rect", { x: "47", y: "26", width: "119", height: "95", rx: "14", fill: "url(#calendar-paper)" }),
        /* @__PURE__ */ m.jsx("path", { d: "M47 55V39q0-14 14-14h91q14 0 14 14v16Z", fill: "url(#calendar-lime)" }),
        [72, 141].map((a) => /* @__PURE__ */ m.jsxs("g", { children: [
          /* @__PURE__ */ m.jsx("circle", { cx: a, cy: "39", r: "7", fill: "#4c896a" }),
          /* @__PURE__ */ m.jsx("path", { d: `M${a} 38V17`, stroke: "#fff", strokeWidth: "7", strokeLinecap: "round" })
        ] }, a)),
        Array.from({ length: 15 }, (a, u) => /* @__PURE__ */ m.jsx("rect", { x: 62 + u % 5 * 19, y: 65 + Math.floor(u / 5) * 17, width: "11", height: "9", rx: "3", fill: "#b9d6ca" }, u)),
        /* @__PURE__ */ m.jsx("circle", { cx: "86", cy: "87", r: "12", fill: "#186149" }),
        /* @__PURE__ */ m.jsx("path", { d: "M81 87l3 3 7-7", stroke: "#dcfa97", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round" })
      ] }),
      /* @__PURE__ */ m.jsxs("g", { transform: "rotate(-42 152 108)", children: [
        /* @__PURE__ */ m.jsx("rect", { x: "116", y: "94", width: "73", height: "33", rx: "16.5", fill: "#78b995" }),
        /* @__PURE__ */ m.jsx("rect", { x: "116", y: "90", width: "73", height: "33", rx: "16.5", fill: "url(#calendar-lime)" }),
        /* @__PURE__ */ m.jsx("path", { d: "M153 90h19.5a16.5 16.5 0 0 1 0 33H153Z", fill: "#2ca57a" }),
        /* @__PURE__ */ m.jsx("path", { d: "M126 101q3-5 10-5h29", stroke: "#fff", strokeWidth: "4", strokeLinecap: "round", opacity: ".65" })
      ] })
    ] })
  ] });
}
const Ob = {
  week: [6, 6.5, 4, 5, 7, 4.5, 5],
  month: [3, 3.5, 5, 4, 4.5, 6, 4.5, 4, 5, 5.5, 5, 6, 6.5, 4, 5, 7, 4.5, 5, 4, 3, 3.5, 4, 6, 5.5, 4.5, 4, 5, 4, 3, 4]
};
function Bb({ range: n }) {
  const r = n === "week", o = Ob[n], a = (g) => 100 * g / (o.length - 1), u = (g) => 100 - g * 10, f = o.indexOf(Math.max(...o)), d = r ? [12, 13, 14, 15, 16, 17, 18] : [1, 6, 11, 16, 21, 26, 30], p = o.reduce((g, y, v) => {
    if (!v) return `M0 ${u(y)}`;
    const w = (a(v) + a(v - 1)) / 2;
    return g + ` C${w} ${u(o[v - 1])} ${w} ${u(y)} ${a(v)} ${u(y)}`;
  }, "");
  return /* @__PURE__ */ m.jsxs("div", { className: "trend", role: "img", "aria-label": `Example symptom levels from ${d[0]} to ${d[6]} August. Highest level 7 out of 10 on 16 August.`, children: [
    /* @__PURE__ */ m.jsxs("div", { className: "plot", children: [
      /* @__PURE__ */ m.jsxs("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: [
        /* @__PURE__ */ m.jsx("defs", { children: /* @__PURE__ */ m.jsxs("linearGradient", { id: "records-chart-fill", x2: "0", y2: "1", children: [
          /* @__PURE__ */ m.jsx("stop", { stopColor: "#42c68c", stopOpacity: ".55" }),
          /* @__PURE__ */ m.jsx("stop", { offset: "1", stopColor: "#d4ff95", stopOpacity: ".12" })
        ] }) }),
        /* @__PURE__ */ m.jsx("path", { d: "M0 15H100M0 40H100M0 65H100M0 90H100", stroke: "#d9e7df", strokeDasharray: "4 4", vectorEffect: "non-scaling-stroke" }),
        /* @__PURE__ */ m.jsx("path", { d: p + " V100 H0Z", fill: "url(#records-chart-fill)" }),
        /* @__PURE__ */ m.jsx("path", { d: p, fill: "none", stroke: "#10835e", strokeWidth: "3.5", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" })
      ] }),
      o.map((g, y) => (r || y === f) && /* @__PURE__ */ m.jsx("span", { className: y === f ? "point peak" : "point", style: { left: a(y) + "%", top: u(g) + "%" }, children: y === f && /* @__PURE__ */ m.jsxs("b", { children: [
        g,
        "/10"
      ] }) }, y))
    ] }),
    /* @__PURE__ */ m.jsx("div", { className: "dates", children: d.map((g) => /* @__PURE__ */ m.jsx("span", { style: { left: a(g - d[0]) + "%" }, children: g }, g)) })
  ] });
}
function $b() {
  const n = ig(), [r, o] = z.useState("week"), [a, u] = z.useState("");
  return z.useEffect(() => {
    const f = URL.createObjectURL(Fb(r));
    return u(f), () => URL.revokeObjectURL(f);
  }, [r]), /* @__PURE__ */ m.jsxs(Je.article, { ...n, "aria-labelledby": "records-card-title", className: "records-care-card report", children: [
    /* @__PURE__ */ m.jsxs("header", { children: [
      /* @__PURE__ */ m.jsx(og, { kind: "report" }),
      /* @__PURE__ */ m.jsxs("h3", { id: "records-card-title", children: [
        "Your records,",
        /* @__PURE__ */ m.jsx("br", {}),
        /* @__PURE__ */ m.jsx("span", { children: "ready to share." })
      ] }),
      /* @__PURE__ */ m.jsx("ul", { "aria-label": "Report features", children: ["Dated PDFs", "Print or share", "Doctor-ready"].map((f) => /* @__PURE__ */ m.jsxs("li", { children: [
        /* @__PURE__ */ m.jsx(kr, { "aria-hidden": "true" }),
        f
      ] }, f)) })
    ] }),
    /* @__PURE__ */ m.jsxs("figure", { className: "demo", children: [
      /* @__PURE__ */ m.jsxs("div", { className: "demo-heading", children: [
        /* @__PURE__ */ m.jsxs("div", { children: [
          /* @__PURE__ */ m.jsx("h4", { children: "Your symptom history" }),
          /* @__PURE__ */ m.jsx("p", { "aria-live": "polite", children: r === "week" ? "12–18 August 2026" : "1–30 August 2026" })
        ] }),
        /* @__PURE__ */ m.jsxs("div", { role: "group", "aria-label": "Example report period", className: "switcher", children: [
          /* @__PURE__ */ m.jsx("button", { type: "button", "aria-pressed": r === "week", onClick: () => o("week"), children: "7 days" }),
          /* @__PURE__ */ m.jsx("button", { type: "button", "aria-pressed": r === "month", onClick: () => o("month"), children: "30 days" })
        ] })
      ] }),
      /* @__PURE__ */ m.jsx(Bb, { range: r }),
      /* @__PURE__ */ m.jsxs("figcaption", { children: [
        /* @__PURE__ */ m.jsxs("span", { children: [
          /* @__PURE__ */ m.jsx(eg, { "aria-hidden": "true" }),
          "Example report"
        ] }),
        /* @__PURE__ */ m.jsxs("strong", { children: [
          /* @__PURE__ */ m.jsx(kr, { "aria-hidden": "true" }),
          "Appointment ready"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ m.jsxs("footer", { children: [
      /* @__PURE__ */ m.jsxs("a", { href: a || void 0, target: "_blank", rel: "noopener noreferrer", className: "action", children: [
        "View sample report (PDF)",
        /* @__PURE__ */ m.jsx(Fu, { "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ m.jsx("a", { href: a || void 0, download: "wellnest-example-report.pdf", "aria-label": "Download the example health report as a PDF", title: "Download sample PDF", className: "download", children: /* @__PURE__ */ m.jsx(mb, { "aria-hidden": "true" }) }),
      /* @__PURE__ */ m.jsxs("details", { children: [
        /* @__PURE__ */ m.jsxs("summary", { children: [
          "What’s included",
          /* @__PURE__ */ m.jsx(Ou, { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ m.jsx("p", { children: "Turn your daily notes into clear, dated reports. Walk into your next appointment feeling prepared, not put on the spot. Bring together symptom history, medication notes and questions for your care team." })
      ] })
    ] })
  ] });
}
function Ub({ onPreview: n }) {
  const r = ig(), [o, a] = z.useState("medications"), [u, f] = z.useState(!1), d = Iu(), [p, g] = z.useState(!1), [y, v] = z.useState(!1);
  z.useEffect(() => {
    if (d || p || y) return;
    const x = window.setTimeout(() => {
      document.visibilityState === "visible" && a((T) => T === "medications" ? "appointments" : T === "appointments" ? "costs" : "medications");
    }, 5e3);
    return () => window.clearTimeout(x);
  }, [o, d, p, y]);
  const w = (x) => {
    var R;
    const T = ["medications", "appointments", "costs"], j = T.indexOf(o);
    let A = j;
    if (x.key === "ArrowRight") A = (j + 1) % T.length;
    else if (x.key === "ArrowLeft") A = (j + T.length - 1) % T.length;
    else if (x.key === "Home") A = 0;
    else if (x.key === "End") A = T.length - 1;
    else return;
    x.preventDefault(), a(T[A]), (R = x.currentTarget.querySelectorAll('[role="tab"]')[A]) == null || R.focus();
  };
  return /* @__PURE__ */ m.jsxs(
    Je.article,
    {
      ...r,
      onPointerEnter: (x) => {
        x.pointerType !== "touch" && g(!0);
      },
      onPointerLeave: () => g(!1),
      onFocusCapture: () => v(!0),
      onBlurCapture: (x) => {
        x.currentTarget.contains(x.relatedTarget) || v(!1);
      },
      "aria-labelledby": "care-card-title",
      className: "records-care-card care",
      children: [
        /* @__PURE__ */ m.jsxs("header", { children: [
          /* @__PURE__ */ m.jsx(og, { kind: "calendar" }),
          /* @__PURE__ */ m.jsxs("h3", { id: "care-card-title", children: [
            "Medications, appointments ",
            /* @__PURE__ */ m.jsx("br", {}),
            "and ",
            /* @__PURE__ */ m.jsx("span", { children: "health costs." })
          ] }),
          /* @__PURE__ */ m.jsx("ul", { "aria-label": "Everyday care features", children: ["Daily routines", "eScripts & refills", "Exercise log"].map((x) => /* @__PURE__ */ m.jsxs("li", { children: [
            /* @__PURE__ */ m.jsx(kr, { "aria-hidden": "true" }),
            x
          ] }, x)) })
        ] }),
        /* @__PURE__ */ m.jsxs("div", { className: "demo", children: [
          /* @__PURE__ */ m.jsxs("div", { className: "demo-heading", children: [
            /* @__PURE__ */ m.jsx("h4", { children: "Your day at a glance" }),
            /* @__PURE__ */ m.jsx("span", { children: "Example data only" })
          ] }),
          /* @__PURE__ */ m.jsx("div", { role: "tablist", "aria-label": "Explore everyday care", onKeyDown: w, className: "switcher", children: ["medications", "appointments", "costs"].map((x, T) => /* @__PURE__ */ m.jsx(
            "button",
            {
              id: `care-${x}-tab`,
              type: "button",
              role: "tab",
              tabIndex: o === x ? 0 : -1,
              "aria-selected": o === x,
              "aria-controls": `care-${x}-panel`,
              onClick: () => a(x),
              children: ["Medications", "Appointments", "Health costs"][T]
            },
            x
          )) }),
          /* @__PURE__ */ m.jsxs("div", { className: "care-panels", children: [
            /* @__PURE__ */ m.jsxs("div", { id: "care-medications-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-medications-tab", hidden: o !== "medications", children: [
              /* @__PURE__ */ m.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ m.jsx(ru, { "aria-hidden": "true" }),
                /* @__PURE__ */ m.jsxs("div", { children: [
                  /* @__PURE__ */ m.jsx("strong", { children: "Daily medication" }),
                  /* @__PURE__ */ m.jsx("p", { children: "As prescribed · 8:00 am" })
                ] }),
                /* @__PURE__ */ m.jsx("button", { type: "button", "aria-label": u ? "Reset the example medication entry" : "Mark the example medication as taken", "aria-pressed": u, onClick: () => f(!u), children: u ? /* @__PURE__ */ m.jsx(kr, { "aria-hidden": "true" }) : /* @__PURE__ */ m.jsx(Tb, { "aria-hidden": "true" }) })
              ] }),
              /* @__PURE__ */ m.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ m.jsx(Eb, { "aria-hidden": "true" }),
                /* @__PURE__ */ m.jsxs("div", { children: [
                  /* @__PURE__ */ m.jsx("strong", { children: "eScripts & refills" }),
                  /* @__PURE__ */ m.jsx("p", { children: "QR codes and refill notes, together." })
                ] })
              ] }),
              /* @__PURE__ */ m.jsxs("p", { "aria-live": "polite", children: [
                /* @__PURE__ */ m.jsx(kr, { "aria-hidden": "true" }),
                u ? "Example dose recorded. Nothing is stored." : "Try marking the example dose as taken."
              ] })
            ] }),
            /* @__PURE__ */ m.jsxs("div", { id: "care-appointments-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-appointments-tab", hidden: o !== "appointments", children: [
              /* @__PURE__ */ m.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ m.jsx(nu, { "aria-hidden": "true" }),
                /* @__PURE__ */ m.jsxs("div", { children: [
                  /* @__PURE__ */ m.jsx("strong", { children: "GP review" }),
                  /* @__PURE__ */ m.jsx("p", { children: "20 Aug · 10:30 am" })
                ] }),
                /* @__PURE__ */ m.jsx(wb, { "aria-hidden": "true" })
              ] }),
              /* @__PURE__ */ m.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ m.jsx(eg, { "aria-hidden": "true" }),
                /* @__PURE__ */ m.jsxs("div", { children: [
                  /* @__PURE__ */ m.jsx("strong", { children: "Ready for your visit" }),
                  /* @__PURE__ */ m.jsx("p", { children: "Symptom notes and questions to bring." })
                ] })
              ] }),
              /* @__PURE__ */ m.jsxs("p", { children: [
                /* @__PURE__ */ m.jsx(nu, { "aria-hidden": "true" }),
                "A little less to keep in your head."
              ] })
            ] }),
            /* @__PURE__ */ m.jsxs("div", { id: "care-costs-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-costs-tab", hidden: o !== "costs", children: [
              /* @__PURE__ */ m.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ m.jsx(iu, { "aria-hidden": "true" }),
                /* @__PURE__ */ m.jsxs("div", { children: [
                  /* @__PURE__ */ m.jsx("strong", { children: "Appointment expense" }),
                  /* @__PURE__ */ m.jsx("p", { children: "20 Aug · Example entry" })
                ] }),
                /* @__PURE__ */ m.jsx("strong", { children: "$45.00" })
              ] }),
              /* @__PURE__ */ m.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ m.jsx(ru, { "aria-hidden": "true" }),
                /* @__PURE__ */ m.jsxs("div", { children: [
                  /* @__PURE__ */ m.jsx("strong", { children: "Pharmacy expense" }),
                  /* @__PURE__ */ m.jsx("p", { children: "18 Aug · Example entry" })
                ] }),
                /* @__PURE__ */ m.jsx("strong", { children: "$12.50" })
              ] }),
              /* @__PURE__ */ m.jsxs("p", { children: [
                /* @__PURE__ */ m.jsx(iu, { "aria-hidden": "true" }),
                "Example total · $57.50 AUD"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ m.jsxs("footer", { children: [
          /* @__PURE__ */ m.jsxs("button", { type: "button", onClick: n, className: "action", children: [
            "Try the free diary",
            /* @__PURE__ */ m.jsx(Fu, { "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ m.jsxs("details", { children: [
            /* @__PURE__ */ m.jsxs("summary", { children: [
              "What’s included",
              /* @__PURE__ */ m.jsx(Ou, { "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ m.jsxs("ul", { children: [
              /* @__PURE__ */ m.jsx("li", { children: "Medications — doses, times and side effects." }),
              /* @__PURE__ */ m.jsx("li", { children: "Pharmacy — refills and eScript QR codes." }),
              /* @__PURE__ */ m.jsx("li", { children: "Everyday care — appointments, exercise and expenses." })
            ] }),
            /* @__PURE__ */ m.jsx("p", { children: "Example data only. No personal health information." })
          ] })
        ] })
      ]
    }
  );
}
const zt = typeof location < "u" && location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", gi = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Sb,
    className: "tour-dashboard",
    description: "Your health records, together in one overview.",
    src: zt + "/landing/product-tour/dashboard.webp"
  },
  {
    id: "chronic-pain",
    label: "Chronic Pain",
    icon: kb,
    className: "tour-chronic-pain",
    description: "Pain entries, flares and the details you want to remember.",
    src: zt + "/landing/product-tour/chronic-pain.webp"
  },
  {
    id: "asthma",
    label: "Asthma",
    icon: rg,
    className: "tour-asthma",
    description: "Keep peak flow readings and asthma notes in one place.",
    src: zt + "/landing/product-tour/asthma.webp"
  },
  {
    id: "epilepsy",
    label: "Epilepsy",
    icon: Rb,
    className: "tour-epilepsy",
    description: "Seizure events, warning signs, duration and recovery.",
    src: zt + "/landing/product-tour/epilepsy.webp"
  },
  {
    id: "medications",
    label: "Medications",
    icon: ru,
    className: "tour-medications",
    description: "A clearer view of medications, schedules and dose records.",
    src: zt + "/landing/product-tour/medications.webp"
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: nu,
    className: "tour-appointments",
    description: "Keep appointments and the notes that go with them together.",
    src: zt + "/landing/product-tour/appointments.webp"
  },
  {
    id: "care-circle",
    label: "Care Circle",
    icon: jb,
    className: "tour-care-circle",
    description: "Keep the people involved in your care close at hand.",
    src: zt + "/landing/product-tour/care-circle.webp"
  },
  {
    id: "exercises",
    label: "Exercises",
    icon: bb,
    className: "tour-exercises",
    description: "A place for your exercise routines and activity records.",
    src: zt + "/landing/product-tour/exercises.webp"
  },
  {
    id: "reflection",
    label: "Reflection",
    icon: vb,
    className: "tour-reflection",
    description: "Make space for personal reflections and everyday observations.",
    src: zt + "/landing/product-tour/reflection.webp"
  },
  {
    id: "expenses",
    label: "Expenses",
    icon: iu,
    className: "tour-expenses",
    description: "Keep health-related expenses organised in one place.",
    src: zt + "/landing/product-tour/expenses.webp"
  },
  {
    id: "emergency-plan",
    label: "Emergency Plan",
    icon: Pb,
    className: "tour-emergency-plan",
    description: "Keep important care instructions and emergency details together.",
    src: zt + "/landing/product-tour/emergency-plan.webp"
  }
];
function Wb() {
  return /* @__PURE__ */ m.jsxs("svg", { className: "tour-art", viewBox: "0 0 208 146", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ m.jsxs("defs", { children: [
      /* @__PURE__ */ m.jsxs("linearGradient", { id: "tour-paper", x2: ".45", y2: "1", children: [
        /* @__PURE__ */ m.jsx("stop", { stopColor: "#fff" }),
        /* @__PURE__ */ m.jsx("stop", { offset: "1", stopColor: "#e3f4e6" })
      ] }),
      /* @__PURE__ */ m.jsxs("linearGradient", { id: "tour-screen", x2: ".65", y2: "1", children: [
        /* @__PURE__ */ m.jsx("stop", { stopColor: "#318965" }),
        /* @__PURE__ */ m.jsx("stop", { offset: "1", stopColor: "#0b4236" })
      ] })
    ] }),
    /* @__PURE__ */ m.jsxs("g", { transform: "rotate(-24 105 72)", stroke: "#278558", opacity: ".2", children: [
      /* @__PURE__ */ m.jsx("ellipse", { cx: "105", cy: "72", rx: "95", ry: "43" }),
      /* @__PURE__ */ m.jsx("ellipse", { cx: "105", cy: "72", rx: "110", ry: "57" }),
      /* @__PURE__ */ m.jsx("ellipse", { cx: "105", cy: "72", rx: "125", ry: "71" })
    ] }),
    /* @__PURE__ */ m.jsx("path", { fill: "#24805d", d: "M24 33q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M167 9q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M36 109q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7" }),
    /* @__PURE__ */ m.jsxs("g", { className: "tour-paper", children: [
      /* @__PURE__ */ m.jsx("rect", { x: "42", y: "31", width: "118", height: "87", rx: "13", fill: "#55a483", transform: "rotate(-14 101 74)" }),
      /* @__PURE__ */ m.jsx("rect", { x: "49", y: "32", width: "118", height: "87", rx: "13", fill: "#b7ee76", transform: "rotate(-4 108 75)" }),
      /* @__PURE__ */ m.jsxs("g", { transform: "rotate(9 112 70)", children: [
        /* @__PURE__ */ m.jsx("rect", { x: "53", y: "26", width: "118", height: "89", rx: "12", fill: "#aed8c0" }),
        /* @__PURE__ */ m.jsx("rect", { x: "53", y: "22", width: "118", height: "89", rx: "12", fill: "url(#tour-paper)", stroke: "#fff", strokeWidth: "2" }),
        [65, 73, 81].map((n) => /* @__PURE__ */ m.jsx("circle", { cx: n, cy: "32", r: "2.5", fill: "#388868" }, n)),
        /* @__PURE__ */ m.jsx("rect", { x: "60", y: "41", width: "103", height: "61", rx: "7", fill: "url(#tour-screen)" }),
        /* @__PURE__ */ m.jsx("path", { d: "M69 84l15-15 13 7 16-19 18 10 19-12", stroke: "#c7f598", strokeWidth: "4", strokeLinecap: "round", strokeLinejoin: "round" })
      ] }),
      /* @__PURE__ */ m.jsx("circle", { cx: "147", cy: "102", r: "28", fill: "#24523d", stroke: "white", strokeWidth: "3" }),
      /* @__PURE__ */ m.jsx("path", { d: "M140 91q0-3 3-1l17 10q3 2 0 4l-17 10q-3 2-3-1Z", fill: "#dbfa97" })
    ] })
  ] });
}
const $n = 10;
function Hb(n, r, o) {
  const a = z.useRef(null), u = z.useRef($n * 1e3), [f, d] = z.useState($n);
  return z.useLayoutEffect(() => {
    u.current = $n * 1e3, d($n), a.current && (a.current.style.transform = "scaleX(0)");
  }, [n]), z.useLayoutEffect(() => {
    if (!r) return;
    const p = performance.now() + u.current;
    let g, y = -1;
    const v = () => {
      const w = Math.max(0, p - performance.now());
      if (!w) {
        o();
        return;
      }
      a.current && (a.current.style.transform = `scaleX(${1 - w / ($n * 1e3)})`);
      const x = Math.ceil(w / 1e3);
      y !== x && (y = x, d(x)), g = requestAnimationFrame(v);
    };
    return g = requestAnimationFrame(v), () => {
      cancelAnimationFrame(g), u.current = Math.max(0, p - performance.now());
    };
  }, [n, r, o]), { fill: a, seconds: f };
}
const Lt = gi.length, ph = "(prefers-reduced-motion: reduce)";
function sg({ active: n, setActive: r, onExpand: o, onClose: a }) {
  const u = z.useId(), f = !!a, d = z.useRef(null), p = z.useRef(null), g = z.useRef([]), y = z.useRef(null), [v, w] = z.useState(() => !f && !window.matchMedia(ph).matches), [x, T] = z.useState(!1), [j, A] = z.useState(!1), [R, L] = z.useState(!1), [O, B] = z.useState(!1), [$, ee] = z.useState(!document.hidden), [se, re] = z.useState(f), [D, K] = z.useState({}), I = gi[n], me = I.icon, ue = !D[I.id], pe = v && x && !j && !R && $ && !ue, de = z.useCallback(() => r((n + 1) % Lt), [r, n]), { fill: fe, seconds: ye } = Hb(n, pe, de);
  z.useEffect(() => {
    const W = window.matchMedia("(max-width: 960px)"), Y = window.matchMedia(ph), ie = () => re(f || W.matches), oe = () => {
      Y.matches && w(!1);
    }, he = () => ee(!document.hidden);
    ie(), document.addEventListener("visibilitychange", he), W.addEventListener("change", ie), Y.addEventListener("change", oe);
    const ve = new IntersectionObserver(([be]) => T(be.intersectionRatio >= 0.25), { threshold: 0.25 });
    return d.current && ve.observe(d.current), () => {
      W.removeEventListener("change", ie), Y.removeEventListener("change", oe), document.removeEventListener("visibilitychange", he), ve.disconnect();
    };
  }, [f]), z.useEffect(() => {
    const W = p.current, Y = g.current[n];
    se && W && Y && W.scrollTo({ left: Y.offsetLeft - (W.clientWidth - Y.clientWidth) / 2 });
  }, [n, se]);
  const ke = (W) => {
    r((W + Lt) % Lt), B(!1);
  }, U = (W) => {
    if (W.touches.length !== 1) {
      y.current = null;
      return;
    }
    const Y = W.touches[0];
    y.current = { x: Y.clientX, y: Y.clientY, time: performance.now() };
  }, Q = (W) => {
    const Y = y.current;
    if (!Y) return;
    if (W.touches.length !== 1) {
      y.current = null;
      return;
    }
    const ie = W.touches[0], oe = Math.abs(ie.clientX - Y.x), he = Math.abs(ie.clientY - Y.y);
    he > 12 && he > oe && (y.current = null);
  }, G = (W) => {
    const Y = y.current;
    if (y.current = null, !Y || W.touches.length || !W.changedTouches.length) return;
    const ie = W.changedTouches[0], oe = ie.clientX - Y.x, he = ie.clientY - Y.y, ve = Math.max(1, performance.now() - Y.time), be = Math.abs(oe), et = Math.min(64, W.currentTarget.clientWidth * 0.16);
    be > Math.abs(he) * 1.4 && (be > et || be > 28 && be / ve > 0.4) && ke(n + (oe < 0 ? 1 : -1));
  }, C = (W, Y) => {
    var he;
    let ie = Y;
    const oe = se ? 1 : window.matchMedia("(max-width: 1320px)").matches ? 6 : 2;
    if (W.key === "ArrowDown") ie = (Y + oe) % Lt;
    else if (W.key === "ArrowUp") ie = (Y - oe + Lt) % Lt;
    else if (W.key === "ArrowRight") ie = (Y + 1) % Lt;
    else if (W.key === "ArrowLeft") ie = (Y - 1 + Lt) % Lt;
    else if (W.key === "Home") ie = 0;
    else if (W.key === "End") ie = gi.length - 1;
    else return;
    W.preventDefault(), ke(ie), (he = g.current[ie]) == null || he.focus({ preventScroll: !0 });
  }, V = ue ? "Loading…" : pe ? `Next in ${ye}s` : v && (j || R) ? `On hold · ${ye}s left` : `Paused · ${ye}s left`;
  return /* @__PURE__ */ m.jsxs("section", { ref: d, className: "tour", "aria-labelledby": u + "-title", "data-expanded": f, children: [
    /* @__PURE__ */ m.jsxs("header", { children: [
      !f && /* @__PURE__ */ m.jsx(Wb, {}),
      /* @__PURE__ */ m.jsx("div", { className: "tour-kicker", children: "Product tour" }),
      /* @__PURE__ */ m.jsxs("h2", { id: u + "-title", children: [
        "Take a look ",
        /* @__PURE__ */ m.jsx("em", { children: "inside." })
      ] }),
      !f && /* @__PURE__ */ m.jsx("p", { children: "Explore WellNest at your own pace. No sign-up needed." }),
      a && /* @__PURE__ */ m.jsx("button", { type: "button", autoFocus: !0, onClick: a, "aria-label": "Close product tour", children: /* @__PURE__ */ m.jsx(Mb, { "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ m.jsxs("div", { className: "tour-player", children: [
      /* @__PURE__ */ m.jsxs("div", { className: "tour-title", "aria-live": v ? "off" : "polite", "aria-atomic": "true", children: [
        /* @__PURE__ */ m.jsx(me, { "aria-hidden": "true" }),
        /* @__PURE__ */ m.jsx("h3", { children: I.label }),
        /* @__PURE__ */ m.jsxs("output", { "aria-label": "Current slide", children: [
          String(n + 1).padStart(2, "0"),
          " / ",
          Lt
        ] })
      ] }),
      /* @__PURE__ */ m.jsx("p", { children: I.description }),
      /* @__PURE__ */ m.jsxs("div", { className: "tour-clock", children: [
        /* @__PURE__ */ m.jsx(
          "div",
          {
            role: "progressbar",
            "aria-label": "Current slide progress",
            "aria-valuemin": 0,
            "aria-valuemax": $n,
            "aria-valuenow": $n - ye,
            "aria-valuetext": V,
            children: /* @__PURE__ */ m.jsx("span", { ref: fe })
          }
        ),
        /* @__PURE__ */ m.jsx("span", { className: "tour-seconds", children: V })
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "tour-controls", children: [
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => ke(n - 1), "aria-label": "Previous screenshot", children: /* @__PURE__ */ m.jsx(gb, { "aria-hidden": "true" }) }),
        /* @__PURE__ */ m.jsxs("button", { type: "button", className: "tour-play", onClick: () => w((W) => !W), children: [
          v ? /* @__PURE__ */ m.jsx(tg, { "aria-hidden": "true" }) : /* @__PURE__ */ m.jsx(ng, { "aria-hidden": "true" }),
          v ? "Pause tour" : "Play tour"
        ] }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => ke(n + 1), "aria-label": "Next screenshot", children: /* @__PURE__ */ m.jsx(yb, { "aria-hidden": "true" }) }),
        o && /* @__PURE__ */ m.jsxs("button", { type: "button", className: "tour-expand", "aria-label": "Expand view", onClick: () => {
          w(!1), o();
        }, children: [
          /* @__PURE__ */ m.jsx(Cb, { "aria-hidden": "true" }),
          /* @__PURE__ */ m.jsx("span", { children: "Expand view" })
        ] }),
        f && /* @__PURE__ */ m.jsxs(
          "button",
          {
            type: "button",
            className: "tour-expand",
            "aria-label": O ? "Zoom out" : "Zoom in",
            onClick: () => {
              B(!O), w(!1);
            },
            children: [
              O ? /* @__PURE__ */ m.jsx(zb, { "aria-hidden": "true" }) : /* @__PURE__ */ m.jsx(Ab, { "aria-hidden": "true" }),
              /* @__PURE__ */ m.jsx("span", { children: O ? "Zoom out" : "Zoom in" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ m.jsx("div", { ref: p, role: "tablist", "aria-label": "WellNest product screens", className: "tour-tabs", children: gi.map((W, Y) => {
      const ie = W.icon;
      return /* @__PURE__ */ m.jsxs(
        "button",
        {
          ref: (oe) => {
            g.current[Y] = oe;
          },
          id: `${u}-tab-${W.id}`,
          role: "tab",
          type: "button",
          "aria-selected": n === Y,
          "aria-controls": u + "-panel",
          tabIndex: n === Y ? 0 : -1,
          onClick: () => ke(Y),
          onKeyDown: (oe) => C(oe, Y),
          onFocus: (oe) => {
            oe.currentTarget.matches(":focus-visible") && w(!1);
          },
          children: [
            /* @__PURE__ */ m.jsx(ie, { "aria-hidden": "true" }),
            W.label
          ]
        },
        W.id
      );
    }) }),
    /* @__PURE__ */ m.jsx(
      "div",
      {
        role: "tabpanel",
        className: "tour-view",
        id: u + "-panel",
        "aria-labelledby": `${u}-tab-${I.id}`,
        tabIndex: 0,
        onFocus: (W) => L(W.currentTarget.matches(":focus-visible")),
        onBlur: () => L(!1),
        onKeyDown: (W) => {
          O || !["ArrowRight", "ArrowLeft"].includes(W.key) || (W.preventDefault(), ke(n + (W.key === "ArrowRight" ? 1 : -1)));
        },
        children: /* @__PURE__ */ m.jsx(
          "div",
          {
            className: "tour-stage",
            "data-zoom": O,
            onPointerEnter: (W) => {
              W.pointerType === "mouse" && A(!0);
            },
            onPointerLeave: () => A(!1),
            onTouchStart: O ? void 0 : U,
            onTouchMove: Q,
            onTouchEnd: G,
            onTouchCancel: () => {
              y.current = null;
            },
            children: /* @__PURE__ */ m.jsx("div", { className: "tour-frames", children: gi.map((W, Y) => {
              const ie = Y === n, oe = D[W.id];
              return !ie && Y !== (n + 1) % Lt && !oe ? null : /* @__PURE__ */ m.jsxs("figure", { "aria-hidden": !ie, "data-active": ie, children: [
                ie && oe !== "loaded" && /* @__PURE__ */ m.jsx("p", { role: "status", children: oe === "error" ? "Screenshot unavailable. Try the next screen." : "Loading screenshot…" }),
                oe !== "error" && /* @__PURE__ */ m.jsx(
                  "img",
                  {
                    src: W.src,
                    alt: `WellNest ${W.label} screenshot`,
                    width: 1440,
                    height: 1335,
                    decoding: "async",
                    loading: ie ? "eager" : "lazy",
                    onLoad: () => K((he) => ({ ...he, [W.id]: "loaded" })),
                    onError: () => K((he) => ({ ...he, [W.id]: "error" }))
                  }
                )
              ] }, W.id);
            }) })
          }
        )
      }
    )
  ] });
}
function Kb({ onClose: n, active: r, setActive: o }) {
  const a = z.useRef(null);
  return z.useLayoutEffect(() => {
    const u = a.current, f = document.body.style.overflow;
    return u.showModal(), document.body.style.overflow = "hidden", () => {
      u.close(), document.body.style.overflow = f;
    };
  }, []), /* @__PURE__ */ m.jsx(
    "dialog",
    {
      ref: a,
      className: "tour-dialog",
      "aria-label": "WellNest product tour",
      onCancel: (u) => {
        u.preventDefault(), n();
      },
      onClick: (u) => {
        u.target === u.currentTarget && n();
      },
      children: /* @__PURE__ */ m.jsx(sg, { active: r, setActive: o, onClose: n })
    }
  );
}
function Gb() {
  const [n, r] = z.useState(0), [o, a] = z.useState(!1);
  return /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
    /* @__PURE__ */ m.jsx(sg, { active: n, setActive: r, onExpand: () => a(!0) }),
    o && /* @__PURE__ */ m.jsx(Kb, { active: n, setActive: r, onClose: () => a(!1) })
  ] });
}
const Yb = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-outline-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--font-weight-semibold:600;--radius-lg:1rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.z-10{z-index:10}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.block{display:block}.flex{display:flex}.hidden{display:none}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-auto{height:auto}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-screen{min-height:100vh}.w-full{width:100%}.w-max{width:max-content}.max-w-\\[1680px\\]{max-width:1680px}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-visible{overflow:visible}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-primary,.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-transparent{background-color:#0000}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.font-body{font-family:var(--ds-font-inter)}.text-foreground{color:var(--foreground)}.text-muted-foreground{color:var(--muted-foreground)}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}@media(hover:hover){.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}}@media(min-width:40rem){.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}}@media(min-width:64rem){.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}', qb = '.tour{--ink: #103b30;--lime: #dcfa97;--gap: clamp(16px,1.5vw,28px);display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);grid-template-areas:"intro screen" "player screen" "tabs screen";grid-template-rows:auto auto 1fr;align-items:center;gap:var(--gap) clamp(20px,2.2vw,44px);padding:clamp(20px,2vw,36px);border:1px solid #18573830;border-radius:clamp(20px,2.4vw,30px);background:radial-gradient(ellipse 48% 60% at 40% 0,#dcfa97ad,transparent),linear-gradient(130deg,#f7fff0,#e0f4e6 65%,#ccebd8);box-shadow:0 14px 36px -24px #0a442740;color:var(--ink);font-family:var(--ds-font-inter);line-height:1.35}.tour>*{min-width:0}.tour button{display:inline-flex;justify-content:center;align-items:center;cursor:pointer;min-height:44px;min-width:44px;font-size:clamp(14px,1vw,16px);font-weight:650;gap:9px;border-radius:24px;touch-action:manipulation}.tour button svg{width:19px;height:19px;flex-shrink:0}.tour :focus-visible{outline:3px solid #198159;outline-offset:2px}.tour header{grid-area:intro;position:relative;container-type:inline-size}.tour-art{position:absolute;width:28%;right:0;top:50%;transform:translateY(-50%);pointer-events:none}.tour-paper{filter:drop-shadow(0 6px 5px #123e3238)}.tour-kicker{display:flex;align-items:center;gap:8px;font-size:clamp(11px,2.4cqw,13px);color:#266a50;font-weight:750;text-transform:uppercase;letter-spacing:.1em}.tour-kicker:before{content:"";width:8px;height:8px;background:#23855b;border-radius:50%;box-shadow:0 0 0 4px #20865712}.tour h2{font-size:min(7.6cqw,54px);letter-spacing:-.04em;line-height:1.07;font-weight:800;margin:8px 0}.tour em{font-style:normal;color:#18704e}.tour header p{max-width:72%;color:#426552;font-size:clamp(14px,2.45cqw,17px)}.tour-player{grid-area:player;background:radial-gradient(ellipse at 100% 0,#236b50,transparent 80%),linear-gradient(115deg,#113e33,#0a2a25);border-radius:20px;padding:clamp(18px,1.55vw,28px);color:#fff}.tour-title,.tour-clock,.tour-controls{display:flex;align-items:center;gap:12px}.tour-title svg{color:var(--lime);width:25px;height:25px;flex-shrink:0}.tour-title h3{font-size:clamp(22px,1.75vw,30px);line-height:1.1;letter-spacing:-.025em;font-weight:750}.tour-title output{margin-left:auto;background:#ffffff14;padding:5px 12px;font-size:14px;font-weight:650;border-radius:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.tour-player p{margin:8px 0 0;color:#daede3;font-size:clamp(15px,1.1vw,18px)}.tour-clock{margin:18px 0;gap:16px}.tour-clock [role=progressbar]{flex:1;border-radius:10px;height:10px;overflow:hidden;background:#ffffff36}.tour-clock [role=progressbar] span{display:block;height:100%;background:linear-gradient(90deg,#80e6b2,var(--lime));border-radius:inherit;transform-origin:left}.tour-seconds{color:var(--lime);font-variant-numeric:tabular-nums;min-width:5.5em;text-align:right;font-size:16px;font-weight:700;white-space:nowrap}.tour-controls{gap:8px}.tour-controls button{background:#ffffff10;border:1px solid #e5fff738;color:#fff}.tour-controls button:hover{background:#ffffff25}.tour-controls button:focus-visible{outline-color:var(--lime)}.tour-controls .tour-play{min-width:142px;background:var(--lime);color:#10392d;font-weight:750}.tour-play svg{fill:currentColor;width:16px;height:16px}.tour-controls .tour-play:hover{background:#ebffbd}.tour-controls .tour-expand{margin-left:auto;padding:0 16px}.tour-tabs{grid-area:tabs;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-self:stretch;gap:7px 10px;position:relative}.tour-tabs button{justify-content:flex-start;gap:12px;padding:0 16px;background:#ffffffa8;color:#244f42;border-radius:13px;border:1px solid #1c633e21}.tour-tabs button:last-child{grid-column:1/-1}.tour-tabs svg{color:#347557}.tour-tabs button:hover{background:#fff;border-color:#28785566}.tour-tabs [aria-selected=true],.tour-tabs [aria-selected=true]:hover{background:#144c3d;color:#fff}.tour-tabs [aria-selected=true] svg{color:var(--lime)}.tour-tabs [aria-selected=true]:after{content:"";width:8px;height:8px;margin-left:auto;background:var(--lime);border-radius:50%}.tour-view{grid-area:screen;display:grid;align-self:stretch;place-items:center;border-radius:20px;padding:clamp(12px,1.15vw,20px);background:radial-gradient(ellipse at 20% 0,#287157,transparent 60%),linear-gradient(130deg,#114236,#082720);box-shadow:inset 0 0 0 1px #ffffff26,0 8px 20px -12px #123a3040}.tour-stage{width:100%;max-width:787px;touch-action:pan-y pinch-zoom;-webkit-user-select:none;user-select:none;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px #ffffff30,0 10px 26px -8px #02191088}.tour-frames{position:relative;width:100%;aspect-ratio:1440/1335;background:#09201f;isolation:isolate}.tour-frames figure{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;opacity:0;background:#09201f}.tour-frames figure[data-active=true]{opacity:1;z-index:1}.tour-frames img{width:100%;height:100%;object-fit:contain}.tour-frames p{position:absolute;inset:45% 0 auto;text-align:center;color:#fff}@media(prefers-reduced-motion:no-preference){.tour button{transition:background-color .2s,color .2s,border-color .2s}.tour-frames figure[data-active=true]{transition:opacity .38s ease-out}.tour-frames figure[aria-hidden=true]{transition:opacity .1s .4s}.tour-tabs{scroll-behavior:smooth}}@media(min-width:961px)and (max-width:1320px){.tour:not([data-expanded=true]){grid-template-areas:"intro screen" "player screen" "tabs tabs";grid-template-rows:auto auto auto;align-items:center}.tour-tabs{grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}.tour-tabs button{padding:0 8px;gap:6px;font-size:13px;justify-content:center}.tour-tabs button:last-child{grid-column:span 2}.tour-tabs [aria-selected=true]:after{display:none}.tour-player p{min-height:2.7em}}@media(max-width:1120px){.tour-controls .tour-expand{padding:0}.tour-expand span{display:none}}@media(max-width:960px){.tour{grid-template-columns:1fr;grid-template-areas:"intro" "player" "tabs" "screen";grid-template-rows:auto;padding:16px;gap:14px}.tour header p{max-width:69%}.tour-art{max-width:176px}.tour-player{padding:16px}.tour-player p{min-height:2.7em}.tour-clock{margin:12px 0}.tour-view{padding:9px}.tour-tabs{display:flex;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;padding:3px;margin:-3px}.tour-tabs button{flex-shrink:0;font-size:14px;gap:8px;padding:0 12px}.tour-tabs [aria-selected=true]:after{display:none}}@media(max-width:480px){.tour{padding:12px;gap:12px}.tour header p{display:none}.tour header{padding:5px 0}.tour h2{margin-bottom:0}.tour-art{width:26%}.tour-player{padding:14px;border-radius:15px}.tour-player p{font-size:14px}.tour-title{gap:7px}.tour-title svg{width:18px;height:18px}.tour-title h3{font-size:19px}.tour-title output{font-size:12px;padding:4px 7px}.tour-clock{gap:10px}.tour-clock [role=progressbar]{height:8px}.tour-seconds{font-size:14px}.tour-controls{gap:5px}.tour-controls .tour-play{min-width:0;flex:1;font-size:13px;gap:5px}.tour-controls button{min-width:40px}.tour-view{padding:5px;border-radius:15px}}.wn-cc-root>.tour-dialog{height:fit-content;margin:auto;padding:0;border:0;border-radius:24px;width:min(96vw,1500px);max-width:none;max-height:94dvh;overscroll-behavior:contain;background:#0b3029}.tour-dialog::backdrop{background:#041e19d9;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}.tour[data-expanded=true]{display:block;position:relative;padding:0;border-radius:inherit;border:0;background:#0b3029}.tour-dialog header{width:44px;padding:0;position:absolute;right:14px;top:13px;z-index:3}.tour-dialog .tour-kicker,.tour-dialog h2,.tour-dialog .tour-tabs,.tour-dialog .tour-player p{display:none}.tour-dialog header button{background:#fff;color:var(--ink)}.tour-dialog .tour-player{position:sticky;z-index:2;top:0;border-radius:0;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px 20px;padding:13px 74px 13px 20px}.tour-dialog .tour-title h3{font-size:20px}.tour-dialog .tour-clock{margin:0;grid-column:1/-1}.tour-dialog .tour-controls{grid-column:2;grid-row:1}.tour-stage[data-zoom=true]{overflow:auto;touch-action:auto}.tour-stage[data-zoom=true] .tour-frames{width:max(200%,850px)}.tour-dialog .tour-view{padding:12px;grid-template-columns:minmax(0,1fr)}.tour-dialog .tour-stage{max-width:1440px;max-height:calc(94dvh - 128px);overflow:auto}@media(max-width:850px){.tour-dialog .tour-player{display:flex;flex-direction:column;align-items:stretch;padding:14px}.tour-dialog .tour-title{padding-right:50px;min-height:42px}.tour-dialog .tour-view{padding:6px}.tour-dialog header{top:8px;right:8px}.tour-dialog .tour-stage{max-height:max(180px,94dvh - 164px)}}', Xb = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-outline-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--font-weight-semibold:600;--radius-lg:1rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.z-10{z-index:10}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.block{display:block}.flex{display:flex}.hidden{display:none}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-auto{height:auto}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-screen{min-height:100vh}.w-full{width:100%}.w-max{width:max-content}.max-w-\\[1680px\\]{max-width:1680px}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-visible{overflow:visible}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-primary,.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-transparent{background-color:#0000}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.font-body{font-family:var(--ds-font-inter)}.text-foreground{color:var(--foreground)}.text-muted-foreground{color:var(--muted-foreground)}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}@media(hover:hover){.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}}@media(min-width:40rem){.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}}@media(min-width:64rem){.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}.tracker{color:#fff;background:radial-gradient(at 34% 0,#29795b,#0000 56%),linear-gradient(125deg,#124536,#0a2c27 76%);border:1px solid #144837;border-radius:clamp(20px,2.4vw,30px);box-shadow:0 14px 36px -24px #0a442740}.tracker-layout{grid-template-columns:minmax(0,1fr) minmax(0,1.14fr);align-items:center;gap:clamp(24px,3vw,56px);padding:clamp(20px,1.6vw,30px) clamp(22px,2.2vw,38px);display:grid}.tracker-copy{min-width:0;container-type:inline-size}header{position:relative}.pulse-art{filter:drop-shadow(0 6px 5px #08231e44);pointer-events:none;width:29%;position:absolute;top:50%;right:0;transform:translateY(-50%)}header p,.conditions button,.tracker-actions,figcaption{align-items:center;gap:8px;display:flex}header p{color:#dcf3e8;letter-spacing:.07em;text-transform:uppercase;margin-bottom:10px;font-size:clamp(10px,2.3cqw,13px);font-weight:650;line-height:1.35}header p svg{width:17px;height:17px;color:var(--primary)}h3{font:800 min(6.65cqw,52px)/1.03 var(--font-body);letter-spacing:-.035em}h3 span{color:var(--primary);display:block}.conditions{background:#092f28da;border:1px solid #bafbd32e;border-radius:32px;grid-template-columns:1.14fr 1fr 1fr;margin-top:clamp(16px,3.6cqw,28px);padding:4px;display:grid}.conditions button{cursor:pointer;border-radius:inherit;color:#d6ede4;justify-content:center;min-height:44px;font-size:clamp(13px,3.2cqw,16px);font-weight:650}.conditions svg{width:18px;height:18px}.conditions button:hover{background:#ffffff16}.conditions button[aria-pressed=true]{color:#10392d;background:var(--primary)}.tracker button:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.included{min-height:50px;margin-top:16px}.included>div{align-items:center;gap:12px}.included>div>span{background:#dbfa9730;width:34px;height:34px}.included .type-label,figcaption strong{font-size:16px;font-weight:700}.included .type-caption,figcaption span{color:#cde7da;margin-top:1px;font-size:14px;display:block}.tracker-actions{flex-wrap:wrap;justify-content:space-between;margin-top:16px}.tracker-actions .ds-button{color:#fff;padding-inline:0;font-size:14px;font-weight:700}.tracker-actions .ds-button-primary{background:var(--primary);color:#10392d;gap:10px;min-height:46px;padding:10px 20px;font-size:15px}.tracker-actions .ds-button-primary:hover{background:#eaffbb}.tracker-actions button[aria-expanded]:hover{color:var(--primary)}.tracker figure{background:#092e28a8;border:1px solid #b8ffdd35;border-radius:20px;padding:14px clamp(16px,1.6vw,26px) 16px}.tracker figure>div:first-child>p{font-size:clamp(16px,1.25vw,20px);font-weight:700}.tracker figure>div:first-child button{color:var(--primary);background:#ffffff14;width:40px;height:40px}.tracker figure>div:first-child button:hover{background:#ffffff29}.tracker figure>div:nth-child(2){margin:2px 0 0;padding:0}.tracker figure [data-active=false].type-caption{color:#bed7cd}.tracker figcaption{border-top:1px solid #ffffff26;justify-content:space-between;margin-top:12px;padding-top:12px;line-height:1.35}figcaption b{letter-spacing:-.025em;color:var(--primary);white-space:nowrap;background:#dcfa9715;border-radius:12px;padding:5px 13px;font-size:clamp(17px,1.55vw,26px);font-weight:750}@container (max-width:435px){.conditions svg{display:none}.tracker-actions .ds-button-primary{padding-inline:14px;font-size:14px}.tracker-actions button[aria-expanded]{font-size:13px}header p{letter-spacing:0}}@container (max-width:364px){header p{display:none}h3{max-width:72%;font-size:8.2cqw}h3 span{display:inline}.conditions button{font-size:12px}.tracker-actions{gap:2px}.tracker-actions .ds-button{width:100%}.tracker-actions button[aria-expanded]{justify-content:space-between}}@media(max-width:900px){.tracker-layout{grid-template-columns:minmax(0,1fr);gap:14px;padding:clamp(14px,3vw,24px)}.tracker-copy{grid-template-columns:minmax(0,1fr);display:grid}.tracker-actions{margin-top:10px}.tracker figure{padding:12px 14px}}@media(max-width:480px){.tracker figure>div:first-child{flex-wrap:nowrap;gap:3px}.tracker figure>div:first-child>p{gap:5px;font-size:14px}.tracker figure>div:first-child span.type-caption{white-space:nowrap;padding:0;font-size:11px}.tracker figure>div:first-child button{width:35px;min-width:35px;height:36px;min-height:36px}.tracker figure [role=tooltip]{max-width:190px}.tracker figure [role=group] button{width:min(12vw,44px);height:38px}.tracker figcaption span{font-size:12px}.tracker figcaption b{padding-inline:8px;font-size:16px}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}', Qb = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-outline-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--font-weight-semibold:600;--radius-lg:1rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.z-10{z-index:10}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.block{display:block}.flex{display:flex}.hidden{display:none}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-auto{height:auto}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-screen{min-height:100vh}.w-full{width:100%}.w-max{width:max-content}.max-w-\\[1680px\\]{max-width:1680px}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-visible{overflow:visible}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-primary,.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-transparent{background-color:#0000}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.font-body{font-family:var(--ds-font-inter)}.text-foreground{color:var(--foreground)}.text-muted-foreground{color:var(--muted-foreground)}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}@media(hover:hover){.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}}@media(min-width:40rem){.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}}@media(min-width:64rem){.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}', Zb = '.wn-cc-root{container-type:inline-size}.records-care-card{--gap: clamp(14px, 3cqw, 24px);--soft: #436757;--accent: #16704e;--line: #18573830;--wash: #eef6ec;--label: clamp(13px, 2.5cqw, 16px);--small: clamp(12px, 2.35cqw, 14px);display:flex;flex-direction:column;gap:var(--gap);padding:clamp(16px,4.4cqw,36px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:clamp(20px,4cqw,30px);background:radial-gradient(ellipse at 100% 0%,#d4fd96,transparent 58%),linear-gradient(140deg,#f7fff0,#e3f4e8);color:#103b30;box-shadow:0 14px 36px -24px #0a442740;font-size:var(--small);line-height:1.35}.care{--accent: #dcfa97;--soft: #d3e9df;--line: #c1ffe02e;--wash: #0b3029;color:#fff;background:radial-gradient(ellipse at 95% 0%,#28795b,transparent 60%),linear-gradient(135deg,#103e34,#092a25)}header{position:relative}.card-art{position:absolute;z-index:-1;top:-2.4cqw;right:-1.8cqw;width:27cqw;max-width:238px;overflow:visible;pointer-events:none}.paper-shadow{filter:drop-shadow(0 7px 6px #0e362939)}h3{font-size:clamp(24px,5.38cqw,46px);font-weight:800;line-height:1.06;letter-spacing:-.035em}.care h3{font-size:min(5.12cqw,43.8px);line-height:1.114}h3 span{color:var(--accent)}header ul,header li,figcaption,figcaption>*,.demo-heading,.entry,.entry button,[role=tabpanel]>p,.action,.download,summary{display:flex;align-items:center;gap:6px}header ul{margin-top:clamp(12px,2.4cqw,20px);gap:6px clamp(10px,3cqw,24px);flex-wrap:wrap;color:var(--soft);font-weight:550}header li svg{width:1.18em;height:1.18em;padding:2px;border-radius:50%;background:var(--accent);color:#fff;stroke-width:3}.care header li svg{color:#103b30}button,summary{cursor:pointer}button,a,summary{touch-action:manipulation}:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.demo{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(14px,3.2cqw,24px);border-radius:18px;background:#fff;border:1px solid #16422c1c;box-shadow:0 8px 20px -12px #123a3033}.care .demo{gap:12px;background:#ffffff0d;border-color:var(--line)}.demo-heading,figcaption{justify-content:space-between;color:var(--soft)}h4{font-weight:750;font-size:clamp(17px,3.4cqw,23px);letter-spacing:-.025em;color:#113e31}.care h4{color:#fff}.switcher{display:flex;border-radius:32px;padding:4px;background:var(--wash)}.switcher button{flex:1;font-weight:650;font-size:clamp(13px,2.5cqw,15px);min-height:38px;border-radius:inherit;color:var(--soft);white-space:nowrap}.report .switcher button{padding-inline:clamp(10px,2.8cqw,22px)}.switcher button:hover:where(:not([aria-pressed=true],[aria-selected=true])){background:var(--line)}.switcher [aria-pressed=true]{color:#fff;background:#123f32}.switcher [aria-selected=true]{color:#0e372b;background:var(--accent)}.switcher :is([aria-selected=true],[aria-pressed=true]):hover{filter:brightness(.96)}.trend{display:flex;flex-direction:column;flex:1;margin:10px 10px 14px;min-height:164px;color:var(--soft)}.plot{position:relative;flex:1}.plot svg{width:100%;height:100%;position:absolute;top:0;right:0;bottom:0;left:0;overflow:visible}.point{position:absolute;transform:translate(-50%,-50%);width:11px;height:11px;border:2.5px solid #10835e;background:#fff;border-radius:50%}.peak{width:15px;height:15px;background:#dcfa97;box-shadow:0 0 0 5px #ace7875c}.peak b{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translate(-50%);border-radius:8px;padding:3px 9px;font-size:13px;background:#134635;color:#fff}.dates{position:relative;height:1.4em;margin-top:4px;font-variant-numeric:tabular-nums}.dates span{position:absolute;transform:translate(-50%)}figcaption{padding-top:12px;border-top:1px solid #dfece4}figcaption strong{color:#1c5336;background:#e5fabb;padding:6px 11px;border-radius:20px;font-weight:650}figcaption svg,[role=tabpanel]>p svg{width:17px;height:17px;flex-shrink:0}.care-panels{display:grid;flex:1}[role=tabpanel]{grid-area:1 / 1;display:grid;gap:8px;grid-template-rows:1fr 1fr auto}[role=tabpanel][hidden]{display:grid!important;visibility:hidden}.entry{border-radius:13px;background:#fff;gap:clamp(8px,2cqw,16px);padding:10px 14px;color:#133c32}.entry div{flex:1}.entry strong{font-size:var(--label);font-weight:700}.entry p{color:#45675c;margin-top:2px}.entry>svg:first-child{background:#ddf6e6;color:#126544;width:44px;height:44px;padding:10px;border-radius:12px;flex-shrink:0}.entry+.entry{background:#ffffff12;color:#fff;border:1px solid var(--line)}.entry+.entry p{color:var(--soft)}.entry+.entry>svg:first-child{color:#183e59;background:#dcedfe}#care-costs-panel .entry:first-child>svg,#care-appointments-panel .entry:first-child>svg:first-child{background:#ffe6cb;color:#8c481a}.entry button{width:44px;height:44px;border-radius:100%;justify-content:center;background:var(--accent)}.entry button[aria-pressed=true],.entry button:hover{background:#186349;color:#fff}.entry button:focus-visible{outline-color:#15553d}[role=tabpanel]>p{font-weight:550;color:var(--accent);margin-top:4px;min-height:1.6em}footer{display:grid;grid-template-columns:auto auto 1fr;align-items:center;column-gap:10px}details{display:contents}details::details-content{grid-column:1/-1}details>:is(p,ul){margin-top:12px;grid-column:1/-1;color:var(--soft);font-size:15px;line-height:1.5}summary,.action,.download{justify-content:center;min-height:46px;font-size:var(--label);font-weight:700;border-radius:30px}summary{grid-column:3;justify-self:end;list-style:none;font-size:var(--small)}summary::-webkit-details-marker{display:none}summary svg,footer a svg,.action svg{width:19px;height:19px;stroke-width:2}details[open] summary svg{transform:rotate(180deg)}summary:hover{color:var(--accent)}.action{padding:10px clamp(14px,3cqw,24px);background:#103e33;color:#fff;gap:10px}.care .action{background:var(--accent);color:#0b372a}.download{background:#fff9;width:46px;border:1px solid var(--line)}.action:hover,.download:hover{filter:brightness(1.12);box-shadow:0 4px 10px #093c2924}@media(prefers-reduced-motion:no-preference){.action,.download,.action svg,summary svg,.switcher button,.paper-shadow{transition:.22s ease}.action:hover svg{transform:translate(2px,-2px)}@media(hover:hover){.records-care-card:hover .paper-shadow{transform:translateY(-3px)}}}@container (max-width: 470px){.records-care-card{padding:14px}header ul{justify-content:space-between;gap:5px;margin-top:14px}header li{gap:3px}.card-art{width:25cqw;top:-.5cqw;right:-1cqw}h3{font-size:6.3cqw}.care h3{font-size:5.2cqw;line-height:1.284}.demo{padding:12px}.care .demo{gap:9px}.report .demo-heading{align-items:stretch;flex-direction:column;gap:10px}.report .demo-heading>div:first-child{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}.entry{padding:9px}.entry>svg:first-child{width:36px;height:36px;padding:8px}.switcher button{font-size:12px}footer{column-gap:6px}.report summary{grid-column:1/-1;justify-self:stretch;justify-content:space-between;min-height:38px}.report footer{grid-template-columns:1fr auto}figcaption strong{padding:6px 8px}.action{gap:5px}}@container (max-width: 399px){h3,.care h3{font-size:clamp(22px,6.9cqw,28px);line-height:1.05}.care h3{max-width:74%}.care br{display:none}.card-art{width:29cqw}.care .card-art{top:1cqw;width:32cqw}header li svg{width:13px;height:13px}footer{grid-template-columns:1fr}.care summary{grid-column:1/-1;justify-self:stretch;justify-content:space-between;min-height:38px}.trend{min-height:148px}}@container (max-width: 365px){header li svg,.care .demo-heading>span,figcaption span svg{display:none}header li+li:before{content:"•";color:var(--accent);margin-right:1cqw}.switcher button{font-size:11.5px}.care .switcher{margin-inline:-6px}.entry{gap:6px;padding:8px}.entry>svg:first-child{width:30px;height:30px;padding:6px}}@container (max-width: 320px){header ul{font-size:11.5px;gap:3px}header li+li:before{margin:0}figcaption{gap:2px;font-size:11.5px}figcaption strong{gap:2px;padding-inline:5px}.report .demo-heading>div:first-child{gap:2px}.care .switcher button{font-size:11px}}', hh = Qb + `
` + Zb, Jb = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", mh = () => {
  location.href = Jb + "/chronic-pain-diary";
}, ek = [
  { selector: "#hb-features .hb-card-mint", id: "wn-condition-card", css: Xb, full: !0, render: () => /* @__PURE__ */ m.jsx(Nb, { onPreview: mh }) },
  { selector: "#hb-features .hb-card-lilac", id: "wn-records-card", css: hh, render: () => /* @__PURE__ */ m.jsx($b, {}) },
  { selector: "#hb-features .hb-card-peach", id: "wn-care-card", css: hh, render: () => /* @__PURE__ */ m.jsx(Ub, { onPreview: mh }) },
  { selector: "section.hb-product-tour .wn-tour", id: "wn-tour-card", css: Yb + `
` + qb, render: () => /* @__PURE__ */ m.jsx(Gb, {}) }
];
function tk(n) {
  const r = document.querySelector(`#homebeta ${n.selector}`);
  if (!r || document.getElementById(n.id)) return;
  const o = document.createElement("div");
  o.id = n.id, o.className = "wn-react-card", o.style.minWidth = "0", n.full && (o.style.gridColumn = "1 / -1"), n.id === "wn-condition-card" ? r.parentElement.append(o) : r.before(o), r.style.display = "none", r.setAttribute("data-wn-replaced", "1");
  const a = o.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = n.css + `
.wn-cc-root{height:100%;color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}
.wn-cc-root>*{height:100%;}`;
  const f = document.createElement("div");
  f.className = "wn-cc-root", a.append(u, f), fv.createRoot(f).render(n.render());
}
const ag = () => ek.forEach(tk);
new MutationObserver(ag).observe(document.documentElement, { childList: !0, subtree: !0 });
ag();
