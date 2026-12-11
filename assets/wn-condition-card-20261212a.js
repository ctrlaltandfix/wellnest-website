var ol = { exports: {} }, ui = {}, sl = { exports: {} }, de = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cf;
function jy() {
  if (Cf) return de;
  Cf = 1;
  var n = Symbol.for("react.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), v = Symbol.iterator;
  function x(_) {
    return _ === null || typeof _ != "object" ? null : (_ = v && _[v] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var C = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, R = {};
  function M(_, V, ue) {
    this.props = _, this.context = V, this.refs = R, this.updater = ue || C;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(_, V) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, _, V, "setState");
  }, M.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function D() {
  }
  D.prototype = M.prototype;
  function W(_, V, ue) {
    this.props = _, this.context = V, this.refs = R, this.updater = ue || C;
  }
  var F = W.prototype = new D();
  F.constructor = W, P(F, M.prototype), F.isPureReactComponent = !0;
  var I = Array.isArray, Z = Object.prototype.hasOwnProperty, ie = { current: null }, te = { key: !0, ref: !0, __self: !0, __source: !0 };
  function j(_, V, ue) {
    var fe, me = {}, ge = null, ke = null;
    if (V != null) for (fe in V.ref !== void 0 && (ke = V.ref), V.key !== void 0 && (ge = "" + V.key), V) Z.call(V, fe) && !te.hasOwnProperty(fe) && (me[fe] = V[fe]);
    var ve = arguments.length - 2;
    if (ve === 1) me.children = ue;
    else if (1 < ve) {
      for (var Pe = Array(ve), ct = 0; ct < ve; ct++) Pe[ct] = arguments[ct + 2];
      me.children = Pe;
    }
    if (_ && _.defaultProps) for (fe in ve = _.defaultProps, ve) me[fe] === void 0 && (me[fe] = ve[fe]);
    return { $$typeof: n, type: _, key: ge, ref: ke, props: me, _owner: ie.current };
  }
  function H(_, V) {
    return { $$typeof: n, type: _.type, key: V, ref: _.ref, props: _.props, _owner: _._owner };
  }
  function O(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === n;
  }
  function pe(_) {
    var V = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(ue) {
      return V[ue];
    });
  }
  var se = /\/+/g;
  function ce(_, V) {
    return typeof _ == "object" && _ !== null && _.key != null ? pe("" + _.key) : V.toString(36);
  }
  function ae(_, V, ue, fe, me) {
    var ge = typeof _;
    (ge === "undefined" || ge === "boolean") && (_ = null);
    var ke = !1;
    if (_ === null) ke = !0;
    else switch (ge) {
      case "string":
      case "number":
        ke = !0;
        break;
      case "object":
        switch (_.$$typeof) {
          case n:
          case r:
            ke = !0;
        }
    }
    if (ke) return ke = _, me = me(ke), _ = fe === "" ? "." + ce(ke, 0) : fe, I(me) ? (ue = "", _ != null && (ue = _.replace(se, "$&/") + "/"), ae(me, V, ue, "", function(ct) {
      return ct;
    })) : me != null && (O(me) && (me = H(me, ue + (!me.key || ke && ke.key === me.key ? "" : ("" + me.key).replace(se, "$&/") + "/") + _)), V.push(me)), 1;
    if (ke = 0, fe = fe === "" ? "." : fe + ":", I(_)) for (var ve = 0; ve < _.length; ve++) {
      ge = _[ve];
      var Pe = fe + ce(ge, ve);
      ke += ae(ge, V, ue, Pe, me);
    }
    else if (Pe = x(_), typeof Pe == "function") for (_ = Pe.call(_), ve = 0; !(ge = _.next()).done; ) ge = ge.value, Pe = fe + ce(ge, ve++), ke += ae(ge, V, ue, Pe, me);
    else if (ge === "object") throw V = String(_), Error("Objects are not valid as a React child (found: " + (V === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : V) + "). If you meant to render a collection of children, use an array instead.");
    return ke;
  }
  function De(_, V, ue) {
    if (_ == null) return _;
    var fe = [], me = 0;
    return ae(_, fe, "", "", function(ge) {
      return V.call(ue, ge, me++);
    }), fe;
  }
  function le(_) {
    if (_._status === -1) {
      var V = _._result;
      V = V(), V.then(function(ue) {
        (_._status === 0 || _._status === -1) && (_._status = 1, _._result = ue);
      }, function(ue) {
        (_._status === 0 || _._status === -1) && (_._status = 2, _._result = ue);
      }), _._status === -1 && (_._status = 0, _._result = V);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var be = { current: null }, B = { transition: null }, q = { ReactCurrentDispatcher: be, ReactCurrentBatchConfig: B, ReactCurrentOwner: ie };
  function K() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return de.Children = { map: De, forEach: function(_, V, ue) {
    De(_, function() {
      V.apply(this, arguments);
    }, ue);
  }, count: function(_) {
    var V = 0;
    return De(_, function() {
      V++;
    }), V;
  }, toArray: function(_) {
    return De(_, function(V) {
      return V;
    }) || [];
  }, only: function(_) {
    if (!O(_)) throw Error("React.Children.only expected to receive a single React element child.");
    return _;
  } }, de.Component = M, de.Fragment = o, de.Profiler = u, de.PureComponent = W, de.StrictMode = a, de.Suspense = m, de.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = q, de.act = K, de.cloneElement = function(_, V, ue) {
    if (_ == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + _ + ".");
    var fe = P({}, _.props), me = _.key, ge = _.ref, ke = _._owner;
    if (V != null) {
      if (V.ref !== void 0 && (ge = V.ref, ke = ie.current), V.key !== void 0 && (me = "" + V.key), _.type && _.type.defaultProps) var ve = _.type.defaultProps;
      for (Pe in V) Z.call(V, Pe) && !te.hasOwnProperty(Pe) && (fe[Pe] = V[Pe] === void 0 && ve !== void 0 ? ve[Pe] : V[Pe]);
    }
    var Pe = arguments.length - 2;
    if (Pe === 1) fe.children = ue;
    else if (1 < Pe) {
      ve = Array(Pe);
      for (var ct = 0; ct < Pe; ct++) ve[ct] = arguments[ct + 2];
      fe.children = ve;
    }
    return { $$typeof: n, type: _.type, key: me, ref: ge, props: fe, _owner: ke };
  }, de.createContext = function(_) {
    return _ = { $$typeof: d, _currentValue: _, _currentValue2: _, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, _.Provider = { $$typeof: f, _context: _ }, _.Consumer = _;
  }, de.createElement = j, de.createFactory = function(_) {
    var V = j.bind(null, _);
    return V.type = _, V;
  }, de.createRef = function() {
    return { current: null };
  }, de.forwardRef = function(_) {
    return { $$typeof: p, render: _ };
  }, de.isValidElement = O, de.lazy = function(_) {
    return { $$typeof: g, _payload: { _status: -1, _result: _ }, _init: le };
  }, de.memo = function(_, V) {
    return { $$typeof: y, type: _, compare: V === void 0 ? null : V };
  }, de.startTransition = function(_) {
    var V = B.transition;
    B.transition = {};
    try {
      _();
    } finally {
      B.transition = V;
    }
  }, de.unstable_act = K, de.useCallback = function(_, V) {
    return be.current.useCallback(_, V);
  }, de.useContext = function(_) {
    return be.current.useContext(_);
  }, de.useDebugValue = function() {
  }, de.useDeferredValue = function(_) {
    return be.current.useDeferredValue(_);
  }, de.useEffect = function(_, V) {
    return be.current.useEffect(_, V);
  }, de.useId = function() {
    return be.current.useId();
  }, de.useImperativeHandle = function(_, V, ue) {
    return be.current.useImperativeHandle(_, V, ue);
  }, de.useInsertionEffect = function(_, V) {
    return be.current.useInsertionEffect(_, V);
  }, de.useLayoutEffect = function(_, V) {
    return be.current.useLayoutEffect(_, V);
  }, de.useMemo = function(_, V) {
    return be.current.useMemo(_, V);
  }, de.useReducer = function(_, V, ue) {
    return be.current.useReducer(_, V, ue);
  }, de.useRef = function(_) {
    return be.current.useRef(_);
  }, de.useState = function(_) {
    return be.current.useState(_);
  }, de.useSyncExternalStore = function(_, V, ue) {
    return be.current.useSyncExternalStore(_, V, ue);
  }, de.useTransition = function() {
    return be.current.useTransition();
  }, de.version = "18.3.1", de;
}
var Tf;
function ql() {
  return Tf || (Tf = 1, sl.exports = jy()), sl.exports;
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
var Pf;
function Ny() {
  if (Pf) return ui;
  Pf = 1;
  var n = ql(), r = Symbol.for("react.element"), o = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, u = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function d(p, m, y) {
    var g, v = {}, x = null, C = null;
    y !== void 0 && (x = "" + y), m.key !== void 0 && (x = "" + m.key), m.ref !== void 0 && (C = m.ref);
    for (g in m) a.call(m, g) && !f.hasOwnProperty(g) && (v[g] = m[g]);
    if (p && p.defaultProps) for (g in m = p.defaultProps, m) v[g] === void 0 && (v[g] = m[g]);
    return { $$typeof: r, type: p, key: x, ref: C, props: v, _owner: u.current };
  }
  return ui.Fragment = o, ui.jsx = d, ui.jsxs = d, ui;
}
var Ef;
function zy() {
  return Ef || (Ef = 1, ol.exports = Ny()), ol.exports;
}
var A = zy(), No = {}, al = { exports: {} }, at = {}, ll = { exports: {} }, ul = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mf;
function Iy() {
  return Mf || (Mf = 1, (function(n) {
    function r(B, q) {
      var K = B.length;
      B.push(q);
      e: for (; 0 < K; ) {
        var _ = K - 1 >>> 1, V = B[_];
        if (0 < u(V, q)) B[_] = q, B[K] = V, K = _;
        else break e;
      }
    }
    function o(B) {
      return B.length === 0 ? null : B[0];
    }
    function a(B) {
      if (B.length === 0) return null;
      var q = B[0], K = B.pop();
      if (K !== q) {
        B[0] = K;
        e: for (var _ = 0, V = B.length, ue = V >>> 1; _ < ue; ) {
          var fe = 2 * (_ + 1) - 1, me = B[fe], ge = fe + 1, ke = B[ge];
          if (0 > u(me, K)) ge < V && 0 > u(ke, me) ? (B[_] = ke, B[ge] = K, _ = ge) : (B[_] = me, B[fe] = K, _ = fe);
          else if (ge < V && 0 > u(ke, K)) B[_] = ke, B[ge] = K, _ = ge;
          else break e;
        }
      }
      return q;
    }
    function u(B, q) {
      var K = B.sortIndex - q.sortIndex;
      return K !== 0 ? K : B.id - q.id;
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
    var m = [], y = [], g = 1, v = null, x = 3, C = !1, P = !1, R = !1, M = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, W = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function F(B) {
      for (var q = o(y); q !== null; ) {
        if (q.callback === null) a(y);
        else if (q.startTime <= B) a(y), q.sortIndex = q.expirationTime, r(m, q);
        else break;
        q = o(y);
      }
    }
    function I(B) {
      if (R = !1, F(B), !P) if (o(m) !== null) P = !0, le(Z);
      else {
        var q = o(y);
        q !== null && be(I, q.startTime - B);
      }
    }
    function Z(B, q) {
      P = !1, R && (R = !1, D(j), j = -1), C = !0;
      var K = x;
      try {
        for (F(q), v = o(m); v !== null && (!(v.expirationTime > q) || B && !pe()); ) {
          var _ = v.callback;
          if (typeof _ == "function") {
            v.callback = null, x = v.priorityLevel;
            var V = _(v.expirationTime <= q);
            q = n.unstable_now(), typeof V == "function" ? v.callback = V : v === o(m) && a(m), F(q);
          } else a(m);
          v = o(m);
        }
        if (v !== null) var ue = !0;
        else {
          var fe = o(y);
          fe !== null && be(I, fe.startTime - q), ue = !1;
        }
        return ue;
      } finally {
        v = null, x = K, C = !1;
      }
    }
    var ie = !1, te = null, j = -1, H = 5, O = -1;
    function pe() {
      return !(n.unstable_now() - O < H);
    }
    function se() {
      if (te !== null) {
        var B = n.unstable_now();
        O = B;
        var q = !0;
        try {
          q = te(!0, B);
        } finally {
          q ? ce() : (ie = !1, te = null);
        }
      } else ie = !1;
    }
    var ce;
    if (typeof W == "function") ce = function() {
      W(se);
    };
    else if (typeof MessageChannel < "u") {
      var ae = new MessageChannel(), De = ae.port2;
      ae.port1.onmessage = se, ce = function() {
        De.postMessage(null);
      };
    } else ce = function() {
      M(se, 0);
    };
    function le(B) {
      te = B, ie || (ie = !0, ce());
    }
    function be(B, q) {
      j = M(function() {
        B(n.unstable_now());
      }, q);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, n.unstable_continueExecution = function() {
      P || C || (P = !0, le(Z));
    }, n.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < B ? Math.floor(1e3 / B) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, n.unstable_getFirstCallbackNode = function() {
      return o(m);
    }, n.unstable_next = function(B) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = x;
      }
      var K = x;
      x = q;
      try {
        return B();
      } finally {
        x = K;
      }
    }, n.unstable_pauseExecution = function() {
    }, n.unstable_requestPaint = function() {
    }, n.unstable_runWithPriority = function(B, q) {
      switch (B) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          B = 3;
      }
      var K = x;
      x = B;
      try {
        return q();
      } finally {
        x = K;
      }
    }, n.unstable_scheduleCallback = function(B, q, K) {
      var _ = n.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? _ + K : _) : K = _, B) {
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
      return V = K + V, B = { id: g++, callback: q, priorityLevel: B, startTime: K, expirationTime: V, sortIndex: -1 }, K > _ ? (B.sortIndex = K, r(y, B), o(m) === null && B === o(y) && (R ? (D(j), j = -1) : R = !0, be(I, K - _))) : (B.sortIndex = V, r(m, B), P || C || (P = !0, le(Z))), B;
    }, n.unstable_shouldYield = pe, n.unstable_wrapCallback = function(B) {
      var q = x;
      return function() {
        var K = x;
        x = q;
        try {
          return B.apply(this, arguments);
        } finally {
          x = K;
        }
      };
    };
  })(ul)), ul;
}
var Rf;
function Oy() {
  return Rf || (Rf = 1, ll.exports = Iy()), ll.exports;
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
var Af;
function Fy() {
  if (Af) return at;
  Af = 1;
  var n = ql(), r = Oy();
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
  var p = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, g = {}, v = {};
  function x(e) {
    return m.call(v, e) ? !0 : m.call(g, e) ? !1 : y.test(e) ? v[e] = !0 : (g[e] = !0, !1);
  }
  function C(e, t, i, s) {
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
  function P(e, t, i, s) {
    if (t === null || typeof t > "u" || C(e, t, i, s)) return !0;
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
  function R(e, t, i, s, l, c, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = i, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = h;
  }
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    M[e] = new R(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    M[t] = new R(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    M[e] = new R(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    M[e] = new R(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    M[e] = new R(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    M[e] = new R(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    M[e] = new R(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    M[e] = new R(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    M[e] = new R(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var D = /[\-:]([a-z])/g;
  function W(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      W
    );
    M[t] = new R(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, W);
    M[t] = new R(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, W);
    M[t] = new R(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    M[e] = new R(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new R("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    M[e] = new R(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function F(e, t, i, s) {
    var l = M.hasOwnProperty(t) ? M[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (P(t, i, l, s) && (i = null), s || l === null ? x(t) && (i === null ? e.removeAttribute(t) : e.setAttribute(t, "" + i)) : l.mustUseProperty ? e[l.propertyName] = i === null ? l.type === 3 ? !1 : "" : i : (t = l.attributeName, s = l.attributeNamespace, i === null ? e.removeAttribute(t) : (l = l.type, i = l === 3 || l === 4 && i === !0 ? "" : "" + i, s ? e.setAttributeNS(s, t, i) : e.setAttribute(t, i))));
  }
  var I = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Z = Symbol.for("react.element"), ie = Symbol.for("react.portal"), te = Symbol.for("react.fragment"), j = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), O = Symbol.for("react.provider"), pe = Symbol.for("react.context"), se = Symbol.for("react.forward_ref"), ce = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), De = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), be = Symbol.for("react.offscreen"), B = Symbol.iterator;
  function q(e) {
    return e === null || typeof e != "object" ? null : (e = B && e[B] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var K = Object.assign, _;
  function V(e) {
    if (_ === void 0) try {
      throw Error();
    } catch (i) {
      var t = i.stack.trim().match(/\n( *(at )?)/);
      _ = t && t[1] || "";
    }
    return `
` + _ + e;
  }
  var ue = !1;
  function fe(e, t) {
    if (!e || ue) return "";
    ue = !0;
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
        } catch (E) {
          var s = E;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (E) {
          s = E;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (E) {
          s = E;
        }
        e();
      }
    } catch (E) {
      if (E && s && typeof E.stack == "string") {
        for (var l = E.stack.split(`
`), c = s.stack.split(`
`), h = l.length - 1, w = c.length - 1; 1 <= h && 0 <= w && l[h] !== c[w]; ) w--;
        for (; 1 <= h && 0 <= w; h--, w--) if (l[h] !== c[w]) {
          if (h !== 1 || w !== 1)
            do
              if (h--, w--, 0 > w || l[h] !== c[w]) {
                var S = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", e.displayName)), S;
              }
            while (1 <= h && 0 <= w);
          break;
        }
      }
    } finally {
      ue = !1, Error.prepareStackTrace = i;
    }
    return (e = e ? e.displayName || e.name : "") ? V(e) : "";
  }
  function me(e) {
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
        return e = fe(e.type, !1), e;
      case 11:
        return e = fe(e.type.render, !1), e;
      case 1:
        return e = fe(e.type, !0), e;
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
      case ie:
        return "Portal";
      case H:
        return "Profiler";
      case j:
        return "StrictMode";
      case ce:
        return "Suspense";
      case ae:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case pe:
        return (e.displayName || "Context") + ".Consumer";
      case O:
        return (e._context.displayName || "Context") + ".Provider";
      case se:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case De:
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
  function ke(e) {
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
        return t === j ? "StrictMode" : "Mode";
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
  function Pe(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ct(e) {
    var t = Pe(e) ? "checked" : "value", i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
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
  function Ci(e) {
    e._valueTracker || (e._valueTracker = ct(e));
  }
  function Ru(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), s = "";
    return e && (s = Pe(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== i ? (t.setValue(e), !0) : !1;
  }
  function Ti(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function fs(e, t) {
    var i = t.checked;
    return K({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: i ?? e._wrapperState.initialChecked });
  }
  function Au(e, t) {
    var i = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    i = ve(t.value != null ? t.value : i), e._wrapperState = { initialChecked: s, initialValue: i, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Du(e, t) {
    t = t.checked, t != null && F(e, "checked", t, !1);
  }
  function ps(e, t) {
    Du(e, t);
    var i = ve(t.value), s = t.type;
    if (i != null) s === "number" ? (i === 0 && e.value === "" || e.value != i) && (e.value = "" + i) : e.value !== "" + i && (e.value = "" + i);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? hs(e, t.type, i) : t.hasOwnProperty("defaultValue") && hs(e, t.type, ve(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Vu(e, t, i) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, i || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = e.name, i !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, i !== "" && (e.name = i);
  }
  function hs(e, t, i) {
    (t !== "number" || Ti(e.ownerDocument) !== e) && (i == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + i && (e.defaultValue = "" + i));
  }
  var br = Array.isArray;
  function Wn(e, t, i, s) {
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
  function ms(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return K({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Lu(e, t) {
    var i = t.value;
    if (i == null) {
      if (i = t.children, t = t.defaultValue, i != null) {
        if (t != null) throw Error(o(92));
        if (br(i)) {
          if (1 < i.length) throw Error(o(93));
          i = i[0];
        }
        t = i;
      }
      t == null && (t = ""), i = t;
    }
    e._wrapperState = { initialValue: ve(i) };
  }
  function ju(e, t) {
    var i = ve(t.value), s = ve(t.defaultValue);
    i != null && (i = "" + i, i !== e.value && (e.value = i), t.defaultValue == null && e.defaultValue !== i && (e.defaultValue = i)), s != null && (e.defaultValue = "" + s);
  }
  function Nu(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function zu(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function gs(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? zu(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Pi, Iu = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, i, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, i, s, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Pi = Pi || document.createElement("div"), Pi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Pi.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Cr(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Tr = {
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
  }, Om = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Tr).forEach(function(e) {
    Om.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Tr[t] = Tr[e];
    });
  });
  function Ou(e, t, i) {
    return t == null || typeof t == "boolean" || t === "" ? "" : i || typeof t != "number" || t === 0 || Tr.hasOwnProperty(e) && Tr[e] ? ("" + t).trim() : t + "px";
  }
  function Fu(e, t) {
    e = e.style;
    for (var i in t) if (t.hasOwnProperty(i)) {
      var s = i.indexOf("--") === 0, l = Ou(i, t[i], s);
      i === "float" && (i = "cssFloat"), s ? e.setProperty(i, l) : e[i] = l;
    }
  }
  var Fm = K({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ys(e, t) {
    if (t) {
      if (Fm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function vs(e, t) {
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
  function xs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ss = null, Hn = null, Kn = null;
  function Bu(e) {
    if (e = Yr(e)) {
      if (typeof Ss != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Xi(t), Ss(e.stateNode, e.type, t));
    }
  }
  function $u(e) {
    Hn ? Kn ? Kn.push(e) : Kn = [e] : Hn = e;
  }
  function Uu() {
    if (Hn) {
      var e = Hn, t = Kn;
      if (Kn = Hn = null, Bu(e), t) for (e = 0; e < t.length; e++) Bu(t[e]);
    }
  }
  function Wu(e, t) {
    return e(t);
  }
  function Hu() {
  }
  var ks = !1;
  function Ku(e, t, i) {
    if (ks) return e(t, i);
    ks = !0;
    try {
      return Wu(e, t, i);
    } finally {
      ks = !1, (Hn !== null || Kn !== null) && (Hu(), Uu());
    }
  }
  function Pr(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var s = Xi(i);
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
  var _s = !1;
  if (p) try {
    var Er = {};
    Object.defineProperty(Er, "passive", { get: function() {
      _s = !0;
    } }), window.addEventListener("test", Er, Er), window.removeEventListener("test", Er, Er);
  } catch {
    _s = !1;
  }
  function Bm(e, t, i, s, l, c, h, w, S) {
    var E = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(i, E);
    } catch (N) {
      this.onError(N);
    }
  }
  var Mr = !1, Ei = null, Mi = !1, bs = null, $m = { onError: function(e) {
    Mr = !0, Ei = e;
  } };
  function Um(e, t, i, s, l, c, h, w, S) {
    Mr = !1, Ei = null, Bm.apply($m, arguments);
  }
  function Wm(e, t, i, s, l, c, h, w, S) {
    if (Um.apply(this, arguments), Mr) {
      if (Mr) {
        var E = Ei;
        Mr = !1, Ei = null;
      } else throw Error(o(198));
      Mi || (Mi = !0, bs = E);
    }
  }
  function bn(e) {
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
  function Gu(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Yu(e) {
    if (bn(e) !== e) throw Error(o(188));
  }
  function Hm(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(o(188));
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
          if (c === i) return Yu(l), e;
          if (c === s) return Yu(l), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (i.return !== s.return) i = l, s = c;
      else {
        for (var h = !1, w = l.child; w; ) {
          if (w === i) {
            h = !0, i = l, s = c;
            break;
          }
          if (w === s) {
            h = !0, s = l, i = c;
            break;
          }
          w = w.sibling;
        }
        if (!h) {
          for (w = c.child; w; ) {
            if (w === i) {
              h = !0, i = c, s = l;
              break;
            }
            if (w === s) {
              h = !0, s = c, i = l;
              break;
            }
            w = w.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (i.alternate !== s) throw Error(o(190));
    }
    if (i.tag !== 3) throw Error(o(188));
    return i.stateNode.current === i ? e : t;
  }
  function Qu(e) {
    return e = Hm(e), e !== null ? Xu(e) : null;
  }
  function Xu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Xu(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Zu = r.unstable_scheduleCallback, qu = r.unstable_cancelCallback, Km = r.unstable_shouldYield, Gm = r.unstable_requestPaint, Le = r.unstable_now, Ym = r.unstable_getCurrentPriorityLevel, Cs = r.unstable_ImmediatePriority, Ju = r.unstable_UserBlockingPriority, Ri = r.unstable_NormalPriority, Qm = r.unstable_LowPriority, ec = r.unstable_IdlePriority, Ai = null, Vt = null;
  function Xm(e) {
    if (Vt && typeof Vt.onCommitFiberRoot == "function") try {
      Vt.onCommitFiberRoot(Ai, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var _t = Math.clz32 ? Math.clz32 : Jm, Zm = Math.log, qm = Math.LN2;
  function Jm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Zm(e) / qm | 0) | 0;
  }
  var Di = 64, Vi = 4194304;
  function Rr(e) {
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
  function Li(e, t) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var s = 0, l = e.suspendedLanes, c = e.pingedLanes, h = i & 268435455;
    if (h !== 0) {
      var w = h & ~l;
      w !== 0 ? s = Rr(w) : (c &= h, c !== 0 && (s = Rr(c)));
    } else h = i & ~l, h !== 0 ? s = Rr(h) : c !== 0 && (s = Rr(c));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= i & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) i = 31 - _t(t), l = 1 << i, s |= e[i], t &= ~l;
    return s;
  }
  function eg(e, t) {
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
  function tg(e, t) {
    for (var i = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var h = 31 - _t(c), w = 1 << h, S = l[h];
      S === -1 ? ((w & i) === 0 || (w & s) !== 0) && (l[h] = eg(w, t)) : S <= t && (e.expiredLanes |= w), c &= ~w;
    }
  }
  function Ts(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function tc() {
    var e = Di;
    return Di <<= 1, (Di & 4194240) === 0 && (Di = 64), e;
  }
  function Ps(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function Ar(e, t, i) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - _t(t), e[t] = i;
  }
  function ng(e, t) {
    var i = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < i; ) {
      var l = 31 - _t(i), c = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, i &= ~c;
    }
  }
  function Es(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var s = 31 - _t(i), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), i &= ~l;
    }
  }
  var we = 0;
  function nc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var rc, Ms, ic, oc, sc, Rs = !1, ji = [], qt = null, Jt = null, en = null, Dr = /* @__PURE__ */ new Map(), Vr = /* @__PURE__ */ new Map(), tn = [], rg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ac(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        qt = null;
        break;
      case "dragenter":
      case "dragleave":
        Jt = null;
        break;
      case "mouseover":
      case "mouseout":
        en = null;
        break;
      case "pointerover":
      case "pointerout":
        Dr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Vr.delete(t.pointerId);
    }
  }
  function Lr(e, t, i, s, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: i, eventSystemFlags: s, nativeEvent: c, targetContainers: [l] }, t !== null && (t = Yr(t), t !== null && Ms(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function ig(e, t, i, s, l) {
    switch (t) {
      case "focusin":
        return qt = Lr(qt, e, t, i, s, l), !0;
      case "dragenter":
        return Jt = Lr(Jt, e, t, i, s, l), !0;
      case "mouseover":
        return en = Lr(en, e, t, i, s, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return Dr.set(c, Lr(Dr.get(c) || null, e, t, i, s, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, Vr.set(c, Lr(Vr.get(c) || null, e, t, i, s, l)), !0;
    }
    return !1;
  }
  function lc(e) {
    var t = Cn(e.target);
    if (t !== null) {
      var i = bn(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = Gu(i), t !== null) {
            e.blockedOn = t, sc(e.priority, function() {
              ic(i);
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
  function Ni(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = Ds(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var s = new i.constructor(i.type, i);
        ws = s, i.target.dispatchEvent(s), ws = null;
      } else return t = Yr(i), t !== null && Ms(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function uc(e, t, i) {
    Ni(e) && i.delete(t);
  }
  function og() {
    Rs = !1, qt !== null && Ni(qt) && (qt = null), Jt !== null && Ni(Jt) && (Jt = null), en !== null && Ni(en) && (en = null), Dr.forEach(uc), Vr.forEach(uc);
  }
  function jr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Rs || (Rs = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, og)));
  }
  function Nr(e) {
    function t(l) {
      return jr(l, e);
    }
    if (0 < ji.length) {
      jr(ji[0], e);
      for (var i = 1; i < ji.length; i++) {
        var s = ji[i];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (qt !== null && jr(qt, e), Jt !== null && jr(Jt, e), en !== null && jr(en, e), Dr.forEach(t), Vr.forEach(t), i = 0; i < tn.length; i++) s = tn[i], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < tn.length && (i = tn[0], i.blockedOn === null); ) lc(i), i.blockedOn === null && tn.shift();
  }
  var Gn = I.ReactCurrentBatchConfig, zi = !0;
  function sg(e, t, i, s) {
    var l = we, c = Gn.transition;
    Gn.transition = null;
    try {
      we = 1, As(e, t, i, s);
    } finally {
      we = l, Gn.transition = c;
    }
  }
  function ag(e, t, i, s) {
    var l = we, c = Gn.transition;
    Gn.transition = null;
    try {
      we = 4, As(e, t, i, s);
    } finally {
      we = l, Gn.transition = c;
    }
  }
  function As(e, t, i, s) {
    if (zi) {
      var l = Ds(e, t, i, s);
      if (l === null) Qs(e, t, s, Ii, i), ac(e, s);
      else if (ig(l, e, t, i, s)) s.stopPropagation();
      else if (ac(e, s), t & 4 && -1 < rg.indexOf(e)) {
        for (; l !== null; ) {
          var c = Yr(l);
          if (c !== null && rc(c), c = Ds(e, t, i, s), c === null && Qs(e, t, s, Ii, i), c === l) break;
          l = c;
        }
        l !== null && s.stopPropagation();
      } else Qs(e, t, s, null, i);
    }
  }
  var Ii = null;
  function Ds(e, t, i, s) {
    if (Ii = null, e = xs(s), e = Cn(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (i = t.tag, i === 13) {
      if (e = Gu(t), e !== null) return e;
      e = null;
    } else if (i === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ii = e, null;
  }
  function cc(e) {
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
        switch (Ym()) {
          case Cs:
            return 1;
          case Ju:
            return 4;
          case Ri:
          case Qm:
            return 16;
          case ec:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var nn = null, Vs = null, Oi = null;
  function dc() {
    if (Oi) return Oi;
    var e, t = Vs, i = t.length, s, l = "value" in nn ? nn.value : nn.textContent, c = l.length;
    for (e = 0; e < i && t[e] === l[e]; e++) ;
    var h = i - e;
    for (s = 1; s <= h && t[i - s] === l[c - s]; s++) ;
    return Oi = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Fi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Bi() {
    return !0;
  }
  function fc() {
    return !1;
  }
  function dt(e) {
    function t(i, s, l, c, h) {
      this._reactName = i, this._targetInst = l, this.type = s, this.nativeEvent = c, this.target = h, this.currentTarget = null;
      for (var w in e) e.hasOwnProperty(w) && (i = e[w], this[w] = i ? i(c) : c[w]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Bi : fc, this.isPropagationStopped = fc, this;
    }
    return K(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var i = this.nativeEvent;
      i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = Bi);
    }, stopPropagation: function() {
      var i = this.nativeEvent;
      i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = Bi);
    }, persist: function() {
    }, isPersistent: Bi }), t;
  }
  var Yn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ls = dt(Yn), zr = K({}, Yn, { view: 0, detail: 0 }), lg = dt(zr), js, Ns, Ir, $i = K({}, zr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Is, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ir && (Ir && e.type === "mousemove" ? (js = e.screenX - Ir.screenX, Ns = e.screenY - Ir.screenY) : Ns = js = 0, Ir = e), js);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ns;
  } }), pc = dt($i), ug = K({}, $i, { dataTransfer: 0 }), cg = dt(ug), dg = K({}, zr, { relatedTarget: 0 }), zs = dt(dg), fg = K({}, Yn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), pg = dt(fg), hg = K({}, Yn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), mg = dt(hg), gg = K({}, Yn, { data: 0 }), hc = dt(gg), yg = {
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
  }, vg = {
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
  }, wg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function xg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = wg[e]) ? !!t[e] : !1;
  }
  function Is() {
    return xg;
  }
  var Sg = K({}, zr, { key: function(e) {
    if (e.key) {
      var t = yg[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Fi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vg[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Is, charCode: function(e) {
    return e.type === "keypress" ? Fi(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Fi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), kg = dt(Sg), _g = K({}, $i, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), mc = dt(_g), bg = K({}, zr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Is }), Cg = dt(bg), Tg = K({}, Yn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Pg = dt(Tg), Eg = K({}, $i, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Mg = dt(Eg), Rg = [9, 13, 27, 32], Os = p && "CompositionEvent" in window, Or = null;
  p && "documentMode" in document && (Or = document.documentMode);
  var Ag = p && "TextEvent" in window && !Or, gc = p && (!Os || Or && 8 < Or && 11 >= Or), yc = " ", vc = !1;
  function wc(e, t) {
    switch (e) {
      case "keyup":
        return Rg.indexOf(t.keyCode) !== -1;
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
  function xc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Qn = !1;
  function Dg(e, t) {
    switch (e) {
      case "compositionend":
        return xc(t);
      case "keypress":
        return t.which !== 32 ? null : (vc = !0, yc);
      case "textInput":
        return e = t.data, e === yc && vc ? null : e;
      default:
        return null;
    }
  }
  function Vg(e, t) {
    if (Qn) return e === "compositionend" || !Os && wc(e, t) ? (e = dc(), Oi = Vs = nn = null, Qn = !1, e) : null;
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
        return gc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Lg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Sc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Lg[e.type] : t === "textarea";
  }
  function kc(e, t, i, s) {
    $u(s), t = Gi(t, "onChange"), 0 < t.length && (i = new Ls("onChange", "change", null, i, s), e.push({ event: i, listeners: t }));
  }
  var Fr = null, Br = null;
  function jg(e) {
    Fc(e, 0);
  }
  function Ui(e) {
    var t = er(e);
    if (Ru(t)) return e;
  }
  function Ng(e, t) {
    if (e === "change") return t;
  }
  var _c = !1;
  if (p) {
    var Fs;
    if (p) {
      var Bs = "oninput" in document;
      if (!Bs) {
        var bc = document.createElement("div");
        bc.setAttribute("oninput", "return;"), Bs = typeof bc.oninput == "function";
      }
      Fs = Bs;
    } else Fs = !1;
    _c = Fs && (!document.documentMode || 9 < document.documentMode);
  }
  function Cc() {
    Fr && (Fr.detachEvent("onpropertychange", Tc), Br = Fr = null);
  }
  function Tc(e) {
    if (e.propertyName === "value" && Ui(Br)) {
      var t = [];
      kc(t, Br, e, xs(e)), Ku(jg, t);
    }
  }
  function zg(e, t, i) {
    e === "focusin" ? (Cc(), Fr = t, Br = i, Fr.attachEvent("onpropertychange", Tc)) : e === "focusout" && Cc();
  }
  function Ig(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ui(Br);
  }
  function Og(e, t) {
    if (e === "click") return Ui(t);
  }
  function Fg(e, t) {
    if (e === "input" || e === "change") return Ui(t);
  }
  function Bg(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : Bg;
  function $r(e, t) {
    if (bt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var i = Object.keys(e), s = Object.keys(t);
    if (i.length !== s.length) return !1;
    for (s = 0; s < i.length; s++) {
      var l = i[s];
      if (!m.call(t, l) || !bt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Pc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ec(e, t) {
    var i = Pc(e);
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
      i = Pc(i);
    }
  }
  function Mc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Rc() {
    for (var e = window, t = Ti(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = Ti(e.document);
    }
    return t;
  }
  function $s(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function $g(e) {
    var t = Rc(), i = e.focusedElem, s = e.selectionRange;
    if (t !== i && i && i.ownerDocument && Mc(i.ownerDocument.documentElement, i)) {
      if (s !== null && $s(i)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in i) i.selectionStart = t, i.selectionEnd = Math.min(e, i.value.length);
        else if (e = (t = i.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = i.textContent.length, c = Math.min(s.start, l);
          s = s.end === void 0 ? c : Math.min(s.end, l), !e.extend && c > s && (l = s, s = c, c = l), l = Ec(i, c);
          var h = Ec(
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
  var Ug = p && "documentMode" in document && 11 >= document.documentMode, Xn = null, Us = null, Ur = null, Ws = !1;
  function Ac(e, t, i) {
    var s = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Ws || Xn == null || Xn !== Ti(s) || (s = Xn, "selectionStart" in s && $s(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Ur && $r(Ur, s) || (Ur = s, s = Gi(Us, "onSelect"), 0 < s.length && (t = new Ls("onSelect", "select", null, t, i), e.push({ event: t, listeners: s }), t.target = Xn)));
  }
  function Wi(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var Zn = { animationend: Wi("Animation", "AnimationEnd"), animationiteration: Wi("Animation", "AnimationIteration"), animationstart: Wi("Animation", "AnimationStart"), transitionend: Wi("Transition", "TransitionEnd") }, Hs = {}, Dc = {};
  p && (Dc = document.createElement("div").style, "AnimationEvent" in window || (delete Zn.animationend.animation, delete Zn.animationiteration.animation, delete Zn.animationstart.animation), "TransitionEvent" in window || delete Zn.transitionend.transition);
  function Hi(e) {
    if (Hs[e]) return Hs[e];
    if (!Zn[e]) return e;
    var t = Zn[e], i;
    for (i in t) if (t.hasOwnProperty(i) && i in Dc) return Hs[e] = t[i];
    return e;
  }
  var Vc = Hi("animationend"), Lc = Hi("animationiteration"), jc = Hi("animationstart"), Nc = Hi("transitionend"), zc = /* @__PURE__ */ new Map(), Ic = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function rn(e, t) {
    zc.set(e, t), f(t, [e]);
  }
  for (var Ks = 0; Ks < Ic.length; Ks++) {
    var Gs = Ic[Ks], Wg = Gs.toLowerCase(), Hg = Gs[0].toUpperCase() + Gs.slice(1);
    rn(Wg, "on" + Hg);
  }
  rn(Vc, "onAnimationEnd"), rn(Lc, "onAnimationIteration"), rn(jc, "onAnimationStart"), rn("dblclick", "onDoubleClick"), rn("focusin", "onFocus"), rn("focusout", "onBlur"), rn(Nc, "onTransitionEnd"), d("onMouseEnter", ["mouseout", "mouseover"]), d("onMouseLeave", ["mouseout", "mouseover"]), d("onPointerEnter", ["pointerout", "pointerover"]), d("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Wr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Kg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Wr));
  function Oc(e, t, i) {
    var s = e.type || "unknown-event";
    e.currentTarget = i, Wm(s, t, void 0, e), e.currentTarget = null;
  }
  function Fc(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var s = e[i], l = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (t) for (var h = s.length - 1; 0 <= h; h--) {
          var w = s[h], S = w.instance, E = w.currentTarget;
          if (w = w.listener, S !== c && l.isPropagationStopped()) break e;
          Oc(l, w, E), c = S;
        }
        else for (h = 0; h < s.length; h++) {
          if (w = s[h], S = w.instance, E = w.currentTarget, w = w.listener, S !== c && l.isPropagationStopped()) break e;
          Oc(l, w, E), c = S;
        }
      }
    }
    if (Mi) throw e = bs, Mi = !1, bs = null, e;
  }
  function Ce(e, t) {
    var i = t[ta];
    i === void 0 && (i = t[ta] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    i.has(s) || (Bc(t, e, 2, !1), i.add(s));
  }
  function Ys(e, t, i) {
    var s = 0;
    t && (s |= 4), Bc(i, e, s, t);
  }
  var Ki = "_reactListening" + Math.random().toString(36).slice(2);
  function Hr(e) {
    if (!e[Ki]) {
      e[Ki] = !0, a.forEach(function(i) {
        i !== "selectionchange" && (Kg.has(i) || Ys(i, !1, e), Ys(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ki] || (t[Ki] = !0, Ys("selectionchange", !1, t));
    }
  }
  function Bc(e, t, i, s) {
    switch (cc(t)) {
      case 1:
        var l = sg;
        break;
      case 4:
        l = ag;
        break;
      default:
        l = As;
    }
    i = l.bind(null, t, i, e), l = void 0, !_s || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, i, { capture: !0, passive: l }) : e.addEventListener(t, i, !0) : l !== void 0 ? e.addEventListener(t, i, { passive: l }) : e.addEventListener(t, i, !1);
  }
  function Qs(e, t, i, s, l) {
    var c = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var h = s.tag;
      if (h === 3 || h === 4) {
        var w = s.stateNode.containerInfo;
        if (w === l || w.nodeType === 8 && w.parentNode === l) break;
        if (h === 4) for (h = s.return; h !== null; ) {
          var S = h.tag;
          if ((S === 3 || S === 4) && (S = h.stateNode.containerInfo, S === l || S.nodeType === 8 && S.parentNode === l)) return;
          h = h.return;
        }
        for (; w !== null; ) {
          if (h = Cn(w), h === null) return;
          if (S = h.tag, S === 5 || S === 6) {
            s = c = h;
            continue e;
          }
          w = w.parentNode;
        }
      }
      s = s.return;
    }
    Ku(function() {
      var E = c, N = xs(i), z = [];
      e: {
        var L = zc.get(e);
        if (L !== void 0) {
          var G = Ls, Q = e;
          switch (e) {
            case "keypress":
              if (Fi(i) === 0) break e;
            case "keydown":
            case "keyup":
              G = kg;
              break;
            case "focusin":
              Q = "focus", G = zs;
              break;
            case "focusout":
              Q = "blur", G = zs;
              break;
            case "beforeblur":
            case "afterblur":
              G = zs;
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
              G = pc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              G = cg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              G = Cg;
              break;
            case Vc:
            case Lc:
            case jc:
              G = pg;
              break;
            case Nc:
              G = Pg;
              break;
            case "scroll":
              G = lg;
              break;
            case "wheel":
              G = Mg;
              break;
            case "copy":
            case "cut":
            case "paste":
              G = mg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              G = mc;
          }
          var J = (t & 4) !== 0, je = !J && e === "scroll", b = J ? L !== null ? L + "Capture" : null : L;
          J = [];
          for (var k = E, T; k !== null; ) {
            T = k;
            var $ = T.stateNode;
            if (T.tag === 5 && $ !== null && (T = $, b !== null && ($ = Pr(k, b), $ != null && J.push(Kr(k, $, T)))), je) break;
            k = k.return;
          }
          0 < J.length && (L = new G(L, Q, null, i, N), z.push({ event: L, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (L = e === "mouseover" || e === "pointerover", G = e === "mouseout" || e === "pointerout", L && i !== ws && (Q = i.relatedTarget || i.fromElement) && (Cn(Q) || Q[$t])) break e;
          if ((G || L) && (L = N.window === N ? N : (L = N.ownerDocument) ? L.defaultView || L.parentWindow : window, G ? (Q = i.relatedTarget || i.toElement, G = E, Q = Q ? Cn(Q) : null, Q !== null && (je = bn(Q), Q !== je || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (G = null, Q = E), G !== Q)) {
            if (J = pc, $ = "onMouseLeave", b = "onMouseEnter", k = "mouse", (e === "pointerout" || e === "pointerover") && (J = mc, $ = "onPointerLeave", b = "onPointerEnter", k = "pointer"), je = G == null ? L : er(G), T = Q == null ? L : er(Q), L = new J($, k + "leave", G, i, N), L.target = je, L.relatedTarget = T, $ = null, Cn(N) === E && (J = new J(b, k + "enter", Q, i, N), J.target = T, J.relatedTarget = je, $ = J), je = $, G && Q) t: {
              for (J = G, b = Q, k = 0, T = J; T; T = qn(T)) k++;
              for (T = 0, $ = b; $; $ = qn($)) T++;
              for (; 0 < k - T; ) J = qn(J), k--;
              for (; 0 < T - k; ) b = qn(b), T--;
              for (; k--; ) {
                if (J === b || b !== null && J === b.alternate) break t;
                J = qn(J), b = qn(b);
              }
              J = null;
            }
            else J = null;
            G !== null && $c(z, L, G, J, !1), Q !== null && je !== null && $c(z, je, Q, J, !0);
          }
        }
        e: {
          if (L = E ? er(E) : window, G = L.nodeName && L.nodeName.toLowerCase(), G === "select" || G === "input" && L.type === "file") var ee = Ng;
          else if (Sc(L)) if (_c) ee = Fg;
          else {
            ee = Ig;
            var ne = zg;
          }
          else (G = L.nodeName) && G.toLowerCase() === "input" && (L.type === "checkbox" || L.type === "radio") && (ee = Og);
          if (ee && (ee = ee(e, E))) {
            kc(z, ee, i, N);
            break e;
          }
          ne && ne(e, L, E), e === "focusout" && (ne = L._wrapperState) && ne.controlled && L.type === "number" && hs(L, "number", L.value);
        }
        switch (ne = E ? er(E) : window, e) {
          case "focusin":
            (Sc(ne) || ne.contentEditable === "true") && (Xn = ne, Us = E, Ur = null);
            break;
          case "focusout":
            Ur = Us = Xn = null;
            break;
          case "mousedown":
            Ws = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ws = !1, Ac(z, i, N);
            break;
          case "selectionchange":
            if (Ug) break;
          case "keydown":
          case "keyup":
            Ac(z, i, N);
        }
        var re;
        if (Os) e: {
          switch (e) {
            case "compositionstart":
              var oe = "onCompositionStart";
              break e;
            case "compositionend":
              oe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              oe = "onCompositionUpdate";
              break e;
          }
          oe = void 0;
        }
        else Qn ? wc(e, i) && (oe = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (oe = "onCompositionStart");
        oe && (gc && i.locale !== "ko" && (Qn || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && Qn && (re = dc()) : (nn = N, Vs = "value" in nn ? nn.value : nn.textContent, Qn = !0)), ne = Gi(E, oe), 0 < ne.length && (oe = new hc(oe, e, null, i, N), z.push({ event: oe, listeners: ne }), re ? oe.data = re : (re = xc(i), re !== null && (oe.data = re)))), (re = Ag ? Dg(e, i) : Vg(e, i)) && (E = Gi(E, "onBeforeInput"), 0 < E.length && (N = new hc("onBeforeInput", "beforeinput", null, i, N), z.push({ event: N, listeners: E }), N.data = re));
      }
      Fc(z, t);
    });
  }
  function Kr(e, t, i) {
    return { instance: e, listener: t, currentTarget: i };
  }
  function Gi(e, t) {
    for (var i = t + "Capture", s = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = Pr(e, i), c != null && s.unshift(Kr(e, c, l)), c = Pr(e, t), c != null && s.push(Kr(e, c, l))), e = e.return;
    }
    return s;
  }
  function qn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function $c(e, t, i, s, l) {
    for (var c = t._reactName, h = []; i !== null && i !== s; ) {
      var w = i, S = w.alternate, E = w.stateNode;
      if (S !== null && S === s) break;
      w.tag === 5 && E !== null && (w = E, l ? (S = Pr(i, c), S != null && h.unshift(Kr(i, S, w))) : l || (S = Pr(i, c), S != null && h.push(Kr(i, S, w)))), i = i.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var Gg = /\r\n?/g, Yg = /\u0000|\uFFFD/g;
  function Uc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Gg, `
`).replace(Yg, "");
  }
  function Yi(e, t, i) {
    if (t = Uc(t), Uc(e) !== t && i) throw Error(o(425));
  }
  function Qi() {
  }
  var Xs = null, Zs = null;
  function qs(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Js = typeof setTimeout == "function" ? setTimeout : void 0, Qg = typeof clearTimeout == "function" ? clearTimeout : void 0, Wc = typeof Promise == "function" ? Promise : void 0, Xg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wc < "u" ? function(e) {
    return Wc.resolve(null).then(e).catch(Zg);
  } : Js;
  function Zg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ea(e, t) {
    var i = t, s = 0;
    do {
      var l = i.nextSibling;
      if (e.removeChild(i), l && l.nodeType === 8) if (i = l.data, i === "/$") {
        if (s === 0) {
          e.removeChild(l), Nr(t);
          return;
        }
        s--;
      } else i !== "$" && i !== "$?" && i !== "$!" || s++;
      i = l;
    } while (i);
    Nr(t);
  }
  function on(e) {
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
  function Hc(e) {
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
  var Jn = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + Jn, Gr = "__reactProps$" + Jn, $t = "__reactContainer$" + Jn, ta = "__reactEvents$" + Jn, qg = "__reactListeners$" + Jn, Jg = "__reactHandles$" + Jn;
  function Cn(e) {
    var t = e[Lt];
    if (t) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[$t] || i[Lt]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null) for (e = Hc(e); e !== null; ) {
          if (i = e[Lt]) return i;
          e = Hc(e);
        }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function Yr(e) {
    return e = e[Lt] || e[$t], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function er(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Xi(e) {
    return e[Gr] || null;
  }
  var na = [], tr = -1;
  function sn(e) {
    return { current: e };
  }
  function Te(e) {
    0 > tr || (e.current = na[tr], na[tr] = null, tr--);
  }
  function _e(e, t) {
    tr++, na[tr] = e.current, e.current = t;
  }
  var an = {}, Ye = sn(an), nt = sn(!1), Tn = an;
  function nr(e, t) {
    var i = e.type.contextTypes;
    if (!i) return an;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in i) l[c] = t[c];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function rt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Zi() {
    Te(nt), Te(Ye);
  }
  function Kc(e, t, i) {
    if (Ye.current !== an) throw Error(o(168));
    _e(Ye, t), _e(nt, i);
  }
  function Gc(e, t, i) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return i;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, ke(e) || "Unknown", l));
    return K({}, i, s);
  }
  function qi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || an, Tn = Ye.current, _e(Ye, e), _e(nt, nt.current), !0;
  }
  function Yc(e, t, i) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    i ? (e = Gc(e, t, Tn), s.__reactInternalMemoizedMergedChildContext = e, Te(nt), Te(Ye), _e(Ye, e)) : Te(nt), _e(nt, i);
  }
  var Ut = null, Ji = !1, ra = !1;
  function Qc(e) {
    Ut === null ? Ut = [e] : Ut.push(e);
  }
  function ey(e) {
    Ji = !0, Qc(e);
  }
  function ln() {
    if (!ra && Ut !== null) {
      ra = !0;
      var e = 0, t = we;
      try {
        var i = Ut;
        for (we = 1; e < i.length; e++) {
          var s = i[e];
          do
            s = s(!0);
          while (s !== null);
        }
        Ut = null, Ji = !1;
      } catch (l) {
        throw Ut !== null && (Ut = Ut.slice(e + 1)), Zu(Cs, ln), l;
      } finally {
        we = t, ra = !1;
      }
    }
    return null;
  }
  var rr = [], ir = 0, eo = null, to = 0, mt = [], gt = 0, Pn = null, Wt = 1, Ht = "";
  function En(e, t) {
    rr[ir++] = to, rr[ir++] = eo, eo = e, to = t;
  }
  function Xc(e, t, i) {
    mt[gt++] = Wt, mt[gt++] = Ht, mt[gt++] = Pn, Pn = e;
    var s = Wt;
    e = Ht;
    var l = 32 - _t(s) - 1;
    s &= ~(1 << l), i += 1;
    var c = 32 - _t(t) + l;
    if (30 < c) {
      var h = l - l % 5;
      c = (s & (1 << h) - 1).toString(32), s >>= h, l -= h, Wt = 1 << 32 - _t(t) + l | i << l | s, Ht = c + e;
    } else Wt = 1 << c | i << l | s, Ht = e;
  }
  function ia(e) {
    e.return !== null && (En(e, 1), Xc(e, 1, 0));
  }
  function oa(e) {
    for (; e === eo; ) eo = rr[--ir], rr[ir] = null, to = rr[--ir], rr[ir] = null;
    for (; e === Pn; ) Pn = mt[--gt], mt[gt] = null, Ht = mt[--gt], mt[gt] = null, Wt = mt[--gt], mt[gt] = null;
  }
  var ft = null, pt = null, Ee = !1, Ct = null;
  function Zc(e, t) {
    var i = xt(5, null, null, 0);
    i.elementType = "DELETED", i.stateNode = t, i.return = e, t = e.deletions, t === null ? (e.deletions = [i], e.flags |= 16) : t.push(i);
  }
  function qc(e, t) {
    switch (e.tag) {
      case 5:
        var i = e.type;
        return t = t.nodeType !== 1 || i.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ft = e, pt = on(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ft = e, pt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (i = Pn !== null ? { id: Wt, overflow: Ht } : null, e.memoizedState = { dehydrated: t, treeContext: i, retryLane: 1073741824 }, i = xt(18, null, null, 0), i.stateNode = t, i.return = e, e.child = i, ft = e, pt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function sa(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function aa(e) {
    if (Ee) {
      var t = pt;
      if (t) {
        var i = t;
        if (!qc(e, t)) {
          if (sa(e)) throw Error(o(418));
          t = on(i.nextSibling);
          var s = ft;
          t && qc(e, t) ? Zc(s, i) : (e.flags = e.flags & -4097 | 2, Ee = !1, ft = e);
        }
      } else {
        if (sa(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Ee = !1, ft = e;
      }
    }
  }
  function Jc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ft = e;
  }
  function no(e) {
    if (e !== ft) return !1;
    if (!Ee) return Jc(e), Ee = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !qs(e.type, e.memoizedProps)), t && (t = pt)) {
      if (sa(e)) throw ed(), Error(o(418));
      for (; t; ) Zc(e, t), t = on(t.nextSibling);
    }
    if (Jc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var i = e.data;
            if (i === "/$") {
              if (t === 0) {
                pt = on(e.nextSibling);
                break e;
              }
              t--;
            } else i !== "$" && i !== "$!" && i !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        pt = null;
      }
    } else pt = ft ? on(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ed() {
    for (var e = pt; e; ) e = on(e.nextSibling);
  }
  function or() {
    pt = ft = null, Ee = !1;
  }
  function la(e) {
    Ct === null ? Ct = [e] : Ct.push(e);
  }
  var ty = I.ReactCurrentBatchConfig;
  function Qr(e, t, i) {
    if (e = i.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (i._owner) {
        if (i = i._owner, i) {
          if (i.tag !== 1) throw Error(o(309));
          var s = i.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(h) {
          var w = l.refs;
          h === null ? delete w[c] : w[c] = h;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!i._owner) throw Error(o(290, e));
    }
    return e;
  }
  function ro(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function td(e) {
    var t = e._init;
    return t(e._payload);
  }
  function nd(e) {
    function t(b, k) {
      if (e) {
        var T = b.deletions;
        T === null ? (b.deletions = [k], b.flags |= 16) : T.push(k);
      }
    }
    function i(b, k) {
      if (!e) return null;
      for (; k !== null; ) t(b, k), k = k.sibling;
      return null;
    }
    function s(b, k) {
      for (b = /* @__PURE__ */ new Map(); k !== null; ) k.key !== null ? b.set(k.key, k) : b.set(k.index, k), k = k.sibling;
      return b;
    }
    function l(b, k) {
      return b = gn(b, k), b.index = 0, b.sibling = null, b;
    }
    function c(b, k, T) {
      return b.index = T, e ? (T = b.alternate, T !== null ? (T = T.index, T < k ? (b.flags |= 2, k) : T) : (b.flags |= 2, k)) : (b.flags |= 1048576, k);
    }
    function h(b) {
      return e && b.alternate === null && (b.flags |= 2), b;
    }
    function w(b, k, T, $) {
      return k === null || k.tag !== 6 ? (k = Ja(T, b.mode, $), k.return = b, k) : (k = l(k, T), k.return = b, k);
    }
    function S(b, k, T, $) {
      var ee = T.type;
      return ee === te ? N(b, k, T.props.children, $, T.key) : k !== null && (k.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === le && td(ee) === k.type) ? ($ = l(k, T.props), $.ref = Qr(b, k, T), $.return = b, $) : ($ = Eo(T.type, T.key, T.props, null, b.mode, $), $.ref = Qr(b, k, T), $.return = b, $);
    }
    function E(b, k, T, $) {
      return k === null || k.tag !== 4 || k.stateNode.containerInfo !== T.containerInfo || k.stateNode.implementation !== T.implementation ? (k = el(T, b.mode, $), k.return = b, k) : (k = l(k, T.children || []), k.return = b, k);
    }
    function N(b, k, T, $, ee) {
      return k === null || k.tag !== 7 ? (k = Nn(T, b.mode, $, ee), k.return = b, k) : (k = l(k, T), k.return = b, k);
    }
    function z(b, k, T) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return k = Ja("" + k, b.mode, T), k.return = b, k;
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Z:
            return T = Eo(k.type, k.key, k.props, null, b.mode, T), T.ref = Qr(b, null, k), T.return = b, T;
          case ie:
            return k = el(k, b.mode, T), k.return = b, k;
          case le:
            var $ = k._init;
            return z(b, $(k._payload), T);
        }
        if (br(k) || q(k)) return k = Nn(k, b.mode, T, null), k.return = b, k;
        ro(b, k);
      }
      return null;
    }
    function L(b, k, T, $) {
      var ee = k !== null ? k.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number") return ee !== null ? null : w(b, k, "" + T, $);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Z:
            return T.key === ee ? S(b, k, T, $) : null;
          case ie:
            return T.key === ee ? E(b, k, T, $) : null;
          case le:
            return ee = T._init, L(
              b,
              k,
              ee(T._payload),
              $
            );
        }
        if (br(T) || q(T)) return ee !== null ? null : N(b, k, T, $, null);
        ro(b, T);
      }
      return null;
    }
    function G(b, k, T, $, ee) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return b = b.get(T) || null, w(k, b, "" + $, ee);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Z:
            return b = b.get($.key === null ? T : $.key) || null, S(k, b, $, ee);
          case ie:
            return b = b.get($.key === null ? T : $.key) || null, E(k, b, $, ee);
          case le:
            var ne = $._init;
            return G(b, k, T, ne($._payload), ee);
        }
        if (br($) || q($)) return b = b.get(T) || null, N(k, b, $, ee, null);
        ro(k, $);
      }
      return null;
    }
    function Q(b, k, T, $) {
      for (var ee = null, ne = null, re = k, oe = k = 0, Ue = null; re !== null && oe < T.length; oe++) {
        re.index > oe ? (Ue = re, re = null) : Ue = re.sibling;
        var ye = L(b, re, T[oe], $);
        if (ye === null) {
          re === null && (re = Ue);
          break;
        }
        e && re && ye.alternate === null && t(b, re), k = c(ye, k, oe), ne === null ? ee = ye : ne.sibling = ye, ne = ye, re = Ue;
      }
      if (oe === T.length) return i(b, re), Ee && En(b, oe), ee;
      if (re === null) {
        for (; oe < T.length; oe++) re = z(b, T[oe], $), re !== null && (k = c(re, k, oe), ne === null ? ee = re : ne.sibling = re, ne = re);
        return Ee && En(b, oe), ee;
      }
      for (re = s(b, re); oe < T.length; oe++) Ue = G(re, b, oe, T[oe], $), Ue !== null && (e && Ue.alternate !== null && re.delete(Ue.key === null ? oe : Ue.key), k = c(Ue, k, oe), ne === null ? ee = Ue : ne.sibling = Ue, ne = Ue);
      return e && re.forEach(function(yn) {
        return t(b, yn);
      }), Ee && En(b, oe), ee;
    }
    function J(b, k, T, $) {
      var ee = q(T);
      if (typeof ee != "function") throw Error(o(150));
      if (T = ee.call(T), T == null) throw Error(o(151));
      for (var ne = ee = null, re = k, oe = k = 0, Ue = null, ye = T.next(); re !== null && !ye.done; oe++, ye = T.next()) {
        re.index > oe ? (Ue = re, re = null) : Ue = re.sibling;
        var yn = L(b, re, ye.value, $);
        if (yn === null) {
          re === null && (re = Ue);
          break;
        }
        e && re && yn.alternate === null && t(b, re), k = c(yn, k, oe), ne === null ? ee = yn : ne.sibling = yn, ne = yn, re = Ue;
      }
      if (ye.done) return i(
        b,
        re
      ), Ee && En(b, oe), ee;
      if (re === null) {
        for (; !ye.done; oe++, ye = T.next()) ye = z(b, ye.value, $), ye !== null && (k = c(ye, k, oe), ne === null ? ee = ye : ne.sibling = ye, ne = ye);
        return Ee && En(b, oe), ee;
      }
      for (re = s(b, re); !ye.done; oe++, ye = T.next()) ye = G(re, b, oe, ye.value, $), ye !== null && (e && ye.alternate !== null && re.delete(ye.key === null ? oe : ye.key), k = c(ye, k, oe), ne === null ? ee = ye : ne.sibling = ye, ne = ye);
      return e && re.forEach(function(Ly) {
        return t(b, Ly);
      }), Ee && En(b, oe), ee;
    }
    function je(b, k, T, $) {
      if (typeof T == "object" && T !== null && T.type === te && T.key === null && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Z:
            e: {
              for (var ee = T.key, ne = k; ne !== null; ) {
                if (ne.key === ee) {
                  if (ee = T.type, ee === te) {
                    if (ne.tag === 7) {
                      i(b, ne.sibling), k = l(ne, T.props.children), k.return = b, b = k;
                      break e;
                    }
                  } else if (ne.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === le && td(ee) === ne.type) {
                    i(b, ne.sibling), k = l(ne, T.props), k.ref = Qr(b, ne, T), k.return = b, b = k;
                    break e;
                  }
                  i(b, ne);
                  break;
                } else t(b, ne);
                ne = ne.sibling;
              }
              T.type === te ? (k = Nn(T.props.children, b.mode, $, T.key), k.return = b, b = k) : ($ = Eo(T.type, T.key, T.props, null, b.mode, $), $.ref = Qr(b, k, T), $.return = b, b = $);
            }
            return h(b);
          case ie:
            e: {
              for (ne = T.key; k !== null; ) {
                if (k.key === ne) if (k.tag === 4 && k.stateNode.containerInfo === T.containerInfo && k.stateNode.implementation === T.implementation) {
                  i(b, k.sibling), k = l(k, T.children || []), k.return = b, b = k;
                  break e;
                } else {
                  i(b, k);
                  break;
                }
                else t(b, k);
                k = k.sibling;
              }
              k = el(T, b.mode, $), k.return = b, b = k;
            }
            return h(b);
          case le:
            return ne = T._init, je(b, k, ne(T._payload), $);
        }
        if (br(T)) return Q(b, k, T, $);
        if (q(T)) return J(b, k, T, $);
        ro(b, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" ? (T = "" + T, k !== null && k.tag === 6 ? (i(b, k.sibling), k = l(k, T), k.return = b, b = k) : (i(b, k), k = Ja(T, b.mode, $), k.return = b, b = k), h(b)) : i(b, k);
    }
    return je;
  }
  var sr = nd(!0), rd = nd(!1), io = sn(null), oo = null, ar = null, ua = null;
  function ca() {
    ua = ar = oo = null;
  }
  function da(e) {
    var t = io.current;
    Te(io), e._currentValue = t;
  }
  function fa(e, t, i) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function lr(e, t) {
    oo = e, ua = ar = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (it = !0), e.firstContext = null);
  }
  function yt(e) {
    var t = e._currentValue;
    if (ua !== e) if (e = { context: e, memoizedValue: t, next: null }, ar === null) {
      if (oo === null) throw Error(o(308));
      ar = e, oo.dependencies = { lanes: 0, firstContext: e };
    } else ar = ar.next = e;
    return t;
  }
  var Mn = null;
  function pa(e) {
    Mn === null ? Mn = [e] : Mn.push(e);
  }
  function id(e, t, i, s) {
    var l = t.interleaved;
    return l === null ? (i.next = i, pa(t)) : (i.next = l.next, l.next = i), t.interleaved = i, Kt(e, s);
  }
  function Kt(e, t) {
    e.lanes |= t;
    var i = e.alternate;
    for (i !== null && (i.lanes |= t), i = e, e = e.return; e !== null; ) e.childLanes |= t, i = e.alternate, i !== null && (i.childLanes |= t), i = e, e = e.return;
    return i.tag === 3 ? i.stateNode : null;
  }
  var un = !1;
  function ha(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function od(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Gt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function cn(e, t, i) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (he & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Kt(e, i);
    }
    return l = s.interleaved, l === null ? (t.next = t, pa(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Kt(e, i);
  }
  function so(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, i |= s, t.lanes = i, Es(e, i);
    }
  }
  function sd(e, t) {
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
  function ao(e, t, i, s) {
    var l = e.updateQueue;
    un = !1;
    var c = l.firstBaseUpdate, h = l.lastBaseUpdate, w = l.shared.pending;
    if (w !== null) {
      l.shared.pending = null;
      var S = w, E = S.next;
      S.next = null, h === null ? c = E : h.next = E, h = S;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, w = N.lastBaseUpdate, w !== h && (w === null ? N.firstBaseUpdate = E : w.next = E, N.lastBaseUpdate = S));
    }
    if (c !== null) {
      var z = l.baseState;
      h = 0, N = E = S = null, w = c;
      do {
        var L = w.lane, G = w.eventTime;
        if ((s & L) === L) {
          N !== null && (N = N.next = {
            eventTime: G,
            lane: 0,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          });
          e: {
            var Q = e, J = w;
            switch (L = t, G = i, J.tag) {
              case 1:
                if (Q = J.payload, typeof Q == "function") {
                  z = Q.call(G, z, L);
                  break e;
                }
                z = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = J.payload, L = typeof Q == "function" ? Q.call(G, z, L) : Q, L == null) break e;
                z = K({}, z, L);
                break e;
              case 2:
                un = !0;
            }
          }
          w.callback !== null && w.lane !== 0 && (e.flags |= 64, L = l.effects, L === null ? l.effects = [w] : L.push(w));
        } else G = { eventTime: G, lane: L, tag: w.tag, payload: w.payload, callback: w.callback, next: null }, N === null ? (E = N = G, S = z) : N = N.next = G, h |= L;
        if (w = w.next, w === null) {
          if (w = l.shared.pending, w === null) break;
          L = w, w = L.next, L.next = null, l.lastBaseUpdate = L, l.shared.pending = null;
        }
      } while (!0);
      if (N === null && (S = z), l.baseState = S, l.firstBaseUpdate = E, l.lastBaseUpdate = N, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      Dn |= h, e.lanes = h, e.memoizedState = z;
    }
  }
  function ad(e, t, i) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = i, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Xr = {}, jt = sn(Xr), Zr = sn(Xr), qr = sn(Xr);
  function Rn(e) {
    if (e === Xr) throw Error(o(174));
    return e;
  }
  function ma(e, t) {
    switch (_e(qr, t), _e(Zr, e), _e(jt, Xr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : gs(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = gs(t, e);
    }
    Te(jt), _e(jt, t);
  }
  function ur() {
    Te(jt), Te(Zr), Te(qr);
  }
  function ld(e) {
    Rn(qr.current);
    var t = Rn(jt.current), i = gs(t, e.type);
    t !== i && (_e(Zr, e), _e(jt, i));
  }
  function ga(e) {
    Zr.current === e && (Te(jt), Te(Zr));
  }
  var Me = sn(0);
  function lo(e) {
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
  var ya = [];
  function va() {
    for (var e = 0; e < ya.length; e++) ya[e]._workInProgressVersionPrimary = null;
    ya.length = 0;
  }
  var uo = I.ReactCurrentDispatcher, wa = I.ReactCurrentBatchConfig, An = 0, Re = null, Ie = null, Be = null, co = !1, Jr = !1, ei = 0, ny = 0;
  function Qe() {
    throw Error(o(321));
  }
  function xa(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++) if (!bt(e[i], t[i])) return !1;
    return !0;
  }
  function Sa(e, t, i, s, l, c) {
    if (An = c, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, uo.current = e === null || e.memoizedState === null ? sy : ay, e = i(s, l), Jr) {
      c = 0;
      do {
        if (Jr = !1, ei = 0, 25 <= c) throw Error(o(301));
        c += 1, Be = Ie = null, t.updateQueue = null, uo.current = ly, e = i(s, l);
      } while (Jr);
    }
    if (uo.current = ho, t = Ie !== null && Ie.next !== null, An = 0, Be = Ie = Re = null, co = !1, t) throw Error(o(300));
    return e;
  }
  function ka() {
    var e = ei !== 0;
    return ei = 0, e;
  }
  function Nt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Be === null ? Re.memoizedState = Be = e : Be = Be.next = e, Be;
  }
  function vt() {
    if (Ie === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ie.next;
    var t = Be === null ? Re.memoizedState : Be.next;
    if (t !== null) Be = t, Ie = e;
    else {
      if (e === null) throw Error(o(310));
      Ie = e, e = { memoizedState: Ie.memoizedState, baseState: Ie.baseState, baseQueue: Ie.baseQueue, queue: Ie.queue, next: null }, Be === null ? Re.memoizedState = Be = e : Be = Be.next = e;
    }
    return Be;
  }
  function ti(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function _a(e) {
    var t = vt(), i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var s = Ie, l = s.baseQueue, c = i.pending;
    if (c !== null) {
      if (l !== null) {
        var h = l.next;
        l.next = c.next, c.next = h;
      }
      s.baseQueue = l = c, i.pending = null;
    }
    if (l !== null) {
      c = l.next, s = s.baseState;
      var w = h = null, S = null, E = c;
      do {
        var N = E.lane;
        if ((An & N) === N) S !== null && (S = S.next = { lane: 0, action: E.action, hasEagerState: E.hasEagerState, eagerState: E.eagerState, next: null }), s = E.hasEagerState ? E.eagerState : e(s, E.action);
        else {
          var z = {
            lane: N,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          };
          S === null ? (w = S = z, h = s) : S = S.next = z, Re.lanes |= N, Dn |= N;
        }
        E = E.next;
      } while (E !== null && E !== c);
      S === null ? h = s : S.next = w, bt(s, t.memoizedState) || (it = !0), t.memoizedState = s, t.baseState = h, t.baseQueue = S, i.lastRenderedState = s;
    }
    if (e = i.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, Re.lanes |= c, Dn |= c, l = l.next;
      while (l !== e);
    } else l === null && (i.lanes = 0);
    return [t.memoizedState, i.dispatch];
  }
  function ba(e) {
    var t = vt(), i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var s = i.dispatch, l = i.pending, c = t.memoizedState;
    if (l !== null) {
      i.pending = null;
      var h = l = l.next;
      do
        c = e(c, h.action), h = h.next;
      while (h !== l);
      bt(c, t.memoizedState) || (it = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), i.lastRenderedState = c;
    }
    return [c, s];
  }
  function ud() {
  }
  function cd(e, t) {
    var i = Re, s = vt(), l = t(), c = !bt(s.memoizedState, l);
    if (c && (s.memoizedState = l, it = !0), s = s.queue, Ca(pd.bind(null, i, s, e), [e]), s.getSnapshot !== t || c || Be !== null && Be.memoizedState.tag & 1) {
      if (i.flags |= 2048, ni(9, fd.bind(null, i, s, l, t), void 0, null), $e === null) throw Error(o(349));
      (An & 30) !== 0 || dd(i, t, l);
    }
    return l;
  }
  function dd(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function fd(e, t, i, s) {
    t.value = i, t.getSnapshot = s, hd(t) && md(e);
  }
  function pd(e, t, i) {
    return i(function() {
      hd(t) && md(e);
    });
  }
  function hd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !bt(e, i);
    } catch {
      return !0;
    }
  }
  function md(e) {
    var t = Kt(e, 1);
    t !== null && Mt(t, e, 1, -1);
  }
  function gd(e) {
    var t = Nt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ti, lastRenderedState: e }, t.queue = e, e = e.dispatch = oy.bind(null, Re, e), [t.memoizedState, e];
  }
  function ni(e, t, i, s) {
    return e = { tag: e, create: t, destroy: i, deps: s, next: null }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.lastEffect = e.next = e) : (i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (s = i.next, i.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function yd() {
    return vt().memoizedState;
  }
  function fo(e, t, i, s) {
    var l = Nt();
    Re.flags |= e, l.memoizedState = ni(1 | t, i, void 0, s === void 0 ? null : s);
  }
  function po(e, t, i, s) {
    var l = vt();
    s = s === void 0 ? null : s;
    var c = void 0;
    if (Ie !== null) {
      var h = Ie.memoizedState;
      if (c = h.destroy, s !== null && xa(s, h.deps)) {
        l.memoizedState = ni(t, i, c, s);
        return;
      }
    }
    Re.flags |= e, l.memoizedState = ni(1 | t, i, c, s);
  }
  function vd(e, t) {
    return fo(8390656, 8, e, t);
  }
  function Ca(e, t) {
    return po(2048, 8, e, t);
  }
  function wd(e, t) {
    return po(4, 2, e, t);
  }
  function xd(e, t) {
    return po(4, 4, e, t);
  }
  function Sd(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function kd(e, t, i) {
    return i = i != null ? i.concat([e]) : null, po(4, 4, Sd.bind(null, t, e), i);
  }
  function Ta() {
  }
  function _d(e, t) {
    var i = vt();
    t = t === void 0 ? null : t;
    var s = i.memoizedState;
    return s !== null && t !== null && xa(t, s[1]) ? s[0] : (i.memoizedState = [e, t], e);
  }
  function bd(e, t) {
    var i = vt();
    t = t === void 0 ? null : t;
    var s = i.memoizedState;
    return s !== null && t !== null && xa(t, s[1]) ? s[0] : (e = e(), i.memoizedState = [e, t], e);
  }
  function Cd(e, t, i) {
    return (An & 21) === 0 ? (e.baseState && (e.baseState = !1, it = !0), e.memoizedState = i) : (bt(i, t) || (i = tc(), Re.lanes |= i, Dn |= i, e.baseState = !0), t);
  }
  function ry(e, t) {
    var i = we;
    we = i !== 0 && 4 > i ? i : 4, e(!0);
    var s = wa.transition;
    wa.transition = {};
    try {
      e(!1), t();
    } finally {
      we = i, wa.transition = s;
    }
  }
  function Td() {
    return vt().memoizedState;
  }
  function iy(e, t, i) {
    var s = hn(e);
    if (i = { lane: s, action: i, hasEagerState: !1, eagerState: null, next: null }, Pd(e)) Ed(t, i);
    else if (i = id(e, t, i, s), i !== null) {
      var l = Je();
      Mt(i, e, s, l), Md(i, t, s);
    }
  }
  function oy(e, t, i) {
    var s = hn(e), l = { lane: s, action: i, hasEagerState: !1, eagerState: null, next: null };
    if (Pd(e)) Ed(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var h = t.lastRenderedState, w = c(h, i);
        if (l.hasEagerState = !0, l.eagerState = w, bt(w, h)) {
          var S = t.interleaved;
          S === null ? (l.next = l, pa(t)) : (l.next = S.next, S.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      i = id(e, t, l, s), i !== null && (l = Je(), Mt(i, e, s, l), Md(i, t, s));
    }
  }
  function Pd(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function Ed(e, t) {
    Jr = co = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function Md(e, t, i) {
    if ((i & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, i |= s, t.lanes = i, Es(e, i);
    }
  }
  var ho = { readContext: yt, useCallback: Qe, useContext: Qe, useEffect: Qe, useImperativeHandle: Qe, useInsertionEffect: Qe, useLayoutEffect: Qe, useMemo: Qe, useReducer: Qe, useRef: Qe, useState: Qe, useDebugValue: Qe, useDeferredValue: Qe, useTransition: Qe, useMutableSource: Qe, useSyncExternalStore: Qe, useId: Qe, unstable_isNewReconciler: !1 }, sy = { readContext: yt, useCallback: function(e, t) {
    return Nt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: yt, useEffect: vd, useImperativeHandle: function(e, t, i) {
    return i = i != null ? i.concat([e]) : null, fo(
      4194308,
      4,
      Sd.bind(null, t, e),
      i
    );
  }, useLayoutEffect: function(e, t) {
    return fo(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return fo(4, 2, e, t);
  }, useMemo: function(e, t) {
    var i = Nt();
    return t = t === void 0 ? null : t, e = e(), i.memoizedState = [e, t], e;
  }, useReducer: function(e, t, i) {
    var s = Nt();
    return t = i !== void 0 ? i(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = iy.bind(null, Re, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = Nt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: gd, useDebugValue: Ta, useDeferredValue: function(e) {
    return Nt().memoizedState = e;
  }, useTransition: function() {
    var e = gd(!1), t = e[0];
    return e = ry.bind(null, e[1]), Nt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, i) {
    var s = Re, l = Nt();
    if (Ee) {
      if (i === void 0) throw Error(o(407));
      i = i();
    } else {
      if (i = t(), $e === null) throw Error(o(349));
      (An & 30) !== 0 || dd(s, t, i);
    }
    l.memoizedState = i;
    var c = { value: i, getSnapshot: t };
    return l.queue = c, vd(pd.bind(
      null,
      s,
      c,
      e
    ), [e]), s.flags |= 2048, ni(9, fd.bind(null, s, c, i, t), void 0, null), i;
  }, useId: function() {
    var e = Nt(), t = $e.identifierPrefix;
    if (Ee) {
      var i = Ht, s = Wt;
      i = (s & ~(1 << 32 - _t(s) - 1)).toString(32) + i, t = ":" + t + "R" + i, i = ei++, 0 < i && (t += "H" + i.toString(32)), t += ":";
    } else i = ny++, t = ":" + t + "r" + i.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, ay = {
    readContext: yt,
    useCallback: _d,
    useContext: yt,
    useEffect: Ca,
    useImperativeHandle: kd,
    useInsertionEffect: wd,
    useLayoutEffect: xd,
    useMemo: bd,
    useReducer: _a,
    useRef: yd,
    useState: function() {
      return _a(ti);
    },
    useDebugValue: Ta,
    useDeferredValue: function(e) {
      var t = vt();
      return Cd(t, Ie.memoizedState, e);
    },
    useTransition: function() {
      var e = _a(ti)[0], t = vt().memoizedState;
      return [e, t];
    },
    useMutableSource: ud,
    useSyncExternalStore: cd,
    useId: Td,
    unstable_isNewReconciler: !1
  }, ly = { readContext: yt, useCallback: _d, useContext: yt, useEffect: Ca, useImperativeHandle: kd, useInsertionEffect: wd, useLayoutEffect: xd, useMemo: bd, useReducer: ba, useRef: yd, useState: function() {
    return ba(ti);
  }, useDebugValue: Ta, useDeferredValue: function(e) {
    var t = vt();
    return Ie === null ? t.memoizedState = e : Cd(t, Ie.memoizedState, e);
  }, useTransition: function() {
    var e = ba(ti)[0], t = vt().memoizedState;
    return [e, t];
  }, useMutableSource: ud, useSyncExternalStore: cd, useId: Td, unstable_isNewReconciler: !1 };
  function Tt(e, t) {
    if (e && e.defaultProps) {
      t = K({}, t), e = e.defaultProps;
      for (var i in e) t[i] === void 0 && (t[i] = e[i]);
      return t;
    }
    return t;
  }
  function Pa(e, t, i, s) {
    t = e.memoizedState, i = i(s, t), i = i == null ? t : K({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var mo = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, i) {
    e = e._reactInternals;
    var s = Je(), l = hn(e), c = Gt(s, l);
    c.payload = t, i != null && (c.callback = i), t = cn(e, c, l), t !== null && (Mt(t, e, l, s), so(t, e, l));
  }, enqueueReplaceState: function(e, t, i) {
    e = e._reactInternals;
    var s = Je(), l = hn(e), c = Gt(s, l);
    c.tag = 1, c.payload = t, i != null && (c.callback = i), t = cn(e, c, l), t !== null && (Mt(t, e, l, s), so(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var i = Je(), s = hn(e), l = Gt(i, s);
    l.tag = 2, t != null && (l.callback = t), t = cn(e, l, s), t !== null && (Mt(t, e, s, i), so(t, e, s));
  } };
  function Rd(e, t, i, s, l, c, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, h) : t.prototype && t.prototype.isPureReactComponent ? !$r(i, s) || !$r(l, c) : !0;
  }
  function Ad(e, t, i) {
    var s = !1, l = an, c = t.contextType;
    return typeof c == "object" && c !== null ? c = yt(c) : (l = rt(t) ? Tn : Ye.current, s = t.contextTypes, c = (s = s != null) ? nr(e, l) : an), t = new t(i, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = mo, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Dd(e, t, i, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, s), t.state !== e && mo.enqueueReplaceState(t, t.state, null);
  }
  function Ea(e, t, i, s) {
    var l = e.stateNode;
    l.props = i, l.state = e.memoizedState, l.refs = {}, ha(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = yt(c) : (c = rt(t) ? Tn : Ye.current, l.context = nr(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Pa(e, t, c, i), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && mo.enqueueReplaceState(l, l.state, null), ao(e, i, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function cr(e, t) {
    try {
      var i = "", s = t;
      do
        i += me(s), s = s.return;
      while (s);
      var l = i;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ma(e, t, i) {
    return { value: e, source: null, stack: i ?? null, digest: t ?? null };
  }
  function Ra(e, t) {
    try {
      console.error(t.value);
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  var uy = typeof WeakMap == "function" ? WeakMap : Map;
  function Vd(e, t, i) {
    i = Gt(-1, i), i.tag = 3, i.payload = { element: null };
    var s = t.value;
    return i.callback = function() {
      ko || (ko = !0, Ha = s), Ra(e, t);
    }, i;
  }
  function Ld(e, t, i) {
    i = Gt(-1, i), i.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      i.payload = function() {
        return s(l);
      }, i.callback = function() {
        Ra(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (i.callback = function() {
      Ra(e, t), typeof s != "function" && (fn === null ? fn = /* @__PURE__ */ new Set([this]) : fn.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), i;
  }
  function jd(e, t, i) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new uy();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(i) || (l.add(i), e = _y.bind(null, e, t, i), t.then(e, e));
  }
  function Nd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function zd(e, t, i, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, i.flags |= 131072, i.flags &= -52805, i.tag === 1 && (i.alternate === null ? i.tag = 17 : (t = Gt(-1, 1), t.tag = 2, cn(i, t, 1))), i.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var cy = I.ReactCurrentOwner, it = !1;
  function qe(e, t, i, s) {
    t.child = e === null ? rd(t, null, i, s) : sr(t, e.child, i, s);
  }
  function Id(e, t, i, s, l) {
    i = i.render;
    var c = t.ref;
    return lr(t, l), s = Sa(e, t, i, s, c, l), i = ka(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Yt(e, t, l)) : (Ee && i && ia(t), t.flags |= 1, qe(e, t, s, l), t.child);
  }
  function Od(e, t, i, s, l) {
    if (e === null) {
      var c = i.type;
      return typeof c == "function" && !qa(c) && c.defaultProps === void 0 && i.compare === null && i.defaultProps === void 0 ? (t.tag = 15, t.type = c, Fd(e, t, c, s, l)) : (e = Eo(i.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var h = c.memoizedProps;
      if (i = i.compare, i = i !== null ? i : $r, i(h, s) && e.ref === t.ref) return Yt(e, t, l);
    }
    return t.flags |= 1, e = gn(c, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Fd(e, t, i, s, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if ($r(c, s) && e.ref === t.ref) if (it = !1, t.pendingProps = s = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (it = !0);
      else return t.lanes = e.lanes, Yt(e, t, l);
    }
    return Aa(e, t, i, s, l);
  }
  function Bd(e, t, i) {
    var s = t.pendingProps, l = s.children, c = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(fr, ht), ht |= i;
    else {
      if ((i & 1073741824) === 0) return e = c !== null ? c.baseLanes | i : i, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(fr, ht), ht |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = c !== null ? c.baseLanes : i, _e(fr, ht), ht |= s;
    }
    else c !== null ? (s = c.baseLanes | i, t.memoizedState = null) : s = i, _e(fr, ht), ht |= s;
    return qe(e, t, l, i), t.child;
  }
  function $d(e, t) {
    var i = t.ref;
    (e === null && i !== null || e !== null && e.ref !== i) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Aa(e, t, i, s, l) {
    var c = rt(i) ? Tn : Ye.current;
    return c = nr(t, c), lr(t, l), i = Sa(e, t, i, s, c, l), s = ka(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Yt(e, t, l)) : (Ee && s && ia(t), t.flags |= 1, qe(e, t, i, l), t.child);
  }
  function Ud(e, t, i, s, l) {
    if (rt(i)) {
      var c = !0;
      qi(t);
    } else c = !1;
    if (lr(t, l), t.stateNode === null) yo(e, t), Ad(t, i, s), Ea(t, i, s, l), s = !0;
    else if (e === null) {
      var h = t.stateNode, w = t.memoizedProps;
      h.props = w;
      var S = h.context, E = i.contextType;
      typeof E == "object" && E !== null ? E = yt(E) : (E = rt(i) ? Tn : Ye.current, E = nr(t, E));
      var N = i.getDerivedStateFromProps, z = typeof N == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      z || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (w !== s || S !== E) && Dd(t, h, s, E), un = !1;
      var L = t.memoizedState;
      h.state = L, ao(t, s, h, l), S = t.memoizedState, w !== s || L !== S || nt.current || un ? (typeof N == "function" && (Pa(t, i, N, s), S = t.memoizedState), (w = un || Rd(t, i, w, s, L, S, E)) ? (z || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = S), h.props = s, h.state = S, h.context = E, s = w) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      h = t.stateNode, od(e, t), w = t.memoizedProps, E = t.type === t.elementType ? w : Tt(t.type, w), h.props = E, z = t.pendingProps, L = h.context, S = i.contextType, typeof S == "object" && S !== null ? S = yt(S) : (S = rt(i) ? Tn : Ye.current, S = nr(t, S));
      var G = i.getDerivedStateFromProps;
      (N = typeof G == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (w !== z || L !== S) && Dd(t, h, s, S), un = !1, L = t.memoizedState, h.state = L, ao(t, s, h, l);
      var Q = t.memoizedState;
      w !== z || L !== Q || nt.current || un ? (typeof G == "function" && (Pa(t, i, G, s), Q = t.memoizedState), (E = un || Rd(t, i, E, s, L, Q, S) || !1) ? (N || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(s, Q, S), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(s, Q, S)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || w === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Q), h.props = s, h.state = Q, h.context = S, s = E) : (typeof h.componentDidUpdate != "function" || w === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Da(e, t, i, s, c, l);
  }
  function Da(e, t, i, s, l, c) {
    $d(e, t);
    var h = (t.flags & 128) !== 0;
    if (!s && !h) return l && Yc(t, i, !1), Yt(e, t, c);
    s = t.stateNode, cy.current = t;
    var w = h && typeof i.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && h ? (t.child = sr(t, e.child, null, c), t.child = sr(t, null, w, c)) : qe(e, t, w, c), t.memoizedState = s.state, l && Yc(t, i, !0), t.child;
  }
  function Wd(e) {
    var t = e.stateNode;
    t.pendingContext ? Kc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Kc(e, t.context, !1), ma(e, t.containerInfo);
  }
  function Hd(e, t, i, s, l) {
    return or(), la(l), t.flags |= 256, qe(e, t, i, s), t.child;
  }
  var Va = { dehydrated: null, treeContext: null, retryLane: 0 };
  function La(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Kd(e, t, i) {
    var s = t.pendingProps, l = Me.current, c = !1, h = (t.flags & 128) !== 0, w;
    if ((w = h) || (w = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), w ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), _e(Me, l & 1), e === null)
      return aa(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = s.children, e = s.fallback, c ? (s = t.mode, c = t.child, h = { mode: "hidden", children: h }, (s & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = h) : c = Mo(h, s, 0, null), e = Nn(e, s, i, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = La(i), t.memoizedState = Va, e) : ja(t, h));
    if (l = e.memoizedState, l !== null && (w = l.dehydrated, w !== null)) return dy(e, t, h, s, w, l, i);
    if (c) {
      c = s.fallback, h = t.mode, l = e.child, w = l.sibling;
      var S = { mode: "hidden", children: s.children };
      return (h & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = S, t.deletions = null) : (s = gn(l, S), s.subtreeFlags = l.subtreeFlags & 14680064), w !== null ? c = gn(w, c) : (c = Nn(c, h, i, null), c.flags |= 2), c.return = t, s.return = t, s.sibling = c, t.child = s, s = c, c = t.child, h = e.child.memoizedState, h = h === null ? La(i) : { baseLanes: h.baseLanes | i, cachePool: null, transitions: h.transitions }, c.memoizedState = h, c.childLanes = e.childLanes & ~i, t.memoizedState = Va, s;
    }
    return c = e.child, e = c.sibling, s = gn(c, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = i), s.return = t, s.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function ja(e, t) {
    return t = Mo({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function go(e, t, i, s) {
    return s !== null && la(s), sr(t, e.child, null, i), e = ja(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function dy(e, t, i, s, l, c, h) {
    if (i)
      return t.flags & 256 ? (t.flags &= -257, s = Ma(Error(o(422))), go(e, t, h, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = s.fallback, l = t.mode, s = Mo({ mode: "visible", children: s.children }, l, 0, null), c = Nn(c, l, h, null), c.flags |= 2, s.return = t, c.return = t, s.sibling = c, t.child = s, (t.mode & 1) !== 0 && sr(t, e.child, null, h), t.child.memoizedState = La(h), t.memoizedState = Va, c);
    if ((t.mode & 1) === 0) return go(e, t, h, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var w = s.dgst;
      return s = w, c = Error(o(419)), s = Ma(c, s, void 0), go(e, t, h, s);
    }
    if (w = (h & e.childLanes) !== 0, it || w) {
      if (s = $e, s !== null) {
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
        l = (l & (s.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, Kt(e, l), Mt(s, e, l, -1));
      }
      return Za(), s = Ma(Error(o(421))), go(e, t, h, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = by.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, pt = on(l.nextSibling), ft = t, Ee = !0, Ct = null, e !== null && (mt[gt++] = Wt, mt[gt++] = Ht, mt[gt++] = Pn, Wt = e.id, Ht = e.overflow, Pn = t), t = ja(t, s.children), t.flags |= 4096, t);
  }
  function Gd(e, t, i) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), fa(e.return, t, i);
  }
  function Na(e, t, i, s, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: i, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = s, c.tail = i, c.tailMode = l);
  }
  function Yd(e, t, i) {
    var s = t.pendingProps, l = s.revealOrder, c = s.tail;
    if (qe(e, t, s.children, i), s = Me.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Gd(e, i, t);
        else if (e.tag === 19) Gd(e, i, t);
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
    if (_e(Me, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (i = t.child, l = null; i !== null; ) e = i.alternate, e !== null && lo(e) === null && (l = i), i = i.sibling;
        i = l, i === null ? (l = t.child, t.child = null) : (l = i.sibling, i.sibling = null), Na(t, !1, l, i, c);
        break;
      case "backwards":
        for (i = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && lo(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = i, i = l, l = e;
        }
        Na(t, !0, i, null, c);
        break;
      case "together":
        Na(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function yo(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Yt(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), Dn |= t.lanes, (i & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, i = gn(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; ) e = e.sibling, i = i.sibling = gn(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function fy(e, t, i) {
    switch (t.tag) {
      case 3:
        Wd(t), or();
        break;
      case 5:
        ld(t);
        break;
      case 1:
        rt(t.type) && qi(t);
        break;
      case 4:
        ma(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        _e(io, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (_e(Me, Me.current & 1), t.flags |= 128, null) : (i & t.child.childLanes) !== 0 ? Kd(e, t, i) : (_e(Me, Me.current & 1), e = Yt(e, t, i), e !== null ? e.sibling : null);
        _e(Me, Me.current & 1);
        break;
      case 19:
        if (s = (i & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return Yd(e, t, i);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), _e(Me, Me.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Bd(e, t, i);
    }
    return Yt(e, t, i);
  }
  var Qd, za, Xd, Zd;
  Qd = function(e, t) {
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
  }, za = function() {
  }, Xd = function(e, t, i, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, Rn(jt.current);
      var c = null;
      switch (i) {
        case "input":
          l = fs(e, l), s = fs(e, s), c = [];
          break;
        case "select":
          l = K({}, l, { value: void 0 }), s = K({}, s, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = ms(e, l), s = ms(e, s), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Qi);
      }
      ys(i, s);
      var h;
      i = null;
      for (E in l) if (!s.hasOwnProperty(E) && l.hasOwnProperty(E) && l[E] != null) if (E === "style") {
        var w = l[E];
        for (h in w) w.hasOwnProperty(h) && (i || (i = {}), i[h] = "");
      } else E !== "dangerouslySetInnerHTML" && E !== "children" && E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && E !== "autoFocus" && (u.hasOwnProperty(E) ? c || (c = []) : (c = c || []).push(E, null));
      for (E in s) {
        var S = s[E];
        if (w = l != null ? l[E] : void 0, s.hasOwnProperty(E) && S !== w && (S != null || w != null)) if (E === "style") if (w) {
          for (h in w) !w.hasOwnProperty(h) || S && S.hasOwnProperty(h) || (i || (i = {}), i[h] = "");
          for (h in S) S.hasOwnProperty(h) && w[h] !== S[h] && (i || (i = {}), i[h] = S[h]);
        } else i || (c || (c = []), c.push(
          E,
          i
        )), i = S;
        else E === "dangerouslySetInnerHTML" ? (S = S ? S.__html : void 0, w = w ? w.__html : void 0, S != null && w !== S && (c = c || []).push(E, S)) : E === "children" ? typeof S != "string" && typeof S != "number" || (c = c || []).push(E, "" + S) : E !== "suppressContentEditableWarning" && E !== "suppressHydrationWarning" && (u.hasOwnProperty(E) ? (S != null && E === "onScroll" && Ce("scroll", e), c || w === S || (c = [])) : (c = c || []).push(E, S));
      }
      i && (c = c || []).push("style", i);
      var E = c;
      (t.updateQueue = E) && (t.flags |= 4);
    }
  }, Zd = function(e, t, i, s) {
    i !== s && (t.flags |= 4);
  };
  function ri(e, t) {
    if (!Ee) switch (e.tailMode) {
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
  function Xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, s = 0;
    if (t) for (var l = e.child; l !== null; ) i |= l.lanes | l.childLanes, s |= l.subtreeFlags & 14680064, s |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) i |= l.lanes | l.childLanes, s |= l.subtreeFlags, s |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= s, e.childLanes = i, t;
  }
  function py(e, t, i) {
    var s = t.pendingProps;
    switch (oa(t), t.tag) {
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
        return rt(t.type) && Zi(), Xe(t), null;
      case 3:
        return s = t.stateNode, ur(), Te(nt), Te(Ye), va(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (no(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ct !== null && (Ya(Ct), Ct = null))), za(e, t), Xe(t), null;
      case 5:
        ga(t);
        var l = Rn(qr.current);
        if (i = t.type, e !== null && t.stateNode != null) Xd(e, t, i, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Xe(t), null;
          }
          if (e = Rn(jt.current), no(t)) {
            s = t.stateNode, i = t.type;
            var c = t.memoizedProps;
            switch (s[Lt] = t, s[Gr] = c, e = (t.mode & 1) !== 0, i) {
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
                for (l = 0; l < Wr.length; l++) Ce(Wr[l], s);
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
                Au(s, c), Ce("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!c.multiple }, Ce("invalid", s);
                break;
              case "textarea":
                Lu(s, c), Ce("invalid", s);
            }
            ys(i, c), l = null;
            for (var h in c) if (c.hasOwnProperty(h)) {
              var w = c[h];
              h === "children" ? typeof w == "string" ? s.textContent !== w && (c.suppressHydrationWarning !== !0 && Yi(s.textContent, w, e), l = ["children", w]) : typeof w == "number" && s.textContent !== "" + w && (c.suppressHydrationWarning !== !0 && Yi(
                s.textContent,
                w,
                e
              ), l = ["children", "" + w]) : u.hasOwnProperty(h) && w != null && h === "onScroll" && Ce("scroll", s);
            }
            switch (i) {
              case "input":
                Ci(s), Vu(s, c, !0);
                break;
              case "textarea":
                Ci(s), Nu(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (s.onclick = Qi);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = zu(i)), e === "http://www.w3.org/1999/xhtml" ? i === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = h.createElement(i, { is: s.is }) : (e = h.createElement(i), i === "select" && (h = e, s.multiple ? h.multiple = !0 : s.size && (h.size = s.size))) : e = h.createElementNS(e, i), e[Lt] = t, e[Gr] = s, Qd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = vs(i, s), i) {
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
                  for (l = 0; l < Wr.length; l++) Ce(Wr[l], e);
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
                  Au(e, s), l = fs(e, s), Ce("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = K({}, s, { value: void 0 }), Ce("invalid", e);
                  break;
                case "textarea":
                  Lu(e, s), l = ms(e, s), Ce("invalid", e);
                  break;
                default:
                  l = s;
              }
              ys(i, l), w = l;
              for (c in w) if (w.hasOwnProperty(c)) {
                var S = w[c];
                c === "style" ? Fu(e, S) : c === "dangerouslySetInnerHTML" ? (S = S ? S.__html : void 0, S != null && Iu(e, S)) : c === "children" ? typeof S == "string" ? (i !== "textarea" || S !== "") && Cr(e, S) : typeof S == "number" && Cr(e, "" + S) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (u.hasOwnProperty(c) ? S != null && c === "onScroll" && Ce("scroll", e) : S != null && F(e, c, S, h));
              }
              switch (i) {
                case "input":
                  Ci(e), Vu(e, s, !1);
                  break;
                case "textarea":
                  Ci(e), Nu(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + ve(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, c = s.value, c != null ? Wn(e, !!s.multiple, c, !1) : s.defaultValue != null && Wn(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Qi);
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
        return Xe(t), null;
      case 6:
        if (e && t.stateNode != null) Zd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (i = Rn(qr.current), Rn(jt.current), no(t)) {
            if (s = t.stateNode, i = t.memoizedProps, s[Lt] = t, (c = s.nodeValue !== i) && (e = ft, e !== null)) switch (e.tag) {
              case 3:
                Yi(s.nodeValue, i, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Yi(s.nodeValue, i, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else s = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(s), s[Lt] = t, t.stateNode = s;
        }
        return Xe(t), null;
      case 13:
        if (Te(Me), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ee && pt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ed(), or(), t.flags |= 98560, c = !1;
          else if (c = no(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(o(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
              c[Lt] = t;
            } else or(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), c = !1;
          } else Ct !== null && (Ya(Ct), Ct = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = i, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Me.current & 1) !== 0 ? Oe === 0 && (Oe = 3) : Za())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return ur(), za(e, t), e === null && Hr(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return da(t.type._context), Xe(t), null;
      case 17:
        return rt(t.type) && Zi(), Xe(t), null;
      case 19:
        if (Te(Me), c = t.memoizedState, c === null) return Xe(t), null;
        if (s = (t.flags & 128) !== 0, h = c.rendering, h === null) if (s) ri(c, !1);
        else {
          if (Oe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = lo(e), h !== null) {
              for (t.flags |= 128, ri(c, !1), s = h.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = i, i = t.child; i !== null; ) c = i, e = s, c.flags &= 14680066, h = c.alternate, h === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = h.childLanes, c.lanes = h.lanes, c.child = h.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = h.memoizedProps, c.memoizedState = h.memoizedState, c.updateQueue = h.updateQueue, c.type = h.type, e = h.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), i = i.sibling;
              return _e(Me, Me.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && Le() > pr && (t.flags |= 128, s = !0, ri(c, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = lo(h), e !== null) {
            if (t.flags |= 128, s = !0, i = e.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), ri(c, !0), c.tail === null && c.tailMode === "hidden" && !h.alternate && !Ee) return Xe(t), null;
          } else 2 * Le() - c.renderingStartTime > pr && i !== 1073741824 && (t.flags |= 128, s = !0, ri(c, !1), t.lanes = 4194304);
          c.isBackwards ? (h.sibling = t.child, t.child = h) : (i = c.last, i !== null ? i.sibling = h : t.child = h, c.last = h);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = Le(), t.sibling = null, i = Me.current, _e(Me, s ? i & 1 | 2 : i & 1), t) : (Xe(t), null);
      case 22:
      case 23:
        return Xa(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (ht & 1073741824) !== 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function hy(e, t) {
    switch (oa(t), t.tag) {
      case 1:
        return rt(t.type) && Zi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ur(), Te(nt), Te(Ye), va(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ga(t), null;
      case 13:
        if (Te(Me), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          or();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Te(Me), null;
      case 4:
        return ur(), null;
      case 10:
        return da(t.type._context), null;
      case 22:
      case 23:
        return Xa(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var vo = !1, Ze = !1, my = typeof WeakSet == "function" ? WeakSet : Set, Y = null;
  function dr(e, t) {
    var i = e.ref;
    if (i !== null) if (typeof i == "function") try {
      i(null);
    } catch (s) {
      Ve(e, t, s);
    }
    else i.current = null;
  }
  function Ia(e, t, i) {
    try {
      i();
    } catch (s) {
      Ve(e, t, s);
    }
  }
  var qd = !1;
  function gy(e, t) {
    if (Xs = zi, e = Rc(), $s(e)) {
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
          var h = 0, w = -1, S = -1, E = 0, N = 0, z = e, L = null;
          t: for (; ; ) {
            for (var G; z !== i || l !== 0 && z.nodeType !== 3 || (w = h + l), z !== c || s !== 0 && z.nodeType !== 3 || (S = h + s), z.nodeType === 3 && (h += z.nodeValue.length), (G = z.firstChild) !== null; )
              L = z, z = G;
            for (; ; ) {
              if (z === e) break t;
              if (L === i && ++E === l && (w = h), L === c && ++N === s && (S = h), (G = z.nextSibling) !== null) break;
              z = L, L = z.parentNode;
            }
            z = G;
          }
          i = w === -1 || S === -1 ? null : { start: w, end: S };
        } else i = null;
      }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Zs = { focusedElem: e, selectionRange: i }, zi = !1, Y = t; Y !== null; ) if (t = Y, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Y = e;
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
              var J = Q.memoizedProps, je = Q.memoizedState, b = t.stateNode, k = b.getSnapshotBeforeUpdate(t.elementType === t.type ? J : Tt(t.type, J), je);
              b.__reactInternalSnapshotBeforeUpdate = k;
            }
            break;
          case 3:
            var T = t.stateNode.containerInfo;
            T.nodeType === 1 ? T.textContent = "" : T.nodeType === 9 && T.documentElement && T.removeChild(T.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch ($) {
        Ve(t, t.return, $);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Y = e;
        break;
      }
      Y = t.return;
    }
    return Q = qd, qd = !1, Q;
  }
  function ii(e, t, i) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && Ia(t, i, c);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function wo(e, t) {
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
  function Oa(e) {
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
  function Jd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Jd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Gr], delete t[ta], delete t[qg], delete t[Jg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ef(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function tf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ef(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Fa(e, t, i) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? i.nodeType === 8 ? i.parentNode.insertBefore(e, t) : i.insertBefore(e, t) : (i.nodeType === 8 ? (t = i.parentNode, t.insertBefore(e, i)) : (t = i, t.appendChild(e)), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Qi));
    else if (s !== 4 && (e = e.child, e !== null)) for (Fa(e, t, i), e = e.sibling; e !== null; ) Fa(e, t, i), e = e.sibling;
  }
  function Ba(e, t, i) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? i.insertBefore(e, t) : i.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (Ba(e, t, i), e = e.sibling; e !== null; ) Ba(e, t, i), e = e.sibling;
  }
  var We = null, Pt = !1;
  function dn(e, t, i) {
    for (i = i.child; i !== null; ) nf(e, t, i), i = i.sibling;
  }
  function nf(e, t, i) {
    if (Vt && typeof Vt.onCommitFiberUnmount == "function") try {
      Vt.onCommitFiberUnmount(Ai, i);
    } catch {
    }
    switch (i.tag) {
      case 5:
        Ze || dr(i, t);
      case 6:
        var s = We, l = Pt;
        We = null, dn(e, t, i), We = s, Pt = l, We !== null && (Pt ? (e = We, i = i.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(i) : e.removeChild(i)) : We.removeChild(i.stateNode));
        break;
      case 18:
        We !== null && (Pt ? (e = We, i = i.stateNode, e.nodeType === 8 ? ea(e.parentNode, i) : e.nodeType === 1 && ea(e, i), Nr(e)) : ea(We, i.stateNode));
        break;
      case 4:
        s = We, l = Pt, We = i.stateNode.containerInfo, Pt = !0, dn(e, t, i), We = s, Pt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (s = i.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var c = l, h = c.destroy;
            c = c.tag, h !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && Ia(i, t, h), l = l.next;
          } while (l !== s);
        }
        dn(e, t, i);
        break;
      case 1:
        if (!Ze && (dr(i, t), s = i.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = i.memoizedProps, s.state = i.memoizedState, s.componentWillUnmount();
        } catch (w) {
          Ve(i, t, w);
        }
        dn(e, t, i);
        break;
      case 21:
        dn(e, t, i);
        break;
      case 22:
        i.mode & 1 ? (Ze = (s = Ze) || i.memoizedState !== null, dn(e, t, i), Ze = s) : dn(e, t, i);
        break;
      default:
        dn(e, t, i);
    }
  }
  function rf(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var i = e.stateNode;
      i === null && (i = e.stateNode = new my()), t.forEach(function(s) {
        var l = Cy.bind(null, e, s);
        i.has(s) || (i.add(s), s.then(l, l));
      });
    }
  }
  function Et(e, t) {
    var i = t.deletions;
    if (i !== null) for (var s = 0; s < i.length; s++) {
      var l = i[s];
      try {
        var c = e, h = t, w = h;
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
        if (We === null) throw Error(o(160));
        nf(c, h, l), We = null, Pt = !1;
        var S = l.alternate;
        S !== null && (S.return = null), l.return = null;
      } catch (E) {
        Ve(l, t, E);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) of(t, e), t = t.sibling;
  }
  function of(e, t) {
    var i = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Et(t, e), zt(e), s & 4) {
          try {
            ii(3, e, e.return), wo(3, e);
          } catch (J) {
            Ve(e, e.return, J);
          }
          try {
            ii(5, e, e.return);
          } catch (J) {
            Ve(e, e.return, J);
          }
        }
        break;
      case 1:
        Et(t, e), zt(e), s & 512 && i !== null && dr(i, i.return);
        break;
      case 5:
        if (Et(t, e), zt(e), s & 512 && i !== null && dr(i, i.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Cr(l, "");
          } catch (J) {
            Ve(e, e.return, J);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, h = i !== null ? i.memoizedProps : c, w = e.type, S = e.updateQueue;
          if (e.updateQueue = null, S !== null) try {
            w === "input" && c.type === "radio" && c.name != null && Du(l, c), vs(w, h);
            var E = vs(w, c);
            for (h = 0; h < S.length; h += 2) {
              var N = S[h], z = S[h + 1];
              N === "style" ? Fu(l, z) : N === "dangerouslySetInnerHTML" ? Iu(l, z) : N === "children" ? Cr(l, z) : F(l, N, z, E);
            }
            switch (w) {
              case "input":
                ps(l, c);
                break;
              case "textarea":
                ju(l, c);
                break;
              case "select":
                var L = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var G = c.value;
                G != null ? Wn(l, !!c.multiple, G, !1) : L !== !!c.multiple && (c.defaultValue != null ? Wn(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : Wn(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[Gr] = c;
          } catch (J) {
            Ve(e, e.return, J);
          }
        }
        break;
      case 6:
        if (Et(t, e), zt(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (J) {
            Ve(e, e.return, J);
          }
        }
        break;
      case 3:
        if (Et(t, e), zt(e), s & 4 && i !== null && i.memoizedState.isDehydrated) try {
          Nr(t.containerInfo);
        } catch (J) {
          Ve(e, e.return, J);
        }
        break;
      case 4:
        Et(t, e), zt(e);
        break;
      case 13:
        Et(t, e), zt(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (Wa = Le())), s & 4 && rf(e);
        break;
      case 22:
        if (N = i !== null && i.memoizedState !== null, e.mode & 1 ? (Ze = (E = Ze) || N, Et(t, e), Ze = E) : Et(t, e), zt(e), s & 8192) {
          if (E = e.memoizedState !== null, (e.stateNode.isHidden = E) && !N && (e.mode & 1) !== 0) for (Y = e, N = e.child; N !== null; ) {
            for (z = Y = N; Y !== null; ) {
              switch (L = Y, G = L.child, L.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ii(4, L, L.return);
                  break;
                case 1:
                  dr(L, L.return);
                  var Q = L.stateNode;
                  if (typeof Q.componentWillUnmount == "function") {
                    s = L, i = L.return;
                    try {
                      t = s, Q.props = t.memoizedProps, Q.state = t.memoizedState, Q.componentWillUnmount();
                    } catch (J) {
                      Ve(s, i, J);
                    }
                  }
                  break;
                case 5:
                  dr(L, L.return);
                  break;
                case 22:
                  if (L.memoizedState !== null) {
                    lf(z);
                    continue;
                  }
              }
              G !== null ? (G.return = L, Y = G) : lf(z);
            }
            N = N.sibling;
          }
          e: for (N = null, z = e; ; ) {
            if (z.tag === 5) {
              if (N === null) {
                N = z;
                try {
                  l = z.stateNode, E ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (w = z.stateNode, S = z.memoizedProps.style, h = S != null && S.hasOwnProperty("display") ? S.display : null, w.style.display = Ou("display", h));
                } catch (J) {
                  Ve(e, e.return, J);
                }
              }
            } else if (z.tag === 6) {
              if (N === null) try {
                z.stateNode.nodeValue = E ? "" : z.memoizedProps;
              } catch (J) {
                Ve(e, e.return, J);
              }
            } else if ((z.tag !== 22 && z.tag !== 23 || z.memoizedState === null || z === e) && z.child !== null) {
              z.child.return = z, z = z.child;
              continue;
            }
            if (z === e) break e;
            for (; z.sibling === null; ) {
              if (z.return === null || z.return === e) break e;
              N === z && (N = null), z = z.return;
            }
            N === z && (N = null), z.sibling.return = z.return, z = z.sibling;
          }
        }
        break;
      case 19:
        Et(t, e), zt(e), s & 4 && rf(e);
        break;
      case 21:
        break;
      default:
        Et(
          t,
          e
        ), zt(e);
    }
  }
  function zt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var i = e.return; i !== null; ) {
            if (ef(i)) {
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
            s.flags & 32 && (Cr(l, ""), s.flags &= -33);
            var c = tf(e);
            Ba(e, c, l);
            break;
          case 3:
          case 4:
            var h = s.stateNode.containerInfo, w = tf(e);
            Fa(e, w, h);
            break;
          default:
            throw Error(o(161));
        }
      } catch (S) {
        Ve(e, e.return, S);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function yy(e, t, i) {
    Y = e, sf(e);
  }
  function sf(e, t, i) {
    for (var s = (e.mode & 1) !== 0; Y !== null; ) {
      var l = Y, c = l.child;
      if (l.tag === 22 && s) {
        var h = l.memoizedState !== null || vo;
        if (!h) {
          var w = l.alternate, S = w !== null && w.memoizedState !== null || Ze;
          w = vo;
          var E = Ze;
          if (vo = h, (Ze = S) && !E) for (Y = l; Y !== null; ) h = Y, S = h.child, h.tag === 22 && h.memoizedState !== null ? uf(l) : S !== null ? (S.return = h, Y = S) : uf(l);
          for (; c !== null; ) Y = c, sf(c), c = c.sibling;
          Y = l, vo = w, Ze = E;
        }
        af(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, Y = c) : af(e);
    }
  }
  function af(e) {
    for (; Y !== null; ) {
      var t = Y;
      if ((t.flags & 8772) !== 0) {
        var i = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ze || wo(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Ze) if (i === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? i.memoizedProps : Tt(t.type, i.memoizedProps);
                s.componentDidUpdate(l, i.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && ad(t, c, s);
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
                ad(t, h, i);
              }
              break;
            case 5:
              var w = t.stateNode;
              if (i === null && t.flags & 4) {
                i = w;
                var S = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    S.autoFocus && i.focus();
                    break;
                  case "img":
                    S.src && (i.src = S.src);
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
                var E = t.alternate;
                if (E !== null) {
                  var N = E.memoizedState;
                  if (N !== null) {
                    var z = N.dehydrated;
                    z !== null && Nr(z);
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
          Ze || t.flags & 512 && Oa(t);
        } catch (L) {
          Ve(t, t.return, L);
        }
      }
      if (t === e) {
        Y = null;
        break;
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, Y = i;
        break;
      }
      Y = t.return;
    }
  }
  function lf(e) {
    for (; Y !== null; ) {
      var t = Y;
      if (t === e) {
        Y = null;
        break;
      }
      var i = t.sibling;
      if (i !== null) {
        i.return = t.return, Y = i;
        break;
      }
      Y = t.return;
    }
  }
  function uf(e) {
    for (; Y !== null; ) {
      var t = Y;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var i = t.return;
            try {
              wo(4, t);
            } catch (S) {
              Ve(t, i, S);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (S) {
                Ve(t, l, S);
              }
            }
            var c = t.return;
            try {
              Oa(t);
            } catch (S) {
              Ve(t, c, S);
            }
            break;
          case 5:
            var h = t.return;
            try {
              Oa(t);
            } catch (S) {
              Ve(t, h, S);
            }
        }
      } catch (S) {
        Ve(t, t.return, S);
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
  var vy = Math.ceil, xo = I.ReactCurrentDispatcher, $a = I.ReactCurrentOwner, wt = I.ReactCurrentBatchConfig, he = 0, $e = null, Ne = null, He = 0, ht = 0, fr = sn(0), Oe = 0, oi = null, Dn = 0, So = 0, Ua = 0, si = null, ot = null, Wa = 0, pr = 1 / 0, Qt = null, ko = !1, Ha = null, fn = null, _o = !1, pn = null, bo = 0, ai = 0, Ka = null, Co = -1, To = 0;
  function Je() {
    return (he & 6) !== 0 ? Le() : Co !== -1 ? Co : Co = Le();
  }
  function hn(e) {
    return (e.mode & 1) === 0 ? 1 : (he & 2) !== 0 && He !== 0 ? He & -He : ty.transition !== null ? (To === 0 && (To = tc()), To) : (e = we, e !== 0 || (e = window.event, e = e === void 0 ? 16 : cc(e.type)), e);
  }
  function Mt(e, t, i, s) {
    if (50 < ai) throw ai = 0, Ka = null, Error(o(185));
    Ar(e, i, s), ((he & 2) === 0 || e !== $e) && (e === $e && ((he & 2) === 0 && (So |= i), Oe === 4 && mn(e, He)), st(e, s), i === 1 && he === 0 && (t.mode & 1) === 0 && (pr = Le() + 500, Ji && ln()));
  }
  function st(e, t) {
    var i = e.callbackNode;
    tg(e, t);
    var s = Li(e, e === $e ? He : 0);
    if (s === 0) i !== null && qu(i), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (i != null && qu(i), t === 1) e.tag === 0 ? ey(df.bind(null, e)) : Qc(df.bind(null, e)), Xg(function() {
        (he & 6) === 0 && ln();
      }), i = null;
      else {
        switch (nc(s)) {
          case 1:
            i = Cs;
            break;
          case 4:
            i = Ju;
            break;
          case 16:
            i = Ri;
            break;
          case 536870912:
            i = ec;
            break;
          default:
            i = Ri;
        }
        i = wf(i, cf.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = i;
    }
  }
  function cf(e, t) {
    if (Co = -1, To = 0, (he & 6) !== 0) throw Error(o(327));
    var i = e.callbackNode;
    if (hr() && e.callbackNode !== i) return null;
    var s = Li(e, e === $e ? He : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = Po(e, s);
    else {
      t = s;
      var l = he;
      he |= 2;
      var c = pf();
      ($e !== e || He !== t) && (Qt = null, pr = Le() + 500, Ln(e, t));
      do
        try {
          Sy();
          break;
        } catch (w) {
          ff(e, w);
        }
      while (!0);
      ca(), xo.current = c, he = l, Ne !== null ? t = 0 : ($e = null, He = 0, t = Oe);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ts(e), l !== 0 && (s = l, t = Ga(e, l))), t === 1) throw i = oi, Ln(e, 0), mn(e, s), st(e, Le()), i;
      if (t === 6) mn(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !wy(l) && (t = Po(e, s), t === 2 && (c = Ts(e), c !== 0 && (s = c, t = Ga(e, c))), t === 1)) throw i = oi, Ln(e, 0), mn(e, s), st(e, Le()), i;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            jn(e, ot, Qt);
            break;
          case 3:
            if (mn(e, s), (s & 130023424) === s && (t = Wa + 500 - Le(), 10 < t)) {
              if (Li(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Je(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Js(jn.bind(null, e, ot, Qt), t);
              break;
            }
            jn(e, ot, Qt);
            break;
          case 4:
            if (mn(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var h = 31 - _t(s);
              c = 1 << h, h = t[h], h > l && (l = h), s &= ~c;
            }
            if (s = l, s = Le() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * vy(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = Js(jn.bind(null, e, ot, Qt), s);
              break;
            }
            jn(e, ot, Qt);
            break;
          case 5:
            jn(e, ot, Qt);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return st(e, Le()), e.callbackNode === i ? cf.bind(null, e) : null;
  }
  function Ga(e, t) {
    var i = si;
    return e.current.memoizedState.isDehydrated && (Ln(e, t).flags |= 256), e = Po(e, t), e !== 2 && (t = ot, ot = i, t !== null && Ya(t)), e;
  }
  function Ya(e) {
    ot === null ? ot = e : ot.push.apply(ot, e);
  }
  function wy(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var i = t.updateQueue;
        if (i !== null && (i = i.stores, i !== null)) for (var s = 0; s < i.length; s++) {
          var l = i[s], c = l.getSnapshot;
          l = l.value;
          try {
            if (!bt(c(), l)) return !1;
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
  function mn(e, t) {
    for (t &= ~Ua, t &= ~So, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var i = 31 - _t(t), s = 1 << i;
      e[i] = -1, t &= ~s;
    }
  }
  function df(e) {
    if ((he & 6) !== 0) throw Error(o(327));
    hr();
    var t = Li(e, 0);
    if ((t & 1) === 0) return st(e, Le()), null;
    var i = Po(e, t);
    if (e.tag !== 0 && i === 2) {
      var s = Ts(e);
      s !== 0 && (t = s, i = Ga(e, s));
    }
    if (i === 1) throw i = oi, Ln(e, 0), mn(e, t), st(e, Le()), i;
    if (i === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, jn(e, ot, Qt), st(e, Le()), null;
  }
  function Qa(e, t) {
    var i = he;
    he |= 1;
    try {
      return e(t);
    } finally {
      he = i, he === 0 && (pr = Le() + 500, Ji && ln());
    }
  }
  function Vn(e) {
    pn !== null && pn.tag === 0 && (he & 6) === 0 && hr();
    var t = he;
    he |= 1;
    var i = wt.transition, s = we;
    try {
      if (wt.transition = null, we = 1, e) return e();
    } finally {
      we = s, wt.transition = i, he = t, (he & 6) === 0 && ln();
    }
  }
  function Xa() {
    ht = fr.current, Te(fr);
  }
  function Ln(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var i = e.timeoutHandle;
    if (i !== -1 && (e.timeoutHandle = -1, Qg(i)), Ne !== null) for (i = Ne.return; i !== null; ) {
      var s = i;
      switch (oa(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Zi();
          break;
        case 3:
          ur(), Te(nt), Te(Ye), va();
          break;
        case 5:
          ga(s);
          break;
        case 4:
          ur();
          break;
        case 13:
          Te(Me);
          break;
        case 19:
          Te(Me);
          break;
        case 10:
          da(s.type._context);
          break;
        case 22:
        case 23:
          Xa();
      }
      i = i.return;
    }
    if ($e = e, Ne = e = gn(e.current, null), He = ht = t, Oe = 0, oi = null, Ua = So = Dn = 0, ot = si = null, Mn !== null) {
      for (t = 0; t < Mn.length; t++) if (i = Mn[t], s = i.interleaved, s !== null) {
        i.interleaved = null;
        var l = s.next, c = i.pending;
        if (c !== null) {
          var h = c.next;
          c.next = l, s.next = h;
        }
        i.pending = s;
      }
      Mn = null;
    }
    return e;
  }
  function ff(e, t) {
    do {
      var i = Ne;
      try {
        if (ca(), uo.current = ho, co) {
          for (var s = Re.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          co = !1;
        }
        if (An = 0, Be = Ie = Re = null, Jr = !1, ei = 0, $a.current = null, i === null || i.return === null) {
          Oe = 1, oi = t, Ne = null;
          break;
        }
        e: {
          var c = e, h = i.return, w = i, S = t;
          if (t = He, w.flags |= 32768, S !== null && typeof S == "object" && typeof S.then == "function") {
            var E = S, N = w, z = N.tag;
            if ((N.mode & 1) === 0 && (z === 0 || z === 11 || z === 15)) {
              var L = N.alternate;
              L ? (N.updateQueue = L.updateQueue, N.memoizedState = L.memoizedState, N.lanes = L.lanes) : (N.updateQueue = null, N.memoizedState = null);
            }
            var G = Nd(h);
            if (G !== null) {
              G.flags &= -257, zd(G, h, w, c, t), G.mode & 1 && jd(c, E, t), t = G, S = E;
              var Q = t.updateQueue;
              if (Q === null) {
                var J = /* @__PURE__ */ new Set();
                J.add(S), t.updateQueue = J;
              } else Q.add(S);
              break e;
            } else {
              if ((t & 1) === 0) {
                jd(c, E, t), Za();
                break e;
              }
              S = Error(o(426));
            }
          } else if (Ee && w.mode & 1) {
            var je = Nd(h);
            if (je !== null) {
              (je.flags & 65536) === 0 && (je.flags |= 256), zd(je, h, w, c, t), la(cr(S, w));
              break e;
            }
          }
          c = S = cr(S, w), Oe !== 4 && (Oe = 2), si === null ? si = [c] : si.push(c), c = h;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var b = Vd(c, S, t);
                sd(c, b);
                break e;
              case 1:
                w = S;
                var k = c.type, T = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof k.getDerivedStateFromError == "function" || T !== null && typeof T.componentDidCatch == "function" && (fn === null || !fn.has(T)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var $ = Ld(c, w, t);
                  sd(c, $);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        mf(i);
      } catch (ee) {
        t = ee, Ne === i && i !== null && (Ne = i = i.return);
        continue;
      }
      break;
    } while (!0);
  }
  function pf() {
    var e = xo.current;
    return xo.current = ho, e === null ? ho : e;
  }
  function Za() {
    (Oe === 0 || Oe === 3 || Oe === 2) && (Oe = 4), $e === null || (Dn & 268435455) === 0 && (So & 268435455) === 0 || mn($e, He);
  }
  function Po(e, t) {
    var i = he;
    he |= 2;
    var s = pf();
    ($e !== e || He !== t) && (Qt = null, Ln(e, t));
    do
      try {
        xy();
        break;
      } catch (l) {
        ff(e, l);
      }
    while (!0);
    if (ca(), he = i, xo.current = s, Ne !== null) throw Error(o(261));
    return $e = null, He = 0, Oe;
  }
  function xy() {
    for (; Ne !== null; ) hf(Ne);
  }
  function Sy() {
    for (; Ne !== null && !Km(); ) hf(Ne);
  }
  function hf(e) {
    var t = vf(e.alternate, e, ht);
    e.memoizedProps = e.pendingProps, t === null ? mf(e) : Ne = t, $a.current = null;
  }
  function mf(e) {
    var t = e;
    do {
      var i = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (i = py(i, t, ht), i !== null) {
          Ne = i;
          return;
        }
      } else {
        if (i = hy(i, t), i !== null) {
          i.flags &= 32767, Ne = i;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Oe = 6, Ne = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ne = t;
        return;
      }
      Ne = t = e;
    } while (t !== null);
    Oe === 0 && (Oe = 5);
  }
  function jn(e, t, i) {
    var s = we, l = wt.transition;
    try {
      wt.transition = null, we = 1, ky(e, t, i, s);
    } finally {
      wt.transition = l, we = s;
    }
    return null;
  }
  function ky(e, t, i, s) {
    do
      hr();
    while (pn !== null);
    if ((he & 6) !== 0) throw Error(o(327));
    i = e.finishedWork;
    var l = e.finishedLanes;
    if (i === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, i === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = i.lanes | i.childLanes;
    if (ng(e, c), e === $e && (Ne = $e = null, He = 0), (i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0 || _o || (_o = !0, wf(Ri, function() {
      return hr(), null;
    })), c = (i.flags & 15990) !== 0, (i.subtreeFlags & 15990) !== 0 || c) {
      c = wt.transition, wt.transition = null;
      var h = we;
      we = 1;
      var w = he;
      he |= 4, $a.current = null, gy(e, i), of(i, e), $g(Zs), zi = !!Xs, Zs = Xs = null, e.current = i, yy(i), Gm(), he = w, we = h, wt.transition = c;
    } else e.current = i;
    if (_o && (_o = !1, pn = e, bo = l), c = e.pendingLanes, c === 0 && (fn = null), Xm(i.stateNode), st(e, Le()), t !== null) for (s = e.onRecoverableError, i = 0; i < t.length; i++) l = t[i], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (ko) throw ko = !1, e = Ha, Ha = null, e;
    return (bo & 1) !== 0 && e.tag !== 0 && hr(), c = e.pendingLanes, (c & 1) !== 0 ? e === Ka ? ai++ : (ai = 0, Ka = e) : ai = 0, ln(), null;
  }
  function hr() {
    if (pn !== null) {
      var e = nc(bo), t = wt.transition, i = we;
      try {
        if (wt.transition = null, we = 16 > e ? 16 : e, pn === null) var s = !1;
        else {
          if (e = pn, pn = null, bo = 0, (he & 6) !== 0) throw Error(o(331));
          var l = he;
          for (he |= 4, Y = e.current; Y !== null; ) {
            var c = Y, h = c.child;
            if ((Y.flags & 16) !== 0) {
              var w = c.deletions;
              if (w !== null) {
                for (var S = 0; S < w.length; S++) {
                  var E = w[S];
                  for (Y = E; Y !== null; ) {
                    var N = Y;
                    switch (N.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ii(8, N, c);
                    }
                    var z = N.child;
                    if (z !== null) z.return = N, Y = z;
                    else for (; Y !== null; ) {
                      N = Y;
                      var L = N.sibling, G = N.return;
                      if (Jd(N), N === E) {
                        Y = null;
                        break;
                      }
                      if (L !== null) {
                        L.return = G, Y = L;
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
                      var je = J.sibling;
                      J.sibling = null, J = je;
                    } while (J !== null);
                  }
                }
                Y = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && h !== null) h.return = c, Y = h;
            else e: for (; Y !== null; ) {
              if (c = Y, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  ii(9, c, c.return);
              }
              var b = c.sibling;
              if (b !== null) {
                b.return = c.return, Y = b;
                break e;
              }
              Y = c.return;
            }
          }
          var k = e.current;
          for (Y = k; Y !== null; ) {
            h = Y;
            var T = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && T !== null) T.return = h, Y = T;
            else e: for (h = k; Y !== null; ) {
              if (w = Y, (w.flags & 2048) !== 0) try {
                switch (w.tag) {
                  case 0:
                  case 11:
                  case 15:
                    wo(9, w);
                }
              } catch (ee) {
                Ve(w, w.return, ee);
              }
              if (w === h) {
                Y = null;
                break e;
              }
              var $ = w.sibling;
              if ($ !== null) {
                $.return = w.return, Y = $;
                break e;
              }
              Y = w.return;
            }
          }
          if (he = l, ln(), Vt && typeof Vt.onPostCommitFiberRoot == "function") try {
            Vt.onPostCommitFiberRoot(Ai, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        we = i, wt.transition = t;
      }
    }
    return !1;
  }
  function gf(e, t, i) {
    t = cr(i, t), t = Vd(e, t, 1), e = cn(e, t, 1), t = Je(), e !== null && (Ar(e, 1, t), st(e, t));
  }
  function Ve(e, t, i) {
    if (e.tag === 3) gf(e, e, i);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        gf(t, e, i);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (fn === null || !fn.has(s))) {
          e = cr(i, e), e = Ld(t, e, 1), t = cn(t, e, 1), e = Je(), t !== null && (Ar(t, 1, e), st(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function _y(e, t, i) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Je(), e.pingedLanes |= e.suspendedLanes & i, $e === e && (He & i) === i && (Oe === 4 || Oe === 3 && (He & 130023424) === He && 500 > Le() - Wa ? Ln(e, 0) : Ua |= i), st(e, t);
  }
  function yf(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Vi, Vi <<= 1, (Vi & 130023424) === 0 && (Vi = 4194304)));
    var i = Je();
    e = Kt(e, t), e !== null && (Ar(e, t, i), st(e, i));
  }
  function by(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), yf(e, i);
  }
  function Cy(e, t) {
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
    s !== null && s.delete(t), yf(e, i);
  }
  var vf;
  vf = function(e, t, i) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || nt.current) it = !0;
    else {
      if ((e.lanes & i) === 0 && (t.flags & 128) === 0) return it = !1, fy(e, t, i);
      it = (e.flags & 131072) !== 0;
    }
    else it = !1, Ee && (t.flags & 1048576) !== 0 && Xc(t, to, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        yo(e, t), e = t.pendingProps;
        var l = nr(t, Ye.current);
        lr(t, i), l = Sa(null, t, s, e, l, i);
        var c = ka();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, rt(s) ? (c = !0, qi(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, ha(t), l.updater = mo, t.stateNode = l, l._reactInternals = t, Ea(t, s, e, i), t = Da(null, t, s, !0, c, i)) : (t.tag = 0, Ee && c && ia(t), qe(null, t, l, i), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (yo(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = Py(s), e = Tt(s, e), l) {
            case 0:
              t = Aa(null, t, s, e, i);
              break e;
            case 1:
              t = Ud(null, t, s, e, i);
              break e;
            case 11:
              t = Id(null, t, s, e, i);
              break e;
            case 14:
              t = Od(null, t, s, Tt(s.type, e), i);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Tt(s, l), Aa(e, t, s, l, i);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Tt(s, l), Ud(e, t, s, l, i);
      case 3:
        e: {
          if (Wd(t), e === null) throw Error(o(387));
          s = t.pendingProps, c = t.memoizedState, l = c.element, od(e, t), ao(t, s, null, i);
          var h = t.memoizedState;
          if (s = h.element, c.isDehydrated) if (c = { element: s, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = cr(Error(o(423)), t), t = Hd(e, t, s, i, l);
            break e;
          } else if (s !== l) {
            l = cr(Error(o(424)), t), t = Hd(e, t, s, i, l);
            break e;
          } else for (pt = on(t.stateNode.containerInfo.firstChild), ft = t, Ee = !0, Ct = null, i = rd(t, null, s, i), t.child = i; i; ) i.flags = i.flags & -3 | 4096, i = i.sibling;
          else {
            if (or(), s === l) {
              t = Yt(e, t, i);
              break e;
            }
            qe(e, t, s, i);
          }
          t = t.child;
        }
        return t;
      case 5:
        return ld(t), e === null && aa(t), s = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, h = l.children, qs(s, l) ? h = null : c !== null && qs(s, c) && (t.flags |= 32), $d(e, t), qe(e, t, h, i), t.child;
      case 6:
        return e === null && aa(t), null;
      case 13:
        return Kd(e, t, i);
      case 4:
        return ma(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = sr(t, null, s, i) : qe(e, t, s, i), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Tt(s, l), Id(e, t, s, l, i);
      case 7:
        return qe(e, t, t.pendingProps, i), t.child;
      case 8:
        return qe(e, t, t.pendingProps.children, i), t.child;
      case 12:
        return qe(e, t, t.pendingProps.children, i), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, c = t.memoizedProps, h = l.value, _e(io, s._currentValue), s._currentValue = h, c !== null) if (bt(c.value, h)) {
            if (c.children === l.children && !nt.current) {
              t = Yt(e, t, i);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var w = c.dependencies;
            if (w !== null) {
              h = c.child;
              for (var S = w.firstContext; S !== null; ) {
                if (S.context === s) {
                  if (c.tag === 1) {
                    S = Gt(-1, i & -i), S.tag = 2;
                    var E = c.updateQueue;
                    if (E !== null) {
                      E = E.shared;
                      var N = E.pending;
                      N === null ? S.next = S : (S.next = N.next, N.next = S), E.pending = S;
                    }
                  }
                  c.lanes |= i, S = c.alternate, S !== null && (S.lanes |= i), fa(
                    c.return,
                    i,
                    t
                  ), w.lanes |= i;
                  break;
                }
                S = S.next;
              }
            } else if (c.tag === 10) h = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (h = c.return, h === null) throw Error(o(341));
              h.lanes |= i, w = h.alternate, w !== null && (w.lanes |= i), fa(h, i, t), h = c.sibling;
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
          qe(e, t, l.children, i), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, lr(t, i), l = yt(l), s = s(l), t.flags |= 1, qe(e, t, s, i), t.child;
      case 14:
        return s = t.type, l = Tt(s, t.pendingProps), l = Tt(s.type, l), Od(e, t, s, l, i);
      case 15:
        return Fd(e, t, t.type, t.pendingProps, i);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Tt(s, l), yo(e, t), t.tag = 1, rt(s) ? (e = !0, qi(t)) : e = !1, lr(t, i), Ad(t, s, l), Ea(t, s, l, i), Da(null, t, s, !0, e, i);
      case 19:
        return Yd(e, t, i);
      case 22:
        return Bd(e, t, i);
    }
    throw Error(o(156, t.tag));
  };
  function wf(e, t) {
    return Zu(e, t);
  }
  function Ty(e, t, i, s) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, i, s) {
    return new Ty(e, t, i, s);
  }
  function qa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Py(e) {
    if (typeof e == "function") return qa(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === se) return 11;
      if (e === De) return 14;
    }
    return 2;
  }
  function gn(e, t) {
    var i = e.alternate;
    return i === null ? (i = xt(e.tag, t, e.key, e.mode), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 14680064, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i;
  }
  function Eo(e, t, i, s, l, c) {
    var h = 2;
    if (s = e, typeof e == "function") qa(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case te:
        return Nn(i.children, l, c, t);
      case j:
        h = 8, l |= 8;
        break;
      case H:
        return e = xt(12, i, t, l | 2), e.elementType = H, e.lanes = c, e;
      case ce:
        return e = xt(13, i, t, l), e.elementType = ce, e.lanes = c, e;
      case ae:
        return e = xt(19, i, t, l), e.elementType = ae, e.lanes = c, e;
      case be:
        return Mo(i, l, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case O:
            h = 10;
            break e;
          case pe:
            h = 9;
            break e;
          case se:
            h = 11;
            break e;
          case De:
            h = 14;
            break e;
          case le:
            h = 16, s = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = xt(h, i, t, l), t.elementType = e, t.type = s, t.lanes = c, t;
  }
  function Nn(e, t, i, s) {
    return e = xt(7, e, s, t), e.lanes = i, e;
  }
  function Mo(e, t, i, s) {
    return e = xt(22, e, s, t), e.elementType = be, e.lanes = i, e.stateNode = { isHidden: !1 }, e;
  }
  function Ja(e, t, i) {
    return e = xt(6, e, null, t), e.lanes = i, e;
  }
  function el(e, t, i) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = i, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Ey(e, t, i, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ps(0), this.expirationTimes = Ps(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ps(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function tl(e, t, i, s, l, c, h, w, S) {
    return e = new Ey(e, t, i, w, S), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = xt(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: s, isDehydrated: i, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ha(c), e;
  }
  function My(e, t, i) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ie, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: i };
  }
  function xf(e) {
    if (!e) return an;
    e = e._reactInternals;
    e: {
      if (bn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (rt(t.type)) {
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
      if (rt(i)) return Gc(e, i, t);
    }
    return t;
  }
  function Sf(e, t, i, s, l, c, h, w, S) {
    return e = tl(i, s, !0, e, l, c, h, w, S), e.context = xf(null), i = e.current, s = Je(), l = hn(i), c = Gt(s, l), c.callback = t ?? null, cn(i, c, l), e.current.lanes = l, Ar(e, l, s), st(e, s), e;
  }
  function Ro(e, t, i, s) {
    var l = t.current, c = Je(), h = hn(l);
    return i = xf(i), t.context === null ? t.context = i : t.pendingContext = i, t = Gt(c, h), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = cn(l, t, h), e !== null && (Mt(e, l, h, c), so(e, l, h)), h;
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
  function kf(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function nl(e, t) {
    kf(e, t), (e = e.alternate) && kf(e, t);
  }
  function Ry() {
    return null;
  }
  var _f = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function rl(e) {
    this._internalRoot = e;
  }
  Do.prototype.render = rl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Ro(e, t, null, null);
  }, Do.prototype.unmount = rl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Vn(function() {
        Ro(null, e, null, null);
      }), t[$t] = null;
    }
  };
  function Do(e) {
    this._internalRoot = e;
  }
  Do.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = oc();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < tn.length && t !== 0 && t < tn[i].priority; i++) ;
      tn.splice(i, 0, e), i === 0 && lc(e);
    }
  };
  function il(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Vo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function bf() {
  }
  function Ay(e, t, i, s, l) {
    if (l) {
      if (typeof s == "function") {
        var c = s;
        s = function() {
          var E = Ao(h);
          c.call(E);
        };
      }
      var h = Sf(t, s, e, 0, null, !1, !1, "", bf);
      return e._reactRootContainer = h, e[$t] = h.current, Hr(e.nodeType === 8 ? e.parentNode : e), Vn(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var w = s;
      s = function() {
        var E = Ao(S);
        w.call(E);
      };
    }
    var S = tl(e, 0, !1, null, null, !1, !1, "", bf);
    return e._reactRootContainer = S, e[$t] = S.current, Hr(e.nodeType === 8 ? e.parentNode : e), Vn(function() {
      Ro(t, S, i, s);
    }), S;
  }
  function Lo(e, t, i, s, l) {
    var c = i._reactRootContainer;
    if (c) {
      var h = c;
      if (typeof l == "function") {
        var w = l;
        l = function() {
          var S = Ao(h);
          w.call(S);
        };
      }
      Ro(t, h, e, l);
    } else h = Ay(i, t, e, l, s);
    return Ao(h);
  }
  rc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var i = Rr(t.pendingLanes);
          i !== 0 && (Es(t, i | 1), st(t, Le()), (he & 6) === 0 && (pr = Le() + 500, ln()));
        }
        break;
      case 13:
        Vn(function() {
          var s = Kt(e, 1);
          if (s !== null) {
            var l = Je();
            Mt(s, e, 1, l);
          }
        }), nl(e, 1);
    }
  }, Ms = function(e) {
    if (e.tag === 13) {
      var t = Kt(e, 134217728);
      if (t !== null) {
        var i = Je();
        Mt(t, e, 134217728, i);
      }
      nl(e, 134217728);
    }
  }, ic = function(e) {
    if (e.tag === 13) {
      var t = hn(e), i = Kt(e, t);
      if (i !== null) {
        var s = Je();
        Mt(i, e, t, s);
      }
      nl(e, t);
    }
  }, oc = function() {
    return we;
  }, sc = function(e, t) {
    var i = we;
    try {
      return we = e, t();
    } finally {
      we = i;
    }
  }, Ss = function(e, t, i) {
    switch (t) {
      case "input":
        if (ps(e, i), t = i.name, i.type === "radio" && t != null) {
          for (i = e; i.parentNode; ) i = i.parentNode;
          for (i = i.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < i.length; t++) {
            var s = i[t];
            if (s !== e && s.form === e.form) {
              var l = Xi(s);
              if (!l) throw Error(o(90));
              Ru(s), ps(s, l);
            }
          }
        }
        break;
      case "textarea":
        ju(e, i);
        break;
      case "select":
        t = i.value, t != null && Wn(e, !!i.multiple, t, !1);
    }
  }, Wu = Qa, Hu = Vn;
  var Dy = { usingClientEntryPoint: !1, Events: [Yr, er, Xi, $u, Uu, Qa] }, li = { findFiberByHostInstance: Cn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Vy = { bundleType: li.bundleType, version: li.version, rendererPackageName: li.rendererPackageName, rendererConfig: li.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: I.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Qu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: li.findFiberByHostInstance || Ry, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var jo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!jo.isDisabled && jo.supportsFiber) try {
      Ai = jo.inject(Vy), Vt = jo;
    } catch {
    }
  }
  return at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Dy, at.createPortal = function(e, t) {
    var i = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!il(t)) throw Error(o(200));
    return My(e, t, null, i);
  }, at.createRoot = function(e, t) {
    if (!il(e)) throw Error(o(299));
    var i = !1, s = "", l = _f;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = tl(e, 1, !1, null, null, i, !1, s, l), e[$t] = t.current, Hr(e.nodeType === 8 ? e.parentNode : e), new rl(t);
  }, at.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Qu(t), e = e === null ? null : e.stateNode, e;
  }, at.flushSync = function(e) {
    return Vn(e);
  }, at.hydrate = function(e, t, i) {
    if (!Vo(t)) throw Error(o(200));
    return Lo(null, e, t, !0, i);
  }, at.hydrateRoot = function(e, t, i) {
    if (!il(e)) throw Error(o(405));
    var s = i != null && i.hydratedSources || null, l = !1, c = "", h = _f;
    if (i != null && (i.unstable_strictMode === !0 && (l = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onRecoverableError !== void 0 && (h = i.onRecoverableError)), t = Sf(t, null, e, 1, i ?? null, l, !1, c, h), e[$t] = t.current, Hr(e), s) for (e = 0; e < s.length; e++) i = s[e], l = i._getVersion, l = l(i._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [i, l] : t.mutableSourceEagerHydrationData.push(
      i,
      l
    );
    return new Do(t);
  }, at.render = function(e, t, i) {
    if (!Vo(t)) throw Error(o(200));
    return Lo(null, e, t, !1, i);
  }, at.unmountComponentAtNode = function(e) {
    if (!Vo(e)) throw Error(o(40));
    return e._reactRootContainer ? (Vn(function() {
      Lo(null, null, e, !1, function() {
        e._reactRootContainer = null, e[$t] = null;
      });
    }), !0) : !1;
  }, at.unstable_batchedUpdates = Qa, at.unstable_renderSubtreeIntoContainer = function(e, t, i, s) {
    if (!Vo(i)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Lo(e, t, i, !1, s);
  }, at.version = "18.3.1-next-f1338f8080-20240426", at;
}
var Df;
function By() {
  if (Df) return al.exports;
  Df = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), al.exports = Fy(), al.exports;
}
var Vf;
function $y() {
  if (Vf) return No;
  Vf = 1;
  var n = By();
  return No.createRoot = n.createRoot, No.hydrateRoot = n.hydrateRoot, No;
}
var Uy = $y(), U = ql();
const Jl = U.createContext({});
function eu(n) {
  const r = U.useRef(null);
  return r.current === null && (r.current = n()), r.current;
}
const Wy = typeof window < "u", tu = Wy ? U.useLayoutEffect : U.useEffect, as = /* @__PURE__ */ U.createContext(null);
function nu(n, r) {
  n.indexOf(r) === -1 && n.push(r);
}
function Xo(n, r) {
  const o = n.indexOf(r);
  o > -1 && n.splice(o, 1);
}
const Bt = (n, r, o) => o > r ? r : o < n ? n : o;
function Lf(n, r) {
  return r ? `${n}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${r}` : n;
}
let xi = () => {
}, xn = () => {
};
var eh;
typeof process < "u" && ((eh = process.env) == null ? void 0 : eh.NODE_ENV) !== "production" && (xi = (n, r, o) => {
  !n && typeof console < "u" && console.warn(Lf(r, o));
}, xn = (n, r, o) => {
  if (!n)
    throw new Error(Lf(r, o));
});
const Sn = {}, th = (n) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n), nh = (n) => typeof n == "object" && n !== null, rh = (n) => /^0[^.\s]+$/u.test(n);
// @__NO_SIDE_EFFECTS__
function ih(n) {
  let r;
  return () => (r === void 0 && (r = n()), r);
}
const kt = /* @__NO_SIDE_EFFECTS__ */ (n) => n, Si = (...n) => n.reduce((r, o) => (a) => o(r(a))), gi = /* @__NO_SIDE_EFFECTS__ */ (n, r, o) => {
  const a = r - n;
  return a ? (o - n) / a : 1;
};
class ru {
  constructor() {
    this.subscriptions = [];
  }
  add(r) {
    return nu(this.subscriptions, r), () => Xo(this.subscriptions, r);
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
const ut = /* @__NO_SIDE_EFFECTS__ */ (n) => n * 1e3, St = /* @__NO_SIDE_EFFECTS__ */ (n) => n / 1e3, oh = /* @__NO_SIDE_EFFECTS__ */ (n, r) => r ? n * (1e3 / r) : 0, sh = (n, r, o) => (((1 - 3 * o + 3 * r) * n + (3 * o - 6 * r)) * n + 3 * r) * n, Hy = 1e-7, Ky = 12;
function Gy(n, r, o, a, u) {
  let f, d, p = 0;
  do
    d = r + (o - r) / 2, f = sh(d, a, u) - n, f > 0 ? o = d : r = d;
  while (Math.abs(f) > Hy && ++p < Ky);
  return d;
}
// @__NO_SIDE_EFFECTS__
function ki(n, r, o, a) {
  if (n === r && o === a)
    return kt;
  const u = (f) => Gy(f, 0, 1, n, o);
  return (f) => f === 0 || f === 1 ? f : sh(u(f), r, a);
}
const ah = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => r <= 0.5 ? n(2 * r) / 2 : (2 - n(2 * (1 - r))) / 2, lh = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => 1 - n(1 - r), uh = /* @__PURE__ */ ki(0.33, 1.53, 0.69, 0.99), iu = /* @__PURE__ */ lh(uh), ch = /* @__PURE__ */ ah(iu), dh = (n) => n >= 1 ? 1 : (n *= 2) < 1 ? 0.5 * iu(n) : 0.5 * (2 - Math.pow(2, -10 * (n - 1))), ou = (n) => 1 - Math.sin(Math.acos(n)), fh = /* @__PURE__ */ lh(ou), ph = /* @__PURE__ */ ah(ou), Yy = /* @__PURE__ */ ki(0.42, 0, 1, 1), Qy = /* @__PURE__ */ ki(0, 0, 0.58, 1), hh = /* @__PURE__ */ ki(0.42, 0, 0.58, 1), Xy = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] != "number", mh = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] == "number", jf = {
  linear: kt,
  easeIn: Yy,
  easeInOut: hh,
  easeOut: Qy,
  circIn: ou,
  circInOut: ph,
  circOut: fh,
  backIn: iu,
  backInOut: ch,
  backOut: uh,
  anticipate: dh
}, Zy = (n) => typeof n == "string", Nf = (n) => {
  if (/* @__PURE__ */ mh(n)) {
    xn(n.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [r, o, a, u] = n;
    return /* @__PURE__ */ ki(r, o, a, u);
  } else if (Zy(n))
    return xn(jf[n] !== void 0, `Invalid easing type '${n}'`, "invalid-easing-type"), jf[n];
  return n;
}, zo = [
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
function qy(n) {
  let r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), a = !1, u = !1;
  const f = /* @__PURE__ */ new WeakSet();
  let d = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function p(y) {
    f.has(y) && (m.schedule(y), n()), y(d);
  }
  const m = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (y, g = !1, v = !1) => {
      const C = v && a ? r : o;
      return g && f.add(y), C.add(y), y;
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
      const g = r;
      r = o, o = g, r.forEach(p), r.clear(), a = !1, u && (u = !1, m.process(y));
    }
  };
  return m;
}
const Jy = 40;
function gh(n, r) {
  let o = !1, a = !0;
  const u = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, f = () => o = !0, d = zo.reduce((F, I) => (F[I] = qy(f), F), {}), { setup: p, read: m, resolveKeyframes: y, preUpdate: g, update: v, preRender: x, render: C, postRender: P } = d, R = () => {
    const F = Sn.useManualTiming, I = F ? u.timestamp : performance.now();
    o = !1, F || (u.delta = a ? 1e3 / 60 : Math.max(Math.min(I - u.timestamp, Jy), 1)), u.timestamp = I, u.isProcessing = !0, p.process(u), m.process(u), y.process(u), g.process(u), v.process(u), x.process(u), C.process(u), P.process(u), u.isProcessing = !1, o && r && (a = !1, n(R));
  }, M = () => {
    o = !0, a = !0, u.isProcessing || n(R);
  };
  return { schedule: zo.reduce((F, I) => {
    const Z = d[I];
    return F[I] = (ie, te = !1, j = !1) => (o || M(), Z.schedule(ie, te, j)), F;
  }, {}), cancel: (F) => {
    for (let I = 0; I < zo.length; I++)
      d[zo[I]].cancel(F);
  }, state: u, steps: d };
}
const { schedule: Se, cancel: kn, state: Ke, steps: cl } = /* @__PURE__ */ gh(typeof requestAnimationFrame < "u" ? requestAnimationFrame : kt, !0);
let $o;
function ev() {
  $o = void 0;
}
const et = {
  now: () => ($o === void 0 && et.set(Ke.isProcessing || Sn.useManualTiming ? Ke.timestamp : performance.now()), $o),
  set: (n) => {
    $o = n, queueMicrotask(ev);
  }
}, yh = (n) => (r) => typeof r == "string" && r.startsWith(n), vh = /* @__PURE__ */ yh("--"), tv = /* @__PURE__ */ yh("var(--"), su = (n) => tv(n) ? nv.test(n.split("/*")[0].trim()) : !1, nv = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function zf(n) {
  return typeof n != "string" ? !1 : n.split("/*")[0].includes("var(--");
}
const Sr = {
  test: (n) => typeof n == "number",
  parse: parseFloat,
  transform: (n) => n
}, yi = {
  ...Sr,
  transform: (n) => Bt(0, 1, n)
}, Io = {
  ...Sr,
  default: 1
}, fi = (n) => Math.round(n * 1e5) / 1e5, au = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function rv(n) {
  return n == null;
}
const iv = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, lu = (n, r) => (o) => !!(typeof o == "string" && iv.test(o) && o.startsWith(n) || r && !rv(o) && Object.prototype.hasOwnProperty.call(o, r)), wh = (n, r, o) => (a) => {
  if (typeof a != "string")
    return a;
  const [u, f, d, p] = a.match(au);
  return {
    [n]: parseFloat(u),
    [r]: parseFloat(f),
    [o]: parseFloat(d),
    alpha: p !== void 0 ? parseFloat(p) : 1
  };
}, ov = (n) => Bt(0, 255, n), dl = {
  ...Sr,
  transform: (n) => Math.round(ov(n))
}, On = {
  test: /* @__PURE__ */ lu("rgb", "red"),
  parse: /* @__PURE__ */ wh("red", "green", "blue"),
  transform: ({ red: n, green: r, blue: o, alpha: a = 1 }) => "rgba(" + dl.transform(n) + ", " + dl.transform(r) + ", " + dl.transform(o) + ", " + fi(yi.transform(a)) + ")"
};
function sv(n) {
  let r = "", o = "", a = "", u = "";
  return n.length > 5 ? (r = n.substring(1, 3), o = n.substring(3, 5), a = n.substring(5, 7), u = n.substring(7, 9)) : (r = n.substring(1, 2), o = n.substring(2, 3), a = n.substring(3, 4), u = n.substring(4, 5), r += r, o += o, a += a, u += u), {
    red: parseInt(r, 16),
    green: parseInt(o, 16),
    blue: parseInt(a, 16),
    alpha: u ? parseInt(u, 16) / 255 : 1
  };
}
const Pl = {
  test: /* @__PURE__ */ lu("#"),
  parse: sv,
  transform: On.transform
}, _i = /* @__NO_SIDE_EFFECTS__ */ (n) => ({
  test: (r) => typeof r == "string" && r.endsWith(n) && r.split(" ").length === 1,
  parse: parseFloat,
  transform: (r) => `${r}${n}`
}), Zt = /* @__PURE__ */ _i("deg"), Ft = /* @__PURE__ */ _i("%"), X = /* @__PURE__ */ _i("px"), av = /* @__PURE__ */ _i("vh"), lv = /* @__PURE__ */ _i("vw"), If = {
  ...Ft,
  parse: (n) => Ft.parse(n) / 100,
  transform: (n) => Ft.transform(n * 100)
}, gr = {
  test: /* @__PURE__ */ lu("hsl", "hue"),
  parse: /* @__PURE__ */ wh("hue", "saturation", "lightness"),
  transform: ({ hue: n, saturation: r, lightness: o, alpha: a = 1 }) => "hsla(" + Math.round(n) + ", " + Ft.transform(fi(r)) + ", " + Ft.transform(fi(o)) + ", " + fi(yi.transform(a)) + ")"
}, ze = {
  test: (n) => On.test(n) || Pl.test(n) || gr.test(n),
  parse: (n) => On.test(n) ? On.parse(n) : gr.test(n) ? gr.parse(n) : Pl.parse(n),
  transform: (n) => typeof n == "string" ? n : n.hasOwnProperty("red") ? On.transform(n) : gr.transform(n),
  getAnimatableNone: (n) => {
    const r = ze.parse(n);
    return r.alpha = 0, ze.transform(r);
  }
}, uv = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function cv(n) {
  var r, o;
  return isNaN(n) && typeof n == "string" && (((r = n.match(au)) == null ? void 0 : r.length) || 0) + (((o = n.match(uv)) == null ? void 0 : o.length) || 0) > 0;
}
const xh = "number", Sh = "color", dv = "var", fv = "var(", Of = "${}", pv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function wr(n) {
  const r = n.toString(), o = [], a = {
    color: [],
    number: [],
    var: []
  }, u = [];
  let f = 0;
  const p = r.replace(pv, (m) => (ze.test(m) ? (a.color.push(f), u.push(Sh), o.push(ze.parse(m))) : m.startsWith(fv) ? (a.var.push(f), u.push(dv), o.push(m)) : (a.number.push(f), u.push(xh), o.push(parseFloat(m))), ++f, Of)).split(Of);
  return { values: o, split: p, indexes: a, types: u };
}
function hv(n) {
  return wr(n).values;
}
function kh({ split: n, types: r }) {
  const o = n.length;
  return (a) => {
    let u = "";
    for (let f = 0; f < o; f++)
      if (u += n[f], a[f] !== void 0) {
        const d = r[f];
        d === xh ? u += fi(a[f]) : d === Sh ? u += ze.transform(a[f]) : u += a[f];
      }
    return u;
  };
}
function mv(n) {
  return kh(wr(n));
}
const gv = (n) => typeof n == "number" ? 0 : ze.test(n) ? ze.getAnimatableNone(n) : n, yv = (n, r) => typeof n == "number" ? r != null && r.trim().endsWith("/") ? n : 0 : gv(n);
function vv(n) {
  const r = wr(n);
  return kh(r)(r.values.map((a, u) => yv(a, r.split[u])));
}
const Dt = {
  test: cv,
  parse: hv,
  createTransformer: mv,
  getAnimatableNone: vv
};
function fl(n, r, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? n + (r - n) * 6 * o : o < 1 / 2 ? r : o < 2 / 3 ? n + (r - n) * (2 / 3 - o) * 6 : n;
}
function wv({ hue: n, saturation: r, lightness: o, alpha: a }) {
  n /= 360, r /= 100, o /= 100;
  let u = 0, f = 0, d = 0;
  if (!r)
    u = f = d = o;
  else {
    const p = o < 0.5 ? o * (1 + r) : o + r - o * r, m = 2 * o - p;
    u = fl(m, p, n + 1 / 3), f = fl(m, p, n), d = fl(m, p, n - 1 / 3);
  }
  return {
    red: Math.round(u * 255),
    green: Math.round(f * 255),
    blue: Math.round(d * 255),
    alpha: a
  };
}
function Zo(n, r) {
  return (o) => o > 0 ? r : n;
}
const xe = (n, r, o) => n + (r - n) * o, pl = (n, r, o) => {
  const a = n * n, u = o * (r * r - a) + a;
  return u < 0 ? 0 : Math.sqrt(u);
}, xv = [Pl, On, gr], Sv = (n) => xv.find((r) => r.test(n));
function Ff(n) {
  const r = Sv(n);
  if (xi(!!r, `'${n}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !r)
    return !1;
  let o = r.parse(n);
  return r === gr && (o = wv(o)), o;
}
const Bf = (n, r) => {
  const o = Ff(n), a = Ff(r);
  if (!o || !a)
    return Zo(n, r);
  const u = { ...o };
  return (f) => (u.red = pl(o.red, a.red, f), u.green = pl(o.green, a.green, f), u.blue = pl(o.blue, a.blue, f), u.alpha = xe(o.alpha, a.alpha, f), On.transform(u));
}, El = /* @__PURE__ */ new Set(["none", "hidden"]);
function kv(n, r) {
  return El.has(n) ? (o) => o <= 0 ? n : r : (o) => o >= 1 ? r : n;
}
function _v(n, r) {
  return (o) => xe(n, r, o);
}
function uu(n) {
  return typeof n == "number" ? _v : typeof n == "string" ? su(n) ? Zo : ze.test(n) ? Bf : Tv : Array.isArray(n) ? _h : typeof n == "object" ? ze.test(n) ? Bf : bv : Zo;
}
function _h(n, r) {
  const o = [...n], a = o.length, u = n.map((f, d) => uu(f)(f, r[d]));
  return (f) => {
    for (let d = 0; d < a; d++)
      o[d] = u[d](f);
    return o;
  };
}
function bv(n, r) {
  const o = { ...n, ...r }, a = {};
  for (const u in o)
    n[u] !== void 0 && r[u] !== void 0 && (a[u] = uu(n[u])(n[u], r[u]));
  return (u) => {
    for (const f in a)
      o[f] = a[f](u);
    return o;
  };
}
function Cv(n, r) {
  const o = [], a = { color: 0, var: 0, number: 0 };
  for (let u = 0; u < r.values.length; u++) {
    const f = r.types[u], d = n.indexes[f][a[f]], p = n.values[d] ?? 0;
    o[u] = p, a[f]++;
  }
  return o;
}
const Tv = (n, r) => {
  const o = Dt.createTransformer(r), a = wr(n), u = wr(r);
  return a.indexes.var.length === u.indexes.var.length && a.indexes.color.length === u.indexes.color.length && a.indexes.number.length >= u.indexes.number.length ? El.has(n) && !u.values.length || El.has(r) && !a.values.length ? kv(n, r) : Si(_h(Cv(a, u), u.values), o) : (xi(!0, `Complex values '${n}' and '${r}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Zo(n, r));
};
function bh(n, r, o) {
  return typeof n == "number" && typeof r == "number" && typeof o == "number" ? xe(n, r, o) : uu(n)(n, r);
}
const Pv = (n) => {
  const r = ({ timestamp: o }) => n(o);
  return {
    start: (o = !0) => Se.update(r, o),
    stop: () => kn(r),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ke.isProcessing ? Ke.timestamp : et.now()
  };
}, Ch = (n, r, o = 10) => {
  let a = "";
  const u = Math.max(Math.round(r / o), 2);
  for (let f = 0; f < u; f++)
    a += Math.round(n(f / (u - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, qo = 2e4;
function cu(n) {
  let r = 0;
  const o = 50;
  let a = n.next(r);
  for (; !a.done && r < qo; )
    r += o, a = n.next(r);
  return r >= qo ? 1 / 0 : r;
}
function Ev(n, r = 100, o) {
  const a = o({ ...n, keyframes: [0, r] }), u = Math.min(cu(a), qo);
  return {
    type: "keyframes",
    ease: (f) => a.next(u * f).value / r,
    duration: /* @__PURE__ */ St(u)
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
function Ml(n, r) {
  return n * Math.sqrt(1 - r * r);
}
const Mv = 12;
function Rv(n, r, o) {
  let a = o;
  for (let u = 1; u < Mv; u++)
    a = a - n(a) / r(a);
  return a;
}
const hl = 1e-3;
function Av({ duration: n = Ae.duration, bounce: r = Ae.bounce, velocity: o = Ae.velocity, mass: a = Ae.mass }) {
  let u, f;
  xi(n <= /* @__PURE__ */ ut(Ae.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let d = 1 - r;
  d = Bt(Ae.minDamping, Ae.maxDamping, d), n = Bt(Ae.minDuration, Ae.maxDuration, /* @__PURE__ */ St(n)), d < 1 ? (u = (y) => {
    const g = y * d, v = g * n, x = g - o, C = Ml(y, d), P = Math.exp(-v);
    return hl - x / C * P;
  }, f = (y) => {
    const v = y * d * n, x = v * o + o, C = Math.pow(d, 2) * Math.pow(y, 2) * n, P = Math.exp(-v), R = Ml(Math.pow(y, 2), d);
    return (-u(y) + hl > 0 ? -1 : 1) * ((x - C) * P) / R;
  }) : (u = (y) => {
    const g = Math.exp(-y * n), v = (y - o) * n + 1;
    return -hl + g * v;
  }, f = (y) => {
    const g = Math.exp(-y * n), v = (o - y) * (n * n);
    return g * v;
  });
  const p = 5 / n, m = Rv(u, f, p);
  if (n = /* @__PURE__ */ ut(n), isNaN(m))
    return {
      stiffness: Ae.stiffness,
      damping: Ae.damping,
      duration: n
    };
  {
    const y = Math.pow(m, 2) * a;
    return {
      stiffness: y,
      damping: d * 2 * Math.sqrt(a * y),
      duration: n
    };
  }
}
const Dv = ["duration", "bounce"], Vv = ["stiffness", "damping", "mass"];
function $f(n, r) {
  return r.some((o) => n[o] !== void 0);
}
function Lv(n) {
  let r = {
    velocity: Ae.velocity,
    stiffness: Ae.stiffness,
    damping: Ae.damping,
    mass: Ae.mass,
    isResolvedFromDuration: !1,
    ...n
  };
  if (!$f(n, Vv) && $f(n, Dv))
    if (r.velocity = 0, n.visualDuration) {
      const o = n.visualDuration, a = 2 * Math.PI / (o * 1.2), u = a * a, f = 2 * Bt(0.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(u);
      r = {
        ...r,
        mass: Ae.mass,
        stiffness: u,
        damping: f
      };
    } else {
      const o = Av({ ...n, velocity: 0 });
      r = {
        ...r,
        ...o,
        mass: Ae.mass
      }, r.isResolvedFromDuration = !0;
    }
  return r;
}
function Jo(n = Ae.visualDuration, r = Ae.bounce) {
  const o = typeof n != "object" ? {
    visualDuration: n,
    keyframes: [0, 1],
    bounce: r
  } : n;
  let { restSpeed: a, restDelta: u } = o;
  const f = o.keyframes[0], d = o.keyframes[o.keyframes.length - 1], p = { done: !1, value: f }, { stiffness: m, damping: y, mass: g, duration: v, velocity: x, isResolvedFromDuration: C } = Lv({
    ...o,
    velocity: -/* @__PURE__ */ St(o.velocity || 0)
  }), P = x || 0, R = y / (2 * Math.sqrt(m * g)), M = d - f, D = /* @__PURE__ */ St(Math.sqrt(m / g)), W = Math.abs(M) < 5;
  a || (a = W ? Ae.restSpeed.granular : Ae.restSpeed.default), u || (u = W ? Ae.restDelta.granular : Ae.restDelta.default);
  let F, I, Z, ie, te, j;
  if (R < 1)
    Z = Ml(D, R), ie = (P + R * D * M) / Z, F = (O) => {
      const pe = Math.exp(-R * D * O);
      return d - pe * (ie * Math.sin(Z * O) + M * Math.cos(Z * O));
    }, te = R * D * ie + M * Z, j = R * D * M - ie * Z, I = (O) => Math.exp(-R * D * O) * (te * Math.sin(Z * O) + j * Math.cos(Z * O));
  else if (R === 1) {
    F = (pe) => d - Math.exp(-D * pe) * (M + (P + D * M) * pe);
    const O = P + D * M;
    I = (pe) => Math.exp(-D * pe) * (D * O * pe - P);
  } else {
    const O = D * Math.sqrt(R * R - 1);
    F = (ae) => {
      const De = Math.exp(-R * D * ae), le = Math.min(O * ae, 300);
      return d - De * ((P + R * D * M) * Math.sinh(le) + O * M * Math.cosh(le)) / O;
    };
    const pe = (P + R * D * M) / O, se = R * D * pe - M * O, ce = R * D * M - pe * O;
    I = (ae) => {
      const De = Math.exp(-R * D * ae), le = Math.min(O * ae, 300);
      return De * (se * Math.sinh(le) + ce * Math.cosh(le));
    };
  }
  const H = {
    calculatedDuration: C && v || null,
    velocity: (O) => /* @__PURE__ */ ut(I(O)),
    next: (O) => {
      if (!C && R < 1) {
        const se = Math.exp(-R * D * O), ce = Math.sin(Z * O), ae = Math.cos(Z * O), De = d - se * (ie * ce + M * ae), le = /* @__PURE__ */ ut(se * (te * ce + j * ae));
        return p.done = Math.abs(le) <= a && Math.abs(d - De) <= u, p.value = p.done ? d : De, p;
      }
      const pe = F(O);
      if (C)
        p.done = O >= v;
      else {
        const se = /* @__PURE__ */ ut(I(O));
        p.done = Math.abs(se) <= a && Math.abs(d - pe) <= u;
      }
      return p.value = p.done ? d : pe, p;
    },
    toString: () => {
      const O = Math.min(cu(H), qo), pe = Ch((se) => H.next(O * se).value, O, 30);
      return O + "ms " + pe;
    },
    toTransition: () => {
    }
  };
  return H;
}
Jo.applyToOptions = (n) => {
  const r = Ev(n, 100, Jo);
  return n.ease = r.ease, n.duration = /* @__PURE__ */ ut(r.duration), n.type = "keyframes", n;
};
const jv = 5;
function Th(n, r, o) {
  const a = Math.max(r - jv, 0);
  return /* @__PURE__ */ oh(o - n(a), r - a);
}
function Rl({ keyframes: n, velocity: r = 0, power: o = 0.8, timeConstant: a = 325, bounceDamping: u = 10, bounceStiffness: f = 500, modifyTarget: d, min: p, max: m, restDelta: y = 0.5, restSpeed: g }) {
  const v = n[0], x = {
    done: !1,
    value: v
  }, C = (j) => p !== void 0 && j < p || m !== void 0 && j > m, P = (j) => p === void 0 ? m : m === void 0 || Math.abs(p - j) < Math.abs(m - j) ? p : m;
  let R = o * r;
  const M = v + R, D = d === void 0 ? M : d(M);
  D !== M && (R = D - v);
  const W = (j) => -R * Math.exp(-j / a), F = (j) => D + W(j), I = (j) => {
    const H = W(j), O = F(j);
    x.done = Math.abs(H) <= y, x.value = x.done ? D : O;
  };
  let Z, ie;
  const te = (j) => {
    C(x.value) && (Z = j, ie = Jo({
      keyframes: [x.value, P(x.value)],
      velocity: Th(F, j, x.value),
      // TODO: This should be passing * 1000
      damping: u,
      stiffness: f,
      restDelta: y,
      restSpeed: g
    }));
  };
  return te(0), {
    calculatedDuration: null,
    next: (j) => {
      let H = !1;
      return !ie && Z === void 0 && (H = !0, I(j), te(j)), Z !== void 0 && j >= Z ? ie.next(j - Z) : (!H && I(j), x);
    }
  };
}
function Nv(n, r, o) {
  const a = [], u = o || Sn.mix || bh, f = n.length - 1;
  for (let d = 0; d < f; d++) {
    let p = u(n[d], n[d + 1]);
    if (r) {
      const m = Array.isArray(r) ? r[d] || kt : r;
      p = Si(m, p);
    }
    a.push(p);
  }
  return a;
}
function zv(n, r, { clamp: o = !0, ease: a, mixer: u } = {}) {
  const f = n.length;
  if (xn(f === r.length, "Both input and output ranges must be the same length", "range-length"), f === 1)
    return () => r[0];
  if (f === 2 && r[0] === r[1])
    return () => r[1];
  const d = n[0] === n[1];
  n[0] > n[f - 1] && (n = [...n].reverse(), r = [...r].reverse());
  const p = Nv(r, a, u), m = p.length, y = (g) => {
    if (d && g < n[0])
      return r[0];
    let v = 0;
    if (m > 1)
      for (; v < n.length - 2 && !(g < n[v + 1]); v++)
        ;
    const x = /* @__PURE__ */ gi(n[v], n[v + 1], g);
    return p[v](x);
  };
  return o ? (g) => y(Bt(n[0], n[f - 1], g)) : y;
}
function Iv(n, r) {
  const o = n[n.length - 1];
  for (let a = 1; a <= r; a++) {
    const u = /* @__PURE__ */ gi(0, r, a);
    n.push(xe(o, 1, u));
  }
}
function Ov(n) {
  const r = [0];
  return Iv(r, n.length - 1), r;
}
function Fv(n, r) {
  return n.map((o) => o * r);
}
function Bv(n, r) {
  return n.map(() => r || hh).splice(0, n.length - 1);
}
function pi({ duration: n = 300, keyframes: r, times: o, ease: a = "easeInOut" }) {
  const u = /* @__PURE__ */ Xy(a) ? a.map(Nf) : Nf(a), f = {
    done: !1,
    value: r[0]
  }, d = Fv(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    o && o.length === r.length ? o : Ov(r),
    n
  ), p = zv(d, r, {
    ease: Array.isArray(u) ? u : Bv(r, u)
  });
  return {
    calculatedDuration: n,
    next: (m) => (f.value = p(m), f.done = m >= n, f)
  };
}
const $v = (n) => n !== null;
function ls(n, { repeat: r, repeatType: o = "loop" }, a, u = 1) {
  const f = n.filter($v), p = u < 0 || r && o !== "loop" && r % 2 === 1 ? 0 : f.length - 1;
  return !p || a === void 0 ? f[p] : a;
}
const Uv = {
  decay: Rl,
  inertia: Rl,
  tween: pi,
  keyframes: pi,
  spring: Jo
};
function Ph(n) {
  typeof n.type == "string" && (n.type = Uv[n.type]);
}
class du {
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
const Wv = (n) => n / 100;
class es extends du {
  constructor(r) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var a, u;
      const { motionValue: o } = this.options;
      o && o.updatedAt !== et.now() && this.tick(et.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (u = (a = this.options).onStop) == null || u.call(a));
    }, this.options = r, this.initAnimation(), this.play(), r.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: r } = this;
    Ph(r);
    const { type: o = pi, repeat: a = 0, repeatDelay: u = 0, repeatType: f, velocity: d = 0 } = r;
    let { keyframes: p } = r;
    const m = o || pi;
    m !== pi && typeof p[0] != "number" && (this.mixKeyframes = Si(Wv, bh(p[0], p[1])), p = [0, 100]);
    const y = m({ ...r, keyframes: p });
    f === "mirror" && (this.mirroredGenerator = m({
      ...r,
      keyframes: [...p].reverse(),
      velocity: -d
    })), y.calculatedDuration === null && (y.calculatedDuration = cu(y));
    const { calculatedDuration: g } = y;
    this.calculatedDuration = g, this.resolvedDuration = g + u, this.totalDuration = this.resolvedDuration * (a + 1) - u, this.generator = y;
  }
  updateTime(r) {
    const o = Math.round(r - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = o;
  }
  tick(r, o = !1) {
    const { generator: a, totalDuration: u, mixKeyframes: f, mirroredGenerator: d, resolvedDuration: p, calculatedDuration: m } = this;
    if (this.startTime === null)
      return a.next(0);
    const { delay: y = 0, keyframes: g, repeat: v, repeatType: x, repeatDelay: C, type: P, onUpdate: R, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, r) : this.speed < 0 && (this.startTime = Math.min(r - u / this.speed, this.startTime)), o ? this.currentTime = r : this.updateTime(r);
    const D = this.currentTime - y * (this.playbackSpeed >= 0 ? 1 : -1), W = this.playbackSpeed >= 0 ? D < 0 : D > u;
    this.currentTime = Math.max(D, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = u);
    let F = this.currentTime, I = a;
    if (v) {
      const j = Math.min(this.currentTime, u) / p;
      let H = Math.floor(j), O = j % 1;
      !O && j >= 1 && (O = 1), O === 1 && H--, H = Math.min(H, v + 1), !!(H % 2) && (x === "reverse" ? (O = 1 - O, C && (O -= C / p)) : x === "mirror" && (I = d)), F = Bt(0, 1, O) * p;
    }
    let Z;
    W ? (this.delayState.value = g[0], Z = this.delayState) : Z = I.next(F), f && !W && (Z.value = f(Z.value));
    let { done: ie } = Z;
    !W && m !== null && (ie = this.playbackSpeed >= 0 ? this.currentTime >= u : this.currentTime <= 0);
    const te = this.holdTime === null && (this.state === "finished" || this.state === "running" && ie);
    return te && P !== Rl && (Z.value = ls(g, this.options, M, this.speed)), R && R(Z.value), te && this.finish(), Z;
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
    return /* @__PURE__ */ St(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ St(r);
  }
  get time() {
    return /* @__PURE__ */ St(this.currentTime);
  }
  set time(r) {
    r = /* @__PURE__ */ ut(r), this.currentTime = r, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = r : this.driver && (this.startTime = this.driver.now() - r / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = r, this.tick(r));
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
    return Th((a) => this.generator.next(a).value, r, o);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(r) {
    const o = this.playbackSpeed !== r;
    o && this.driver && this.updateTime(et.now()), this.playbackSpeed = r, o && this.driver && (this.time = /* @__PURE__ */ St(this.currentTime));
  }
  play() {
    var u, f;
    if (this.isStopped)
      return;
    const { driver: r = Pv, startTime: o } = this.options;
    this.driver || (this.driver = r((d) => this.tick(d))), (f = (u = this.options).onPlay) == null || f.call(u);
    const a = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = a) : this.holdTime !== null ? this.startTime = a - this.holdTime : this.startTime || (this.startTime = o ?? a), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(et.now()), this.holdTime = this.currentTime;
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
function Hv(n) {
  for (let r = 1; r < n.length; r++)
    n[r] ?? (n[r] = n[r - 1]);
}
const Fn = (n) => n * 180 / Math.PI, Al = (n) => {
  const r = Fn(Math.atan2(n[1], n[0]));
  return Dl(r);
}, Kv = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (n) => (Math.abs(n[0]) + Math.abs(n[3])) / 2,
  rotate: Al,
  rotateZ: Al,
  skewX: (n) => Fn(Math.atan(n[1])),
  skewY: (n) => Fn(Math.atan(n[2])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[2])) / 2
}, Dl = (n) => (n = n % 360, n < 0 && (n += 360), n), Uf = Al, Wf = (n) => Math.sqrt(n[0] * n[0] + n[1] * n[1]), Hf = (n) => Math.sqrt(n[4] * n[4] + n[5] * n[5]), Gv = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Wf,
  scaleY: Hf,
  scale: (n) => (Wf(n) + Hf(n)) / 2,
  rotateX: (n) => Dl(Fn(Math.atan2(n[6], n[5]))),
  rotateY: (n) => Dl(Fn(Math.atan2(-n[2], n[0]))),
  rotateZ: Uf,
  rotate: Uf,
  skewX: (n) => Fn(Math.atan(n[4])),
  skewY: (n) => Fn(Math.atan(n[1])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[4])) / 2
};
function Vl(n) {
  return n.includes("scale") ? 1 : 0;
}
function Ll(n, r) {
  if (!n || n === "none")
    return Vl(r);
  const o = n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let a, u;
  if (o)
    a = Gv, u = o;
  else {
    const p = n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    a = Kv, u = p;
  }
  if (!u)
    return Vl(r);
  const f = a[r], d = u[1].split(",").map(Qv);
  return typeof f == "function" ? f(d) : d[f];
}
const Yv = (n, r) => {
  const { transform: o = "none" } = getComputedStyle(n);
  return Ll(o, r);
};
function Qv(n) {
  return parseFloat(n.trim());
}
const kr = [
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
], _r = /* @__PURE__ */ new Set([...kr, "pathRotation"]), Kf = (n) => n === Sr || n === X, Xv = /* @__PURE__ */ new Set(["x", "y", "z"]), Zv = kr.filter((n) => !Xv.has(n));
function qv(n) {
  const r = [];
  return Zv.forEach((o) => {
    const a = n.getValue(o);
    a !== void 0 && (r.push([o, a.get()]), a.set(o.startsWith("scale") ? 1 : 0));
  }), r;
}
const wn = {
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
  x: (n, { transform: r }) => Ll(r, "x"),
  y: (n, { transform: r }) => Ll(r, "y")
};
wn.translateX = wn.x;
wn.translateY = wn.y;
const Bn = /* @__PURE__ */ new Set();
let jl = !1, Nl = !1, zl = !1;
function Eh() {
  if (Nl) {
    const n = Array.from(Bn).filter((a) => a.needsMeasurement), r = new Set(n.map((a) => a.element)), o = /* @__PURE__ */ new Map();
    r.forEach((a) => {
      const u = qv(a);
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
  Nl = !1, jl = !1, Bn.forEach((n) => n.complete(zl)), Bn.clear();
}
function Mh() {
  Bn.forEach((n) => {
    n.readKeyframes(), n.needsMeasurement && (Nl = !0);
  });
}
function Jv() {
  zl = !0, Mh(), Eh(), zl = !1;
}
class fu {
  constructor(r, o, a, u, f, d = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...r], this.onComplete = o, this.name = a, this.motionValue = u, this.element = f, this.isAsync = d;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Bn.add(this), jl || (jl = !0, Se.read(Mh), Se.resolveKeyframes(Eh))) : (this.readKeyframes(), this.complete());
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
    Hv(r);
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, r), Bn.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Bn.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const e0 = (n) => n.startsWith("--");
function Rh(n, r, o) {
  e0(r) ? n.style.setProperty(r, o) : n.style[r] = o;
}
const t0 = {};
function Ah(n, r) {
  const o = /* @__PURE__ */ ih(n);
  return () => t0[r] ?? o();
}
const n0 = /* @__PURE__ */ Ah(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Dh = /* @__PURE__ */ Ah(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), di = ([n, r, o, a]) => `cubic-bezier(${n}, ${r}, ${o}, ${a})`, Gf = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ di([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ di([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ di([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ di([0.33, 1.53, 0.69, 0.99])
};
function Vh(n, r) {
  if (n)
    return typeof n == "function" ? Dh() ? Ch(n, r) : "ease-out" : /* @__PURE__ */ mh(n) ? di(n) : Array.isArray(n) ? n.map((o) => Vh(o, r) || Gf.easeOut) : Gf[n];
}
function r0(n, r, o, { delay: a = 0, duration: u = 300, repeat: f = 0, repeatType: d = "loop", ease: p = "easeOut", times: m } = {}, y = void 0) {
  const g = {
    [r]: o
  };
  m && (g.offset = m);
  const v = Vh(p, u);
  Array.isArray(v) && (g.easing = v);
  const x = {
    delay: a,
    duration: u,
    easing: Array.isArray(v) ? "linear" : v,
    fill: "both",
    iterations: f + 1,
    direction: d === "reverse" ? "alternate" : "normal"
  };
  return y && (x.pseudoElement = y), n.animate(g, x);
}
function Lh(n) {
  return typeof n == "function" && "applyToOptions" in n;
}
function i0({ type: n, ...r }) {
  return Lh(n) && Dh() ? n.applyToOptions(r) : (r.duration ?? (r.duration = 300), r.ease ?? (r.ease = "easeOut"), r);
}
class jh extends du {
  constructor(r) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !r)
      return;
    const { element: o, name: a, keyframes: u, pseudoElement: f, allowFlatten: d = !1, finalKeyframe: p, onComplete: m } = r;
    this.isPseudoElement = !!f, this.allowFlatten = d, this.options = r, xn(typeof r.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const y = i0(r);
    this.animation = r0(o, a, u, y, f), y.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !f) {
        const g = ls(u, this.options, p, this.speed);
        this.updateMotionValue && this.updateMotionValue(g), Rh(o, a, g), this.animation.cancel();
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
    return /* @__PURE__ */ St(Number(r));
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ St(r);
  }
  get time() {
    return /* @__PURE__ */ St(Number(this.animation.currentTime) || 0);
  }
  set time(r) {
    const o = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ut(r), o && this.animation.pause();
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
    return this.allowFlatten && ((f = this.animation.effect) == null || f.updateTiming({ easing: "linear" })), this.animation.onfinish = null, r && n0() ? (this.animation.timeline = r, o && (this.animation.rangeStart = o), a && (this.animation.rangeEnd = a), kt) : u(this);
  }
}
const Nh = {
  anticipate: dh,
  backInOut: ch,
  circInOut: ph
};
function o0(n) {
  return n in Nh;
}
function s0(n) {
  typeof n.ease == "string" && o0(n.ease) && (n.ease = Nh[n.ease]);
}
const ml = 10;
class a0 extends jh {
  constructor(r) {
    s0(r), Ph(r), super(r), r.startTime !== void 0 && r.autoplay !== !1 && (this.startTime = r.startTime), this.options = r;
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
    const p = new es({
      ...d,
      autoplay: !1
    }), m = Math.max(ml, et.now() - this.startTime), y = Bt(0, ml, m - ml), g = p.sample(m).value, { name: v } = this.options;
    f && v && Rh(f, v, g), o.setWithVelocity(p.sample(Math.max(0, m - y)).value, g, y), p.stop();
  }
}
const Yf = (n, r) => r === "zIndex" ? !1 : !!(typeof n == "number" || Array.isArray(n) || typeof n == "string" && // It's animatable if we have a string
(Dt.test(n) || n === "0") && // And it contains numbers and/or colors
!n.startsWith("url("));
function l0(n) {
  const r = n[0];
  if (n.length === 1)
    return !0;
  for (let o = 0; o < n.length; o++)
    if (n[o] !== r)
      return !0;
}
function u0(n, r, o, a) {
  const u = n[0];
  if (u === null)
    return !1;
  if (r === "display" || r === "visibility")
    return !0;
  const f = n[n.length - 1], d = Yf(u, r), p = Yf(f, r);
  return xi(d === p, `You are trying to animate ${r} from "${u}" to "${f}". "${d ? f : u}" is not an animatable value.`, "value-not-animatable"), !d || !p ? !1 : l0(n) || (o === "spring" || Lh(o)) && a;
}
function Il(n) {
  n.duration = 0, n.type = "keyframes";
}
const zh = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), c0 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function d0(n) {
  for (let r = 0; r < n.length; r++)
    if (typeof n[r] == "string" && c0.test(n[r]))
      return !0;
  return !1;
}
const f0 = /* @__PURE__ */ new Set([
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
]), p0 = /* @__PURE__ */ ih(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function h0(n) {
  var v;
  const { motionValue: r, name: o, repeatDelay: a, repeatType: u, damping: f, type: d, keyframes: p } = n, m = (v = r == null ? void 0 : r.owner) == null ? void 0 : v.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: y, transformTemplate: g } = r.owner.getProps();
  return p0() && o && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (zh.has(o) || f0.has(o) && d0(p)) && (o !== "transform" || !g) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !y && !a && u !== "mirror" && f !== 0 && d !== "inertia";
}
const m0 = 40;
class g0 extends du {
  constructor({ autoplay: r = !0, delay: o = 0, type: a = "keyframes", repeat: u = 0, repeatDelay: f = 0, repeatType: d = "loop", keyframes: p, name: m, motionValue: y, element: g, ...v }) {
    var P;
    super(), this.stop = () => {
      var R, M;
      this._animation && (this._animation.stop(), (R = this.stopTimeline) == null || R.call(this)), (M = this.keyframeResolver) == null || M.cancel();
    }, this.createdAt = et.now();
    const x = {
      autoplay: r,
      delay: o,
      type: a,
      repeat: u,
      repeatDelay: f,
      repeatType: d,
      name: m,
      motionValue: y,
      element: g,
      ...v
    }, C = (g == null ? void 0 : g.KeyframeResolver) || fu;
    this.keyframeResolver = new C(p, (R, M, D) => this.onKeyframesResolved(R, M, x, !D), m, y, g), (P = this.keyframeResolver) == null || P.scheduleResolve();
  }
  onKeyframesResolved(r, o, a, u) {
    var D, W;
    this.keyframeResolver = void 0;
    const { name: f, type: d, velocity: p, delay: m, isHandoff: y, onUpdate: g } = a;
    this.resolvedAt = et.now();
    let v = !0;
    u0(r, f, d, p) || (v = !1, (Sn.instantAnimations || !m) && (g == null || g(ls(r, a, o))), r[0] = r[r.length - 1], Il(a), a.repeat = 0);
    const C = {
      startTime: u ? this.resolvedAt ? this.resolvedAt - this.createdAt > m0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: o,
      ...a,
      keyframes: r
    }, P = v && !y && h0(C), R = (W = (D = C.motionValue) == null ? void 0 : D.owner) == null ? void 0 : W.current;
    let M;
    if (P)
      try {
        M = new a0({
          ...C,
          element: R
        });
      } catch {
        M = new es(C);
      }
    else
      M = new es(C);
    M.finished.then(() => {
      this.notifyFinished();
    }).catch(kt), this.pendingTimeline && (this.stopTimeline = M.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = M;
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
    return this._animation || ((r = this.keyframeResolver) == null || r.resume(), Jv()), this._animation;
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
function Ih(n, r, o, a = 0, u = 1) {
  const f = Array.from(n).sort((y, g) => y.sortNodePosition(g)).indexOf(r), d = n.size, p = (d - 1) * a;
  return typeof o == "function" ? o(f, d) : u === 1 ? f * a : p - f * a;
}
const Qf = 30, y0 = (n) => !isNaN(parseFloat(n));
class v0 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(r, o = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (a) => {
      var f;
      const u = et.now();
      if (this.updatedAt !== u && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(a), this.current !== this.prev && ((f = this.events.change) == null || f.notify(this.current), this.dependents))
        for (const d of this.dependents)
          d.dirty();
    }, this.hasAnimated = !1, this.setCurrent(r), this.owner = o.owner;
  }
  setCurrent(r) {
    this.current = r, this.updatedAt = et.now(), this.canTrackVelocity === null && r !== void 0 && (this.canTrackVelocity = y0(this.current));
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
    this.events[r] || (this.events[r] = new ru());
    const a = this.events[r].add(o);
    return r === "change" ? () => {
      a(), Se.read(() => {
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
    const r = et.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || r - this.updatedAt > Qf)
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, Qf);
    return /* @__PURE__ */ oh(parseFloat(this.current) - parseFloat(this.prevFrameValue), o);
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
function xr(n, r) {
  return new v0(n, r);
}
function Oh(n, r) {
  if (n != null && n.inherit && r) {
    const { inherit: o, ...a } = n;
    return { ...r, ...a };
  }
  return n;
}
function pu(n, r) {
  const o = (n == null ? void 0 : n[r]) ?? (n == null ? void 0 : n.default) ?? n;
  return o !== n ? Oh(o, n) : o;
}
const w0 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, x0 = (n) => ({
  type: "spring",
  stiffness: 550,
  damping: n === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), S0 = {
  type: "keyframes",
  duration: 0.8
}, k0 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, _0 = (n, { keyframes: r }) => r.length > 2 ? S0 : _r.has(n) ? n.startsWith("scale") ? x0(r[1]) : w0 : k0, b0 = /* @__PURE__ */ new Set([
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
function C0(n) {
  for (const r in n)
    if (!b0.has(r))
      return !0;
  return !1;
}
const hu = (n, r, o, a = {}, u, f) => (d) => {
  const p = pu(a, n) || {}, m = p.delay || a.delay || 0;
  let { elapsed: y = 0 } = a;
  y = y - /* @__PURE__ */ ut(m);
  const g = {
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
  C0(p) || Object.assign(g, _0(n, g)), g.duration && (g.duration = /* @__PURE__ */ ut(g.duration)), g.repeatDelay && (g.repeatDelay = /* @__PURE__ */ ut(g.repeatDelay)), g.from !== void 0 && (g.keyframes[0] = g.from);
  let v = !1;
  if ((g.type === !1 || g.duration === 0 && !g.repeatDelay) && (Il(g), g.delay === 0 && (v = !0)), (Sn.instantAnimations || Sn.skipAnimations || u != null && u.shouldSkipAnimations || p.skipAnimations) && (v = !0, Il(g), g.delay = 0), g.allowFlatten = !p.type && !p.ease, v && !f && r.get() !== void 0) {
    const x = ls(g.keyframes, p);
    if (x !== void 0) {
      Se.update(() => {
        g.onUpdate(x), g.onComplete();
      });
      return;
    }
  }
  return p.isSync ? new es(g) : new g0(g);
}, T0 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function P0(n) {
  const r = T0.exec(n);
  if (!r)
    return [,];
  const [, o, a, u] = r;
  return [`--${o ?? a}`, u];
}
const E0 = 4;
function Fh(n, r, o = 1) {
  xn(o <= E0, `Max CSS variable fallback depth detected in property "${n}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [a, u] = P0(n);
  if (!a)
    return;
  const f = window.getComputedStyle(r).getPropertyValue(a);
  if (f) {
    const d = f.trim();
    return th(d) ? parseFloat(d) : d;
  }
  return su(u) ? Fh(u, r, o + 1) : u;
}
function Xf(n) {
  const r = [{}, {}];
  return n == null || n.values.forEach((o, a) => {
    r[0][a] = o.get(), r[1][a] = o.getVelocity();
  }), r;
}
function mu(n, r, o, a) {
  if (typeof r == "function") {
    const [u, f] = Xf(a);
    r = r(o !== void 0 ? o : n.custom, u, f);
  }
  if (typeof r == "string" && (r = n.variants && n.variants[r]), typeof r == "function") {
    const [u, f] = Xf(a);
    r = r(o !== void 0 ? o : n.custom, u, f);
  }
  return r;
}
function $n(n, r, o) {
  const a = n.getProps();
  return mu(a, r, o !== void 0 ? o : a.custom, n);
}
const Bh = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...kr
]), Ol = (n) => Array.isArray(n);
function M0(n, r, o) {
  n.hasValue(r) ? n.getValue(r).set(o) : n.addValue(r, xr(o));
}
function R0(n) {
  return Ol(n) ? n[n.length - 1] || 0 : n;
}
function A0(n, r) {
  const o = $n(n, r);
  let { transitionEnd: a = {}, transition: u = {}, ...f } = o || {};
  f = { ...f, ...a };
  for (const d in f) {
    const p = R0(f[d]);
    M0(n, d, p);
  }
}
const Ge = (n) => !!(n && n.getVelocity);
function D0(n) {
  return !!(Ge(n) && n.add);
}
function Fl(n, r) {
  const o = n.getValue("willChange");
  if (D0(o))
    return o.add(r);
  if (!o && Sn.WillChange) {
    const a = new Sn.WillChange("auto");
    n.addValue("willChange", a), a.add(r);
  }
}
function gu(n) {
  return n.replace(/([A-Z])/g, (r) => `-${r.toLowerCase()}`);
}
const V0 = "framerAppearId", $h = "data-" + gu(V0);
function Uh(n) {
  return n.props[$h];
}
function L0({ protectedKeys: n, needsAnimating: r }, o) {
  const a = n.hasOwnProperty(o) && r[o] !== !0;
  return r[o] = !1, a;
}
function Wh(n, r, { delay: o = 0, transitionOverride: a, type: u } = {}) {
  let { transition: f, transitionEnd: d, ...p } = r;
  const m = n.getDefaultTransition();
  f = f ? Oh(f, m) : m;
  const y = f == null ? void 0 : f.reduceMotion, g = f == null ? void 0 : f.skipAnimations;
  a && (f = a);
  const v = [], x = u && n.animationState && n.animationState.getState()[u], C = f == null ? void 0 : f.path;
  C && C.animateVisualElement(n, p, f, o, v);
  for (const P in p) {
    const R = n.getValue(P, n.latestValues[P] ?? null), M = p[P];
    if (M === void 0 || x && L0(x, P))
      continue;
    const D = {
      delay: o,
      ...pu(f || {}, P)
    };
    g && (D.skipAnimations = !0);
    const W = R.get();
    if (W !== void 0 && !R.isAnimating() && !Array.isArray(M) && M === W && !D.velocity) {
      Se.update(() => R.set(M));
      continue;
    }
    let F = !1;
    if (window.MotionHandoffAnimation) {
      const ie = Uh(n);
      if (ie) {
        const te = window.MotionHandoffAnimation(ie, P, Se);
        te !== null && (D.startTime = te, F = !0);
      }
    }
    Fl(n, P);
    const I = y ?? n.shouldReduceMotion;
    R.start(hu(P, R, M, I && Bh.has(P) ? { type: !1 } : D, n, F));
    const Z = R.animation;
    Z && v.push(Z);
  }
  if (d) {
    const P = () => Se.update(() => {
      d && A0(n, d);
    });
    v.length ? Promise.all(v).then(P) : P();
  }
  return v;
}
function Bl(n, r, o = {}) {
  var m;
  const a = $n(n, r, o.type === "exit" ? (m = n.presenceContext) == null ? void 0 : m.custom : void 0);
  let { transition: u = n.getDefaultTransition() || {} } = a || {};
  o.transitionOverride && (u = o.transitionOverride);
  const f = a ? () => Promise.all(Wh(n, a, o)) : () => Promise.resolve(), d = n.variantChildren && n.variantChildren.size ? (y = 0) => {
    const { delayChildren: g = 0, staggerChildren: v, staggerDirection: x } = u;
    return j0(n, r, y, g, v, x, o);
  } : () => Promise.resolve(), { when: p } = u;
  if (p) {
    const [y, g] = p === "beforeChildren" ? [f, d] : [d, f];
    return y().then(() => g());
  } else
    return Promise.all([f(), d(o.delay)]);
}
function j0(n, r, o = 0, a = 0, u = 0, f = 1, d) {
  const p = [];
  for (const m of n.variantChildren)
    m.notify("AnimationStart", r), p.push(Bl(m, r, {
      ...d,
      delay: o + (typeof a == "function" ? 0 : a) + Ih(n.variantChildren, m, a, u, f)
    }).then(() => m.notify("AnimationComplete", r)));
  return Promise.all(p);
}
function N0(n, r, o = {}) {
  n.notify("AnimationStart", r);
  let a;
  if (Array.isArray(r)) {
    const u = r.map((f) => Bl(n, f, o));
    a = Promise.all(u);
  } else if (typeof r == "string")
    a = Bl(n, r, o);
  else {
    const u = typeof r == "function" ? $n(n, r, o.custom) : r;
    a = Promise.all(Wh(n, u, o));
  }
  return a.then(() => {
    n.notify("AnimationComplete", r);
  });
}
const z0 = {
  test: (n) => n === "auto",
  parse: (n) => n
}, Hh = (n) => (r) => r.test(n), Kh = [Sr, X, Ft, Zt, lv, av, z0], Zf = (n) => Kh.find(Hh(n));
function I0(n) {
  return typeof n == "number" ? n === 0 : n !== null ? n === "none" || n === "0" || rh(n) : !0;
}
const O0 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function F0(n) {
  const [r, o] = n.slice(0, -1).split("(");
  if (r === "drop-shadow")
    return n;
  const [a] = o.match(au) || [];
  if (!a)
    return n;
  const u = o.replace(a, "");
  let f = O0.has(r) ? 1 : 0;
  return a !== o && (f *= 100), r + "(" + f + u + ")";
}
const B0 = /\b([a-z-]*)\(.*?\)/gu, $l = {
  ...Dt,
  getAnimatableNone: (n) => {
    const r = n.match(B0);
    return r ? r.map(F0).join(" ") : n;
  }
}, Ul = {
  ...Dt,
  getAnimatableNone: (n) => {
    const r = Dt.parse(n);
    return Dt.createTransformer(n)(r.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
}, qf = {
  ...Sr,
  transform: Math.round
}, $0 = {
  rotate: Zt,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Zt,
  rotateX: Zt,
  rotateY: Zt,
  rotateZ: Zt,
  scale: Io,
  scaleX: Io,
  scaleY: Io,
  scaleZ: Io,
  skew: Zt,
  skewX: Zt,
  skewY: Zt,
  distance: X,
  translateX: X,
  translateY: X,
  translateZ: X,
  x: X,
  y: X,
  z: X,
  perspective: X,
  transformPerspective: X,
  opacity: yi,
  originX: If,
  originY: If,
  originZ: X
}, ts = {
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
  ...$0,
  zIndex: qf,
  // SVG
  fillOpacity: yi,
  strokeOpacity: yi,
  numOctaves: qf
}, U0 = {
  ...ts,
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
  filter: $l,
  WebkitFilter: $l,
  mask: Ul,
  WebkitMask: Ul
}, Gh = (n) => U0[n], W0 = /* @__PURE__ */ new Set([$l, Ul]);
function Yh(n, r) {
  let o = Gh(n);
  return W0.has(o) || (o = Dt), o.getAnimatableNone ? o.getAnimatableNone(r) : void 0;
}
const H0 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function K0(n, r, o) {
  let a = 0, u;
  for (; a < n.length && !u; ) {
    const f = n[a];
    typeof f == "string" && !H0.has(f) && wr(f).values.length && (u = n[a]), a++;
  }
  if (u && o)
    for (const f of r)
      n[f] = Yh(o, u);
}
class G0 extends fu {
  constructor(r, o, a, u, f) {
    super(r, o, a, u, f, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, element: o, name: a } = this;
    if (!o || !o.current)
      return;
    super.readKeyframes();
    for (let g = 0; g < r.length; g++) {
      let v = r[g];
      if (typeof v == "string" && (v = v.trim(), su(v))) {
        const x = Fh(v, o.current);
        x !== void 0 && (r[g] = x), g === r.length - 1 && (this.finalKeyframe = v);
      }
    }
    if (this.resolveNoneKeyframes(), !Bh.has(a) || r.length !== 2)
      return;
    const [u, f] = r, d = Zf(u), p = Zf(f), m = zf(u), y = zf(f);
    if (m !== y && wn[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (d !== p)
      if (Kf(d) && Kf(p))
        for (let g = 0; g < r.length; g++) {
          const v = r[g];
          typeof v == "string" && (r[g] = parseFloat(v));
        }
      else wn[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: r, name: o } = this, a = [];
    for (let u = 0; u < r.length; u++)
      (r[u] === null || I0(r[u])) && a.push(u);
    a.length && K0(r, a, o);
  }
  measureInitialState() {
    const { element: r, unresolvedKeyframes: o, name: a } = this;
    if (!r || !r.current)
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = wn[a](r.measureViewportBox(), window.getComputedStyle(r.current)), o[0] = this.measuredOrigin;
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
    a[f] = wn[o](r.measureViewportBox(), window.getComputedStyle(r.current)), d !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = d), (p = this.removedTransforms) != null && p.length && this.removedTransforms.forEach(([m, y]) => {
      r.getValue(m).set(y);
    }), this.resolveNoneKeyframes();
  }
}
const yu = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function vu(n, r, o) {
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
const Wl = (n, r) => r && typeof n == "number" ? r.transform(n) : n;
function Uo(n) {
  return nh(n) && "offsetHeight" in n && !("ownerSVGElement" in n);
}
const { schedule: wu } = /* @__PURE__ */ gh(queueMicrotask, !1), At = {
  x: !1,
  y: !1
};
function Qh() {
  return At.x || At.y;
}
function Y0(n) {
  return n === "x" || n === "y" ? At[n] ? null : (At[n] = !0, () => {
    At[n] = !1;
  }) : At.x || At.y ? null : (At.x = At.y = !0, () => {
    At.x = At.y = !1;
  });
}
function Xh(n, r) {
  const o = vu(n), a = new AbortController(), u = {
    passive: !0,
    ...r,
    signal: a.signal
  };
  return [o, u, () => a.abort()];
}
function Q0(n) {
  return !(n.pointerType === "touch" || Qh());
}
function X0(n, r, o = {}) {
  const [a, u, f] = Xh(n, o);
  return a.forEach((d) => {
    let p = !1, m = !1, y;
    const g = () => {
      d.removeEventListener("pointerleave", P);
    }, v = (M) => {
      y && (y(M), y = void 0), g();
    }, x = (M) => {
      p = !1, window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", x), m && (m = !1, v(M));
    }, C = () => {
      p = !0, window.addEventListener("pointerup", x, u), window.addEventListener("pointercancel", x, u);
    }, P = (M) => {
      if (M.pointerType !== "touch") {
        if (p) {
          m = !0;
          return;
        }
        v(M);
      }
    }, R = (M) => {
      if (!Q0(M))
        return;
      m = !1;
      const D = r(d, M);
      typeof D == "function" && (y = D, d.addEventListener("pointerleave", P, u));
    };
    d.addEventListener("pointerenter", R, u), d.addEventListener("pointerdown", C, u);
  }), f;
}
const Zh = (n, r) => r ? n === r ? !0 : Zh(n, r.parentElement) : !1, xu = (n) => n.pointerType === "mouse" ? typeof n.button != "number" || n.button <= 0 : n.isPrimary !== !1, Z0 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function q0(n) {
  return Z0.has(n.tagName) || n.isContentEditable === !0;
}
const J0 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function ew(n) {
  return J0.has(n.tagName) || n.isContentEditable === !0;
}
const Wo = /* @__PURE__ */ new WeakSet();
function Jf(n) {
  return (r) => {
    r.key === "Enter" && n(r);
  };
}
function gl(n, r) {
  n.dispatchEvent(new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 }));
}
const tw = (n, r) => {
  const o = n.currentTarget;
  if (!o)
    return;
  const a = Jf(() => {
    if (Wo.has(o))
      return;
    gl(o, "down");
    const u = Jf(() => {
      gl(o, "up");
    }), f = () => gl(o, "cancel");
    o.addEventListener("keyup", u, r), o.addEventListener("blur", f, r);
  });
  o.addEventListener("keydown", a, r), o.addEventListener("blur", () => o.removeEventListener("keydown", a), r);
};
function ep(n) {
  return xu(n) && !Qh();
}
const tp = /* @__PURE__ */ new WeakSet();
function nw(n, r, o = {}) {
  const [a, u, f] = Xh(n, o), d = (p) => {
    const m = p.currentTarget;
    if (!ep(p) || tp.has(p))
      return;
    Wo.add(m), o.stopPropagation && tp.add(p);
    const y = r(m, p), g = { ...u, capture: !0 }, v = (P, R) => {
      window.removeEventListener("pointerup", x, g), window.removeEventListener("pointercancel", C, g), Wo.has(m) && Wo.delete(m), ep(P) && typeof y == "function" && y(P, { success: R });
    }, x = (P) => {
      v(P, m === window || m === document || o.useGlobalTarget || Zh(m, P.target));
    }, C = (P) => {
      v(P, !1);
    };
    window.addEventListener("pointerup", x, g), window.addEventListener("pointercancel", C, g);
  };
  return a.forEach((p) => {
    (o.useGlobalTarget ? window : p).addEventListener("pointerdown", d, u), Uo(p) && (p.addEventListener("focus", (y) => tw(y, u)), !q0(p) && !p.hasAttribute("tabindex") && (p.tabIndex = 0));
  }), f;
}
function Su(n) {
  return nh(n) && "ownerSVGElement" in n;
}
const Ho = /* @__PURE__ */ new WeakMap();
let vn;
const qh = (n, r, o) => (a, u) => u && u[0] ? u[0][n + "Size"] : Su(a) && "getBBox" in a ? a.getBBox()[r] : a[o], rw = /* @__PURE__ */ qh("inline", "width", "offsetWidth"), iw = /* @__PURE__ */ qh("block", "height", "offsetHeight");
function ow({ target: n, borderBoxSize: r }) {
  var o;
  (o = Ho.get(n)) == null || o.forEach((a) => {
    a(n, {
      get width() {
        return rw(n, r);
      },
      get height() {
        return iw(n, r);
      }
    });
  });
}
function sw(n) {
  n.forEach(ow);
}
function aw() {
  typeof ResizeObserver > "u" || (vn = new ResizeObserver(sw));
}
function lw(n, r) {
  vn || aw();
  const o = vu(n);
  return o.forEach((a) => {
    let u = Ho.get(a);
    u || (u = /* @__PURE__ */ new Set(), Ho.set(a, u)), u.add(r), vn == null || vn.observe(a);
  }), () => {
    o.forEach((a) => {
      const u = Ho.get(a);
      u == null || u.delete(r), u != null && u.size || vn == null || vn.unobserve(a);
    });
  };
}
const Ko = /* @__PURE__ */ new Set();
let yr;
function uw() {
  yr = () => {
    const n = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Ko.forEach((r) => r(n));
  }, window.addEventListener("resize", yr);
}
function cw(n) {
  return Ko.add(n), yr || uw(), () => {
    Ko.delete(n), !Ko.size && typeof yr == "function" && (window.removeEventListener("resize", yr), yr = void 0);
  };
}
function np(n, r) {
  return typeof n == "function" ? cw(n) : lw(n, r);
}
function dw(n) {
  return Su(n) && n.tagName === "svg";
}
const fw = [...Kh, ze, Dt], pw = (n) => fw.find(Hh(n)), rp = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), vr = () => ({
  x: rp(),
  y: rp()
}), ip = () => ({ min: 0, max: 0 }), Fe = () => ({
  x: ip(),
  y: ip()
}), hw = /* @__PURE__ */ new WeakMap();
function us(n) {
  return n !== null && typeof n == "object" && typeof n.start == "function";
}
function vi(n) {
  return typeof n == "string" || Array.isArray(n);
}
const ku = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], _u = ["initial", ...ku];
function cs(n) {
  return us(n.animate) || _u.some((r) => vi(n[r]));
}
function Jh(n) {
  return !!(cs(n) || n.variants);
}
function mw(n, r, o) {
  for (const a in r) {
    const u = r[a], f = o[a];
    if (Ge(u))
      n.addValue(a, u);
    else if (Ge(f))
      n.addValue(a, xr(u, { owner: n }));
    else if (f !== u)
      if (n.hasValue(a)) {
        const d = n.getValue(a);
        d.liveStyle === !0 ? d.jump(u) : d.hasAnimated || d.set(u);
      } else {
        const d = n.getStaticValue(a);
        n.addValue(a, xr(d !== void 0 ? d : u, { owner: n }));
      }
  }
  for (const a in o)
    r[a] === void 0 && n.removeValue(a);
  return r;
}
const ns = { current: null }, bu = { current: !1 }, gw = typeof window < "u";
function em() {
  if (bu.current = !0, !!gw)
    if (window.matchMedia) {
      const n = window.matchMedia("(prefers-reduced-motion)"), r = () => ns.current = n.matches;
      n.addEventListener("change", r), r();
    } else
      ns.current = !1;
}
const op = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let rs = {};
function tm(n) {
  rs = n;
}
function yw() {
  return rs;
}
class vw {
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
  constructor({ parent: r, props: o, presenceContext: a, reducedMotionConfig: u, skipAnimations: f, blockInitialAnimation: d, visualState: p }, m = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = fu, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const C = et.now();
      this.renderScheduledAt < C && (this.renderScheduledAt = C, Se.render(this.render, !1, !0));
    };
    const { latestValues: y, renderState: g } = p;
    this.latestValues = y, this.baseTarget = { ...y }, this.initialValues = o.initial ? { ...y } : {}, this.renderState = g, this.parent = r, this.props = o, this.presenceContext = a, this.depth = r ? r.depth + 1 : 0, this.reducedMotionConfig = u, this.skipAnimationsConfig = f, this.options = m, this.blockInitialAnimation = !!d, this.isControllingVariants = cs(o), this.isVariantNode = Jh(o), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(r && r.current);
    const { willChange: v, ...x } = this.scrapeMotionValuesFromProps(o, {}, this);
    for (const C in x) {
      const P = x[C];
      y[C] !== void 0 && Ge(P) && P.set(y[C]);
    }
  }
  mount(r) {
    var o, a;
    if (this.hasBeenMounted)
      for (const u in this.initialValues)
        (o = this.values.get(u)) == null || o.jump(this.initialValues[u]), this.latestValues[u] = this.initialValues[u];
    this.current = r, hw.set(r, this), this.projection && !this.projection.instance && this.projection.mount(r), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((u, f) => this.bindToMotionValue(f, u)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (bu.current || em(), this.shouldReduceMotion = ns.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (a = this.parent) == null || a.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var r;
    this.projection && this.projection.unmount(), kn(this.notifyUpdate), kn(this.render), this.valueSubscriptions.forEach((o) => o()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (r = this.parent) == null || r.removeChild(this);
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
    if (this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)(), o.accelerate && zh.has(r) && this.current instanceof HTMLElement) {
      const { factory: d, keyframes: p, times: m, ease: y, duration: g } = o.accelerate, v = new jh({
        element: this.current,
        name: r,
        keyframes: p,
        times: m,
        ease: y,
        duration: /* @__PURE__ */ ut(g)
      }), x = d(v);
      this.valueSubscriptions.set(r, () => {
        x(), v.cancel();
      });
      return;
    }
    const a = _r.has(r);
    a && this.onBindTransform && this.onBindTransform();
    const u = o.on("change", (d) => {
      this.latestValues[r] = d, this.props.onUpdate && Se.preRender(this.notifyUpdate), a && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (r in rs) {
      const o = rs[r];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Fe();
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
    for (let a = 0; a < op.length; a++) {
      const u = op[a];
      this.propEventSubscriptions[u] && (this.propEventSubscriptions[u](), delete this.propEventSubscriptions[u]);
      const f = "on" + u, d = r[f];
      d && (this.propEventSubscriptions[u] = this.on(u, d));
    }
    this.prevMotionValues = mw(this, this.scrapeMotionValuesFromProps(r, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return a === void 0 && o !== void 0 && (a = xr(o === null ? void 0 : o, { owner: this }), this.addValue(r, a)), a;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(r, o) {
    let a = this.latestValues[r] !== void 0 || !this.current ? this.latestValues[r] : this.getBaseTargetFromProps(this.props, r) ?? this.readValueFromInstance(this.current, r, this.options);
    return a != null && (typeof a == "string" && (th(a) || rh(a)) ? a = parseFloat(a) : !pw(a) && Dt.test(o) && (a = Yh(r, o)), this.setBaseTarget(r, Ge(a) ? a.get() : a)), Ge(a) ? a.get() : a;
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
      const d = mu(this.props, o, (f = this.presenceContext) == null ? void 0 : f.custom);
      d && (a = d[r]);
    }
    if (o && a !== void 0)
      return a;
    const u = this.getBaseTargetFromProps(this.props, r);
    return u !== void 0 && !Ge(u) ? u : this.initialValues[r] !== void 0 && a === void 0 ? void 0 : this.baseTarget[r];
  }
  on(r, o) {
    return this.events[r] || (this.events[r] = new ru()), this.events[r].add(o);
  }
  notify(r, ...o) {
    this.events[r] && this.events[r].notify(...o);
  }
  scheduleRenderMicrotask() {
    wu.render(this.render);
  }
}
class nm extends vw {
  constructor() {
    super(...arguments), this.KeyframeResolver = G0;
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
    Ge(r) && (this.childSubscription = r.on("change", (o) => {
      this.current && (this.current.textContent = `${o}`);
    }));
  }
}
class _n {
  constructor(r) {
    this.isMounted = !1, this.node = r;
  }
  update() {
  }
}
function rm({ top: n, left: r, right: o, bottom: a }) {
  return {
    x: { min: r, max: o },
    y: { min: n, max: a }
  };
}
function ww({ x: n, y: r }) {
  return { top: r.min, right: n.max, bottom: r.max, left: n.min };
}
function xw(n, r) {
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
function yl(n) {
  return n === void 0 || n === 1;
}
function Hl({ scale: n, scaleX: r, scaleY: o }) {
  return !yl(n) || !yl(r) || !yl(o);
}
function In(n) {
  return Hl(n) || im(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY;
}
function im(n) {
  return sp(n.x) || sp(n.y);
}
function sp(n) {
  return n && n !== "0%";
}
function is(n, r, o) {
  const a = n - o, u = r * a;
  return o + u;
}
function ap(n, r, o, a, u) {
  return u !== void 0 && (n = is(n, u, a)), is(n, o, a) + r;
}
function Kl(n, r = 0, o = 1, a, u) {
  n.min = ap(n.min, r, o, a, u), n.max = ap(n.max, r, o, a, u);
}
function om(n, { x: r, y: o }) {
  Kl(n.x, r.translate, r.scale, r.originPoint), Kl(n.y, o.translate, o.scale, o.originPoint);
}
const lp = 0.999999999999, up = 1.0000000000001;
function Sw(n, r, o, a = !1) {
  var p;
  const u = o.length;
  if (!u)
    return;
  r.x = r.y = 1;
  let f, d;
  for (let m = 0; m < u; m++) {
    f = o[m], d = f.projectionDelta;
    const { visualElement: y } = f.options;
    y && y.props.style && y.props.style.display === "contents" || (a && f.options.layoutScroll && f.scroll && f !== f.root && (Ot(n.x, -f.scroll.offset.x), Ot(n.y, -f.scroll.offset.y)), d && (r.x *= d.x.scale, r.y *= d.y.scale, om(n, d)), a && In(f.latestValues) && Go(n, f.latestValues, (p = f.layout) == null ? void 0 : p.layoutBox));
  }
  r.x < up && r.x > lp && (r.x = 1), r.y < up && r.y > lp && (r.y = 1);
}
function Ot(n, r) {
  n.min += r, n.max += r;
}
function cp(n, r, o, a, u = 0.5) {
  const f = xe(n.min, n.max, u);
  Kl(n, r, o, f, a);
}
function dp(n, r) {
  return typeof n == "string" ? parseFloat(n) / 100 * (r.max - r.min) : n;
}
function Go(n, r, o) {
  const a = o ?? n;
  cp(n.x, dp(r.x, a.x), r.scaleX, r.scale, r.originX), cp(n.y, dp(r.y, a.y), r.scaleY, r.scale, r.originY);
}
function sm(n, r) {
  return rm(xw(n.getBoundingClientRect(), r));
}
function kw(n, r, o) {
  const a = sm(n, o), { scroll: u } = r;
  return u && (Ot(a.x, u.offset.x), Ot(a.y, u.offset.y)), a;
}
const _w = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, bw = kr.length;
function Cw(n, r, o) {
  let a = "", u = !0;
  for (let d = 0; d < bw; d++) {
    const p = kr[d], m = n[p];
    if (m === void 0)
      continue;
    let y = !0;
    if (typeof m == "number")
      y = m === (p.startsWith("scale") ? 1 : 0);
    else {
      const g = parseFloat(m);
      y = p.startsWith("scale") ? g === 1 : g === 0;
    }
    if (!y || o) {
      const g = Wl(m, ts[p]);
      if (!y) {
        u = !1;
        const v = _w[p] || p;
        a += `${v}(${g}) `;
      }
      o && (r[p] = g);
    }
  }
  const f = n.pathRotation;
  return f && (u = !1, a += `rotate(${Wl(f, ts.pathRotation)}) `), a = a.trim(), o ? a = o(r, u ? "" : a) : u && (a = "none"), a;
}
function Cu(n, r, o) {
  const { style: a, vars: u, transformOrigin: f } = n;
  let d = !1, p = !1;
  for (const m in r) {
    const y = r[m];
    if (_r.has(m)) {
      d = !0;
      continue;
    } else if (vh(m)) {
      u[m] = y;
      continue;
    } else {
      const g = Wl(y, ts[m]);
      m.startsWith("origin") ? (p = !0, f[m] = g) : a[m] = g;
    }
  }
  if (r.transform || (d || o ? a.transform = Cw(r, n.transform, o) : a.transform && (a.transform = "none")), p) {
    const { originX: m = "50%", originY: y = "50%", originZ: g = 0 } = f;
    a.transformOrigin = `${m} ${y} ${g}`;
  }
}
function am(n, { style: r, vars: o }, a, u) {
  const f = n.style;
  let d;
  for (d in r)
    f[d] = r[d];
  u == null || u.applyProjectionStyles(f, a);
  for (d in o)
    f.setProperty(d, o[d]);
}
function fp(n, r) {
  return r.max === r.min ? 0 : n / (r.max - r.min) * 100;
}
const ci = {
  correct: (n, r) => {
    if (!r.target)
      return n;
    if (typeof n == "string")
      if (X.test(n))
        n = parseFloat(n);
      else
        return n;
    const o = fp(n, r.target.x), a = fp(n, r.target.y);
    return `${o}% ${a}%`;
  }
}, Tw = {
  correct: (n, { treeScale: r, projectionDelta: o }) => {
    const a = n, u = Dt.parse(n);
    if (u.length > 5)
      return a;
    const f = Dt.createTransformer(n), d = typeof u[0] != "number" ? 1 : 0, p = o.x.scale * r.x, m = o.y.scale * r.y;
    u[0 + d] /= p, u[1 + d] /= m;
    const y = xe(p, m, 0.5);
    return typeof u[2 + d] == "number" && (u[2 + d] /= y), typeof u[3 + d] == "number" && (u[3 + d] /= y), f(u);
  }
}, Gl = {
  borderRadius: {
    ...ci,
    applyTo: [...yu]
  },
  borderTopLeftRadius: ci,
  borderTopRightRadius: ci,
  borderBottomLeftRadius: ci,
  borderBottomRightRadius: ci,
  boxShadow: Tw
};
function lm(n, { layout: r, layoutId: o }) {
  return _r.has(n) || n.startsWith("origin") || (r || o !== void 0) && (!!Gl[n] || n === "opacity");
}
function Tu(n, r, o) {
  var d;
  const a = n.style, u = r == null ? void 0 : r.style, f = {};
  if (!a)
    return f;
  for (const p in a)
    (Ge(a[p]) || u && Ge(u[p]) || lm(p, n) || ((d = o == null ? void 0 : o.getValue(p)) == null ? void 0 : d.liveStyle) !== void 0) && (f[p] = a[p]);
  return f;
}
function Pw(n) {
  return window.getComputedStyle(n);
}
class Ew extends nm {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = am;
  }
  mount(r) {
    xn(!!r.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(r);
  }
  readValueFromInstance(r, o) {
    var a;
    if (_r.has(o))
      return (a = this.projection) != null && a.isProjecting ? Vl(o) : Yv(r, o);
    {
      const u = Pw(r), f = (vh(o) ? u.getPropertyValue(o) : u[o]) || 0;
      return typeof f == "string" ? f.trim() : f;
    }
  }
  measureInstanceViewportBox(r, { transformPagePoint: o }) {
    return sm(r, o);
  }
  build(r, o, a) {
    Cu(r, o, a.transformTemplate);
  }
  scrapeMotionValuesFromProps(r, o, a) {
    return Tu(r, o, a);
  }
}
const Mw = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Rw = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Aw(n, r, o = 1, a = 0, u = !0) {
  n.pathLength = 1;
  const f = u ? Mw : Rw;
  n[f.offset] = `${-a}`, n[f.array] = `${r} ${o}`;
}
const Dw = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function um(n, {
  attrX: r,
  attrY: o,
  attrScale: a,
  pathLength: u,
  pathSpacing: f = 1,
  pathOffset: d = 0,
  // This is object creation, which we try to avoid per-frame.
  ...p
}, m, y, g) {
  if (Cu(n, p, y), m) {
    n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
    return;
  }
  n.attrs = n.style, n.style = {};
  const { attrs: v, style: x } = n;
  v.transform && (x.transform = v.transform, delete v.transform), (x.transform || v.transformOrigin) && (x.transformOrigin = v.transformOrigin ?? "50% 50%", delete v.transformOrigin), x.transform && (x.transformBox = (g == null ? void 0 : g.transformBox) ?? "fill-box", delete v.transformBox);
  for (const C of Dw)
    v[C] !== void 0 && (x[C] = v[C], delete v[C]);
  r !== void 0 && (v.x = r), o !== void 0 && (v.y = o), a !== void 0 && (v.scale = a), u !== void 0 && Aw(v, u, f, d, !1);
}
const cm = /* @__PURE__ */ new Set([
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
]), dm = (n) => typeof n == "string" && n.toLowerCase() === "svg";
function Vw(n, r, o, a) {
  am(n, r, void 0, a);
  for (const u in r.attrs)
    n.setAttribute(cm.has(u) ? u : gu(u), r.attrs[u]);
}
function fm(n, r, o) {
  const a = Tu(n, r, o);
  for (const u in n)
    if (Ge(n[u]) || Ge(r[u])) {
      const f = kr.indexOf(u) !== -1 ? "attr" + u.charAt(0).toUpperCase() + u.substring(1) : u;
      a[f] = n[u];
    }
  return a;
}
class Lw extends nm {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Fe;
  }
  getBaseTargetFromProps(r, o) {
    return r[o];
  }
  readValueFromInstance(r, o) {
    if (_r.has(o)) {
      const a = Gh(o);
      return a && a.default || 0;
    }
    return o = cm.has(o) ? o : gu(o), r.getAttribute(o);
  }
  scrapeMotionValuesFromProps(r, o, a) {
    return fm(r, o, a);
  }
  build(r, o, a) {
    um(r, o, this.isSVGTag, a.transformTemplate, a.style);
  }
  renderInstance(r, o, a, u) {
    Vw(r, o, a, u);
  }
  mount(r) {
    this.isSVGTag = dm(r.tagName), super.mount(r);
  }
}
const jw = _u.length;
function pm(n) {
  if (!n)
    return;
  if (!n.isControllingVariants) {
    const o = n.parent ? pm(n.parent) || {} : {};
    return n.props.initial !== void 0 && (o.initial = n.props.initial), o;
  }
  const r = {};
  for (let o = 0; o < jw; o++) {
    const a = _u[o], u = n.props[a];
    (vi(u) || u === !1) && (r[a] = u);
  }
  return r;
}
function hm(n, r) {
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
const Nw = [...ku].reverse(), zw = ku.length;
function Iw(n) {
  return (r) => Promise.all(r.map(({ animation: o, options: a }) => N0(n, o, a)));
}
function Ow(n) {
  let r = Iw(n), o = pp(), a = !0, u = !1;
  const f = (y) => (g, v) => {
    var C;
    const x = $n(n, v, y === "exit" ? (C = n.presenceContext) == null ? void 0 : C.custom : void 0);
    if (x) {
      const { transition: P, transitionEnd: R, ...M } = x;
      g = { ...g, ...M, ...R };
    }
    return g;
  };
  function d(y) {
    r = y(n);
  }
  function p(y) {
    const { props: g } = n, v = pm(n.parent) || {}, x = [], C = /* @__PURE__ */ new Set();
    let P = {}, R = 1 / 0;
    for (let D = 0; D < zw; D++) {
      const W = Nw[D], F = o[W], I = g[W] !== void 0 ? g[W] : v[W], Z = vi(I), ie = W === y ? F.isActive : null;
      ie === !1 && (R = D);
      let te = I === v[W] && I !== g[W] && Z;
      if (te && (a || u) && n.manuallyAnimateOnMount && (te = !1), F.protectedKeys = { ...P }, // If it isn't active and hasn't *just* been set as inactive
      !F.isActive && ie === null || // If we didn't and don't have any defined prop for this animation type
      !I && !F.prevProp || // Or if the prop doesn't define an animation
      us(I) || typeof I == "boolean")
        continue;
      if (W === "exit" && F.isActive && ie !== !0) {
        F.prevResolvedValues && (P = {
          ...P,
          ...F.prevResolvedValues
        });
        continue;
      }
      const j = Fw(F.prevProp, I);
      let H = j || // If we're making this variant active, we want to always make it active
      W === y && F.isActive && !te && Z || // If we removed a higher-priority variant (i is in reverse order)
      D > R && Z, O = !1;
      const pe = Array.isArray(I) ? I : [I];
      let se = pe.reduce(f(W), {});
      ie === !1 && (se = {});
      const { prevResolvedValues: ce = {} } = F, ae = {
        ...ce,
        ...se
      }, De = (B) => {
        H = !0, C.has(B) && (O = !0, C.delete(B)), F.needsAnimating[B] = !0;
        const q = n.getValue(B);
        q && (q.liveStyle = !1);
      };
      for (const B in ae) {
        const q = se[B], K = ce[B];
        if (P.hasOwnProperty(B))
          continue;
        let _ = !1;
        Ol(q) && Ol(K) ? _ = !hm(q, K) || j : _ = q !== K, _ ? q != null ? De(B) : C.add(B) : q !== void 0 && C.has(B) ? De(B) : F.protectedKeys[B] = !0;
      }
      F.prevProp = I, F.prevResolvedValues = se, F.isActive && (P = { ...P, ...se }), (a || u) && n.blockInitialAnimation && (H = !1);
      const le = te && j;
      H && (!le || O) && x.push(...pe.map((B) => {
        const q = { type: W };
        if (typeof B == "string" && (a || u) && !le && n.manuallyAnimateOnMount && n.parent) {
          const { parent: K } = n, _ = $n(K, B);
          if (K.enteringChildren && _) {
            const { delayChildren: V } = _.transition || {};
            q.delay = Ih(K.enteringChildren, n, V);
          }
        }
        return {
          animation: B,
          options: q
        };
      }));
    }
    if (C.size) {
      const D = {};
      if (typeof g.initial != "boolean") {
        const W = $n(n, Array.isArray(g.initial) ? g.initial[0] : g.initial);
        W && W.transition && (D.transition = W.transition);
      }
      C.forEach((W) => {
        const F = n.getBaseTarget(W), I = n.getValue(W);
        I && (I.liveStyle = !0), D[W] = F ?? null;
      }), x.push({ animation: D });
    }
    let M = !!x.length;
    return a && (g.initial === !1 || g.initial === g.animate) && !n.manuallyAnimateOnMount && (M = !1), a = !1, u = !1, M ? r(x) : Promise.resolve();
  }
  function m(y, g) {
    var x;
    if (o[y].isActive === g)
      return Promise.resolve();
    (x = n.variantChildren) == null || x.forEach((C) => {
      var P;
      return (P = C.animationState) == null ? void 0 : P.setActive(y, g);
    }), o[y].isActive = g;
    const v = p(y);
    for (const C in o)
      o[C].protectedKeys = {};
    return v;
  }
  return {
    animateChanges: p,
    setActive: m,
    setAnimateFunction: d,
    getState: () => o,
    reset: () => {
      o = pp(), u = !0;
    }
  };
}
function Fw(n, r) {
  return typeof r == "string" ? r !== n : Array.isArray(r) ? !hm(r, n) : !1;
}
function zn(n = !1) {
  return {
    isActive: n,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function pp() {
  return {
    animate: zn(!0),
    whileInView: zn(),
    whileHover: zn(),
    whileTap: zn(),
    whileDrag: zn(),
    whileFocus: zn(),
    exit: zn()
  };
}
function Yl(n, r) {
  n.min = r.min, n.max = r.max;
}
function Rt(n, r) {
  Yl(n.x, r.x), Yl(n.y, r.y);
}
function hp(n, r) {
  n.translate = r.translate, n.scale = r.scale, n.originPoint = r.originPoint, n.origin = r.origin;
}
const mm = 1e-4, Bw = 1 - mm, $w = 1 + mm, gm = 0.01, Uw = 0 - gm, Ww = 0 + gm;
function tt(n) {
  return n.max - n.min;
}
function Hw(n, r, o) {
  return Math.abs(n - r) <= o;
}
function mp(n, r, o, a = 0.5) {
  n.origin = a, n.originPoint = xe(r.min, r.max, n.origin), n.scale = tt(o) / tt(r), n.translate = xe(o.min, o.max, n.origin) - n.originPoint, (n.scale >= Bw && n.scale <= $w || isNaN(n.scale)) && (n.scale = 1), (n.translate >= Uw && n.translate <= Ww || isNaN(n.translate)) && (n.translate = 0);
}
function hi(n, r, o, a) {
  mp(n.x, r.x, o.x, a ? a.originX : void 0), mp(n.y, r.y, o.y, a ? a.originY : void 0);
}
function gp(n, r, o, a = 0) {
  const u = a ? xe(o.min, o.max, a) : o.min;
  n.min = u + r.min, n.max = n.min + tt(r);
}
function Kw(n, r, o, a) {
  gp(n.x, r.x, o.x, a == null ? void 0 : a.x), gp(n.y, r.y, o.y, a == null ? void 0 : a.y);
}
function yp(n, r, o, a = 0) {
  const u = a ? xe(o.min, o.max, a) : o.min;
  n.min = r.min - u, n.max = n.min + tt(r);
}
function os(n, r, o, a) {
  yp(n.x, r.x, o.x, a == null ? void 0 : a.x), yp(n.y, r.y, o.y, a == null ? void 0 : a.y);
}
function vp(n, r, o, a, u) {
  return n -= r, n = is(n, 1 / o, a), u !== void 0 && (n = is(n, 1 / u, a)), n;
}
function Gw(n, r = 0, o = 1, a = 0.5, u, f = n, d = n) {
  if (Ft.test(r) && (r = parseFloat(r), r = xe(d.min, d.max, r / 100) - d.min), typeof r != "number")
    return;
  let p = xe(f.min, f.max, a);
  n === f && (p -= r), n.min = vp(n.min, r, o, p, u), n.max = vp(n.max, r, o, p, u);
}
function wp(n, r, [o, a, u], f, d) {
  Gw(n, r[o], r[a], r[u], r.scale, f, d);
}
const Yw = ["x", "scaleX", "originX"], Qw = ["y", "scaleY", "originY"];
function xp(n, r, o, a) {
  wp(n.x, r, Yw, o ? o.x : void 0, a ? a.x : void 0), wp(n.y, r, Qw, o ? o.y : void 0, a ? a.y : void 0);
}
function Sp(n) {
  return n.translate === 0 && n.scale === 1;
}
function ym(n) {
  return Sp(n.x) && Sp(n.y);
}
function kp(n, r) {
  return n.min === r.min && n.max === r.max;
}
function Xw(n, r) {
  return kp(n.x, r.x) && kp(n.y, r.y);
}
function _p(n, r) {
  return Math.round(n.min) === Math.round(r.min) && Math.round(n.max) === Math.round(r.max);
}
function vm(n, r) {
  return _p(n.x, r.x) && _p(n.y, r.y);
}
function bp(n) {
  return tt(n.x) / tt(n.y);
}
function Cp(n, r) {
  return n.translate === r.translate && n.scale === r.scale && n.originPoint === r.originPoint;
}
function It(n) {
  return [n("x"), n("y")];
}
function Zw(n, r, o) {
  let a = "";
  const u = n.x.translate / r.x, f = n.y.translate / r.y, d = (o == null ? void 0 : o.z) || 0;
  if ((u || f || d) && (a = `translate3d(${u}px, ${f}px, ${d}px) `), (r.x !== 1 || r.y !== 1) && (a += `scale(${1 / r.x}, ${1 / r.y}) `), o) {
    const { transformPerspective: y, rotate: g, pathRotation: v, rotateX: x, rotateY: C, skewX: P, skewY: R } = o;
    y && (a = `perspective(${y}px) ${a}`), g && (a += `rotate(${g}deg) `), v && (a += `rotate(${v}deg) `), x && (a += `rotateX(${x}deg) `), C && (a += `rotateY(${C}deg) `), P && (a += `skewX(${P}deg) `), R && (a += `skewY(${R}deg) `);
  }
  const p = n.x.scale * r.x, m = n.y.scale * r.y;
  return (p !== 1 || m !== 1) && (a += `scale(${p}, ${m})`), a || "none";
}
const qw = yu.length, Tp = (n) => typeof n == "string" ? parseFloat(n) : n, Pp = (n) => typeof n == "number" || X.test(n);
function Jw(n, r, o, a, u, f) {
  u ? (n.opacity = xe(0, o.opacity ?? 1, ex(a)), n.opacityExit = xe(r.opacity ?? 1, 0, tx(a))) : f && (n.opacity = xe(r.opacity ?? 1, o.opacity ?? 1, a));
  for (let d = 0; d < qw; d++) {
    const p = yu[d];
    let m = Ep(r, p), y = Ep(o, p);
    if (m === void 0 && y === void 0)
      continue;
    m || (m = 0), y || (y = 0), m === 0 || y === 0 || Pp(m) === Pp(y) ? (n[p] = Math.max(xe(Tp(m), Tp(y), a), 0), (Ft.test(y) || Ft.test(m)) && (n[p] += "%")) : n[p] = y;
  }
  (r.rotate || o.rotate) && (n.rotate = xe(r.rotate || 0, o.rotate || 0, a));
}
function Ep(n, r) {
  return n[r] !== void 0 ? n[r] : n.borderRadius;
}
const ex = /* @__PURE__ */ wm(0, 0.5, fh), tx = /* @__PURE__ */ wm(0.5, 0.95, kt);
function wm(n, r, o) {
  return (a) => a < n ? 0 : a > r ? 1 : o(/* @__PURE__ */ gi(n, r, a));
}
function nx(n, r, o) {
  const a = Ge(n) ? n : xr(n);
  return a.start(hu("", a, r, o)), a.animation;
}
function wi(n, r, o, a = { passive: !0 }) {
  return n.addEventListener(r, o, a), () => n.removeEventListener(r, o, a);
}
const rx = (n, r) => n.depth - r.depth;
class ix {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(r) {
    nu(this.children, r), this.isDirty = !0;
  }
  remove(r) {
    Xo(this.children, r), this.isDirty = !0;
  }
  forEach(r) {
    this.isDirty && this.children.sort(rx), this.isDirty = !1, this.children.forEach(r);
  }
}
function ox(n, r) {
  const o = et.now(), a = ({ timestamp: u }) => {
    const f = u - o;
    f >= r && (kn(a), n(f - r));
  };
  return Se.setup(a, !0), () => kn(a);
}
function Yo(n) {
  return Ge(n) ? n.get() : n;
}
class sx {
  constructor() {
    this.members = [];
  }
  add(r) {
    nu(this.members, r);
    for (let o = this.members.length - 1; o >= 0; o--) {
      const a = this.members[o];
      if (a === r || a === this.lead || a === this.prevLead)
        continue;
      const u = a.instance;
      (!u || u.isConnected === !1) && !a.snapshot && (Xo(this.members, a), a.unmount());
    }
    r.scheduleRender();
  }
  remove(r) {
    if (Xo(this.members, r), r === this.prevLead && (this.prevLead = void 0), r === this.lead) {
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
const Qo = {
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
}, vl = ["", "X", "Y", "Z"], ax = 1e3;
let lx = 0;
function wl(n, r, o, a) {
  const { latestValues: u } = r;
  u[n] && (o[n] = u[n], r.setStaticValue(n, 0), a && (a[n] = 0));
}
function xm(n) {
  if (n.hasCheckedOptimisedAppear = !0, n.root === n)
    return;
  const { visualElement: r } = n.options;
  if (!r)
    return;
  const o = Uh(r);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: u, layoutId: f } = n.options;
    window.MotionCancelOptimisedAnimation(o, "transform", Se, !(u || f));
  }
  const { parent: a } = n;
  a && !a.hasCheckedOptimisedAppear && xm(a);
}
function Sm({ attachResizeListener: n, defaultParent: r, measureScroll: o, checkIsScrollRoot: a, resetTransform: u }) {
  return class {
    constructor(d = {}, p = r == null ? void 0 : r()) {
      this.id = lx++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(dx), this.nodes.forEach(yx), this.nodes.forEach(vx), this.nodes.forEach(fx);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = d, this.root = p ? p.root || p : this, this.path = p ? [...p.path, p] : [], this.parent = p, this.depth = p ? p.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new ix());
    }
    addEventListener(d, p) {
      return this.eventHandlers.has(d) || this.eventHandlers.set(d, new ru()), this.eventHandlers.get(d).add(p);
    }
    notifyListeners(d, ...p) {
      const m = this.eventHandlers.get(d);
      m && m.notify(...p);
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
      this.isSVG = Su(d) && !dw(d), this.instance = d;
      const { layoutId: p, layout: m, visualElement: y } = this.options;
      if (y && !y.current && y.mount(d), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || p) && (this.isLayoutDirty = !0), n) {
        let g, v = 0;
        const x = () => this.root.updateBlockedByResize = !1;
        Se.read(() => {
          v = window.innerWidth;
        }), n(d, () => {
          const C = window.innerWidth;
          C !== v && (v = C, this.root.updateBlockedByResize = !0, g && g(), g = ox(x, 250), Qo.hasAnimatedSinceResize && (Qo.hasAnimatedSinceResize = !1, this.nodes.forEach(Ap)));
        });
      }
      p && this.root.registerSharedNode(p, this), this.options.animate !== !1 && y && (p || m) && this.addEventListener("didUpdate", ({ delta: g, hasLayoutChanged: v, hasRelativeLayoutChanged: x, layout: C }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const P = this.options.transition || y.getDefaultTransition() || _x, { onLayoutAnimationStart: R, onLayoutAnimationComplete: M } = y.getProps(), D = !this.targetLayout || !vm(this.targetLayout, C), W = !v && x;
        if (this.options.layoutRoot || this.resumeFrom || W || v && (D || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const F = {
            ...pu(P, "layout"),
            onPlay: R,
            onComplete: M
          };
          (y.shouldReduceMotion || this.options.layoutRoot) && (F.delay = 0, F.type = !1), this.startAnimation(F), this.setAnimationOrigin(g, W, F.path);
        } else
          v || Ap(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = C;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const d = this.getStack();
      d && d.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), kn(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(wx), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && xm(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let g = 0; g < this.path.length; g++) {
        const v = this.path[g];
        v.shouldResetTransform = !0, (typeof v.latestValues.x == "string" || typeof v.latestValues.y == "string") && (v.isLayoutDirty = !0), v.updateScroll("snapshot"), v.options.layoutRoot && v.willUpdate(!1);
      }
      const { layoutId: p, layout: m } = this.options;
      if (p === void 0 && !m)
        return;
      const y = this.getTransformTemplate();
      this.prevTransformTemplateValue = y ? y(this.latestValues, "") : void 0, this.updateSnapshot(), d && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const m = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(hx), this.nodes.forEach(Mp);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Rp);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(mx), this.nodes.forEach(gx), this.nodes.forEach(ux), this.nodes.forEach(cx)) : this.nodes.forEach(Rp), this.clearAllSnapshots();
      const p = et.now();
      Ke.delta = Bt(0, 1e3 / 60, p - Ke.timestamp), Ke.timestamp = p, Ke.isProcessing = !0, cl.update.process(Ke), cl.preRender.process(Ke), cl.render.process(Ke), Ke.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, wu.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(px), this.sharedNodes.forEach(xx);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Se.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Se.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !tt(this.snapshot.measuredBox.x) && !tt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const d = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Fe()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: p } = this.options;
      p && p.notify("LayoutMeasure", this.layout.layoutBox, d ? d.layoutBox : void 0);
    }
    updateScroll(d = "measure") {
      let p = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === d && (p = !1), p && this.instance) {
        const m = a(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: d,
          isRoot: m,
          offset: o(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : m
        };
      }
    }
    resetTransform() {
      if (!u)
        return;
      const d = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, p = this.projectionDelta && !ym(this.projectionDelta), m = this.getTransformTemplate(), y = m ? m(this.latestValues, "") : void 0, g = y !== this.prevTransformTemplateValue;
      d && this.instance && (p || In(this.latestValues) || g) && (u(this.instance, y), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(d = !0) {
      const p = this.measurePageBox();
      let m = this.removeElementScroll(p);
      return d && (m = this.removeTransform(m)), bx(m), {
        animationId: this.root.animationId,
        measuredBox: p,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var y;
      const { visualElement: d } = this.options;
      if (!d)
        return Fe();
      const p = d.measureViewportBox();
      if (!(((y = this.scroll) == null ? void 0 : y.wasRoot) || this.path.some(Cx))) {
        const { scroll: g } = this.root;
        g && (Ot(p.x, g.offset.x), Ot(p.y, g.offset.y));
      }
      return p;
    }
    removeElementScroll(d) {
      var m;
      const p = Fe();
      if (Rt(p, d), (m = this.scroll) != null && m.wasRoot)
        return p;
      for (let y = 0; y < this.path.length; y++) {
        const g = this.path[y], { scroll: v, options: x } = g;
        g !== this.root && v && x.layoutScroll && (v.wasRoot && Rt(p, d), Ot(p.x, v.offset.x), Ot(p.y, v.offset.y));
      }
      return p;
    }
    applyTransform(d, p = !1, m) {
      var g, v;
      const y = m || Fe();
      Rt(y, d);
      for (let x = 0; x < this.path.length; x++) {
        const C = this.path[x];
        !p && C.options.layoutScroll && C.scroll && C !== C.root && (Ot(y.x, -C.scroll.offset.x), Ot(y.y, -C.scroll.offset.y)), In(C.latestValues) && Go(y, C.latestValues, (g = C.layout) == null ? void 0 : g.layoutBox);
      }
      return In(this.latestValues) && Go(y, this.latestValues, (v = this.layout) == null ? void 0 : v.layoutBox), y;
    }
    removeTransform(d) {
      var m;
      const p = Fe();
      Rt(p, d);
      for (let y = 0; y < this.path.length; y++) {
        const g = this.path[y];
        if (!In(g.latestValues))
          continue;
        let v;
        g.instance && (Hl(g.latestValues) && g.updateSnapshot(), v = Fe(), Rt(v, g.measurePageBox())), xp(p, g.latestValues, (m = g.snapshot) == null ? void 0 : m.layoutBox, v);
      }
      return In(this.latestValues) && xp(p, this.latestValues), p;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ke.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(d = !1) {
      var C;
      const p = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = p.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = p.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = p.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== p;
      if (!(d || m && this.isSharedProjectionDirty || this.isProjectionDirty || (C = this.parent) != null && C.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: g, layoutId: v } = this.options;
      if (!this.layout || !(g || v))
        return;
      this.resolvedRelativeTargetAt = Ke.timestamp;
      const x = this.getClosestProjectingParent();
      x && this.linkedParentVersion !== x.layoutVersion && !x.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && x && x.layout ? this.createRelativeTarget(x, this.layout.layoutBox, x.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Fe(), this.targetWithTransforms = Fe()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Kw(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Rt(this.target, this.layout.layoutBox), om(this.target, this.targetDelta)) : Rt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && x && !!x.resumingFrom == !!this.resumingFrom && !x.options.layoutScroll && x.target && this.animationProgress !== 1 ? this.createRelativeTarget(x, this.target, x.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Hl(this.parent.latestValues) || im(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(d, p, m) {
      this.relativeParent = d, this.linkedParentVersion = d.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Fe(), this.relativeTargetOrigin = Fe(), os(this.relativeTargetOrigin, p, m, this.options.layoutAnchor || void 0), Rt(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var P;
      const d = this.getLead(), p = !!this.resumingFrom || this !== d;
      let m = !0;
      if ((this.isProjectionDirty || (P = this.parent) != null && P.isProjectionDirty) && (m = !1), p && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === Ke.timestamp && (m = !1), m)
        return;
      const { layout: y, layoutId: g } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(y || g))
        return;
      Rt(this.layoutCorrected, this.layout.layoutBox);
      const v = this.treeScale.x, x = this.treeScale.y;
      Sw(this.layoutCorrected, this.treeScale, this.path, p), d.layout && !d.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (d.target = d.layout.layoutBox, d.targetWithTransforms = Fe());
      const { target: C } = d;
      if (!C) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (hp(this.prevProjectionDelta.x, this.projectionDelta.x), hp(this.prevProjectionDelta.y, this.projectionDelta.y)), hi(this.projectionDelta, this.layoutCorrected, C, this.latestValues), (this.treeScale.x !== v || this.treeScale.y !== x || !Cp(this.projectionDelta.x, this.prevProjectionDelta.x) || !Cp(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", C));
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
        const m = this.getStack();
        m && m.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = vr(), this.projectionDelta = vr(), this.projectionDeltaWithTransform = vr();
    }
    setAnimationOrigin(d, p = !1, m) {
      const y = this.snapshot, g = y ? y.latestValues : {}, v = { ...this.latestValues }, x = vr();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !p;
      const C = Fe(), P = y ? y.source : void 0, R = this.layout ? this.layout.source : void 0, M = P !== R, D = this.getStack(), W = !D || D.members.length <= 1, F = !!(M && !W && this.options.crossfade === !0 && !this.path.some(kx));
      this.animationProgress = 0;
      let I;
      const Z = m == null ? void 0 : m.interpolateProjection(d);
      this.mixTargetDelta = (ie) => {
        const te = ie / 1e3, j = Z == null ? void 0 : Z(te);
        j ? (x.x.translate = j.x, x.x.scale = xe(d.x.scale, 1, te), x.x.origin = d.x.origin, x.x.originPoint = d.x.originPoint, x.y.translate = j.y, x.y.scale = xe(d.y.scale, 1, te), x.y.origin = d.y.origin, x.y.originPoint = d.y.originPoint) : (Dp(x.x, d.x, te), Dp(x.y, d.y, te)), this.setTargetDelta(x), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (os(C, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Sx(this.relativeTarget, this.relativeTargetOrigin, C, te), I && Xw(this.relativeTarget, I) && (this.isProjectionDirty = !1), I || (I = Fe()), Rt(I, this.relativeTarget)), M && (this.animationValues = v, Jw(v, g, this.latestValues, te, F, W)), j && j.rotate !== void 0 && (this.animationValues || (this.animationValues = v), this.animationValues.pathRotation = j.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = te;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(d) {
      var p, m, y;
      this.notifyListeners("animationStart"), (p = this.currentAnimation) == null || p.stop(), (y = (m = this.resumingFrom) == null ? void 0 : m.currentAnimation) == null || y.stop(), this.pendingAnimation && (kn(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Se.update(() => {
        Qo.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = xr(0)), this.motionValue.jump(0, !1), this.currentAnimation = nx(this.motionValue, [0, 1e3], {
          ...d,
          velocity: 0,
          isSync: !0,
          onUpdate: (g) => {
            this.mixTargetDelta(g), d.onUpdate && d.onUpdate(g);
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ax), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const d = this.getLead();
      let { targetWithTransforms: p, target: m, layout: y, latestValues: g } = d;
      if (!(!p || !m || !y)) {
        if (this !== d && this.layout && y && km(this.options.animationType, this.layout.layoutBox, y.layoutBox)) {
          m = this.target || Fe();
          const v = tt(this.layout.layoutBox.x);
          m.x.min = d.target.x.min, m.x.max = m.x.min + v;
          const x = tt(this.layout.layoutBox.y);
          m.y.min = d.target.y.min, m.y.max = m.y.min + x;
        }
        Rt(p, m), Go(p, g), hi(this.projectionDeltaWithTransform, this.layoutCorrected, p, g);
      }
    }
    registerSharedNode(d, p) {
      this.sharedNodes.has(d) || this.sharedNodes.set(d, new sx()), this.sharedNodes.get(d).add(p);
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
    promote({ needsReset: d, transition: p, preserveFollowOpacity: m } = {}) {
      const y = this.getStack();
      y && y.promote(this, m), d && (this.projectionDelta = void 0, this.needsReset = !0), p && this.setOptions({ transition: p });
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
      const { latestValues: m } = d;
      if ((m.z || m.rotate || m.rotateX || m.rotateY || m.rotateZ || m.skewX || m.skewY) && (p = !0), !p)
        return;
      const y = {};
      m.z && wl("z", d, y, this.animationValues);
      for (let g = 0; g < vl.length; g++)
        wl(`rotate${vl[g]}`, d, y, this.animationValues), wl(`skew${vl[g]}`, d, y, this.animationValues);
      d.render();
      for (const g in y)
        d.setStaticValue(g, y[g]), this.animationValues && (this.animationValues[g] = y[g]);
      d.scheduleRender();
    }
    applyProjectionStyles(d, p) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        d.visibility = "hidden";
        return;
      }
      const m = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, d.visibility = "", d.opacity = "", d.pointerEvents = Yo(p == null ? void 0 : p.pointerEvents) || "", d.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const y = this.getLead();
      if (!this.projectionDelta || !this.layout || !y.target) {
        this.options.layoutId && (d.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, d.pointerEvents = Yo(p == null ? void 0 : p.pointerEvents) || ""), this.hasProjected && !In(this.latestValues) && (d.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      d.visibility = "";
      const g = y.animationValues || y.latestValues;
      this.applyTransformsToTarget();
      let v = Zw(this.projectionDeltaWithTransform, this.treeScale, g);
      m && (v = m(g, v)), d.transform = v;
      const { x, y: C } = this.projectionDelta;
      d.transformOrigin = `${x.origin * 100}% ${C.origin * 100}% 0`, y.animationValues ? d.opacity = y === this ? g.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : g.opacityExit : d.opacity = y === this ? g.opacity !== void 0 ? g.opacity : "" : g.opacityExit !== void 0 ? g.opacityExit : 0;
      for (const P in Gl) {
        if (g[P] === void 0)
          continue;
        const { correct: R, applyTo: M, isCSSVariable: D } = Gl[P], W = v === "none" ? g[P] : R(g[P], y);
        if (M) {
          const F = M.length;
          for (let I = 0; I < F; I++)
            d[M[I]] = W;
        } else
          D ? this.options.visualElement.renderState.vars[P] = W : d[P] = W;
      }
      this.options.layoutId && (d.pointerEvents = y === this ? Yo(p == null ? void 0 : p.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((d) => {
        var p;
        return (p = d.currentAnimation) == null ? void 0 : p.stop();
      }), this.root.nodes.forEach(Mp), this.root.sharedNodes.clear();
    }
  };
}
function ux(n) {
  n.updateLayout();
}
function cx(n) {
  var o;
  const r = ((o = n.resumeFrom) == null ? void 0 : o.snapshot) || n.snapshot;
  if (n.isLead() && n.layout && r && n.hasListeners("didUpdate")) {
    const { layoutBox: a, measuredBox: u } = n.layout, { animationType: f } = n.options, d = r.source !== n.layout.source;
    if (f === "size")
      It((v) => {
        const x = d ? r.measuredBox[v] : r.layoutBox[v], C = tt(x);
        x.min = a[v].min, x.max = x.min + C;
      });
    else if (f === "x" || f === "y") {
      const v = f === "x" ? "y" : "x";
      Yl(d ? r.measuredBox[v] : r.layoutBox[v], a[v]);
    } else km(f, r.layoutBox, a) && It((v) => {
      const x = d ? r.measuredBox[v] : r.layoutBox[v], C = tt(a[v]);
      x.max = x.min + C, n.relativeTarget && !n.currentAnimation && (n.isProjectionDirty = !0, n.relativeTarget[v].max = n.relativeTarget[v].min + C);
    });
    const p = vr();
    hi(p, a, r.layoutBox);
    const m = vr();
    d ? hi(m, n.applyTransform(u, !0), r.measuredBox) : hi(m, a, r.layoutBox);
    const y = !ym(p);
    let g = !1;
    if (!n.resumeFrom) {
      const v = n.getClosestProjectingParent();
      if (v && !v.resumeFrom) {
        const { snapshot: x, layout: C } = v;
        if (x && C) {
          const P = n.options.layoutAnchor || void 0, R = Fe();
          os(R, r.layoutBox, x.layoutBox, P);
          const M = Fe();
          os(M, a, C.layoutBox, P), vm(R, M) || (g = !0), v.options.layoutRoot && (n.relativeTarget = M, n.relativeTargetOrigin = R, n.relativeParent = v);
        }
      }
    }
    n.notifyListeners("didUpdate", {
      layout: a,
      snapshot: r,
      delta: m,
      layoutDelta: p,
      hasLayoutChanged: y,
      hasRelativeLayoutChanged: g
    });
  } else if (n.isLead()) {
    const { onExitComplete: a } = n.options;
    a && a();
  }
  n.options.transition = void 0;
}
function dx(n) {
  n.parent && (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty), n.isSharedProjectionDirty || (n.isSharedProjectionDirty = !!(n.isProjectionDirty || n.parent.isProjectionDirty || n.parent.isSharedProjectionDirty)), n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty));
}
function fx(n) {
  n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1;
}
function px(n) {
  n.clearSnapshot();
}
function Mp(n) {
  n.clearMeasurements();
}
function hx(n) {
  n.isLayoutDirty = !0, n.updateLayout();
}
function Rp(n) {
  n.isLayoutDirty = !1;
}
function mx(n) {
  n.isAnimationBlocked && n.layout && !n.isLayoutDirty && (n.snapshot = n.layout, n.isLayoutDirty = !0);
}
function gx(n) {
  const { visualElement: r } = n.options;
  r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"), n.resetTransform();
}
function Ap(n) {
  n.finishAnimation(), n.targetDelta = n.relativeTarget = n.target = void 0, n.isProjectionDirty = !0;
}
function yx(n) {
  n.resolveTargetDelta();
}
function vx(n) {
  n.calcProjection();
}
function wx(n) {
  n.resetSkewAndRotation();
}
function xx(n) {
  n.removeLeadSnapshot();
}
function Dp(n, r, o) {
  n.translate = xe(r.translate, 0, o), n.scale = xe(r.scale, 1, o), n.origin = r.origin, n.originPoint = r.originPoint;
}
function Vp(n, r, o, a) {
  n.min = xe(r.min, o.min, a), n.max = xe(r.max, o.max, a);
}
function Sx(n, r, o, a) {
  Vp(n.x, r.x, o.x, a), Vp(n.y, r.y, o.y, a);
}
function kx(n) {
  return n.animationValues && n.animationValues.opacityExit !== void 0;
}
const _x = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Lp = (n) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n), jp = Lp("applewebkit/") && !Lp("chrome/") ? Math.round : kt;
function Np(n) {
  n.min = jp(n.min), n.max = jp(n.max);
}
function bx(n) {
  Np(n.x), Np(n.y);
}
function km(n, r, o) {
  return n === "position" || n === "preserve-aspect" && !Hw(bp(r), bp(o), 0.2);
}
function Cx(n) {
  var r;
  return n !== n.root && ((r = n.scroll) == null ? void 0 : r.wasRoot);
}
const Tx = Sm({
  attachResizeListener: (n, r) => wi(n, "resize", r),
  measureScroll: () => {
    var n, r;
    return {
      x: document.documentElement.scrollLeft || ((n = document.body) == null ? void 0 : n.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((r = document.body) == null ? void 0 : r.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), xl = {
  current: void 0
}, _m = Sm({
  measureScroll: (n) => ({
    x: n.scrollLeft,
    y: n.scrollTop
  }),
  defaultParent: () => {
    if (!xl.current) {
      const n = new Tx({});
      n.mount(window), n.setOptions({ layoutScroll: !0 }), xl.current = n;
    }
    return xl.current;
  },
  resetTransform: (n, r) => {
    n.style.transform = r !== void 0 ? r : "none";
  },
  checkIsScrollRoot: (n) => window.getComputedStyle(n).position === "fixed"
}), Pu = U.createContext({
  transformPagePoint: (n) => n,
  isStatic: !1,
  reducedMotion: "never"
});
function zp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
function Px(...n) {
  return (r) => {
    let o = !1;
    const a = n.map((u) => {
      const f = zp(u, r);
      return !o && typeof f == "function" && (o = !0), f;
    });
    if (o)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : zp(n[u], null);
        }
      };
  };
}
function Ex(...n) {
  return U.useCallback(Px(...n), n);
}
class Mx extends U.Component {
  getSnapshotBeforeUpdate(r) {
    const o = this.props.childRef.current;
    if (Uo(o) && r.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const a = o.offsetParent, u = Uo(a) && a.offsetWidth || 0, f = Uo(a) && a.offsetHeight || 0, d = getComputedStyle(o), p = this.props.sizeRef.current;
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
function Rx({ children: n, isPresent: r, anchorX: o, anchorY: a, root: u, pop: f }) {
  var x;
  const d = U.useId(), p = U.useRef(null), m = U.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: y } = U.useContext(Pu), g = f !== !1 ? ((x = n.props) == null ? void 0 : x.ref) ?? (n == null ? void 0 : n.ref) : void 0, v = Ex(p, g);
  return U.useInsertionEffect(() => {
    const { width: C, height: P, top: R, left: M, right: D, bottom: W, direction: F } = m.current;
    if (r || f === !1 || !p.current || !C || !P)
      return;
    const I = F === "rtl", Z = o === "left" ? I ? `right: ${D}` : `left: ${M}` : I ? `left: ${M}` : `right: ${D}`, ie = a === "bottom" ? `bottom: ${W}` : `top: ${R}`;
    p.current.dataset.motionPopId = d;
    const te = document.createElement("style");
    y && (te.nonce = y);
    const j = u ?? document.head;
    return j.appendChild(te), te.sheet && te.sheet.insertRule(`
          [data-motion-pop-id="${d}"] {
            position: absolute !important;
            width: ${C}px !important;
            height: ${P}px !important;
            ${Z}px !important;
            ${ie}px !important;
          }
        `), () => {
      var H;
      (H = p.current) == null || H.removeAttribute("data-motion-pop-id"), j.contains(te) && j.removeChild(te);
    };
  }, [r]), A.jsx(Mx, { isPresent: r, childRef: p, sizeRef: m, pop: f, children: f === !1 ? n : U.cloneElement(n, { ref: v }) });
}
const Ax = ({ children: n, initial: r, isPresent: o, onExitComplete: a, custom: u, presenceAffectsLayout: f, mode: d, anchorX: p, anchorY: m, root: y }) => {
  const g = eu(Dx), v = U.useId(), x = U.useRef(o), C = U.useRef(a);
  tu(() => {
    x.current = o, C.current = a;
  });
  let P = !0, R = U.useMemo(() => (P = !1, {
    id: v,
    initial: r,
    isPresent: o,
    custom: u,
    onExitComplete: (M) => {
      g.set(M, !0);
      for (const D of g.values())
        if (!D)
          return;
      a && a();
    },
    register: (M) => (g.set(M, !1), () => {
      var D;
      g.delete(M), !x.current && !g.size && ((D = C.current) == null || D.call(C));
    })
  }), [o, g, a]);
  return f && P && (R = { ...R }), U.useMemo(() => {
    g.forEach((M, D) => g.set(D, !1));
  }, [o]), U.useEffect(() => {
    !o && !g.size && a && a();
  }, [o]), n = A.jsx(Rx, { pop: d === "popLayout", isPresent: o, anchorX: p, anchorY: m, root: y, children: n }), A.jsx(as.Provider, { value: R, children: n });
};
function Dx() {
  return /* @__PURE__ */ new Map();
}
function bm(n = !0) {
  const r = U.useContext(as);
  if (r === null)
    return [!0, null];
  const { isPresent: o, onExitComplete: a, register: u } = r, f = U.useId();
  U.useEffect(() => {
    if (n)
      return u(f);
  }, [n]);
  const d = U.useCallback(() => n && a && a(f), [f, a, n]);
  return !o && a ? [!1, d] : [!0];
}
const Oo = (n) => n.key || "";
function Ip(n) {
  const r = [];
  return U.Children.forEach(n, (o) => {
    U.isValidElement(o) && r.push(o);
  }), r;
}
const Vx = ({ children: n, custom: r, initial: o = !0, onExitComplete: a, presenceAffectsLayout: u = !0, mode: f = "sync", propagate: d = !1, anchorX: p = "left", anchorY: m = "top", root: y }) => {
  const [g, v] = bm(d), x = U.useMemo(() => Ip(n), [n]), C = d && !g ? [] : x.map(Oo), P = U.useRef(!0), R = U.useRef(x), M = eu(() => /* @__PURE__ */ new Map()), D = U.useRef(/* @__PURE__ */ new Set()), [W, F] = U.useState(x), [I, Z] = U.useState(x);
  tu(() => {
    P.current = !1, R.current = x;
    for (let j = 0; j < I.length; j++) {
      const H = Oo(I[j]);
      C.includes(H) ? (M.delete(H), D.current.delete(H)) : M.get(H) !== !0 && M.set(H, !1);
    }
  }, [I, C.length, C.join("-")]);
  const ie = [];
  if (x !== W) {
    let j = [...x];
    for (let H = 0; H < I.length; H++) {
      const O = I[H], pe = Oo(O);
      C.includes(pe) || (j.splice(H, 0, O), ie.push(O));
    }
    return f === "wait" && ie.length && (j = ie), Z(Ip(j)), F(x), null;
  }
  const { forceRender: te } = U.useContext(Jl);
  return A.jsx(A.Fragment, { children: I.map((j) => {
    const H = Oo(j), O = d && !g ? !1 : x === I || C.includes(H), pe = () => {
      if (D.current.has(H))
        return;
      if (M.has(H))
        D.current.add(H), M.set(H, !0);
      else
        return;
      let se = !0;
      M.forEach((ce) => {
        ce || (se = !1);
      }), se && (te == null || te(), Z(R.current), d && (v == null || v()), a && a());
    };
    return A.jsx(Ax, { isPresent: O, initial: !P.current || o ? void 0 : !1, custom: r, presenceAffectsLayout: u, mode: f, root: y, onExitComplete: O ? void 0 : pe, anchorX: p, anchorY: m, children: j }, H);
  }) });
}, Cm = U.createContext({ strict: !1 }), Op = {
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
let Fp = !1;
function Lx() {
  if (Fp)
    return;
  const n = {};
  for (const r in Op)
    n[r] = {
      isEnabled: (o) => Op[r].some((a) => !!o[a])
    };
  tm(n), Fp = !0;
}
function Tm() {
  return Lx(), yw();
}
function jx(n) {
  const r = Tm();
  for (const o in n)
    r[o] = {
      ...r[o],
      ...n[o]
    };
  tm(r);
}
const Nx = /* @__PURE__ */ new Set([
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
function ss(n) {
  return n.startsWith("while") || n.startsWith("drag") && n !== "draggable" || n.startsWith("layout") || n.startsWith("onTap") || n.startsWith("onPan") || n.startsWith("onLayout") || Nx.has(n);
}
let Pm = (n) => !ss(n);
function zx(n) {
  typeof n == "function" && (Pm = (r) => r.startsWith("on") ? !ss(r) : n(r));
}
try {
  zx(require("@emotion/is-prop-valid").default);
} catch {
}
function Ix(n, r, o) {
  const a = {};
  for (const u in n)
    u === "values" && typeof n.values == "object" || Ge(n[u]) || (Pm(u) || o === !0 && ss(u) || !r && !ss(u) || // If trying to use native HTML drag events, forward drag listeners
    n.draggable && u.startsWith("onDrag")) && (a[u] = n[u]);
  return a;
}
const ds = /* @__PURE__ */ U.createContext({});
function Ox(n, r) {
  if (cs(n)) {
    const { initial: o, animate: a } = n;
    return {
      initial: o === !1 || vi(o) ? o : void 0,
      animate: vi(a) ? a : void 0
    };
  }
  return n.inherit !== !1 ? r : {};
}
function Fx(n) {
  const { initial: r, animate: o } = Ox(n, U.useContext(ds));
  return U.useMemo(() => ({ initial: r, animate: o }), [Bp(r), Bp(o)]);
}
function Bp(n) {
  return Array.isArray(n) ? n.join(" ") : n;
}
const Eu = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Em(n, r, o) {
  for (const a in r)
    !Ge(r[a]) && !lm(a, o) && (n[a] = r[a]);
}
function Bx({ transformTemplate: n }, r) {
  return U.useMemo(() => {
    const o = Eu();
    return Cu(o, r, n), Object.assign({}, o.vars, o.style);
  }, [r]);
}
function $x(n, r) {
  const o = n.style || {}, a = {};
  return Em(a, o, n), Object.assign(a, Bx(n, r)), a;
}
function Ux(n, r) {
  const o = {}, a = $x(n, r);
  return n.drag && n.dragListener !== !1 && (o.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = n.drag === !0 ? "none" : `pan-${n.drag === "x" ? "y" : "x"}`), n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (o.tabIndex = 0), o.style = a, o;
}
const Mm = () => ({
  ...Eu(),
  attrs: {}
});
function Wx(n, r, o, a) {
  const u = U.useMemo(() => {
    const f = Mm();
    return um(f, r, dm(a), n.transformTemplate, n.style), {
      ...f.attrs,
      style: { ...f.style }
    };
  }, [r]);
  if (n.style) {
    const f = {};
    Em(f, n.style, n), u.style = { ...f, ...u.style };
  }
  return u;
}
const Hx = [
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
function Mu(n) {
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
      !!(Hx.indexOf(n) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(n))
    )
  );
}
function Kx(n, r, o, { latestValues: a }, u, f = !1, d) {
  const m = (d ?? Mu(n) ? Wx : Ux)(r, a, u, n), y = Ix(r, typeof n == "string", f), g = n !== U.Fragment ? { ...y, ...m, ref: o } : {}, { children: v } = r, x = U.useMemo(() => Ge(v) ? v.get() : v, [v]);
  return U.createElement(n, {
    ...g,
    children: x
  });
}
function Gx({ scrapeMotionValuesFromProps: n, createRenderState: r }, o, a, u) {
  return {
    latestValues: Yx(o, a, u, n),
    renderState: r()
  };
}
function Yx(n, r, o, a) {
  const u = {}, f = a(n, {});
  for (const x in f)
    u[x] = Yo(f[x]);
  let { initial: d, animate: p } = n;
  const m = cs(n), y = Jh(n);
  r && y && !m && n.inherit !== !1 && (d === void 0 && (d = r.initial), p === void 0 && (p = r.animate));
  let g = o ? o.initial === !1 : !1;
  g = g || d === !1;
  const v = g ? p : d;
  if (v && typeof v != "boolean" && !us(v)) {
    const x = Array.isArray(v) ? v : [v];
    for (let C = 0; C < x.length; C++) {
      const P = mu(n, x[C]);
      if (P) {
        const { transitionEnd: R, transition: M, ...D } = P;
        for (const W in D) {
          let F = D[W];
          if (Array.isArray(F)) {
            const I = g ? F.length - 1 : 0;
            F = F[I];
          }
          F !== null && (u[W] = F);
        }
        for (const W in R)
          u[W] = R[W];
      }
    }
  }
  return u;
}
const Rm = (n) => (r, o) => {
  const a = U.useContext(ds), u = U.useContext(as), f = () => Gx(n, r, a, u);
  return o ? f() : eu(f);
}, Qx = /* @__PURE__ */ Rm({
  scrapeMotionValuesFromProps: Tu,
  createRenderState: Eu
}), Xx = /* @__PURE__ */ Rm({
  scrapeMotionValuesFromProps: fm,
  createRenderState: Mm
}), Zx = Symbol.for("motionComponentSymbol");
function qx(n, r, o) {
  const a = U.useRef(o);
  U.useInsertionEffect(() => {
    a.current = o;
  });
  const u = U.useRef(null);
  return U.useCallback((f) => {
    var p;
    f && ((p = n.onMount) == null || p.call(n, f)), r && (f ? r.mount(f) : r.unmount());
    const d = a.current;
    if (typeof d == "function")
      if (f) {
        const m = d(f);
        typeof m == "function" && (u.current = m);
      } else u.current ? (u.current(), u.current = null) : d(f);
    else d && (d.current = f);
  }, [r]);
}
const Am = U.createContext({});
function mr(n) {
  return n && typeof n == "object" && Object.prototype.hasOwnProperty.call(n, "current");
}
function Jx(n, r, o, a, u, f) {
  var F, I;
  const { visualElement: d } = U.useContext(ds), p = U.useContext(Cm), m = U.useContext(as), y = U.useContext(Pu), g = y.reducedMotion, v = y.skipAnimations, x = U.useRef(null), C = U.useRef(!1);
  a = a || p.renderer, !x.current && a && (x.current = a(n, {
    visualState: r,
    parent: d,
    props: o,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: g,
    skipAnimations: v,
    isSVG: f
  }), C.current && x.current && (x.current.manuallyAnimateOnMount = !0));
  const P = x.current, R = U.useContext(Am);
  P && !P.projection && u && (P.type === "html" || P.type === "svg") && e1(x.current, o, u, R);
  const M = U.useRef(!1);
  U.useInsertionEffect(() => {
    P && M.current && P.update(o, m);
  });
  const D = o[$h], W = U.useRef(!!D && typeof window < "u" && !((F = window.MotionHandoffIsComplete) != null && F.call(window, D)) && ((I = window.MotionHasOptimisedAnimation) == null ? void 0 : I.call(window, D)));
  return tu(() => {
    C.current = !0, P && (M.current = !0, window.MotionIsMounted = !0, P.updateFeatures(), P.scheduleRenderMicrotask(), W.current && P.animationState && P.animationState.animateChanges());
  }), U.useEffect(() => {
    P && (!W.current && P.animationState && P.animationState.animateChanges(), W.current && (queueMicrotask(() => {
      var Z;
      (Z = window.MotionHandoffMarkAsComplete) == null || Z.call(window, D);
    }), W.current = !1), P.enteringChildren = void 0);
  }), P;
}
function e1(n, r, o, a) {
  const { layoutId: u, layout: f, drag: d, dragConstraints: p, layoutScroll: m, layoutRoot: y, layoutAnchor: g, layoutCrossfade: v } = r;
  n.projection = new o(n.latestValues, r["data-framer-portal-id"] ? void 0 : Dm(n.parent)), n.projection.setOptions({
    layoutId: u,
    layout: f,
    alwaysMeasureLayout: !!d || p && mr(p),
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
    crossfade: v,
    layoutScroll: m,
    layoutRoot: y,
    layoutAnchor: g
  });
}
function Dm(n) {
  if (n)
    return n.options.allowProjection !== !1 ? n.projection : Dm(n.parent);
}
function Sl(n, { forwardMotionProps: r = !1, type: o } = {}, a, u) {
  a && jx(a);
  const f = o ? o === "svg" : Mu(n), d = f ? Xx : Qx;
  function p(y, g) {
    let v;
    const x = {
      ...U.useContext(Pu),
      ...y,
      layoutId: t1(y)
    }, { isStatic: C } = x, P = Fx(y), R = d(y, C);
    if (!C && typeof window < "u") {
      n1();
      const M = r1(x);
      v = M.MeasureLayout, P.visualElement = Jx(n, R, x, u, M.ProjectionNode, f);
    }
    return A.jsxs(ds.Provider, { value: P, children: [v && P.visualElement ? A.jsx(v, { visualElement: P.visualElement, ...x }) : null, Kx(n, y, qx(R, P.visualElement, g), R, C, r, f)] });
  }
  p.displayName = `motion.${typeof n == "string" ? n : `create(${n.displayName ?? n.name ?? ""})`}`;
  const m = U.forwardRef(p);
  return m[Zx] = n, m;
}
function t1({ layoutId: n }) {
  const r = U.useContext(Jl).id;
  return r && n !== void 0 ? r + "-" + n : n;
}
function n1(n, r) {
  U.useContext(Cm).strict;
}
function r1(n) {
  const r = Tm(), { drag: o, layout: a } = r;
  if (!o && !a)
    return {};
  const u = { ...o, ...a };
  return {
    MeasureLayout: o != null && o.isEnabled(n) || a != null && a.isEnabled(n) ? u.MeasureLayout : void 0,
    ProjectionNode: u.ProjectionNode
  };
}
function i1(n, r) {
  if (typeof Proxy > "u")
    return Sl;
  const o = /* @__PURE__ */ new Map(), a = (f, d) => Sl(f, d, n, r), u = (f, d) => a(f, d);
  return new Proxy(u, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (f, d) => d === "create" ? a : (o.has(d) || o.set(d, Sl(d, void 0, n, r)), o.get(d))
  });
}
const o1 = (n, r) => r.isSVG ?? Mu(n) ? new Lw(r) : new Ew(r, {
  allowProjection: n !== U.Fragment
});
class s1 extends _n {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(r) {
    super(r), r.animationState || (r.animationState = Ow(r));
  }
  updateAnimationControlsSubscription() {
    const { animate: r } = this.node.getProps();
    us(r) && (this.unmountControls = r.subscribe(this.node));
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
let a1 = 0;
class l1 extends _n {
  constructor() {
    super(...arguments), this.id = a1++, this.isExitComplete = !1;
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
          const m = $n(this.node, d, p);
          if (m) {
            const { transition: y, transitionEnd: g, ...v } = m;
            for (const x in v)
              (f = this.node.getValue(x)) == null || f.jump(v[x]);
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
const u1 = {
  animation: {
    Feature: s1
  },
  exit: {
    Feature: l1
  }
};
function bi(n) {
  return {
    point: {
      x: n.pageX,
      y: n.pageY
    }
  };
}
const c1 = (n) => (r) => xu(r) && n(r, bi(r));
function mi(n, r, o, a) {
  return wi(n, r, c1(o), a);
}
const Vm = ({ current: n }) => n ? n.ownerDocument.defaultView : null, $p = (n, r) => Math.abs(n - r);
function d1(n, r) {
  const o = $p(n.x, r.x), a = $p(n.y, r.y);
  return Math.sqrt(o ** 2 + a ** 2);
}
const Up = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Lm {
  constructor(r, o, { transformPagePoint: a, contextWindow: u = window, dragSnapToOrigin: f = !1, distanceThreshold: d = 3, element: p } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (P) => {
      this.handleScroll(P.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Fo(this.lastRawMoveEventInfo, this.transformPagePoint));
      const P = kl(this.lastMoveEventInfo, this.history), R = this.startEvent !== null, M = d1(P.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!R && !M)
        return;
      const { point: D } = P, { timestamp: W } = Ke;
      this.history.push({ ...D, timestamp: W });
      const { onStart: F, onMove: I } = this.handlers;
      R || (F && F(this.lastMoveEvent, P), this.startEvent = this.lastMoveEvent), I && I(this.lastMoveEvent, P);
    }, this.handlePointerMove = (P, R) => {
      this.lastMoveEvent = P, this.lastRawMoveEventInfo = R, this.lastMoveEventInfo = Fo(R, this.transformPagePoint), Se.update(this.updatePoint, !0);
    }, this.handlePointerUp = (P, R) => {
      this.end();
      const { onEnd: M, onSessionEnd: D, resumeAnimation: W } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && W && W(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const F = kl(P.type === "pointercancel" ? this.lastMoveEventInfo : Fo(R, this.transformPagePoint), this.history);
      this.startEvent && M && M(P, F), D && D(P, F);
    }, !xu(r))
      return;
    this.dragSnapToOrigin = f, this.handlers = o, this.transformPagePoint = a, this.distanceThreshold = d, this.contextWindow = u || window;
    const m = bi(r), y = Fo(m, this.transformPagePoint), { point: g } = y, { timestamp: v } = Ke;
    this.history = [{ ...g, timestamp: v }];
    const { onSessionStart: x } = o;
    x && x(r, kl(y, this.history));
    const C = { passive: !0, capture: !0 };
    this.removeListeners = Si(mi(this.contextWindow, "pointermove", this.handlePointerMove, C), mi(this.contextWindow, "pointerup", this.handlePointerUp, C), mi(this.contextWindow, "pointercancel", this.handlePointerUp, C)), p && this.startScrollTracking(p);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(r) {
    let o = r.parentElement;
    for (; o; ) {
      const a = getComputedStyle(o);
      (Up.has(a.overflowX) || Up.has(a.overflowY)) && this.scrollPositions.set(o, {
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
    f.x === 0 && f.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += f.x, this.lastMoveEventInfo.point.y += f.y) : this.history.length > 0 && (this.history[0].x -= f.x, this.history[0].y -= f.y), this.scrollPositions.set(r, u), Se.update(this.updatePoint, !0));
  }
  updateHandlers(r) {
    this.handlers = r;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), kn(this.updatePoint);
  }
}
function Fo(n, r) {
  return r ? { point: r(n.point) } : n;
}
function Wp(n, r) {
  return { x: n.x - r.x, y: n.y - r.y };
}
function kl({ point: n }, r) {
  return {
    point: n,
    delta: Wp(n, jm(r)),
    offset: Wp(n, f1(r)),
    velocity: p1(r, 0.1)
  };
}
function f1(n) {
  return n[0];
}
function jm(n) {
  return n[n.length - 1];
}
function p1(n, r) {
  if (n.length < 2)
    return { x: 0, y: 0 };
  let o = n.length - 1, a = null;
  const u = jm(n);
  for (; o >= 0 && (a = n[o], !(u.timestamp - a.timestamp > /* @__PURE__ */ ut(r))); )
    o--;
  if (!a)
    return { x: 0, y: 0 };
  a === n[0] && n.length > 2 && u.timestamp - a.timestamp > /* @__PURE__ */ ut(r) * 2 && (a = n[1]);
  const f = /* @__PURE__ */ St(u.timestamp - a.timestamp);
  if (f === 0)
    return { x: 0, y: 0 };
  const d = {
    x: (u.x - a.x) / f,
    y: (u.y - a.y) / f
  };
  return d.x === 1 / 0 && (d.x = 0), d.y === 1 / 0 && (d.y = 0), d;
}
function h1(n, { min: r, max: o }, a) {
  return r !== void 0 && n < r ? n = a ? xe(r, n, a.min) : Math.max(n, r) : o !== void 0 && n > o && (n = a ? xe(o, n, a.max) : Math.min(n, o)), n;
}
function Hp(n, r, o) {
  return {
    min: r !== void 0 ? n.min + r : void 0,
    max: o !== void 0 ? n.max + o - (n.max - n.min) : void 0
  };
}
function m1(n, { top: r, left: o, bottom: a, right: u }) {
  return {
    x: Hp(n.x, o, u),
    y: Hp(n.y, r, a)
  };
}
function Kp(n, r) {
  let o = r.min - n.min, a = r.max - n.max;
  return r.max - r.min < n.max - n.min && ([o, a] = [a, o]), { min: o, max: a };
}
function g1(n, r) {
  return {
    x: Kp(n.x, r.x),
    y: Kp(n.y, r.y)
  };
}
function y1(n, r) {
  let o = 0.5;
  const a = tt(n), u = tt(r);
  return u > a ? o = /* @__PURE__ */ gi(r.min, r.max - a, n.min) : a > u && (o = /* @__PURE__ */ gi(n.min, n.max - u, r.min)), Bt(0, 1, o);
}
function v1(n, r) {
  const o = {};
  return r.min !== void 0 && (o.min = r.min - n.min), r.max !== void 0 && (o.max = r.max - n.min), o;
}
const Ql = 0.35;
function w1(n = Ql) {
  return n === !1 ? n = 0 : n === !0 && (n = Ql), {
    x: Gp(n, "left", "right"),
    y: Gp(n, "top", "bottom")
  };
}
function Gp(n, r, o) {
  return {
    min: Yp(n, r),
    max: Yp(n, o)
  };
}
function Yp(n, r) {
  return typeof n == "number" ? n : n[r] || 0;
}
const x1 = /* @__PURE__ */ new WeakMap();
class S1 {
  constructor(r) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Fe(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = r;
  }
  start(r, { snapToCursor: o = !1, distanceThreshold: a } = {}) {
    const { presenceContext: u } = this.visualElement;
    if (u && u.isPresent === !1)
      return;
    const f = (v) => {
      o && this.snapToCursor(bi(v).point), this.stopAnimation();
    }, d = (v, x) => {
      const { drag: C, dragPropagation: P, onDragStart: R } = this.getProps();
      if (C && !P && (this.openDragLock && this.openDragLock(), this.openDragLock = Y0(C), !this.openDragLock))
        return;
      this.latestPointerEvent = v, this.latestPanInfo = x, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), It((D) => {
        let W = this.getAxisMotionValue(D).get() || 0;
        if (Ft.test(W)) {
          const { projection: F } = this.visualElement;
          if (F && F.layout) {
            const I = F.layout.layoutBox[D];
            I && (W = tt(I) * (parseFloat(W) / 100));
          }
        }
        this.originPoint[D] = W;
      }), R && Se.update(() => R(v, x), !1, !0), Fl(this.visualElement, "transform");
      const { animationState: M } = this.visualElement;
      M && M.setActive("whileDrag", !0);
    }, p = (v, x) => {
      this.latestPointerEvent = v, this.latestPanInfo = x;
      const { dragPropagation: C, dragDirectionLock: P, onDirectionLock: R, onDrag: M } = this.getProps();
      if (!C && !this.openDragLock)
        return;
      const { offset: D } = x;
      if (P && this.currentDirection === null) {
        this.currentDirection = _1(D), this.currentDirection !== null && R && R(this.currentDirection);
        return;
      }
      this.updateAxis("x", x.point, D), this.updateAxis("y", x.point, D), this.visualElement.render(), M && Se.update(() => M(v, x), !1, !0);
    }, m = (v, x) => {
      this.latestPointerEvent = v, this.latestPanInfo = x, this.stop(v, x), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, y = () => {
      const { dragSnapToOrigin: v } = this.getProps();
      (v || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: g } = this.getProps();
    this.panSession = new Lm(r, {
      onSessionStart: f,
      onStart: d,
      onMove: p,
      onSessionEnd: m,
      resumeAnimation: y
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: g,
      distanceThreshold: a,
      contextWindow: Vm(this.visualElement),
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
    p && Se.postRender(() => p(a, u));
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
    if (!a || !Bo(r, u, this.currentDirection))
      return;
    const f = this.getAxisMotionValue(r);
    let d = this.originPoint[r] + a[r];
    this.constraints && this.constraints[r] && (d = h1(d, this.constraints[r], this.elastic[r])), f.set(d);
  }
  resolveConstraints() {
    var f;
    const { dragConstraints: r, dragElastic: o } = this.getProps(), a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (f = this.visualElement.projection) == null ? void 0 : f.layout, u = this.constraints;
    r && mr(r) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : r && a ? this.constraints = m1(a.layoutBox, r) : this.constraints = !1, this.elastic = w1(o), u !== this.constraints && !mr(r) && a && this.constraints && !this.hasMutatedConstraints && It((d) => {
      this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = v1(a.layoutBox[d], this.constraints[d]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: r, onMeasureDragConstraints: o } = this.getProps();
    if (!r || !mr(r))
      return !1;
    const a = r.current;
    xn(a !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: u } = this.visualElement;
    if (!u || !u.layout)
      return !1;
    u.root && (u.root.scroll = void 0, u.root.updateScroll());
    const f = kw(a, u.root, this.visualElement.getTransformPagePoint());
    let d = g1(u.layout.layoutBox, f);
    if (o) {
      const p = o(ww(d));
      this.hasMutatedConstraints = !!p, p && (d = rm(p));
    }
    return d;
  }
  startAnimation(r) {
    const { drag: o, dragMomentum: a, dragElastic: u, dragTransition: f, dragSnapToOrigin: d, onDragTransitionEnd: p } = this.getProps(), m = this.constraints || {}, y = It((g) => {
      if (!Bo(g, o, this.currentDirection))
        return;
      let v = m && m[g] || {};
      (d === !0 || d === g) && (v = { min: 0, max: 0 });
      const x = u ? 200 : 1e6, C = u ? 40 : 1e7, P = {
        type: "inertia",
        velocity: a ? r[g] : 0,
        bounceStiffness: x,
        bounceDamping: C,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...f,
        ...v
      };
      return this.startAxisValueAnimation(g, P);
    });
    return Promise.all(y).then(p);
  }
  startAxisValueAnimation(r, o) {
    const a = this.getAxisMotionValue(r);
    return Fl(this.visualElement, r), a.start(hu(r, a, 0, o, this.visualElement, !1));
  }
  stopAnimation() {
    It((r) => this.getAxisMotionValue(r).stop());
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
    It((o) => {
      const { drag: a } = this.getProps();
      if (!Bo(o, a, this.currentDirection))
        return;
      const { projection: u } = this.visualElement, f = this.getAxisMotionValue(o);
      if (u && u.layout) {
        const { min: d, max: p } = u.layout.layoutBox[o], m = f.get() || 0;
        f.set(r[o] - xe(d, p, 0.5) + m);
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
    if (!mr(o) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const u = { x: 0, y: 0 };
    It((d) => {
      const p = this.getAxisMotionValue(d);
      if (p && this.constraints !== !1) {
        const m = p.get();
        u[d] = y1({ min: m, max: m }, this.constraints[d]);
      }
    });
    const { transformTemplate: f } = this.visualElement.getProps();
    this.visualElement.current.style.transform = f ? f({}, "") : "none", a.root && a.root.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), It((d) => {
      if (!Bo(d, r, null))
        return;
      const p = this.getAxisMotionValue(d), { min: m, max: y } = this.constraints[d];
      p.set(xe(m, y, u[d]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    x1.set(this.visualElement, this);
    const r = this.visualElement.current, o = mi(r, "pointerdown", (y) => {
      const { drag: g, dragListener: v = !0 } = this.getProps(), x = y.target, C = x !== r && ew(x);
      g && v && !C && this.start(y);
    });
    let a;
    const u = () => {
      const { dragConstraints: y } = this.getProps();
      mr(y) && y.current && (this.constraints = this.resolveRefConstraints(), a || (a = k1(r, y.current, () => this.scalePositionWithinConstraints())));
    }, { projection: f } = this.visualElement, d = f.addEventListener("measure", u);
    f && !f.layout && (f.root && f.root.updateScroll(), f.updateLayout()), Se.read(u);
    const p = wi(window, "resize", () => this.scalePositionWithinConstraints()), m = f.addEventListener("didUpdate", (({ delta: y, hasLayoutChanged: g }) => {
      this.isDragging && g && (It((v) => {
        const x = this.getAxisMotionValue(v);
        x && (this.originPoint[v] += y[v].translate, x.set(x.get() + y[v].translate));
      }), this.visualElement.render());
    }));
    return () => {
      p(), o(), d(), m && m(), a && a();
    };
  }
  getProps() {
    const r = this.visualElement.getProps(), { drag: o = !1, dragDirectionLock: a = !1, dragPropagation: u = !1, dragConstraints: f = !1, dragElastic: d = Ql, dragMomentum: p = !0 } = r;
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
function Qp(n) {
  let r = !0;
  return () => {
    if (r) {
      r = !1;
      return;
    }
    n();
  };
}
function k1(n, r, o) {
  const a = np(n, Qp(o)), u = np(r, Qp(o));
  return () => {
    a(), u();
  };
}
function Bo(n, r, o) {
  return (r === !0 || r === n) && (o === null || o === n);
}
function _1(n, r = 10) {
  let o = null;
  return Math.abs(n.y) > r ? o = "y" : Math.abs(n.x) > r && (o = "x"), o;
}
class b1 extends _n {
  constructor(r) {
    super(r), this.removeGroupControls = kt, this.removeListeners = kt, this.controls = new S1(r);
  }
  mount() {
    const { dragControls: r } = this.node.getProps();
    r && (this.removeGroupControls = r.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || kt;
  }
  update() {
    const { dragControls: r } = this.node.getProps(), { dragControls: o } = this.node.prevProps || {};
    r !== o && (this.removeGroupControls(), r && (this.removeGroupControls = r.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const _l = (n) => (r, o) => {
  n && Se.update(() => n(r, o), !1, !0);
};
class C1 extends _n {
  constructor() {
    super(...arguments), this.removePointerDownListener = kt;
  }
  onPointerDown(r) {
    this.session = new Lm(r, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Vm(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: r, onPanStart: o, onPan: a, onPanEnd: u } = this.node.getProps();
    return {
      onSessionStart: _l(r),
      onStart: _l(o),
      onMove: _l(a),
      onEnd: (f, d) => {
        delete this.session, u && Se.postRender(() => u(f, d));
      }
    };
  }
  mount() {
    this.removePointerDownListener = mi(this.node.current, "pointerdown", (r) => this.onPointerDown(r));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let bl = !1;
class T1 extends U.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: r, layoutGroup: o, switchLayoutGroup: a, layoutId: u } = this.props, { projection: f } = r;
    f && (o.group && o.group.add(f), a && a.register && u && a.register(f), bl && f.root.didUpdate(), f.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), f.setOptions({
      ...f.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Qo.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(r) {
    const { layoutDependency: o, visualElement: a, drag: u, isPresent: f } = this.props, { projection: d } = a;
    return d && (d.isPresent = f, r.layoutDependency !== o && d.setOptions({
      ...d.options,
      layoutDependency: o
    }), bl = !0, u || r.layoutDependency !== o || o === void 0 || r.isPresent !== f ? d.willUpdate() : this.safeToRemove(), r.isPresent !== f && (f ? d.promote() : d.relegate() || Se.postRender(() => {
      const p = d.getStack();
      (!p || !p.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: r, layoutAnchor: o } = this.props, { projection: a } = r;
    a && (a.options.layoutAnchor = o, a.root.didUpdate(), wu.postRender(() => {
      !a.currentAnimation && a.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: r, layoutGroup: o, switchLayoutGroup: a } = this.props, { projection: u } = r;
    bl = !0, u && (u.scheduleCheckAfterUnmount(), o && o.group && o.group.remove(u), a && a.deregister && a.deregister(u));
  }
  safeToRemove() {
    const { safeToRemove: r } = this.props;
    r && r();
  }
  render() {
    return null;
  }
}
function Nm(n) {
  const [r, o] = bm(), a = U.useContext(Jl);
  return A.jsx(T1, { ...n, layoutGroup: a, switchLayoutGroup: U.useContext(Am), isPresent: r, safeToRemove: o });
}
const P1 = {
  pan: {
    Feature: C1
  },
  drag: {
    Feature: b1,
    ProjectionNode: _m,
    MeasureLayout: Nm
  }
};
function Xp(n, r, o) {
  const { props: a } = n;
  n.animationState && a.whileHover && n.animationState.setActive("whileHover", o === "Start");
  const u = "onHover" + o, f = a[u];
  f && Se.postRender(() => f(r, bi(r)));
}
class E1 extends _n {
  mount() {
    const { current: r } = this.node;
    r && (this.unmount = X0(r, (o, a) => (Xp(this.node, a, "Start"), (u) => Xp(this.node, u, "End"))));
  }
  unmount() {
  }
}
class M1 extends _n {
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
    this.unmount = Si(wi(this.node.current, "focus", () => this.onFocus()), wi(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Zp(n, r, o) {
  const { props: a } = n;
  if (n.current instanceof HTMLButtonElement && n.current.disabled)
    return;
  n.animationState && a.whileTap && n.animationState.setActive("whileTap", o === "Start");
  const u = "onTap" + (o === "End" ? "" : o), f = a[u];
  f && Se.postRender(() => f(r, bi(r)));
}
class R1 extends _n {
  mount() {
    const { current: r } = this.node;
    if (!r)
      return;
    const { globalTapTarget: o, propagate: a } = this.node.props;
    this.unmount = nw(r, (u, f) => (Zp(this.node, f, "Start"), (d, { success: p }) => Zp(this.node, d, p ? "End" : "Cancel")), {
      useGlobalTarget: o,
      stopPropagation: (a == null ? void 0 : a.tap) === !1
    });
  }
  unmount() {
  }
}
const Xl = /* @__PURE__ */ new WeakMap(), Cl = /* @__PURE__ */ new WeakMap(), A1 = (n) => {
  const r = Xl.get(n.target);
  r && r(n);
}, D1 = (n) => {
  n.forEach(A1);
};
function V1({ root: n, ...r }) {
  const o = n || document;
  Cl.has(o) || Cl.set(o, {});
  const a = Cl.get(o), u = JSON.stringify(r);
  return a[u] || (a[u] = new IntersectionObserver(D1, { root: n, ...r })), a[u];
}
function L1(n, r, o) {
  const a = V1(r);
  return Xl.set(n, o), a.observe(n), () => {
    Xl.delete(n), a.unobserve(n);
  };
}
const j1 = {
  some: 0,
  all: 1
};
class N1 extends _n {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var m;
    (m = this.stopObserver) == null || m.call(this);
    const { viewport: r = {} } = this.node.getProps(), { root: o, margin: a, amount: u = "some", once: f } = r, d = {
      root: o ? o.current : void 0,
      rootMargin: a,
      threshold: typeof u == "number" ? u : j1[u]
    }, p = (y) => {
      const { isIntersecting: g } = y;
      if (this.isInView === g || (this.isInView = g, f && !g && this.hasEnteredView))
        return;
      g && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", g);
      const { onViewportEnter: v, onViewportLeave: x } = this.node.getProps(), C = g ? v : x;
      C && C(y);
    };
    this.stopObserver = L1(this.node.current, d, p);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: r, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(z1(r, o)) && this.startObserver();
  }
  unmount() {
    var r;
    (r = this.stopObserver) == null || r.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function z1({ viewport: n = {} }, { viewport: r = {} } = {}) {
  return (o) => n[o] !== r[o];
}
const I1 = {
  inView: {
    Feature: N1
  },
  tap: {
    Feature: R1
  },
  focus: {
    Feature: M1
  },
  hover: {
    Feature: E1
  }
}, O1 = {
  layout: {
    ProjectionNode: _m,
    MeasureLayout: Nm
  }
}, F1 = {
  ...u1,
  ...I1,
  ...P1,
  ...O1
}, lt = /* @__PURE__ */ i1(F1, o1);
function B1() {
  !bu.current && em();
  const [n] = U.useState(ns.current);
  return n;
}
const $1 = {
  some: 0,
  all: 1
};
function U1(n, r, { root: o, margin: a, amount: u = "some" } = {}) {
  const f = vu(n), d = /* @__PURE__ */ new WeakMap(), p = (y) => {
    y.forEach((g) => {
      const v = d.get(g.target);
      if (g.isIntersecting !== !!v)
        if (g.isIntersecting) {
          const x = r(g.target, g);
          typeof x == "function" ? d.set(g.target, x) : m.unobserve(g.target);
        } else typeof v == "function" && (v(g), d.delete(g.target));
    });
  }, m = new IntersectionObserver(p, {
    root: o,
    rootMargin: a,
    threshold: typeof u == "number" ? u : $1[u]
  });
  return f.forEach((y) => m.observe(y)), () => m.disconnect();
}
function qp(n, { root: r, margin: o, amount: a, once: u = !1, initial: f = !1 } = {}) {
  const [d, p] = U.useState(f);
  return U.useEffect(() => {
    if (!n.current || u && d)
      return;
    const m = () => (p(!0), u ? void 0 : () => p(!1)), y = {
      root: r && r.current || void 0,
      margin: o,
      amount: a
    };
    return U1(n.current, m, y);
  }, [r, n, o, u, a]), d;
}
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const W1 = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), zm = (...n) => n.filter((r, o, a) => !!r && r.trim() !== "" && a.indexOf(r) === o).join(" ").trim();
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var H1 = {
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
const K1 = U.forwardRef(
  ({
    color: n = "currentColor",
    size: r = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: a,
    className: u = "",
    children: f,
    iconNode: d,
    ...p
  }, m) => U.createElement(
    "svg",
    {
      ref: m,
      ...H1,
      width: r,
      height: r,
      stroke: n,
      strokeWidth: a ? Number(o) * 24 / Number(r) : o,
      className: zm("lucide", u),
      ...p
    },
    [
      ...d.map(([y, g]) => U.createElement(y, g)),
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
const Un = (n, r) => {
  const o = U.forwardRef(
    ({ className: a, ...u }, f) => U.createElement(K1, {
      ref: f,
      iconNode: r,
      className: zm(`lucide-${W1(n)}`, a),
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
const G1 = Un("Activity", [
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
const Y1 = Un("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q1 = Un("Asterisk", [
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
const X1 = Un("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z1 = Un("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q1 = Un("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J1 = Un("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]), eS = [
  { key: "mon", day: "Monday" },
  { key: "tue", day: "Tuesday" },
  { key: "wed", day: "Wednesday" },
  { key: "thu", day: "Thursday" },
  { key: "fri", day: "Friday" },
  { key: "sat", day: "Saturday" },
  { key: "sun", day: "Sunday" }
];
function Tl(n, r, o, a = !1) {
  const u = eS.map((d, p) => ({
    ...d,
    value: n[p],
    x: 12 + p * 116,
    y: 232 - (n[p] - r) / (o - r) * 208
  })), f = u.reduce((d, p, m) => {
    if (m === 0) return `M${p.x} ${p.y}`;
    const y = u[m - 1];
    if (a) return `${d} H${(y.x + p.x) / 2} V${p.y} H${p.x}`;
    const g = (y.x + p.x) / 2;
    return `${d} C${g} ${y.y} ${g} ${p.y} ${p.x} ${p.y}`;
  }, "");
  return {
    points: Object.fromEntries(u.map((d) => [d.key, d])),
    path: f
  };
}
const tS = {
  pain: {
    name: "Pain & CRPS",
    title: "Pain level · 0–10",
    metric: "Pain level",
    included: { heading: "Pain & CRPS", text: "Severity, location and colour changes" },
    description: "Illustrative daily pain entries on a scale from 0 to 10.",
    format: (n) => `${n}/10`,
    ...Tl([3, 7, 4, 8, 5, 6, 4], 0, 10)
  },
  asthma: {
    name: "Asthma",
    title: "Peak flow · L/min",
    metric: "Peak flow",
    included: { heading: "Asthma", text: "Peak flow, inhaler use and triggers" },
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (n) => `${n} L/min`,
    ...Tl([360, 390, 350, 420, 400, 440, 410], 200, 600)
  },
  epilepsy: {
    name: "Epilepsy",
    title: "Seizure entries · per day",
    metric: "Seizures recorded",
    included: { heading: "Seizures", text: "Type, duration and recovery" },
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (n) => `${n} ${n === 1 ? "seizure" : "seizures"}`,
    ...Tl([0, 1, 0, 2, 1, 0, 1], 0, 4, !0)
  }
}, nS = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" }, Zl = [0.42, 0, 0.58, 1], Jp = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 }
}, Xt = {
  hidden: { opacity: 0 },
  visible: (n) => ({
    opacity: 1,
    transition: { delay: Math.max(0, n), duration: n < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }
  })
}, rS = {
  hidden: { opacity: 0 },
  visible: (n) => ({
    opacity: 1,
    transition: { delay: n ? 0 : 0.55, duration: n ? 0 : 0.95, ease: Zl }
  })
};
function iS({ onPreview: n }) {
  const [r, o] = U.useState("pain"), [a, u] = U.useState(!0), [f, d] = U.useState(null), [p, m] = U.useState(null), y = U.useRef(null), g = qp(y, { once: !0, amount: 0.4 }), v = qp(y, { amount: 0.25 }), x = B1(), [C, P] = U.useState(() => !x), [R, M] = U.useState(!1), [D, W] = U.useState(!1), [F, I] = U.useState(() => document.visibilityState === "visible");
  U.useEffect(() => {
    const le = () => I(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", le), () => document.removeEventListener("visibilitychange", le);
  }, []), U.useEffect(() => {
    if (!C || !v || !F || R || D) return;
    const le = window.setTimeout(() => {
      d(null), m(null), o((be) => nS[be]);
    }, 7e3);
    return () => window.clearTimeout(le);
  }, [r, C, v, F, R, D]);
  function Z(le) {
    d(null), m(null), o(le);
  }
  const ie = g || x ? "visible" : "hidden", te = {
    pathLength: { delay: x ? 0 : 0.08, duration: x ? 0 : 1.8, ease: Zl },
    opacity: { duration: x ? 0 : 0.42, ease: Zl }
  }, j = U.useId().replace(/:/g, ""), H = tS[r], O = H.points, pe = H.path, se = f ?? p, ce = se ? O[se] : null, ae = ce ?? O.sat, De = `${ae.day} · ${H.metric}: ${H.format(ae.value)}`;
  return /* @__PURE__ */ A.jsxs(
    "article",
    {
      "aria-labelledby": `${j}-heading`,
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
        /* @__PURE__ */ A.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute left-ds-xl right-ds-xl top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" }),
        /* @__PURE__ */ A.jsxs("div", { className: "grid items-center gap-ds-lg p-ds-md sm:gap-ds-lg sm:p-ds-lg md:p-ds-lg lg:grid-cols-[1fr_1.1fr] lg:gap-ds-xl lg:px-ds-xl lg:py-ds-lg", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "@container min-w-0", children: [
            /* @__PURE__ */ A.jsxs("p", { className: "type-caption mb-ds-md flex items-center gap-ds-sm text-secondary-foreground/70 sm:mb-ds-lg", children: [
              /* @__PURE__ */ A.jsx(G1, { "aria-hidden": "true", className: "size-4 shrink-0 text-primary" }),
              "CONDITION BY CONDITION. DAY BY DAY."
            ] }),
            /* @__PURE__ */ A.jsxs("h3", { id: `${j}-heading`, className: "type-heading text-secondary-foreground max-sm:text-[length:calc(var(--text-heading)*8/11)] sm:whitespace-nowrap sm:text-[length:min(var(--text-heading),7cqi)]", children: [
              "Track each condition ",
              /* @__PURE__ */ A.jsx("span", { className: "text-primary", children: "in detail." })
            ] }),
            /* @__PURE__ */ A.jsxs("div", { role: "group", "aria-label": "Choose a condition to explore", className: "mt-ds-lg grid w-full max-w-full grid-cols-3 gap-ds-xs rounded-lg border border-secondary-foreground/20 bg-secondary/50 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_4%,transparent),transparent)] p-ds-xs shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_50%,transparent),0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_6%,transparent)] sm:mt-ds-lg sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ A.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": r === "pain",
                  onClick: () => Z("pain"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Pain & CRPS"
                }
              ),
              /* @__PURE__ */ A.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": r === "asthma",
                  onClick: () => Z("asthma"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Asthma"
                }
              ),
              /* @__PURE__ */ A.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": r === "epilepsy",
                  onClick: () => Z("epilepsy"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Epilepsy"
                }
              )
            ] }),
            /* @__PURE__ */ A.jsx("div", { id: `${j}-included`, hidden: !a, className: "mt-ds-md min-h-[3.25rem]", children: /* @__PURE__ */ A.jsx(Vx, { mode: "wait", initial: !1, children: /* @__PURE__ */ A.jsxs(
              lt.div,
              {
                "aria-live": "polite",
                initial: x ? !1 : { opacity: 0, y: 6 },
                animate: { opacity: 1, y: 0 },
                exit: x ? { opacity: 0 } : { opacity: 0, y: -6 },
                transition: { duration: x ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
                className: "flex items-start gap-ds-sm",
                children: [
                  /* @__PURE__ */ A.jsx("span", { className: "mt-px flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ A.jsx(X1, { "aria-hidden": "true", className: "size-4" }) }),
                  /* @__PURE__ */ A.jsxs("div", { children: [
                    /* @__PURE__ */ A.jsx("p", { className: "type-label text-secondary-foreground", children: H.included.heading }),
                    /* @__PURE__ */ A.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: H.included.text })
                  ] })
                ]
              },
              r
            ) }) }),
            /* @__PURE__ */ A.jsxs("div", { className: "mt-ds-lg flex flex-col items-stretch gap-ds-sm sm:mt-ds-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ A.jsxs("button", { type: "button", onClick: n, className: "group/preview ds-button ds-button-primary min-h-11 w-full gap-ds-sm whitespace-normal border-primary bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_30%,transparent),transparent_75%)] px-ds-md py-ds-md shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-lg)_color-mix(in_srgb,var(--primary)_16%,transparent)] transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out sm:w-auto sm:gap-ds-md sm:whitespace-nowrap sm:px-ds-lg hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_70%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_22%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: [
                "Explore symptom tracking ",
                /* @__PURE__ */ A.jsxs("span", { "aria-hidden": "true", className: "relative flex size-4 shrink-0 items-center justify-center", children: [
                  /* @__PURE__ */ A.jsx("span", { className: "pointer-events-none absolute -inset-ds-sm rounded-full border border-primary-foreground/25 bg-primary-foreground/12 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_35%,transparent)] transition-colors duration-300 group-hover/preview:border-primary-foreground/40 group-hover/preview:bg-primary-foreground/20 group-focus-visible/preview:border-primary-foreground/40 group-focus-visible/preview:bg-primary-foreground/20 motion-reduce:transition-none" }),
                  /* @__PURE__ */ A.jsx(Y1, { className: "relative size-4 transition-transform duration-300 ease-out group-hover/preview:-translate-y-px group-hover/preview:translate-x-px group-focus-visible/preview:-translate-y-px group-focus-visible/preview:translate-x-px motion-reduce:transform-none motion-reduce:translate-none motion-reduce:transition-none", strokeWidth: 2.25 })
                ] })
              ] }),
              /* @__PURE__ */ A.jsxs(
                "button",
                {
                  type: "button",
                  "aria-expanded": a,
                  "aria-controls": `${j}-included`,
                  onClick: () => u(!a),
                  className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary",
                  children: [
                    "What’s included",
                    /* @__PURE__ */ A.jsx(Z1, { "aria-hidden": "true", "data-expanded": a, className: "size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ A.jsxs("figure", { ref: y, className: "relative min-w-0 rounded-lg border border-secondary-foreground/10 bg-secondary/35 p-ds-md md:p-ds-lg", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm", children: [
              /* @__PURE__ */ A.jsxs("p", { className: "type-label flex items-center gap-ds-sm text-secondary-foreground", children: [
                /* @__PURE__ */ A.jsx("span", { "aria-hidden": "true", className: "size-2 rounded-full bg-primary" }),
                /* @__PURE__ */ A.jsx("span", { children: H.title })
              ] }),
              /* @__PURE__ */ A.jsxs("div", { className: "flex items-center gap-ds-xs", children: [
                /* @__PURE__ */ A.jsx("span", { className: "type-caption rounded-full border border-secondary-foreground/15 px-ds-sm py-ds-xs text-secondary-foreground/65", children: "Example data" }),
                /* @__PURE__ */ A.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => P((le) => !le),
                    "aria-label": C ? "Pause automatic condition cycling" : "Start automatic condition cycling",
                    title: C ? "Pause cycling · pauses while exploring" : "Start cycling",
                    className: "ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary",
                    children: C ? /* @__PURE__ */ A.jsx(q1, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ A.jsx(J1, { "aria-hidden": "true", className: "size-4" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ A.jsxs("div", { className: "relative mt-ds-md max-sm:pt-ds-md", children: [
              /* @__PURE__ */ A.jsxs("div", { className: "relative", onKeyDown: (le) => {
                le.key === "Escape" && (d(null), m(null));
              }, children: [
                /* @__PURE__ */ A.jsxs(lt.svg, { initial: x ? !1 : "hidden", animate: ie, viewBox: "0 0 720 250", role: "img", "aria-labelledby": `${j}-chart-title ${j}-chart-desc`, className: "block h-auto w-full overflow-visible", children: [
                  /* @__PURE__ */ A.jsx("title", { id: `${j}-chart-title`, children: `${H.name}: example entries from Monday to Sunday` }),
                  /* @__PURE__ */ A.jsx("desc", { id: `${j}-chart-desc`, children: `${H.description} These are example data, not medical advice or predicted outcomes.` }),
                  /* @__PURE__ */ A.jsxs("defs", { children: [
                    /* @__PURE__ */ A.jsxs("linearGradient", { id: `${j}-area`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                      /* @__PURE__ */ A.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.18" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "65%", stopColor: "var(--primary)", stopOpacity: "0.05" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ A.jsxs("linearGradient", { id: `${j}-grid`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ A.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "12%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "88%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ A.jsxs("linearGradient", { id: `${j}-vertical-grid`, x1: "0", y1: "24", x2: "0", y2: "232", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ A.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "45%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.04" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ A.jsxs("linearGradient", { id: `${j}-line`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ A.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.65" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "48%", stopColor: "var(--primary)", stopOpacity: "0.9" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "84%", stopColor: "var(--primary)" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.85" })
                    ] }),
                    /* @__PURE__ */ A.jsxs("linearGradient", { id: `${j}-guide`, x1: "0", y1: ae.y, x2: "0", y2: "250", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ A.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.03" })
                    ] }),
                    /* @__PURE__ */ A.jsxs("radialGradient", { id: `${j}-point-halo`, children: [
                      /* @__PURE__ */ A.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.25" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "55%", stopColor: "var(--primary)", stopOpacity: "0.1" }),
                      /* @__PURE__ */ A.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ A.jsx("filter", { id: `${j}-line-glow`, x: "-10%", y: "-25%", width: "120%", height: "150%", colorInterpolationFilters: "sRGB", children: /* @__PURE__ */ A.jsx("feGaussianBlur", { stdDeviation: "3.5" }) })
                  ] }),
                  /* @__PURE__ */ A.jsx("g", { stroke: `url(#${j}-grid)`, strokeWidth: "1", fill: "none", children: /* @__PURE__ */ A.jsx("path", { d: "M12 48H708 M12 116H708 M12 184H708" }) }),
                  /* @__PURE__ */ A.jsx("path", { d: "M128 24V232 M244 24V232 M360 24V232 M476 24V232 M592 24V232", stroke: `url(#${j}-vertical-grid)`, strokeWidth: "1", fill: "none" }),
                  /* @__PURE__ */ A.jsx(lt.path, { variants: rS, custom: !!x, d: `${pe} L708 232 L12 232Z`, fill: `url(#${j}-area)` }),
                  /* @__PURE__ */ A.jsx(lt.path, { variants: Xt, custom: x ? -1 : 1.4, d: `M${ae.x} ${ae.y}V250`, stroke: `url(#${j}-guide)`, strokeWidth: "1" }),
                  /* @__PURE__ */ A.jsx(lt.path, { variants: Jp, transition: te, d: pe, fill: "none", stroke: "var(--primary)", strokeOpacity: "0.28", strokeWidth: "7", strokeLinecap: "round", filter: `url(#${j}-line-glow)` }),
                  /* @__PURE__ */ A.jsx(lt.path, { variants: Jp, transition: te, d: pe, fill: "none", stroke: `url(#${j}-line)`, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }),
                  /* @__PURE__ */ A.jsxs("g", { fill: "var(--secondary)", stroke: "var(--primary)", strokeWidth: "2", strokeOpacity: "0.8", children: [
                    /* @__PURE__ */ A.jsx(lt.circle, { variants: Xt, custom: x ? -1 : 0.08, cx: "12", cy: O.mon.y, r: "4" }),
                    /* @__PURE__ */ A.jsx(lt.circle, { variants: Xt, custom: x ? -1 : 0.52, cx: "128", cy: O.tue.y, r: "4" }),
                    /* @__PURE__ */ A.jsx(lt.circle, { variants: Xt, custom: x ? -1 : 0.78, cx: "244", cy: O.wed.y, r: "4" }),
                    /* @__PURE__ */ A.jsx(lt.circle, { variants: Xt, custom: x ? -1 : 0.98, cx: "360", cy: O.thu.y, r: "4" }),
                    /* @__PURE__ */ A.jsx(lt.circle, { variants: Xt, custom: x ? -1 : 1.18, cx: "476", cy: O.fri.y, r: "4" }),
                    /* @__PURE__ */ A.jsx(lt.circle, { variants: Xt, custom: x ? -1 : 1.4, cx: "592", cy: O.sat.y, r: "4" }),
                    /* @__PURE__ */ A.jsx(lt.circle, { variants: Xt, custom: x ? -1 : 1.82, cx: "708", cy: O.sun.y, r: "4" })
                  ] }),
                  /* @__PURE__ */ A.jsxs(lt.g, { variants: Xt, custom: x ? -1 : 1.4, children: [
                    /* @__PURE__ */ A.jsx("circle", { cx: ae.x, cy: ae.y, r: "30", fill: `url(#${j}-point-halo)` }),
                    /* @__PURE__ */ A.jsx("circle", { cx: ae.x, cy: ae.y, r: "14", fill: "var(--primary)", fillOpacity: "0.05", stroke: "var(--primary)", strokeOpacity: "0.3", strokeWidth: "1" }),
                    /* @__PURE__ */ A.jsx("circle", { cx: ae.x, cy: ae.y, r: "7", fill: "var(--primary)", stroke: "var(--secondary)", strokeWidth: "3" }),
                    /* @__PURE__ */ A.jsx("circle", { cx: ae.x, cy: ae.y, r: "2", fill: "var(--secondary-foreground)", fillOpacity: "0.9" })
                  ] })
                ] }, r),
                /* @__PURE__ */ A.jsxs("div", { role: "group", "aria-label": `${H.name}: explore example entries`, className: "pointer-events-none absolute inset-0", children: [
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Monday, ${H.metric}: ${H.format(O.mon.value)}, example entry`,
                      "aria-describedby": se === "mon" ? `${j}-point-tooltip` : void 0,
                      "data-active": se === "mon",
                      onPointerEnter: () => d("mon"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("mon"),
                      onBlur: () => m(null),
                      onClick: () => m("mon"),
                      style: { left: `${O.mon.x / 720 * 100}%`, top: `${O.mon.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Tuesday, ${H.metric}: ${H.format(O.tue.value)}, example entry`,
                      "aria-describedby": se === "tue" ? `${j}-point-tooltip` : void 0,
                      "data-active": se === "tue",
                      onPointerEnter: () => d("tue"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("tue"),
                      onBlur: () => m(null),
                      onClick: () => m("tue"),
                      style: { left: `${O.tue.x / 720 * 100}%`, top: `${O.tue.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Wednesday, ${H.metric}: ${H.format(O.wed.value)}, example entry`,
                      "aria-describedby": se === "wed" ? `${j}-point-tooltip` : void 0,
                      "data-active": se === "wed",
                      onPointerEnter: () => d("wed"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("wed"),
                      onBlur: () => m(null),
                      onClick: () => m("wed"),
                      style: { left: `${O.wed.x / 720 * 100}%`, top: `${O.wed.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Thursday, ${H.metric}: ${H.format(O.thu.value)}, example entry`,
                      "aria-describedby": se === "thu" ? `${j}-point-tooltip` : void 0,
                      "data-active": se === "thu",
                      onPointerEnter: () => d("thu"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("thu"),
                      onBlur: () => m(null),
                      onClick: () => m("thu"),
                      style: { left: `${O.thu.x / 720 * 100}%`, top: `${O.thu.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Friday, ${H.metric}: ${H.format(O.fri.value)}, example entry`,
                      "aria-describedby": se === "fri" ? `${j}-point-tooltip` : void 0,
                      "data-active": se === "fri",
                      onPointerEnter: () => d("fri"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("fri"),
                      onBlur: () => m(null),
                      onClick: () => m("fri"),
                      style: { left: `${O.fri.x / 720 * 100}%`, top: `${O.fri.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Saturday, ${H.metric}: ${H.format(O.sat.value)}, example entry`,
                      "aria-describedby": se === "sat" ? `${j}-point-tooltip` : void 0,
                      "data-active": se === "sat",
                      onPointerEnter: () => d("sat"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("sat"),
                      onBlur: () => m(null),
                      onClick: () => m("sat"),
                      style: { left: `${O.sat.x / 720 * 100}%`, top: `${O.sat.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ A.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Sunday, ${H.metric}: ${H.format(O.sun.value)}, example entry`,
                      "aria-describedby": se === "sun" ? `${j}-point-tooltip` : void 0,
                      "data-active": se === "sun",
                      onPointerEnter: () => d("sun"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("sun"),
                      onBlur: () => m(null),
                      onClick: () => m("sun"),
                      style: { left: `${O.sun.x / 720 * 100}%`, top: `${O.sun.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  )
                ] }),
                /* @__PURE__ */ A.jsxs(
                  "div",
                  {
                    id: `${j}-point-tooltip`,
                    role: "tooltip",
                    "aria-hidden": !ce,
                    "data-open": !!ce,
                    style: { left: `clamp(var(--ds-space-3xl), ${((ce == null ? void 0 : ce.x) ?? 360) / 720 * 100}%, calc(100% - var(--ds-space-3xl)))`, top: `${((ce == null ? void 0 : ce.y) ?? 125) / 250 * 100}%` },
                    className: "pointer-events-none absolute z-10 -mt-ds-lg w-max -translate-x-1/2 -translate-y-full rounded-md border border-primary/25 bg-secondary px-ds-md py-ds-sm opacity-0 shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_40%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_8%,transparent)] transition-opacity duration-150 data-[open=true]:opacity-100 motion-reduce:transition-none",
                    children: [
                      /* @__PURE__ */ A.jsx("p", { className: "type-label text-primary", children: (ce == null ? void 0 : ce.day) ?? "Monday" }),
                      /* @__PURE__ */ A.jsx("p", { className: "type-caption text-secondary-foreground/70", children: ce ? `${H.metric}: ${H.format(ce.value)}` : "Example entry" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ A.jsxs("div", { "aria-hidden": "true", className: "flex justify-between px-ds-xs", children: [
                /* @__PURE__ */ A.jsx("span", { "data-active": ae.key === "mon", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Mon" }),
                /* @__PURE__ */ A.jsx("span", { "data-active": ae.key === "tue", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Tue" }),
                /* @__PURE__ */ A.jsx("span", { "data-active": ae.key === "wed", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Wed" }),
                /* @__PURE__ */ A.jsx("span", { "data-active": ae.key === "thu", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Thu" }),
                /* @__PURE__ */ A.jsx("span", { "data-active": ae.key === "fri", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Fri" }),
                /* @__PURE__ */ A.jsx("span", { "data-active": ae.key === "sat", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sat" }),
                /* @__PURE__ */ A.jsx("span", { "data-active": ae.key === "sun", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sun" })
              ] })
            ] }),
            /* @__PURE__ */ A.jsxs("figcaption", { className: "mt-ds-md flex flex-col justify-between gap-ds-sm border-t border-secondary-foreground/10 pt-ds-md sm:mt-ds-lg sm:flex-row sm:items-center sm:gap-ds-md", children: [
              /* @__PURE__ */ A.jsxs("div", { "aria-live": "polite", "aria-atomic": "true", children: [
                /* @__PURE__ */ A.jsx("p", { className: "type-label text-secondary-foreground", children: H.name }),
                /* @__PURE__ */ A.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: De })
              ] }),
              /* @__PURE__ */ A.jsxs("p", { className: "type-caption flex shrink-0 items-center gap-ds-sm text-primary", children: [
                /* @__PURE__ */ A.jsx(Q1, { "aria-hidden": "true", className: "size-5" }),
                "Every entry adds context"
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
const oS = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-outline-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.relative{position:relative}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.top-0{top:0}.right-ds-xl{right:var(--ds-space-xl)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.z-10{z-index:10}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-md{margin-bottom:var(--ds-space-md)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-auto{height:auto}.h-px{height:1px}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[3\\.25rem\\]{min-height:3.25rem}.min-h-screen{min-height:100vh}.w-full{width:100%}.w-max{width:max-content}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.cursor-crosshair{cursor:crosshair}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-primary{border-color:var(--primary)}.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring{border-color:var(--ring)}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-primary{background-color:var(--primary)}.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.font-body{font-family:var(--ds-font-inter)}.whitespace-normal{white-space:normal}.text-foreground{color:var(--foreground)}.text-muted-foreground{color:var(--muted-foreground)}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}@media(hover:hover){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:inline-flex{display:inline-flex}.sm\\:w-auto{width:auto}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:gap-ds-lg{gap:var(--ds-space-lg)}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:rounded-full{border-radius:9999px}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:text-\\[length\\:min\\(var\\(--text-heading\\)\\,7cqi\\)\\]{font-size:min(var(--text-heading),7cqi)}.sm\\:whitespace-nowrap{white-space:nowrap}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:grid-cols-\\[1fr_1\\.1fr\\]{grid-template-columns:1fr 1.1fr}.lg\\:gap-ds-xl{gap:var(--ds-space-xl)}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.lg\\:py-ds-lg{padding-block:var(--ds-space-lg)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}', sS = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "";
function Im() {
  const n = document.querySelector("#homebeta #hb-features .hb-card-mint");
  if (!n || document.getElementById("wn-condition-card")) return;
  const r = document.createElement("div");
  r.id = "wn-condition-card", r.style.gridColumn = "1 / -1", r.style.minWidth = "0", n.before(r), n.style.display = "none", n.setAttribute("data-wn-replaced", "1");
  const o = r.attachShadow({ mode: "open" }), a = document.createElement("style");
  a.textContent = oS + `
.wn-cc-root{color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}`;
  const u = document.createElement("div");
  u.className = "wn-cc-root", o.append(a, u), Uy.createRoot(u).render(
    /* @__PURE__ */ A.jsx(iS, { onPreview: () => {
      location.href = sS + "/chronic-pain-diary";
    } })
  );
}
new MutationObserver(Im).observe(document.documentElement, { childList: !0, subtree: !0 });
Im();
