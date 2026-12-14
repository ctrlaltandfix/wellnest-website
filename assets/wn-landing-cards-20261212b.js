var ll = { exports: {} }, fo = {}, cl = { exports: {} }, he = {};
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
function ty() {
  if (Ap) return he;
  Ap = 1;
  var r = Symbol.for("react.element"), n = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), p = Symbol.for("react.provider"), u = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), x = Symbol.iterator;
  function w(_) {
    return _ === null || typeof _ != "object" ? null : (_ = x && _[x] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var C = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, z = {};
  function M(_, A, ae) {
    this.props = _, this.context = A, this.refs = z, this.updater = ae || C;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(_, A) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, _, A, "setState");
  }, M.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function D() {
  }
  D.prototype = M.prototype;
  function K(_, A, ae) {
    this.props = _, this.context = A, this.refs = z, this.updater = ae || C;
  }
  var U = K.prototype = new D();
  U.constructor = K, P(U, M.prototype), U.isPureReactComponent = !0;
  var $ = Array.isArray, X = Object.prototype.hasOwnProperty, oe = { current: null }, J = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(_, A, ae) {
    var ce, fe = {}, me = null, Se = null;
    if (A != null) for (ce in A.ref !== void 0 && (Se = A.ref), A.key !== void 0 && (me = "" + A.key), A) X.call(A, ce) && !J.hasOwnProperty(ce) && (fe[ce] = A[ce]);
    var xe = arguments.length - 2;
    if (xe === 1) fe.children = ae;
    else if (1 < xe) {
      for (var je = Array(xe), pt = 0; pt < xe; pt++) je[pt] = arguments[pt + 2];
      fe.children = je;
    }
    if (_ && _.defaultProps) for (ce in xe = _.defaultProps, xe) fe[ce] === void 0 && (fe[ce] = xe[ce]);
    return { $$typeof: r, type: _, key: me, ref: Se, props: fe, _owner: oe.current };
  }
  function G(_, A) {
    return { $$typeof: r, type: _.type, key: A, ref: _.ref, props: _.props, _owner: _._owner };
  }
  function B(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === r;
  }
  function ue(_) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(ae) {
      return A[ae];
    });
  }
  var se = /\/+/g;
  function pe(_, A) {
    return typeof _ == "object" && _ !== null && _.key != null ? ue("" + _.key) : A.toString(36);
  }
  function ie(_, A, ae, ce, fe) {
    var me = typeof _;
    (me === "undefined" || me === "boolean") && (_ = null);
    var Se = !1;
    if (_ === null) Se = !0;
    else switch (me) {
      case "string":
      case "number":
        Se = !0;
        break;
      case "object":
        switch (_.$$typeof) {
          case r:
          case n:
            Se = !0;
        }
    }
    if (Se) return Se = _, fe = fe(Se), _ = ce === "" ? "." + pe(Se, 0) : ce, $(fe) ? (ae = "", _ != null && (ae = _.replace(se, "$&/") + "/"), ie(fe, A, ae, "", function(pt) {
      return pt;
    })) : fe != null && (B(fe) && (fe = G(fe, ae + (!fe.key || Se && Se.key === fe.key ? "" : ("" + fe.key).replace(se, "$&/") + "/") + _)), A.push(fe)), 1;
    if (Se = 0, ce = ce === "" ? "." : ce + ":", $(_)) for (var xe = 0; xe < _.length; xe++) {
      me = _[xe];
      var je = ce + pe(me, xe);
      Se += ie(me, A, ae, je, fe);
    }
    else if (je = w(_), typeof je == "function") for (_ = je.call(_), xe = 0; !(me = _.next()).done; ) me = me.value, je = ce + pe(me, xe++), Se += ie(me, A, ae, je, fe);
    else if (me === "object") throw A = String(_), Error("Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead.");
    return Se;
  }
  function de(_, A, ae) {
    if (_ == null) return _;
    var ce = [], fe = 0;
    return ie(_, ce, "", "", function(me) {
      return A.call(ae, me, fe++);
    }), ce;
  }
  function ye(_) {
    if (_._status === -1) {
      var A = _._result;
      A = A(), A.then(function(ae) {
        (_._status === 0 || _._status === -1) && (_._status = 1, _._result = ae);
      }, function(ae) {
        (_._status === 0 || _._status === -1) && (_._status = 2, _._result = ae);
      }), _._status === -1 && (_._status = 0, _._result = A);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var Te = { current: null }, W = { transition: null }, R = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: W, ReactCurrentOwner: oe };
  function N() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return he.Children = { map: de, forEach: function(_, A, ae) {
    de(_, function() {
      A.apply(this, arguments);
    }, ae);
  }, count: function(_) {
    var A = 0;
    return de(_, function() {
      A++;
    }), A;
  }, toArray: function(_) {
    return de(_, function(A) {
      return A;
    }) || [];
  }, only: function(_) {
    if (!B(_)) throw Error("React.Children.only expected to receive a single React element child.");
    return _;
  } }, he.Component = M, he.Fragment = i, he.Profiler = c, he.PureComponent = K, he.StrictMode = s, he.Suspense = m, he.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = R, he.act = N, he.cloneElement = function(_, A, ae) {
    if (_ == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + _ + ".");
    var ce = P({}, _.props), fe = _.key, me = _.ref, Se = _._owner;
    if (A != null) {
      if (A.ref !== void 0 && (me = A.ref, Se = oe.current), A.key !== void 0 && (fe = "" + A.key), _.type && _.type.defaultProps) var xe = _.type.defaultProps;
      for (je in A) X.call(A, je) && !J.hasOwnProperty(je) && (ce[je] = A[je] === void 0 && xe !== void 0 ? xe[je] : A[je]);
    }
    var je = arguments.length - 2;
    if (je === 1) ce.children = ae;
    else if (1 < je) {
      xe = Array(je);
      for (var pt = 0; pt < je; pt++) xe[pt] = arguments[pt + 2];
      ce.children = xe;
    }
    return { $$typeof: r, type: _.type, key: fe, ref: me, props: ce, _owner: Se };
  }, he.createContext = function(_) {
    return _ = { $$typeof: u, _currentValue: _, _currentValue2: _, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, _.Provider = { $$typeof: p, _context: _ }, _.Consumer = _;
  }, he.createElement = V, he.createFactory = function(_) {
    var A = V.bind(null, _);
    return A.type = _, A;
  }, he.createRef = function() {
    return { current: null };
  }, he.forwardRef = function(_) {
    return { $$typeof: f, render: _ };
  }, he.isValidElement = B, he.lazy = function(_) {
    return { $$typeof: y, _payload: { _status: -1, _result: _ }, _init: ye };
  }, he.memo = function(_, A) {
    return { $$typeof: v, type: _, compare: A === void 0 ? null : A };
  }, he.startTransition = function(_) {
    var A = W.transition;
    W.transition = {};
    try {
      _();
    } finally {
      W.transition = A;
    }
  }, he.unstable_act = N, he.useCallback = function(_, A) {
    return Te.current.useCallback(_, A);
  }, he.useContext = function(_) {
    return Te.current.useContext(_);
  }, he.useDebugValue = function() {
  }, he.useDeferredValue = function(_) {
    return Te.current.useDeferredValue(_);
  }, he.useEffect = function(_, A) {
    return Te.current.useEffect(_, A);
  }, he.useId = function() {
    return Te.current.useId();
  }, he.useImperativeHandle = function(_, A, ae) {
    return Te.current.useImperativeHandle(_, A, ae);
  }, he.useInsertionEffect = function(_, A) {
    return Te.current.useInsertionEffect(_, A);
  }, he.useLayoutEffect = function(_, A) {
    return Te.current.useLayoutEffect(_, A);
  }, he.useMemo = function(_, A) {
    return Te.current.useMemo(_, A);
  }, he.useReducer = function(_, A, ae) {
    return Te.current.useReducer(_, A, ae);
  }, he.useRef = function(_) {
    return Te.current.useRef(_);
  }, he.useState = function(_) {
    return Te.current.useState(_);
  }, he.useSyncExternalStore = function(_, A, ae) {
    return Te.current.useSyncExternalStore(_, A, ae);
  }, he.useTransition = function() {
    return Te.current.useTransition();
  }, he.version = "18.3.1", he;
}
var Lp;
function oc() {
  return Lp || (Lp = 1, cl.exports = ty()), cl.exports;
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
var Np;
function ry() {
  if (Np) return fo;
  Np = 1;
  var r = oc(), n = Symbol.for("react.element"), i = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(f, m, v) {
    var y, x = {}, w = null, C = null;
    v !== void 0 && (w = "" + v), m.key !== void 0 && (w = "" + m.key), m.ref !== void 0 && (C = m.ref);
    for (y in m) s.call(m, y) && !p.hasOwnProperty(y) && (x[y] = m[y]);
    if (f && f.defaultProps) for (y in m = f.defaultProps, m) x[y] === void 0 && (x[y] = m[y]);
    return { $$typeof: n, type: f, key: w, ref: C, props: x, _owner: c.current };
  }
  return fo.Fragment = i, fo.jsx = u, fo.jsxs = u, fo;
}
var Dp;
function ny() {
  return Dp || (Dp = 1, ll.exports = ry()), ll.exports;
}
var g = ny(), Fi = {}, dl = { exports: {} }, dt = {}, ul = { exports: {} }, pl = {};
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
function oy() {
  return Vp || (Vp = 1, (function(r) {
    function n(W, R) {
      var N = W.length;
      W.push(R);
      e: for (; 0 < N; ) {
        var _ = N - 1 >>> 1, A = W[_];
        if (0 < c(A, R)) W[_] = R, W[N] = A, N = _;
        else break e;
      }
    }
    function i(W) {
      return W.length === 0 ? null : W[0];
    }
    function s(W) {
      if (W.length === 0) return null;
      var R = W[0], N = W.pop();
      if (N !== R) {
        W[0] = N;
        e: for (var _ = 0, A = W.length, ae = A >>> 1; _ < ae; ) {
          var ce = 2 * (_ + 1) - 1, fe = W[ce], me = ce + 1, Se = W[me];
          if (0 > c(fe, N)) me < A && 0 > c(Se, fe) ? (W[_] = Se, W[me] = N, _ = me) : (W[_] = fe, W[ce] = N, _ = ce);
          else if (me < A && 0 > c(Se, N)) W[_] = Se, W[me] = N, _ = me;
          else break e;
        }
      }
      return R;
    }
    function c(W, R) {
      var N = W.sortIndex - R.sortIndex;
      return N !== 0 ? N : W.id - R.id;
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
    var m = [], v = [], y = 1, x = null, w = 3, C = !1, P = !1, z = !1, M = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, K = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(W) {
      for (var R = i(v); R !== null; ) {
        if (R.callback === null) s(v);
        else if (R.startTime <= W) s(v), R.sortIndex = R.expirationTime, n(m, R);
        else break;
        R = i(v);
      }
    }
    function $(W) {
      if (z = !1, U(W), !P) if (i(m) !== null) P = !0, ye(X);
      else {
        var R = i(v);
        R !== null && Te($, R.startTime - W);
      }
    }
    function X(W, R) {
      P = !1, z && (z = !1, D(V), V = -1), C = !0;
      var N = w;
      try {
        for (U(R), x = i(m); x !== null && (!(x.expirationTime > R) || W && !ue()); ) {
          var _ = x.callback;
          if (typeof _ == "function") {
            x.callback = null, w = x.priorityLevel;
            var A = _(x.expirationTime <= R);
            R = r.unstable_now(), typeof A == "function" ? x.callback = A : x === i(m) && s(m), U(R);
          } else s(m);
          x = i(m);
        }
        if (x !== null) var ae = !0;
        else {
          var ce = i(v);
          ce !== null && Te($, ce.startTime - R), ae = !1;
        }
        return ae;
      } finally {
        x = null, w = N, C = !1;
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
      var ie = new MessageChannel(), de = ie.port2;
      ie.port1.onmessage = se, pe = function() {
        de.postMessage(null);
      };
    } else pe = function() {
      M(se, 0);
    };
    function ye(W) {
      J = W, oe || (oe = !0, pe());
    }
    function Te(W, R) {
      V = M(function() {
        W(r.unstable_now());
      }, R);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, r.unstable_continueExecution = function() {
      P || C || (P = !0, ye(X));
    }, r.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : G = 0 < W ? Math.floor(1e3 / W) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, r.unstable_getFirstCallbackNode = function() {
      return i(m);
    }, r.unstable_next = function(W) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = w;
      }
      var N = w;
      w = R;
      try {
        return W();
      } finally {
        w = N;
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
      var N = w;
      w = W;
      try {
        return R();
      } finally {
        w = N;
      }
    }, r.unstable_scheduleCallback = function(W, R, N) {
      var _ = r.unstable_now();
      switch (typeof N == "object" && N !== null ? (N = N.delay, N = typeof N == "number" && 0 < N ? _ + N : _) : N = _, W) {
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
      return A = N + A, W = { id: y++, callback: R, priorityLevel: W, startTime: N, expirationTime: A, sortIndex: -1 }, N > _ ? (W.sortIndex = N, n(v, W), i(m) === null && W === i(v) && (z ? (D(V), V = -1) : z = !0, Te($, N - _))) : (W.sortIndex = A, n(m, W), P || C || (P = !0, ye(X))), W;
    }, r.unstable_shouldYield = ue, r.unstable_wrapCallback = function(W) {
      var R = w;
      return function() {
        var N = w;
        w = R;
        try {
          return W.apply(this, arguments);
        } finally {
          w = N;
        }
      };
    };
  })(pl)), pl;
}
var Ip;
function iy() {
  return Ip || (Ip = 1, ul.exports = oy()), ul.exports;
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
function ay() {
  if (Fp) return dt;
  Fp = 1;
  var r = oc(), n = iy();
  function i(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, o = 1; o < arguments.length; o++) t += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var s = /* @__PURE__ */ new Set(), c = {};
  function p(e, t) {
    u(e, t), u(e + "Capture", t);
  }
  function u(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) s.add(t[e]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, v = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, x = {};
  function w(e) {
    return m.call(x, e) ? !0 : m.call(y, e) ? !1 : v.test(e) ? x[e] = !0 : (y[e] = !0, !1);
  }
  function C(e, t, o, a) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return a ? !1 : o !== null ? !o.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function P(e, t, o, a) {
    if (t === null || typeof t > "u" || C(e, t, o, a)) return !0;
    if (a) return !1;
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
  function z(e, t, o, a, l, d, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = a, this.attributeNamespace = l, this.mustUseProperty = o, this.propertyName = e, this.type = t, this.sanitizeURL = d, this.removeEmptyString = h;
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
  function U(e, t, o, a) {
    var l = M.hasOwnProperty(t) ? M[t] : null;
    (l !== null ? l.type !== 0 : a || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (P(t, o, l, a) && (o = null), a || l === null ? w(t) && (o === null ? e.removeAttribute(t) : e.setAttribute(t, "" + o)) : l.mustUseProperty ? e[l.propertyName] = o === null ? l.type === 3 ? !1 : "" : o : (t = l.attributeName, a = l.attributeNamespace, o === null ? e.removeAttribute(t) : (l = l.type, o = l === 3 || l === 4 && o === !0 ? "" : "" + o, a ? e.setAttributeNS(a, t, o) : e.setAttribute(t, o))));
  }
  var $ = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, X = Symbol.for("react.element"), oe = Symbol.for("react.portal"), J = Symbol.for("react.fragment"), V = Symbol.for("react.strict_mode"), G = Symbol.for("react.profiler"), B = Symbol.for("react.provider"), ue = Symbol.for("react.context"), se = Symbol.for("react.forward_ref"), pe = Symbol.for("react.suspense"), ie = Symbol.for("react.suspense_list"), de = Symbol.for("react.memo"), ye = Symbol.for("react.lazy"), Te = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function R(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var N = Object.assign, _;
  function A(e) {
    if (_ === void 0) try {
      throw Error();
    } catch (o) {
      var t = o.stack.trim().match(/\n( *(at )?)/);
      _ = t && t[1] || "";
    }
    return `
` + _ + e;
  }
  var ae = !1;
  function ce(e, t) {
    if (!e || ae) return "";
    ae = !0;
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
          var a = j;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (j) {
          a = j;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (j) {
          a = j;
        }
        e();
      }
    } catch (j) {
      if (j && a && typeof j.stack == "string") {
        for (var l = j.stack.split(`
`), d = a.stack.split(`
`), h = l.length - 1, b = d.length - 1; 1 <= h && 0 <= b && l[h] !== d[b]; ) b--;
        for (; 1 <= h && 0 <= b; h--, b--) if (l[h] !== d[b]) {
          if (h !== 1 || b !== 1)
            do
              if (h--, b--, 0 > b || l[h] !== d[b]) {
                var k = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
              }
            while (1 <= h && 0 <= b);
          break;
        }
      }
    } finally {
      ae = !1, Error.prepareStackTrace = o;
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
        return e = ce(e.type, !1), e;
      case 11:
        return e = ce(e.type.render, !1), e;
      case 1:
        return e = ce(e.type, !0), e;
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
      case ie:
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
      case de:
        return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
      case ye:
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
  function xe(e) {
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
    var t = je(e) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), a = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var l = o.get, d = o.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(h) {
        a = "" + h, d.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: o.enumerable }), { getValue: function() {
        return a;
      }, setValue: function(h) {
        a = "" + h;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function jo(e) {
    e._valueTracker || (e._valueTracker = pt(e));
  }
  function Fc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var o = t.getValue(), a = "";
    return e && (a = je(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== o ? (t.setValue(e), !0) : !1;
  }
  function Mo(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ma(e, t) {
    var o = t.checked;
    return N({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? e._wrapperState.initialChecked });
  }
  function Oc(e, t) {
    var o = t.defaultValue == null ? "" : t.defaultValue, a = t.checked != null ? t.checked : t.defaultChecked;
    o = xe(t.value != null ? t.value : o), e._wrapperState = { initialChecked: a, initialValue: o, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Bc(e, t) {
    t = t.checked, t != null && U(e, "checked", t, !1);
  }
  function ga(e, t) {
    Bc(e, t);
    var o = xe(t.value), a = t.type;
    if (o != null) a === "number" ? (o === 0 && e.value === "" || e.value != o) && (e.value = "" + o) : e.value !== "" + o && (e.value = "" + o);
    else if (a === "submit" || a === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? va(e, t.type, o) : t.hasOwnProperty("defaultValue") && va(e, t.type, xe(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function $c(e, t, o) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var a = t.type;
      if (!(a !== "submit" && a !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = e.name, o !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, o !== "" && (e.name = o);
  }
  function va(e, t, o) {
    (t !== "number" || Mo(e.ownerDocument) !== e) && (o == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + o && (e.defaultValue = "" + o));
  }
  var En = Array.isArray;
  function Hr(e, t, o, a) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < o.length; l++) t["$" + o[l]] = !0;
      for (o = 0; o < e.length; o++) l = t.hasOwnProperty("$" + e[o].value), e[o].selected !== l && (e[o].selected = l), l && a && (e[o].defaultSelected = !0);
    } else {
      for (o = "" + xe(o), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === o) {
          e[l].selected = !0, a && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ya(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(i(91));
    return N({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Uc(e, t) {
    var o = t.value;
    if (o == null) {
      if (o = t.children, t = t.defaultValue, o != null) {
        if (t != null) throw Error(i(92));
        if (En(o)) {
          if (1 < o.length) throw Error(i(93));
          o = o[0];
        }
        t = o;
      }
      t == null && (t = ""), o = t;
    }
    e._wrapperState = { initialValue: xe(o) };
  }
  function Wc(e, t) {
    var o = xe(t.value), a = xe(t.defaultValue);
    o != null && (o = "" + o, o !== e.value && (e.value = o), t.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)), a != null && (e.defaultValue = "" + a);
  }
  function Hc(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Kc(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function xa(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Kc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var zo, Gc = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, o, a, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, o, a, l);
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
  }, ig = ["Webkit", "ms", "Moz", "O"];
  Object.keys(jn).forEach(function(e) {
    ig.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), jn[t] = jn[e];
    });
  });
  function Yc(e, t, o) {
    return t == null || typeof t == "boolean" || t === "" ? "" : o || typeof t != "number" || t === 0 || jn.hasOwnProperty(e) && jn[e] ? ("" + t).trim() : t + "px";
  }
  function qc(e, t) {
    e = e.style;
    for (var o in t) if (t.hasOwnProperty(o)) {
      var a = o.indexOf("--") === 0, l = Yc(o, t[o], a);
      o === "float" && (o = "cssFloat"), a ? e.setProperty(o, l) : e[o] = l;
    }
  }
  var ag = N({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function wa(e, t) {
    if (t) {
      if (ag[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(i(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(i(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(i(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(i(62));
    }
  }
  function ba(e, t) {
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
  var ka = null;
  function _a(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Sa = null, Kr = null, Gr = null;
  function Xc(e) {
    if (e = Qn(e)) {
      if (typeof Sa != "function") throw Error(i(280));
      var t = e.stateNode;
      t && (t = ei(t), Sa(e.stateNode, e.type, t));
    }
  }
  function Qc(e) {
    Kr ? Gr ? Gr.push(e) : Gr = [e] : Kr = e;
  }
  function Zc() {
    if (Kr) {
      var e = Kr, t = Gr;
      if (Gr = Kr = null, Xc(e), t) for (e = 0; e < t.length; e++) Xc(t[e]);
    }
  }
  function Jc(e, t) {
    return e(t);
  }
  function ed() {
  }
  var Ca = !1;
  function td(e, t, o) {
    if (Ca) return e(t, o);
    Ca = !0;
    try {
      return Jc(e, t, o);
    } finally {
      Ca = !1, (Kr !== null || Gr !== null) && (ed(), Zc());
    }
  }
  function Mn(e, t) {
    var o = e.stateNode;
    if (o === null) return null;
    var a = ei(o);
    if (a === null) return null;
    o = a[t];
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (o && typeof o != "function") throw Error(i(231, t, typeof o));
    return o;
  }
  var Ta = !1;
  if (f) try {
    var zn = {};
    Object.defineProperty(zn, "passive", { get: function() {
      Ta = !0;
    } }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
  } catch {
    Ta = !1;
  }
  function sg(e, t, o, a, l, d, h, b, k) {
    var j = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(o, j);
    } catch (F) {
      this.onError(F);
    }
  }
  var Rn = !1, Ro = null, Ao = !1, Ea = null, lg = { onError: function(e) {
    Rn = !0, Ro = e;
  } };
  function cg(e, t, o, a, l, d, h, b, k) {
    Rn = !1, Ro = null, sg.apply(lg, arguments);
  }
  function dg(e, t, o, a, l, d, h, b, k) {
    if (cg.apply(this, arguments), Rn) {
      if (Rn) {
        var j = Ro;
        Rn = !1, Ro = null;
      } else throw Error(i(198));
      Ao || (Ao = !0, Ea = j);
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
  function rd(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function nd(e) {
    if (Tr(e) !== e) throw Error(i(188));
  }
  function ug(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Tr(e), t === null) throw Error(i(188));
      return t !== e ? null : e;
    }
    for (var o = e, a = t; ; ) {
      var l = o.return;
      if (l === null) break;
      var d = l.alternate;
      if (d === null) {
        if (a = l.return, a !== null) {
          o = a;
          continue;
        }
        break;
      }
      if (l.child === d.child) {
        for (d = l.child; d; ) {
          if (d === o) return nd(l), e;
          if (d === a) return nd(l), t;
          d = d.sibling;
        }
        throw Error(i(188));
      }
      if (o.return !== a.return) o = l, a = d;
      else {
        for (var h = !1, b = l.child; b; ) {
          if (b === o) {
            h = !0, o = l, a = d;
            break;
          }
          if (b === a) {
            h = !0, a = l, o = d;
            break;
          }
          b = b.sibling;
        }
        if (!h) {
          for (b = d.child; b; ) {
            if (b === o) {
              h = !0, o = d, a = l;
              break;
            }
            if (b === a) {
              h = !0, a = d, o = l;
              break;
            }
            b = b.sibling;
          }
          if (!h) throw Error(i(189));
        }
      }
      if (o.alternate !== a) throw Error(i(190));
    }
    if (o.tag !== 3) throw Error(i(188));
    return o.stateNode.current === o ? e : t;
  }
  function od(e) {
    return e = ug(e), e !== null ? id(e) : null;
  }
  function id(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = id(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ad = n.unstable_scheduleCallback, sd = n.unstable_cancelCallback, pg = n.unstable_shouldYield, fg = n.unstable_requestPaint, Ne = n.unstable_now, hg = n.unstable_getCurrentPriorityLevel, Pa = n.unstable_ImmediatePriority, ld = n.unstable_UserBlockingPriority, Lo = n.unstable_NormalPriority, mg = n.unstable_LowPriority, cd = n.unstable_IdlePriority, No = null, Dt = null;
  function gg(e) {
    if (Dt && typeof Dt.onCommitFiberRoot == "function") try {
      Dt.onCommitFiberRoot(No, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ct = Math.clz32 ? Math.clz32 : xg, vg = Math.log, yg = Math.LN2;
  function xg(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vg(e) / yg | 0) | 0;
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
    var a = 0, l = e.suspendedLanes, d = e.pingedLanes, h = o & 268435455;
    if (h !== 0) {
      var b = h & ~l;
      b !== 0 ? a = An(b) : (d &= h, d !== 0 && (a = An(d)));
    } else h = o & ~l, h !== 0 ? a = An(h) : d !== 0 && (a = An(d));
    if (a === 0) return 0;
    if (t !== 0 && t !== a && (t & l) === 0 && (l = a & -a, d = t & -t, l >= d || l === 16 && (d & 4194240) !== 0)) return t;
    if ((a & 4) !== 0 && (a |= o & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= a; 0 < t; ) o = 31 - Ct(t), l = 1 << o, a |= e[o], t &= ~l;
    return a;
  }
  function wg(e, t) {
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
  function bg(e, t) {
    for (var o = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var h = 31 - Ct(d), b = 1 << h, k = l[h];
      k === -1 ? ((b & o) === 0 || (b & a) !== 0) && (l[h] = wg(b, t)) : k <= t && (e.expiredLanes |= b), d &= ~b;
    }
  }
  function ja(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function dd() {
    var e = Do;
    return Do <<= 1, (Do & 4194240) === 0 && (Do = 64), e;
  }
  function Ma(e) {
    for (var t = [], o = 0; 31 > o; o++) t.push(e);
    return t;
  }
  function Ln(e, t, o) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ct(t), e[t] = o;
  }
  function kg(e, t) {
    var o = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var a = e.eventTimes;
    for (e = e.expirationTimes; 0 < o; ) {
      var l = 31 - Ct(o), d = 1 << l;
      t[l] = 0, a[l] = -1, e[l] = -1, o &= ~d;
    }
  }
  function za(e, t) {
    var o = e.entangledLanes |= t;
    for (e = e.entanglements; o; ) {
      var a = 31 - Ct(o), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), o &= ~l;
    }
  }
  var we = 0;
  function ud(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var pd, Ra, fd, hd, md, Aa = !1, Fo = [], tr = null, rr = null, nr = null, Nn = /* @__PURE__ */ new Map(), Dn = /* @__PURE__ */ new Map(), or = [], _g = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function gd(e, t) {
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
        Nn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Dn.delete(t.pointerId);
    }
  }
  function Vn(e, t, o, a, l, d) {
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: t, domEventName: o, eventSystemFlags: a, nativeEvent: d, targetContainers: [l] }, t !== null && (t = Qn(t), t !== null && Ra(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Sg(e, t, o, a, l) {
    switch (t) {
      case "focusin":
        return tr = Vn(tr, e, t, o, a, l), !0;
      case "dragenter":
        return rr = Vn(rr, e, t, o, a, l), !0;
      case "mouseover":
        return nr = Vn(nr, e, t, o, a, l), !0;
      case "pointerover":
        var d = l.pointerId;
        return Nn.set(d, Vn(Nn.get(d) || null, e, t, o, a, l)), !0;
      case "gotpointercapture":
        return d = l.pointerId, Dn.set(d, Vn(Dn.get(d) || null, e, t, o, a, l)), !0;
    }
    return !1;
  }
  function vd(e) {
    var t = Er(e.target);
    if (t !== null) {
      var o = Tr(t);
      if (o !== null) {
        if (t = o.tag, t === 13) {
          if (t = rd(o), t !== null) {
            e.blockedOn = t, md(e.priority, function() {
              fd(o);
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
      var o = Na(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var a = new o.constructor(o.type, o);
        ka = a, o.target.dispatchEvent(a), ka = null;
      } else return t = Qn(o), t !== null && Ra(t), e.blockedOn = o, !1;
      t.shift();
    }
    return !0;
  }
  function yd(e, t, o) {
    Oo(e) && o.delete(t);
  }
  function Cg() {
    Aa = !1, tr !== null && Oo(tr) && (tr = null), rr !== null && Oo(rr) && (rr = null), nr !== null && Oo(nr) && (nr = null), Nn.forEach(yd), Dn.forEach(yd);
  }
  function In(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Aa || (Aa = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, Cg)));
  }
  function Fn(e) {
    function t(l) {
      return In(l, e);
    }
    if (0 < Fo.length) {
      In(Fo[0], e);
      for (var o = 1; o < Fo.length; o++) {
        var a = Fo[o];
        a.blockedOn === e && (a.blockedOn = null);
      }
    }
    for (tr !== null && In(tr, e), rr !== null && In(rr, e), nr !== null && In(nr, e), Nn.forEach(t), Dn.forEach(t), o = 0; o < or.length; o++) a = or[o], a.blockedOn === e && (a.blockedOn = null);
    for (; 0 < or.length && (o = or[0], o.blockedOn === null); ) vd(o), o.blockedOn === null && or.shift();
  }
  var Yr = $.ReactCurrentBatchConfig, Bo = !0;
  function Tg(e, t, o, a) {
    var l = we, d = Yr.transition;
    Yr.transition = null;
    try {
      we = 1, La(e, t, o, a);
    } finally {
      we = l, Yr.transition = d;
    }
  }
  function Eg(e, t, o, a) {
    var l = we, d = Yr.transition;
    Yr.transition = null;
    try {
      we = 4, La(e, t, o, a);
    } finally {
      we = l, Yr.transition = d;
    }
  }
  function La(e, t, o, a) {
    if (Bo) {
      var l = Na(e, t, o, a);
      if (l === null) Za(e, t, a, $o, o), gd(e, a);
      else if (Sg(l, e, t, o, a)) a.stopPropagation();
      else if (gd(e, a), t & 4 && -1 < _g.indexOf(e)) {
        for (; l !== null; ) {
          var d = Qn(l);
          if (d !== null && pd(d), d = Na(e, t, o, a), d === null && Za(e, t, a, $o, o), d === l) break;
          l = d;
        }
        l !== null && a.stopPropagation();
      } else Za(e, t, a, null, o);
    }
  }
  var $o = null;
  function Na(e, t, o, a) {
    if ($o = null, e = _a(a), e = Er(e), e !== null) if (t = Tr(e), t === null) e = null;
    else if (o = t.tag, o === 13) {
      if (e = rd(t), e !== null) return e;
      e = null;
    } else if (o === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return $o = e, null;
  }
  function xd(e) {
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
        switch (hg()) {
          case Pa:
            return 1;
          case ld:
            return 4;
          case Lo:
          case mg:
            return 16;
          case cd:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var ir = null, Da = null, Uo = null;
  function wd() {
    if (Uo) return Uo;
    var e, t = Da, o = t.length, a, l = "value" in ir ? ir.value : ir.textContent, d = l.length;
    for (e = 0; e < o && t[e] === l[e]; e++) ;
    var h = o - e;
    for (a = 1; a <= h && t[o - a] === l[d - a]; a++) ;
    return Uo = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Wo(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ho() {
    return !0;
  }
  function bd() {
    return !1;
  }
  function ft(e) {
    function t(o, a, l, d, h) {
      this._reactName = o, this._targetInst = l, this.type = a, this.nativeEvent = d, this.target = h, this.currentTarget = null;
      for (var b in e) e.hasOwnProperty(b) && (o = e[b], this[b] = o ? o(d) : d[b]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? Ho : bd, this.isPropagationStopped = bd, this;
    }
    return N(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Ho);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Ho);
    }, persist: function() {
    }, isPersistent: Ho }), t;
  }
  var qr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Va = ft(qr), On = N({}, qr, { view: 0, detail: 0 }), Pg = ft(On), Ia, Fa, Bn, Ko = N({}, On, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ba, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Bn && (Bn && e.type === "mousemove" ? (Ia = e.screenX - Bn.screenX, Fa = e.screenY - Bn.screenY) : Fa = Ia = 0, Bn = e), Ia);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Fa;
  } }), kd = ft(Ko), jg = N({}, Ko, { dataTransfer: 0 }), Mg = ft(jg), zg = N({}, On, { relatedTarget: 0 }), Oa = ft(zg), Rg = N({}, qr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Ag = ft(Rg), Lg = N({}, qr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ng = ft(Lg), Dg = N({}, qr, { data: 0 }), _d = ft(Dg), Vg = {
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
  }, Ig = {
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
  }, Fg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Og(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Fg[e]) ? !!t[e] : !1;
  }
  function Ba() {
    return Og;
  }
  var Bg = N({}, On, { key: function(e) {
    if (e.key) {
      var t = Vg[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Wo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ig[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ba, charCode: function(e) {
    return e.type === "keypress" ? Wo(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Wo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), $g = ft(Bg), Ug = N({}, Ko, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Sd = ft(Ug), Wg = N({}, On, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ba }), Hg = ft(Wg), Kg = N({}, qr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Gg = ft(Kg), Yg = N({}, Ko, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), qg = ft(Yg), Xg = [9, 13, 27, 32], $a = f && "CompositionEvent" in window, $n = null;
  f && "documentMode" in document && ($n = document.documentMode);
  var Qg = f && "TextEvent" in window && !$n, Cd = f && (!$a || $n && 8 < $n && 11 >= $n), Td = " ", Ed = !1;
  function Pd(e, t) {
    switch (e) {
      case "keyup":
        return Xg.indexOf(t.keyCode) !== -1;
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
  function jd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Xr = !1;
  function Zg(e, t) {
    switch (e) {
      case "compositionend":
        return jd(t);
      case "keypress":
        return t.which !== 32 ? null : (Ed = !0, Td);
      case "textInput":
        return e = t.data, e === Td && Ed ? null : e;
      default:
        return null;
    }
  }
  function Jg(e, t) {
    if (Xr) return e === "compositionend" || !$a && Pd(e, t) ? (e = wd(), Uo = Da = ir = null, Xr = !1, e) : null;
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
        return Cd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ev = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Md(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ev[e.type] : t === "textarea";
  }
  function zd(e, t, o, a) {
    Qc(a), t = Qo(t, "onChange"), 0 < t.length && (o = new Va("onChange", "change", null, o, a), e.push({ event: o, listeners: t }));
  }
  var Un = null, Wn = null;
  function tv(e) {
    qd(e, 0);
  }
  function Go(e) {
    var t = tn(e);
    if (Fc(t)) return e;
  }
  function rv(e, t) {
    if (e === "change") return t;
  }
  var Rd = !1;
  if (f) {
    var Ua;
    if (f) {
      var Wa = "oninput" in document;
      if (!Wa) {
        var Ad = document.createElement("div");
        Ad.setAttribute("oninput", "return;"), Wa = typeof Ad.oninput == "function";
      }
      Ua = Wa;
    } else Ua = !1;
    Rd = Ua && (!document.documentMode || 9 < document.documentMode);
  }
  function Ld() {
    Un && (Un.detachEvent("onpropertychange", Nd), Wn = Un = null);
  }
  function Nd(e) {
    if (e.propertyName === "value" && Go(Wn)) {
      var t = [];
      zd(t, Wn, e, _a(e)), td(tv, t);
    }
  }
  function nv(e, t, o) {
    e === "focusin" ? (Ld(), Un = t, Wn = o, Un.attachEvent("onpropertychange", Nd)) : e === "focusout" && Ld();
  }
  function ov(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Go(Wn);
  }
  function iv(e, t) {
    if (e === "click") return Go(t);
  }
  function av(e, t) {
    if (e === "input" || e === "change") return Go(t);
  }
  function sv(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : sv;
  function Hn(e, t) {
    if (Tt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var o = Object.keys(e), a = Object.keys(t);
    if (o.length !== a.length) return !1;
    for (a = 0; a < o.length; a++) {
      var l = o[a];
      if (!m.call(t, l) || !Tt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Dd(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Vd(e, t) {
    var o = Dd(e);
    e = 0;
    for (var a; o; ) {
      if (o.nodeType === 3) {
        if (a = e + o.textContent.length, e <= t && a >= t) return { node: o, offset: t - e };
        e = a;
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
      o = Dd(o);
    }
  }
  function Id(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Id(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Fd() {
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
  function Ha(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function lv(e) {
    var t = Fd(), o = e.focusedElem, a = e.selectionRange;
    if (t !== o && o && o.ownerDocument && Id(o.ownerDocument.documentElement, o)) {
      if (a !== null && Ha(o)) {
        if (t = a.start, e = a.end, e === void 0 && (e = t), "selectionStart" in o) o.selectionStart = t, o.selectionEnd = Math.min(e, o.value.length);
        else if (e = (t = o.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = o.textContent.length, d = Math.min(a.start, l);
          a = a.end === void 0 ? d : Math.min(a.end, l), !e.extend && d > a && (l = a, a = d, d = l), l = Vd(o, d);
          var h = Vd(
            o,
            a
          );
          l && h && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), d > a ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = o; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < t.length; o++) e = t[o], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var cv = f && "documentMode" in document && 11 >= document.documentMode, Qr = null, Ka = null, Kn = null, Ga = !1;
  function Od(e, t, o) {
    var a = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Ga || Qr == null || Qr !== Mo(a) || (a = Qr, "selectionStart" in a && Ha(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = { anchorNode: a.anchorNode, anchorOffset: a.anchorOffset, focusNode: a.focusNode, focusOffset: a.focusOffset }), Kn && Hn(Kn, a) || (Kn = a, a = Qo(Ka, "onSelect"), 0 < a.length && (t = new Va("onSelect", "select", null, t, o), e.push({ event: t, listeners: a }), t.target = Qr)));
  }
  function Yo(e, t) {
    var o = {};
    return o[e.toLowerCase()] = t.toLowerCase(), o["Webkit" + e] = "webkit" + t, o["Moz" + e] = "moz" + t, o;
  }
  var Zr = { animationend: Yo("Animation", "AnimationEnd"), animationiteration: Yo("Animation", "AnimationIteration"), animationstart: Yo("Animation", "AnimationStart"), transitionend: Yo("Transition", "TransitionEnd") }, Ya = {}, Bd = {};
  f && (Bd = document.createElement("div").style, "AnimationEvent" in window || (delete Zr.animationend.animation, delete Zr.animationiteration.animation, delete Zr.animationstart.animation), "TransitionEvent" in window || delete Zr.transitionend.transition);
  function qo(e) {
    if (Ya[e]) return Ya[e];
    if (!Zr[e]) return e;
    var t = Zr[e], o;
    for (o in t) if (t.hasOwnProperty(o) && o in Bd) return Ya[e] = t[o];
    return e;
  }
  var $d = qo("animationend"), Ud = qo("animationiteration"), Wd = qo("animationstart"), Hd = qo("transitionend"), Kd = /* @__PURE__ */ new Map(), Gd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ar(e, t) {
    Kd.set(e, t), p(t, [e]);
  }
  for (var qa = 0; qa < Gd.length; qa++) {
    var Xa = Gd[qa], dv = Xa.toLowerCase(), uv = Xa[0].toUpperCase() + Xa.slice(1);
    ar(dv, "on" + uv);
  }
  ar($d, "onAnimationEnd"), ar(Ud, "onAnimationIteration"), ar(Wd, "onAnimationStart"), ar("dblclick", "onDoubleClick"), ar("focusin", "onFocus"), ar("focusout", "onBlur"), ar(Hd, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), p("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), p("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), p("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), p("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Gn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), pv = new Set("cancel close invalid load scroll toggle".split(" ").concat(Gn));
  function Yd(e, t, o) {
    var a = e.type || "unknown-event";
    e.currentTarget = o, dg(a, t, void 0, e), e.currentTarget = null;
  }
  function qd(e, t) {
    t = (t & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var a = e[o], l = a.event;
      a = a.listeners;
      e: {
        var d = void 0;
        if (t) for (var h = a.length - 1; 0 <= h; h--) {
          var b = a[h], k = b.instance, j = b.currentTarget;
          if (b = b.listener, k !== d && l.isPropagationStopped()) break e;
          Yd(l, b, j), d = k;
        }
        else for (h = 0; h < a.length; h++) {
          if (b = a[h], k = b.instance, j = b.currentTarget, b = b.listener, k !== d && l.isPropagationStopped()) break e;
          Yd(l, b, j), d = k;
        }
      }
    }
    if (Ao) throw e = Ea, Ao = !1, Ea = null, e;
  }
  function Ee(e, t) {
    var o = t[os];
    o === void 0 && (o = t[os] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    o.has(a) || (Xd(t, e, 2, !1), o.add(a));
  }
  function Qa(e, t, o) {
    var a = 0;
    t && (a |= 4), Xd(o, e, a, t);
  }
  var Xo = "_reactListening" + Math.random().toString(36).slice(2);
  function Yn(e) {
    if (!e[Xo]) {
      e[Xo] = !0, s.forEach(function(o) {
        o !== "selectionchange" && (pv.has(o) || Qa(o, !1, e), Qa(o, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Xo] || (t[Xo] = !0, Qa("selectionchange", !1, t));
    }
  }
  function Xd(e, t, o, a) {
    switch (xd(t)) {
      case 1:
        var l = Tg;
        break;
      case 4:
        l = Eg;
        break;
      default:
        l = La;
    }
    o = l.bind(null, t, o, e), l = void 0, !Ta || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), a ? l !== void 0 ? e.addEventListener(t, o, { capture: !0, passive: l }) : e.addEventListener(t, o, !0) : l !== void 0 ? e.addEventListener(t, o, { passive: l }) : e.addEventListener(t, o, !1);
  }
  function Za(e, t, o, a, l) {
    var d = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null) e: for (; ; ) {
      if (a === null) return;
      var h = a.tag;
      if (h === 3 || h === 4) {
        var b = a.stateNode.containerInfo;
        if (b === l || b.nodeType === 8 && b.parentNode === l) break;
        if (h === 4) for (h = a.return; h !== null; ) {
          var k = h.tag;
          if ((k === 3 || k === 4) && (k = h.stateNode.containerInfo, k === l || k.nodeType === 8 && k.parentNode === l)) return;
          h = h.return;
        }
        for (; b !== null; ) {
          if (h = Er(b), h === null) return;
          if (k = h.tag, k === 5 || k === 6) {
            a = d = h;
            continue e;
          }
          b = b.parentNode;
        }
      }
      a = a.return;
    }
    td(function() {
      var j = d, F = _a(o), O = [];
      e: {
        var I = Kd.get(e);
        if (I !== void 0) {
          var Y = Va, Q = e;
          switch (e) {
            case "keypress":
              if (Wo(o) === 0) break e;
            case "keydown":
            case "keyup":
              Y = $g;
              break;
            case "focusin":
              Q = "focus", Y = Oa;
              break;
            case "focusout":
              Q = "blur", Y = Oa;
              break;
            case "beforeblur":
            case "afterblur":
              Y = Oa;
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
              Y = kd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = Mg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = Hg;
              break;
            case $d:
            case Ud:
            case Wd:
              Y = Ag;
              break;
            case Hd:
              Y = Gg;
              break;
            case "scroll":
              Y = Pg;
              break;
            case "wheel":
              Y = qg;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = Ng;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Sd;
          }
          var ee = (t & 4) !== 0, De = !ee && e === "scroll", T = ee ? I !== null ? I + "Capture" : null : I;
          ee = [];
          for (var S = j, E; S !== null; ) {
            E = S;
            var H = E.stateNode;
            if (E.tag === 5 && H !== null && (E = H, T !== null && (H = Mn(S, T), H != null && ee.push(qn(S, H, E)))), De) break;
            S = S.return;
          }
          0 < ee.length && (I = new Y(I, Q, null, o, F), O.push({ event: I, listeners: ee }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", I && o !== ka && (Q = o.relatedTarget || o.fromElement) && (Er(Q) || Q[Ht])) break e;
          if ((Y || I) && (I = F.window === F ? F : (I = F.ownerDocument) ? I.defaultView || I.parentWindow : window, Y ? (Q = o.relatedTarget || o.toElement, Y = j, Q = Q ? Er(Q) : null, Q !== null && (De = Tr(Q), Q !== De || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (Y = null, Q = j), Y !== Q)) {
            if (ee = kd, H = "onMouseLeave", T = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (ee = Sd, H = "onPointerLeave", T = "onPointerEnter", S = "pointer"), De = Y == null ? I : tn(Y), E = Q == null ? I : tn(Q), I = new ee(H, S + "leave", Y, o, F), I.target = De, I.relatedTarget = E, H = null, Er(F) === j && (ee = new ee(T, S + "enter", Q, o, F), ee.target = E, ee.relatedTarget = De, H = ee), De = H, Y && Q) t: {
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
            Y !== null && Qd(O, I, Y, ee, !1), Q !== null && De !== null && Qd(O, De, Q, ee, !0);
          }
        }
        e: {
          if (I = j ? tn(j) : window, Y = I.nodeName && I.nodeName.toLowerCase(), Y === "select" || Y === "input" && I.type === "file") var te = rv;
          else if (Md(I)) if (Rd) te = av;
          else {
            te = ov;
            var re = nv;
          }
          else (Y = I.nodeName) && Y.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (te = iv);
          if (te && (te = te(e, j))) {
            zd(O, te, o, F);
            break e;
          }
          re && re(e, I, j), e === "focusout" && (re = I._wrapperState) && re.controlled && I.type === "number" && va(I, "number", I.value);
        }
        switch (re = j ? tn(j) : window, e) {
          case "focusin":
            (Md(re) || re.contentEditable === "true") && (Qr = re, Ka = j, Kn = null);
            break;
          case "focusout":
            Kn = Ka = Qr = null;
            break;
          case "mousedown":
            Ga = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ga = !1, Od(O, o, F);
            break;
          case "selectionchange":
            if (cv) break;
          case "keydown":
          case "keyup":
            Od(O, o, F);
        }
        var ne;
        if ($a) e: {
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
        else Xr ? Pd(e, o) && (le = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (le = "onCompositionStart");
        le && (Cd && o.locale !== "ko" && (Xr || le !== "onCompositionStart" ? le === "onCompositionEnd" && Xr && (ne = wd()) : (ir = F, Da = "value" in ir ? ir.value : ir.textContent, Xr = !0)), re = Qo(j, le), 0 < re.length && (le = new _d(le, e, null, o, F), O.push({ event: le, listeners: re }), ne ? le.data = ne : (ne = jd(o), ne !== null && (le.data = ne)))), (ne = Qg ? Zg(e, o) : Jg(e, o)) && (j = Qo(j, "onBeforeInput"), 0 < j.length && (F = new _d("onBeforeInput", "beforeinput", null, o, F), O.push({ event: F, listeners: j }), F.data = ne));
      }
      qd(O, t);
    });
  }
  function qn(e, t, o) {
    return { instance: e, listener: t, currentTarget: o };
  }
  function Qo(e, t) {
    for (var o = t + "Capture", a = []; e !== null; ) {
      var l = e, d = l.stateNode;
      l.tag === 5 && d !== null && (l = d, d = Mn(e, o), d != null && a.unshift(qn(e, d, l)), d = Mn(e, t), d != null && a.push(qn(e, d, l))), e = e.return;
    }
    return a;
  }
  function Jr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Qd(e, t, o, a, l) {
    for (var d = t._reactName, h = []; o !== null && o !== a; ) {
      var b = o, k = b.alternate, j = b.stateNode;
      if (k !== null && k === a) break;
      b.tag === 5 && j !== null && (b = j, l ? (k = Mn(o, d), k != null && h.unshift(qn(o, k, b))) : l || (k = Mn(o, d), k != null && h.push(qn(o, k, b)))), o = o.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var fv = /\r\n?/g, hv = /\u0000|\uFFFD/g;
  function Zd(e) {
    return (typeof e == "string" ? e : "" + e).replace(fv, `
`).replace(hv, "");
  }
  function Zo(e, t, o) {
    if (t = Zd(t), Zd(e) !== t && o) throw Error(i(425));
  }
  function Jo() {
  }
  var Ja = null, es = null;
  function ts(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var rs = typeof setTimeout == "function" ? setTimeout : void 0, mv = typeof clearTimeout == "function" ? clearTimeout : void 0, Jd = typeof Promise == "function" ? Promise : void 0, gv = typeof queueMicrotask == "function" ? queueMicrotask : typeof Jd < "u" ? function(e) {
    return Jd.resolve(null).then(e).catch(vv);
  } : rs;
  function vv(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ns(e, t) {
    var o = t, a = 0;
    do {
      var l = o.nextSibling;
      if (e.removeChild(o), l && l.nodeType === 8) if (o = l.data, o === "/$") {
        if (a === 0) {
          e.removeChild(l), Fn(t);
          return;
        }
        a--;
      } else o !== "$" && o !== "$?" && o !== "$!" || a++;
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
  var en = Math.random().toString(36).slice(2), Vt = "__reactFiber$" + en, Xn = "__reactProps$" + en, Ht = "__reactContainer$" + en, os = "__reactEvents$" + en, yv = "__reactListeners$" + en, xv = "__reactHandles$" + en;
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
    throw Error(i(33));
  }
  function ei(e) {
    return e[Xn] || null;
  }
  var is = [], rn = -1;
  function lr(e) {
    return { current: e };
  }
  function Pe(e) {
    0 > rn || (e.current = is[rn], is[rn] = null, rn--);
  }
  function Ce(e, t) {
    rn++, is[rn] = e.current, e.current = t;
  }
  var cr = {}, qe = lr(cr), it = lr(!1), Pr = cr;
  function nn(e, t) {
    var o = e.type.contextTypes;
    if (!o) return cr;
    var a = e.stateNode;
    if (a && a.__reactInternalMemoizedUnmaskedChildContext === t) return a.__reactInternalMemoizedMaskedChildContext;
    var l = {}, d;
    for (d in o) l[d] = t[d];
    return a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function at(e) {
    return e = e.childContextTypes, e != null;
  }
  function ti() {
    Pe(it), Pe(qe);
  }
  function tu(e, t, o) {
    if (qe.current !== cr) throw Error(i(168));
    Ce(qe, t), Ce(it, o);
  }
  function ru(e, t, o) {
    var a = e.stateNode;
    if (t = t.childContextTypes, typeof a.getChildContext != "function") return o;
    a = a.getChildContext();
    for (var l in a) if (!(l in t)) throw Error(i(108, Se(e) || "Unknown", l));
    return N({}, o, a);
  }
  function ri(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || cr, Pr = qe.current, Ce(qe, e), Ce(it, it.current), !0;
  }
  function nu(e, t, o) {
    var a = e.stateNode;
    if (!a) throw Error(i(169));
    o ? (e = ru(e, t, Pr), a.__reactInternalMemoizedMergedChildContext = e, Pe(it), Pe(qe), Ce(qe, e)) : Pe(it), Ce(it, o);
  }
  var Kt = null, ni = !1, as = !1;
  function ou(e) {
    Kt === null ? Kt = [e] : Kt.push(e);
  }
  function wv(e) {
    ni = !0, ou(e);
  }
  function dr() {
    if (!as && Kt !== null) {
      as = !0;
      var e = 0, t = we;
      try {
        var o = Kt;
        for (we = 1; e < o.length; e++) {
          var a = o[e];
          do
            a = a(!0);
          while (a !== null);
        }
        Kt = null, ni = !1;
      } catch (l) {
        throw Kt !== null && (Kt = Kt.slice(e + 1)), ad(Pa, dr), l;
      } finally {
        we = t, as = !1;
      }
    }
    return null;
  }
  var on = [], an = 0, oi = null, ii = 0, vt = [], yt = 0, jr = null, Gt = 1, Yt = "";
  function Mr(e, t) {
    on[an++] = ii, on[an++] = oi, oi = e, ii = t;
  }
  function iu(e, t, o) {
    vt[yt++] = Gt, vt[yt++] = Yt, vt[yt++] = jr, jr = e;
    var a = Gt;
    e = Yt;
    var l = 32 - Ct(a) - 1;
    a &= ~(1 << l), o += 1;
    var d = 32 - Ct(t) + l;
    if (30 < d) {
      var h = l - l % 5;
      d = (a & (1 << h) - 1).toString(32), a >>= h, l -= h, Gt = 1 << 32 - Ct(t) + l | o << l | a, Yt = d + e;
    } else Gt = 1 << d | o << l | a, Yt = e;
  }
  function ss(e) {
    e.return !== null && (Mr(e, 1), iu(e, 1, 0));
  }
  function ls(e) {
    for (; e === oi; ) oi = on[--an], on[an] = null, ii = on[--an], on[an] = null;
    for (; e === jr; ) jr = vt[--yt], vt[yt] = null, Yt = vt[--yt], vt[yt] = null, Gt = vt[--yt], vt[yt] = null;
  }
  var ht = null, mt = null, Me = !1, Et = null;
  function au(e, t) {
    var o = kt(5, null, null, 0);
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
        return t = t.nodeType !== 8 ? null : t, t !== null ? (o = jr !== null ? { id: Gt, overflow: Yt } : null, e.memoizedState = { dehydrated: t, treeContext: o, retryLane: 1073741824 }, o = kt(18, null, null, 0), o.stateNode = t, o.return = e, e.child = o, ht = e, mt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function cs(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ds(e) {
    if (Me) {
      var t = mt;
      if (t) {
        var o = t;
        if (!su(e, t)) {
          if (cs(e)) throw Error(i(418));
          t = sr(o.nextSibling);
          var a = ht;
          t && su(e, t) ? au(a, o) : (e.flags = e.flags & -4097 | 2, Me = !1, ht = e);
        }
      } else {
        if (cs(e)) throw Error(i(418));
        e.flags = e.flags & -4097 | 2, Me = !1, ht = e;
      }
    }
  }
  function lu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ht = e;
  }
  function ai(e) {
    if (e !== ht) return !1;
    if (!Me) return lu(e), Me = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ts(e.type, e.memoizedProps)), t && (t = mt)) {
      if (cs(e)) throw cu(), Error(i(418));
      for (; t; ) au(e, t), t = sr(t.nextSibling);
    }
    if (lu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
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
  function cu() {
    for (var e = mt; e; ) e = sr(e.nextSibling);
  }
  function sn() {
    mt = ht = null, Me = !1;
  }
  function us(e) {
    Et === null ? Et = [e] : Et.push(e);
  }
  var bv = $.ReactCurrentBatchConfig;
  function Zn(e, t, o) {
    if (e = o.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (o._owner) {
        if (o = o._owner, o) {
          if (o.tag !== 1) throw Error(i(309));
          var a = o.stateNode;
        }
        if (!a) throw Error(i(147, e));
        var l = a, d = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === d ? t.ref : (t = function(h) {
          var b = l.refs;
          h === null ? delete b[d] : b[d] = h;
        }, t._stringRef = d, t);
      }
      if (typeof e != "string") throw Error(i(284));
      if (!o._owner) throw Error(i(290, e));
    }
    return e;
  }
  function si(e, t) {
    throw e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function du(e) {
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
    function a(T, S) {
      for (T = /* @__PURE__ */ new Map(); S !== null; ) S.key !== null ? T.set(S.key, S) : T.set(S.index, S), S = S.sibling;
      return T;
    }
    function l(T, S) {
      return T = yr(T, S), T.index = 0, T.sibling = null, T;
    }
    function d(T, S, E) {
      return T.index = E, e ? (E = T.alternate, E !== null ? (E = E.index, E < S ? (T.flags |= 2, S) : E) : (T.flags |= 2, S)) : (T.flags |= 1048576, S);
    }
    function h(T) {
      return e && T.alternate === null && (T.flags |= 2), T;
    }
    function b(T, S, E, H) {
      return S === null || S.tag !== 6 ? (S = rl(E, T.mode, H), S.return = T, S) : (S = l(S, E), S.return = T, S);
    }
    function k(T, S, E, H) {
      var te = E.type;
      return te === J ? F(T, S, E.props.children, H, E.key) : S !== null && (S.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ye && du(te) === S.type) ? (H = l(S, E.props), H.ref = Zn(T, S, E), H.return = T, H) : (H = zi(E.type, E.key, E.props, null, T.mode, H), H.ref = Zn(T, S, E), H.return = T, H);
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
            return E = zi(S.type, S.key, S.props, null, T.mode, E), E.ref = Zn(T, null, S), E.return = T, E;
          case oe:
            return S = nl(S, T.mode, E), S.return = T, S;
          case ye:
            var H = S._init;
            return O(T, H(S._payload), E);
        }
        if (En(S) || R(S)) return S = Ir(S, T.mode, E, null), S.return = T, S;
        si(T, S);
      }
      return null;
    }
    function I(T, S, E, H) {
      var te = S !== null ? S.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return te !== null ? null : b(T, S, "" + E, H);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case X:
            return E.key === te ? k(T, S, E, H) : null;
          case oe:
            return E.key === te ? j(T, S, E, H) : null;
          case ye:
            return te = E._init, I(
              T,
              S,
              te(E._payload),
              H
            );
        }
        if (En(E) || R(E)) return te !== null ? null : F(T, S, E, H, null);
        si(T, E);
      }
      return null;
    }
    function Y(T, S, E, H, te) {
      if (typeof H == "string" && H !== "" || typeof H == "number") return T = T.get(E) || null, b(S, T, "" + H, te);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case X:
            return T = T.get(H.key === null ? E : H.key) || null, k(S, T, H, te);
          case oe:
            return T = T.get(H.key === null ? E : H.key) || null, j(S, T, H, te);
          case ye:
            var re = H._init;
            return Y(T, S, E, re(H._payload), te);
        }
        if (En(H) || R(H)) return T = T.get(E) || null, F(S, T, H, te, null);
        si(S, H);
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
        e && ne && ve.alternate === null && t(T, ne), S = d(ve, S, le), re === null ? te = ve : re.sibling = ve, re = ve, ne = We;
      }
      if (le === E.length) return o(T, ne), Me && Mr(T, le), te;
      if (ne === null) {
        for (; le < E.length; le++) ne = O(T, E[le], H), ne !== null && (S = d(ne, S, le), re === null ? te = ne : re.sibling = ne, re = ne);
        return Me && Mr(T, le), te;
      }
      for (ne = a(T, ne); le < E.length; le++) We = Y(ne, T, le, E[le], H), We !== null && (e && We.alternate !== null && ne.delete(We.key === null ? le : We.key), S = d(We, S, le), re === null ? te = We : re.sibling = We, re = We);
      return e && ne.forEach(function(xr) {
        return t(T, xr);
      }), Me && Mr(T, le), te;
    }
    function ee(T, S, E, H) {
      var te = R(E);
      if (typeof te != "function") throw Error(i(150));
      if (E = te.call(E), E == null) throw Error(i(151));
      for (var re = te = null, ne = S, le = S = 0, We = null, ve = E.next(); ne !== null && !ve.done; le++, ve = E.next()) {
        ne.index > le ? (We = ne, ne = null) : We = ne.sibling;
        var xr = I(T, ne, ve.value, H);
        if (xr === null) {
          ne === null && (ne = We);
          break;
        }
        e && ne && xr.alternate === null && t(T, ne), S = d(xr, S, le), re === null ? te = xr : re.sibling = xr, re = xr, ne = We;
      }
      if (ve.done) return o(
        T,
        ne
      ), Me && Mr(T, le), te;
      if (ne === null) {
        for (; !ve.done; le++, ve = E.next()) ve = O(T, ve.value, H), ve !== null && (S = d(ve, S, le), re === null ? te = ve : re.sibling = ve, re = ve);
        return Me && Mr(T, le), te;
      }
      for (ne = a(T, ne); !ve.done; le++, ve = E.next()) ve = Y(ne, T, le, ve.value, H), ve !== null && (e && ve.alternate !== null && ne.delete(ve.key === null ? le : ve.key), S = d(ve, S, le), re === null ? te = ve : re.sibling = ve, re = ve);
      return e && ne.forEach(function(ey) {
        return t(T, ey);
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
                  } else if (re.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ye && du(te) === re.type) {
                    o(T, re.sibling), S = l(re, E.props), S.ref = Zn(T, re, E), S.return = T, T = S;
                    break e;
                  }
                  o(T, re);
                  break;
                } else t(T, re);
                re = re.sibling;
              }
              E.type === J ? (S = Ir(E.props.children, T.mode, H, E.key), S.return = T, T = S) : (H = zi(E.type, E.key, E.props, null, T.mode, H), H.ref = Zn(T, S, E), H.return = T, T = H);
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
          case ye:
            return re = E._init, De(T, S, re(E._payload), H);
        }
        if (En(E)) return Q(T, S, E, H);
        if (R(E)) return ee(T, S, E, H);
        si(T, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, S !== null && S.tag === 6 ? (o(T, S.sibling), S = l(S, E), S.return = T, T = S) : (o(T, S), S = rl(E, T.mode, H), S.return = T, T = S), h(T)) : o(T, S);
    }
    return De;
  }
  var ln = uu(!0), pu = uu(!1), li = lr(null), ci = null, cn = null, ps = null;
  function fs() {
    ps = cn = ci = null;
  }
  function hs(e) {
    var t = li.current;
    Pe(li), e._currentValue = t;
  }
  function ms(e, t, o) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === o) break;
      e = e.return;
    }
  }
  function dn(e, t) {
    ci = e, ps = cn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (st = !0), e.firstContext = null);
  }
  function xt(e) {
    var t = e._currentValue;
    if (ps !== e) if (e = { context: e, memoizedValue: t, next: null }, cn === null) {
      if (ci === null) throw Error(i(308));
      cn = e, ci.dependencies = { lanes: 0, firstContext: e };
    } else cn = cn.next = e;
    return t;
  }
  var zr = null;
  function gs(e) {
    zr === null ? zr = [e] : zr.push(e);
  }
  function fu(e, t, o, a) {
    var l = t.interleaved;
    return l === null ? (o.next = o, gs(t)) : (o.next = l.next, l.next = o), t.interleaved = o, qt(e, a);
  }
  function qt(e, t) {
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
  function Xt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function pr(e, t, o) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ge & 2) !== 0) {
      var l = a.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, qt(e, o);
    }
    return l = a.interleaved, l === null ? (t.next = t, gs(a)) : (t.next = l.next, l.next = t), a.interleaved = t, qt(e, o);
  }
  function di(e, t, o) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (o & 4194240) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, o |= a, t.lanes = o, za(e, o);
    }
  }
  function mu(e, t) {
    var o = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, o === a)) {
      var l = null, d = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var h = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
          d === null ? l = d = h : d = d.next = h, o = o.next;
        } while (o !== null);
        d === null ? l = d = t : d = d.next = t;
      } else l = d = t;
      o = { baseState: a.baseState, firstBaseUpdate: l, lastBaseUpdate: d, shared: a.shared, effects: a.effects }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = t : e.next = t, o.lastBaseUpdate = t;
  }
  function ui(e, t, o, a) {
    var l = e.updateQueue;
    ur = !1;
    var d = l.firstBaseUpdate, h = l.lastBaseUpdate, b = l.shared.pending;
    if (b !== null) {
      l.shared.pending = null;
      var k = b, j = k.next;
      k.next = null, h === null ? d = j : h.next = j, h = k;
      var F = e.alternate;
      F !== null && (F = F.updateQueue, b = F.lastBaseUpdate, b !== h && (b === null ? F.firstBaseUpdate = j : b.next = j, F.lastBaseUpdate = k));
    }
    if (d !== null) {
      var O = l.baseState;
      h = 0, F = j = k = null, b = d;
      do {
        var I = b.lane, Y = b.eventTime;
        if ((a & I) === I) {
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
                O = N({}, O, I);
                break e;
              case 2:
                ur = !0;
            }
          }
          b.callback !== null && b.lane !== 0 && (e.flags |= 64, I = l.effects, I === null ? l.effects = [b] : I.push(b));
        } else Y = { eventTime: Y, lane: I, tag: b.tag, payload: b.payload, callback: b.callback, next: null }, F === null ? (j = F = Y, k = O) : F = F.next = Y, h |= I;
        if (b = b.next, b === null) {
          if (b = l.shared.pending, b === null) break;
          I = b, b = I.next, I.next = null, l.lastBaseUpdate = I, l.shared.pending = null;
        }
      } while (!0);
      if (F === null && (k = O), l.baseState = k, l.firstBaseUpdate = j, l.lastBaseUpdate = F, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else d === null && (l.shared.lanes = 0);
      Lr |= h, e.lanes = h, e.memoizedState = O;
    }
  }
  function gu(e, t, o) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var a = e[t], l = a.callback;
      if (l !== null) {
        if (a.callback = null, a = o, typeof l != "function") throw Error(i(191, l));
        l.call(a);
      }
    }
  }
  var Jn = {}, It = lr(Jn), eo = lr(Jn), to = lr(Jn);
  function Rr(e) {
    if (e === Jn) throw Error(i(174));
    return e;
  }
  function ys(e, t) {
    switch (Ce(to, t), Ce(eo, e), Ce(It, Jn), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : xa(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = xa(t, e);
    }
    Pe(It), Ce(It, t);
  }
  function un() {
    Pe(It), Pe(eo), Pe(to);
  }
  function vu(e) {
    Rr(to.current);
    var t = Rr(It.current), o = xa(t, e.type);
    t !== o && (Ce(eo, e), Ce(It, o));
  }
  function xs(e) {
    eo.current === e && (Pe(It), Pe(eo));
  }
  var ze = lr(0);
  function pi(e) {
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
  var ws = [];
  function bs() {
    for (var e = 0; e < ws.length; e++) ws[e]._workInProgressVersionPrimary = null;
    ws.length = 0;
  }
  var fi = $.ReactCurrentDispatcher, ks = $.ReactCurrentBatchConfig, Ar = 0, Re = null, Fe = null, $e = null, hi = !1, ro = !1, no = 0, kv = 0;
  function Xe() {
    throw Error(i(321));
  }
  function _s(e, t) {
    if (t === null) return !1;
    for (var o = 0; o < t.length && o < e.length; o++) if (!Tt(e[o], t[o])) return !1;
    return !0;
  }
  function Ss(e, t, o, a, l, d) {
    if (Ar = d, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fi.current = e === null || e.memoizedState === null ? Tv : Ev, e = o(a, l), ro) {
      d = 0;
      do {
        if (ro = !1, no = 0, 25 <= d) throw Error(i(301));
        d += 1, $e = Fe = null, t.updateQueue = null, fi.current = Pv, e = o(a, l);
      } while (ro);
    }
    if (fi.current = vi, t = Fe !== null && Fe.next !== null, Ar = 0, $e = Fe = Re = null, hi = !1, t) throw Error(i(300));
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
  function wt() {
    if (Fe === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Fe.next;
    var t = $e === null ? Re.memoizedState : $e.next;
    if (t !== null) $e = t, Fe = e;
    else {
      if (e === null) throw Error(i(310));
      Fe = e, e = { memoizedState: Fe.memoizedState, baseState: Fe.baseState, baseQueue: Fe.baseQueue, queue: Fe.queue, next: null }, $e === null ? Re.memoizedState = $e = e : $e = $e.next = e;
    }
    return $e;
  }
  function oo(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ts(e) {
    var t = wt(), o = t.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = e;
    var a = Fe, l = a.baseQueue, d = o.pending;
    if (d !== null) {
      if (l !== null) {
        var h = l.next;
        l.next = d.next, d.next = h;
      }
      a.baseQueue = l = d, o.pending = null;
    }
    if (l !== null) {
      d = l.next, a = a.baseState;
      var b = h = null, k = null, j = d;
      do {
        var F = j.lane;
        if ((Ar & F) === F) k !== null && (k = k.next = { lane: 0, action: j.action, hasEagerState: j.hasEagerState, eagerState: j.eagerState, next: null }), a = j.hasEagerState ? j.eagerState : e(a, j.action);
        else {
          var O = {
            lane: F,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          };
          k === null ? (b = k = O, h = a) : k = k.next = O, Re.lanes |= F, Lr |= F;
        }
        j = j.next;
      } while (j !== null && j !== d);
      k === null ? h = a : k.next = b, Tt(a, t.memoizedState) || (st = !0), t.memoizedState = a, t.baseState = h, t.baseQueue = k, o.lastRenderedState = a;
    }
    if (e = o.interleaved, e !== null) {
      l = e;
      do
        d = l.lane, Re.lanes |= d, Lr |= d, l = l.next;
      while (l !== e);
    } else l === null && (o.lanes = 0);
    return [t.memoizedState, o.dispatch];
  }
  function Es(e) {
    var t = wt(), o = t.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = e;
    var a = o.dispatch, l = o.pending, d = t.memoizedState;
    if (l !== null) {
      o.pending = null;
      var h = l = l.next;
      do
        d = e(d, h.action), h = h.next;
      while (h !== l);
      Tt(d, t.memoizedState) || (st = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), o.lastRenderedState = d;
    }
    return [d, a];
  }
  function yu() {
  }
  function xu(e, t) {
    var o = Re, a = wt(), l = t(), d = !Tt(a.memoizedState, l);
    if (d && (a.memoizedState = l, st = !0), a = a.queue, Ps(ku.bind(null, o, a, e), [e]), a.getSnapshot !== t || d || $e !== null && $e.memoizedState.tag & 1) {
      if (o.flags |= 2048, io(9, bu.bind(null, o, a, l, t), void 0, null), Ue === null) throw Error(i(349));
      (Ar & 30) !== 0 || wu(o, t, l);
    }
    return l;
  }
  function wu(e, t, o) {
    e.flags |= 16384, e = { getSnapshot: t, value: o }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.stores = [e]) : (o = t.stores, o === null ? t.stores = [e] : o.push(e));
  }
  function bu(e, t, o, a) {
    t.value = o, t.getSnapshot = a, _u(t) && Su(e);
  }
  function ku(e, t, o) {
    return o(function() {
      _u(t) && Su(e);
    });
  }
  function _u(e) {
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
    var t = qt(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function Cu(e) {
    var t = Ft();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: oo, lastRenderedState: e }, t.queue = e, e = e.dispatch = Cv.bind(null, Re, e), [t.memoizedState, e];
  }
  function io(e, t, o, a) {
    return e = { tag: e, create: t, destroy: o, deps: a, next: null }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.lastEffect = e.next = e) : (o = t.lastEffect, o === null ? t.lastEffect = e.next = e : (a = o.next, o.next = e, e.next = a, t.lastEffect = e)), e;
  }
  function Tu() {
    return wt().memoizedState;
  }
  function mi(e, t, o, a) {
    var l = Ft();
    Re.flags |= e, l.memoizedState = io(1 | t, o, void 0, a === void 0 ? null : a);
  }
  function gi(e, t, o, a) {
    var l = wt();
    a = a === void 0 ? null : a;
    var d = void 0;
    if (Fe !== null) {
      var h = Fe.memoizedState;
      if (d = h.destroy, a !== null && _s(a, h.deps)) {
        l.memoizedState = io(t, o, d, a);
        return;
      }
    }
    Re.flags |= e, l.memoizedState = io(1 | t, o, d, a);
  }
  function Eu(e, t) {
    return mi(8390656, 8, e, t);
  }
  function Ps(e, t) {
    return gi(2048, 8, e, t);
  }
  function Pu(e, t) {
    return gi(4, 2, e, t);
  }
  function ju(e, t) {
    return gi(4, 4, e, t);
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
    return o = o != null ? o.concat([e]) : null, gi(4, 4, Mu.bind(null, t, e), o);
  }
  function js() {
  }
  function Ru(e, t) {
    var o = wt();
    t = t === void 0 ? null : t;
    var a = o.memoizedState;
    return a !== null && t !== null && _s(t, a[1]) ? a[0] : (o.memoizedState = [e, t], e);
  }
  function Au(e, t) {
    var o = wt();
    t = t === void 0 ? null : t;
    var a = o.memoizedState;
    return a !== null && t !== null && _s(t, a[1]) ? a[0] : (e = e(), o.memoizedState = [e, t], e);
  }
  function Lu(e, t, o) {
    return (Ar & 21) === 0 ? (e.baseState && (e.baseState = !1, st = !0), e.memoizedState = o) : (Tt(o, t) || (o = dd(), Re.lanes |= o, Lr |= o, e.baseState = !0), t);
  }
  function _v(e, t) {
    var o = we;
    we = o !== 0 && 4 > o ? o : 4, e(!0);
    var a = ks.transition;
    ks.transition = {};
    try {
      e(!1), t();
    } finally {
      we = o, ks.transition = a;
    }
  }
  function Nu() {
    return wt().memoizedState;
  }
  function Sv(e, t, o) {
    var a = gr(e);
    if (o = { lane: a, action: o, hasEagerState: !1, eagerState: null, next: null }, Du(e)) Vu(t, o);
    else if (o = fu(e, t, o, a), o !== null) {
      var l = tt();
      zt(o, e, a, l), Iu(o, t, a);
    }
  }
  function Cv(e, t, o) {
    var a = gr(e), l = { lane: a, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (Du(e)) Vu(t, l);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) try {
        var h = t.lastRenderedState, b = d(h, o);
        if (l.hasEagerState = !0, l.eagerState = b, Tt(b, h)) {
          var k = t.interleaved;
          k === null ? (l.next = l, gs(t)) : (l.next = k.next, k.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      o = fu(e, t, l, a), o !== null && (l = tt(), zt(o, e, a, l), Iu(o, t, a));
    }
  }
  function Du(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function Vu(e, t) {
    ro = hi = !0;
    var o = e.pending;
    o === null ? t.next = t : (t.next = o.next, o.next = t), e.pending = t;
  }
  function Iu(e, t, o) {
    if ((o & 4194240) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, o |= a, t.lanes = o, za(e, o);
    }
  }
  var vi = { readContext: xt, useCallback: Xe, useContext: Xe, useEffect: Xe, useImperativeHandle: Xe, useInsertionEffect: Xe, useLayoutEffect: Xe, useMemo: Xe, useReducer: Xe, useRef: Xe, useState: Xe, useDebugValue: Xe, useDeferredValue: Xe, useTransition: Xe, useMutableSource: Xe, useSyncExternalStore: Xe, useId: Xe, unstable_isNewReconciler: !1 }, Tv = { readContext: xt, useCallback: function(e, t) {
    return Ft().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: xt, useEffect: Eu, useImperativeHandle: function(e, t, o) {
    return o = o != null ? o.concat([e]) : null, mi(
      4194308,
      4,
      Mu.bind(null, t, e),
      o
    );
  }, useLayoutEffect: function(e, t) {
    return mi(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return mi(4, 2, e, t);
  }, useMemo: function(e, t) {
    var o = Ft();
    return t = t === void 0 ? null : t, e = e(), o.memoizedState = [e, t], e;
  }, useReducer: function(e, t, o) {
    var a = Ft();
    return t = o !== void 0 ? o(t) : t, a.memoizedState = a.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, a.queue = e, e = e.dispatch = Sv.bind(null, Re, e), [a.memoizedState, e];
  }, useRef: function(e) {
    var t = Ft();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Cu, useDebugValue: js, useDeferredValue: function(e) {
    return Ft().memoizedState = e;
  }, useTransition: function() {
    var e = Cu(!1), t = e[0];
    return e = _v.bind(null, e[1]), Ft().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, o) {
    var a = Re, l = Ft();
    if (Me) {
      if (o === void 0) throw Error(i(407));
      o = o();
    } else {
      if (o = t(), Ue === null) throw Error(i(349));
      (Ar & 30) !== 0 || wu(a, t, o);
    }
    l.memoizedState = o;
    var d = { value: o, getSnapshot: t };
    return l.queue = d, Eu(ku.bind(
      null,
      a,
      d,
      e
    ), [e]), a.flags |= 2048, io(9, bu.bind(null, a, d, o, t), void 0, null), o;
  }, useId: function() {
    var e = Ft(), t = Ue.identifierPrefix;
    if (Me) {
      var o = Yt, a = Gt;
      o = (a & ~(1 << 32 - Ct(a) - 1)).toString(32) + o, t = ":" + t + "R" + o, o = no++, 0 < o && (t += "H" + o.toString(32)), t += ":";
    } else o = kv++, t = ":" + t + "r" + o.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Ev = {
    readContext: xt,
    useCallback: Ru,
    useContext: xt,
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
      var t = wt();
      return Lu(t, Fe.memoizedState, e);
    },
    useTransition: function() {
      var e = Ts(oo)[0], t = wt().memoizedState;
      return [e, t];
    },
    useMutableSource: yu,
    useSyncExternalStore: xu,
    useId: Nu,
    unstable_isNewReconciler: !1
  }, Pv = { readContext: xt, useCallback: Ru, useContext: xt, useEffect: Ps, useImperativeHandle: zu, useInsertionEffect: Pu, useLayoutEffect: ju, useMemo: Au, useReducer: Es, useRef: Tu, useState: function() {
    return Es(oo);
  }, useDebugValue: js, useDeferredValue: function(e) {
    var t = wt();
    return Fe === null ? t.memoizedState = e : Lu(t, Fe.memoizedState, e);
  }, useTransition: function() {
    var e = Es(oo)[0], t = wt().memoizedState;
    return [e, t];
  }, useMutableSource: yu, useSyncExternalStore: xu, useId: Nu, unstable_isNewReconciler: !1 };
  function Pt(e, t) {
    if (e && e.defaultProps) {
      t = N({}, t), e = e.defaultProps;
      for (var o in e) t[o] === void 0 && (t[o] = e[o]);
      return t;
    }
    return t;
  }
  function Ms(e, t, o, a) {
    t = e.memoizedState, o = o(a, t), o = o == null ? t : N({}, t, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var yi = { isMounted: function(e) {
    return (e = e._reactInternals) ? Tr(e) === e : !1;
  }, enqueueSetState: function(e, t, o) {
    e = e._reactInternals;
    var a = tt(), l = gr(e), d = Xt(a, l);
    d.payload = t, o != null && (d.callback = o), t = pr(e, d, l), t !== null && (zt(t, e, l, a), di(t, e, l));
  }, enqueueReplaceState: function(e, t, o) {
    e = e._reactInternals;
    var a = tt(), l = gr(e), d = Xt(a, l);
    d.tag = 1, d.payload = t, o != null && (d.callback = o), t = pr(e, d, l), t !== null && (zt(t, e, l, a), di(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var o = tt(), a = gr(e), l = Xt(o, a);
    l.tag = 2, t != null && (l.callback = t), t = pr(e, l, a), t !== null && (zt(t, e, a, o), di(t, e, a));
  } };
  function Fu(e, t, o, a, l, d, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, d, h) : t.prototype && t.prototype.isPureReactComponent ? !Hn(o, a) || !Hn(l, d) : !0;
  }
  function Ou(e, t, o) {
    var a = !1, l = cr, d = t.contextType;
    return typeof d == "object" && d !== null ? d = xt(d) : (l = at(t) ? Pr : qe.current, a = t.contextTypes, d = (a = a != null) ? nn(e, l) : cr), t = new t(o, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = yi, e.stateNode = t, t._reactInternals = e, a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = d), t;
  }
  function Bu(e, t, o, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(o, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(o, a), t.state !== e && yi.enqueueReplaceState(t, t.state, null);
  }
  function zs(e, t, o, a) {
    var l = e.stateNode;
    l.props = o, l.state = e.memoizedState, l.refs = {}, vs(e);
    var d = t.contextType;
    typeof d == "object" && d !== null ? l.context = xt(d) : (d = at(t) ? Pr : qe.current, l.context = nn(e, d)), l.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (Ms(e, t, d, o), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && yi.enqueueReplaceState(l, l.state, null), ui(e, o, l, a), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function pn(e, t) {
    try {
      var o = "", a = t;
      do
        o += fe(a), a = a.return;
      while (a);
      var l = o;
    } catch (d) {
      l = `
Error generating stack: ` + d.message + `
` + d.stack;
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
  var jv = typeof WeakMap == "function" ? WeakMap : Map;
  function $u(e, t, o) {
    o = Xt(-1, o), o.tag = 3, o.payload = { element: null };
    var a = t.value;
    return o.callback = function() {
      Ci || (Ci = !0, Ys = a), As(e, t);
    }, o;
  }
  function Uu(e, t, o) {
    o = Xt(-1, o), o.tag = 3;
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var l = t.value;
      o.payload = function() {
        return a(l);
      }, o.callback = function() {
        As(e, t);
      };
    }
    var d = e.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (o.callback = function() {
      As(e, t), typeof a != "function" && (hr === null ? hr = /* @__PURE__ */ new Set([this]) : hr.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), o;
  }
  function Wu(e, t, o) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new jv();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(o) || (l.add(o), e = Uv.bind(null, e, t, o), t.then(e, e));
  }
  function Hu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ku(e, t, o, a, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (t = Xt(-1, 1), t.tag = 2, pr(o, t, 1))), o.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Mv = $.ReactCurrentOwner, st = !1;
  function et(e, t, o, a) {
    t.child = e === null ? pu(t, null, o, a) : ln(t, e.child, o, a);
  }
  function Gu(e, t, o, a, l) {
    o = o.render;
    var d = t.ref;
    return dn(t, l), a = Ss(e, t, o, a, d, l), o = Cs(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Me && o && ss(t), t.flags |= 1, et(e, t, a, l), t.child);
  }
  function Yu(e, t, o, a, l) {
    if (e === null) {
      var d = o.type;
      return typeof d == "function" && !tl(d) && d.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (t.tag = 15, t.type = d, qu(e, t, d, a, l)) : (e = zi(o.type, null, a, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, (e.lanes & l) === 0) {
      var h = d.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Hn, o(h, a) && e.ref === t.ref) return Qt(e, t, l);
    }
    return t.flags |= 1, e = yr(d, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function qu(e, t, o, a, l) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (Hn(d, a) && e.ref === t.ref) if (st = !1, t.pendingProps = a = d, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (st = !0);
      else return t.lanes = e.lanes, Qt(e, t, l);
    }
    return Ls(e, t, o, a, l);
  }
  function Xu(e, t, o) {
    var a = t.pendingProps, l = a.children, d = e !== null ? e.memoizedState : null;
    if (a.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ce(hn, gt), gt |= o;
    else {
      if ((o & 1073741824) === 0) return e = d !== null ? d.baseLanes | o : o, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ce(hn, gt), gt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, a = d !== null ? d.baseLanes : o, Ce(hn, gt), gt |= a;
    }
    else d !== null ? (a = d.baseLanes | o, t.memoizedState = null) : a = o, Ce(hn, gt), gt |= a;
    return et(e, t, l, o), t.child;
  }
  function Qu(e, t) {
    var o = t.ref;
    (e === null && o !== null || e !== null && e.ref !== o) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ls(e, t, o, a, l) {
    var d = at(o) ? Pr : qe.current;
    return d = nn(t, d), dn(t, l), o = Ss(e, t, o, a, d, l), a = Cs(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Qt(e, t, l)) : (Me && a && ss(t), t.flags |= 1, et(e, t, o, l), t.child);
  }
  function Zu(e, t, o, a, l) {
    if (at(o)) {
      var d = !0;
      ri(t);
    } else d = !1;
    if (dn(t, l), t.stateNode === null) wi(e, t), Ou(t, o, a), zs(t, o, a, l), a = !0;
    else if (e === null) {
      var h = t.stateNode, b = t.memoizedProps;
      h.props = b;
      var k = h.context, j = o.contextType;
      typeof j == "object" && j !== null ? j = xt(j) : (j = at(o) ? Pr : qe.current, j = nn(t, j));
      var F = o.getDerivedStateFromProps, O = typeof F == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      O || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (b !== a || k !== j) && Bu(t, h, a, j), ur = !1;
      var I = t.memoizedState;
      h.state = I, ui(t, a, h, l), k = t.memoizedState, b !== a || I !== k || it.current || ur ? (typeof F == "function" && (Ms(t, o, F, a), k = t.memoizedState), (b = ur || Fu(t, o, b, a, I, k, j)) ? (O || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = k), h.props = a, h.state = k, h.context = j, a = b) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      h = t.stateNode, hu(e, t), b = t.memoizedProps, j = t.type === t.elementType ? b : Pt(t.type, b), h.props = j, O = t.pendingProps, I = h.context, k = o.contextType, typeof k == "object" && k !== null ? k = xt(k) : (k = at(o) ? Pr : qe.current, k = nn(t, k));
      var Y = o.getDerivedStateFromProps;
      (F = typeof Y == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (b !== O || I !== k) && Bu(t, h, a, k), ur = !1, I = t.memoizedState, h.state = I, ui(t, a, h, l);
      var Q = t.memoizedState;
      b !== O || I !== Q || it.current || ur ? (typeof Y == "function" && (Ms(t, o, Y, a), Q = t.memoizedState), (j = ur || Fu(t, o, j, a, I, Q, k) || !1) ? (F || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(a, Q, k), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(a, Q, k)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = Q), h.props = a, h.state = Q, h.context = k, a = j) : (typeof h.componentDidUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || b === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return Ns(e, t, o, a, d, l);
  }
  function Ns(e, t, o, a, l, d) {
    Qu(e, t);
    var h = (t.flags & 128) !== 0;
    if (!a && !h) return l && nu(t, o, !1), Qt(e, t, d);
    a = t.stateNode, Mv.current = t;
    var b = h && typeof o.getDerivedStateFromError != "function" ? null : a.render();
    return t.flags |= 1, e !== null && h ? (t.child = ln(t, e.child, null, d), t.child = ln(t, null, b, d)) : et(e, t, b, d), t.memoizedState = a.state, l && nu(t, o, !0), t.child;
  }
  function Ju(e) {
    var t = e.stateNode;
    t.pendingContext ? tu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && tu(e, t.context, !1), ys(e, t.containerInfo);
  }
  function ep(e, t, o, a, l) {
    return sn(), us(l), t.flags |= 256, et(e, t, o, a), t.child;
  }
  var Ds = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Vs(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function tp(e, t, o) {
    var a = t.pendingProps, l = ze.current, d = !1, h = (t.flags & 128) !== 0, b;
    if ((b = h) || (b = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), b ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ce(ze, l & 1), e === null)
      return ds(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = a.children, e = a.fallback, d ? (a = t.mode, d = t.child, h = { mode: "hidden", children: h }, (a & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = h) : d = Ri(h, a, 0, null), e = Ir(e, a, o, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = Vs(o), t.memoizedState = Ds, e) : Is(t, h));
    if (l = e.memoizedState, l !== null && (b = l.dehydrated, b !== null)) return zv(e, t, h, a, b, l, o);
    if (d) {
      d = a.fallback, h = t.mode, l = e.child, b = l.sibling;
      var k = { mode: "hidden", children: a.children };
      return (h & 1) === 0 && t.child !== l ? (a = t.child, a.childLanes = 0, a.pendingProps = k, t.deletions = null) : (a = yr(l, k), a.subtreeFlags = l.subtreeFlags & 14680064), b !== null ? d = yr(b, d) : (d = Ir(d, h, o, null), d.flags |= 2), d.return = t, a.return = t, a.sibling = d, t.child = a, a = d, d = t.child, h = e.child.memoizedState, h = h === null ? Vs(o) : { baseLanes: h.baseLanes | o, cachePool: null, transitions: h.transitions }, d.memoizedState = h, d.childLanes = e.childLanes & ~o, t.memoizedState = Ds, a;
    }
    return d = e.child, e = d.sibling, a = yr(d, { mode: "visible", children: a.children }), (t.mode & 1) === 0 && (a.lanes = o), a.return = t, a.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = a, t.memoizedState = null, a;
  }
  function Is(e, t) {
    return t = Ri({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function xi(e, t, o, a) {
    return a !== null && us(a), ln(t, e.child, null, o), e = Is(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function zv(e, t, o, a, l, d, h) {
    if (o)
      return t.flags & 256 ? (t.flags &= -257, a = Rs(Error(i(422))), xi(e, t, h, a)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = a.fallback, l = t.mode, a = Ri({ mode: "visible", children: a.children }, l, 0, null), d = Ir(d, l, h, null), d.flags |= 2, a.return = t, d.return = t, a.sibling = d, t.child = a, (t.mode & 1) !== 0 && ln(t, e.child, null, h), t.child.memoizedState = Vs(h), t.memoizedState = Ds, d);
    if ((t.mode & 1) === 0) return xi(e, t, h, null);
    if (l.data === "$!") {
      if (a = l.nextSibling && l.nextSibling.dataset, a) var b = a.dgst;
      return a = b, d = Error(i(419)), a = Rs(d, a, void 0), xi(e, t, h, a);
    }
    if (b = (h & e.childLanes) !== 0, st || b) {
      if (a = Ue, a !== null) {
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
        l = (l & (a.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== d.retryLane && (d.retryLane = l, qt(e, l), zt(a, e, l, -1));
      }
      return el(), a = Rs(Error(i(421))), xi(e, t, h, a);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Wv.bind(null, e), l._reactRetry = t, null) : (e = d.treeContext, mt = sr(l.nextSibling), ht = t, Me = !0, Et = null, e !== null && (vt[yt++] = Gt, vt[yt++] = Yt, vt[yt++] = jr, Gt = e.id, Yt = e.overflow, jr = t), t = Is(t, a.children), t.flags |= 4096, t);
  }
  function rp(e, t, o) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), ms(e.return, t, o);
  }
  function Fs(e, t, o, a, l) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: a, tail: o, tailMode: l } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = o, d.tailMode = l);
  }
  function np(e, t, o) {
    var a = t.pendingProps, l = a.revealOrder, d = a.tail;
    if (et(e, t, a.children, o), a = ze.current, (a & 2) !== 0) a = a & 1 | 2, t.flags |= 128;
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
      a &= 1;
    }
    if (Ce(ze, a), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (o = t.child, l = null; o !== null; ) e = o.alternate, e !== null && pi(e) === null && (l = o), o = o.sibling;
        o = l, o === null ? (l = t.child, t.child = null) : (l = o.sibling, o.sibling = null), Fs(t, !1, l, o, d);
        break;
      case "backwards":
        for (o = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && pi(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = o, o = l, l = e;
        }
        Fs(t, !0, o, null, d);
        break;
      case "together":
        Fs(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function wi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Qt(e, t, o) {
    if (e !== null && (t.dependencies = e.dependencies), Lr |= t.lanes, (o & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(i(153));
    if (t.child !== null) {
      for (e = t.child, o = yr(e, e.pendingProps), t.child = o, o.return = t; e.sibling !== null; ) e = e.sibling, o = o.sibling = yr(e, e.pendingProps), o.return = t;
      o.sibling = null;
    }
    return t.child;
  }
  function Rv(e, t, o) {
    switch (t.tag) {
      case 3:
        Ju(t), sn();
        break;
      case 5:
        vu(t);
        break;
      case 1:
        at(t.type) && ri(t);
        break;
      case 4:
        ys(t, t.stateNode.containerInfo);
        break;
      case 10:
        var a = t.type._context, l = t.memoizedProps.value;
        Ce(li, a._currentValue), a._currentValue = l;
        break;
      case 13:
        if (a = t.memoizedState, a !== null)
          return a.dehydrated !== null ? (Ce(ze, ze.current & 1), t.flags |= 128, null) : (o & t.child.childLanes) !== 0 ? tp(e, t, o) : (Ce(ze, ze.current & 1), e = Qt(e, t, o), e !== null ? e.sibling : null);
        Ce(ze, ze.current & 1);
        break;
      case 19:
        if (a = (o & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (a) return np(e, t, o);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ce(ze, ze.current), a) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Xu(e, t, o);
    }
    return Qt(e, t, o);
  }
  var op, Os, ip, ap;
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
  }, ip = function(e, t, o, a) {
    var l = e.memoizedProps;
    if (l !== a) {
      e = t.stateNode, Rr(It.current);
      var d = null;
      switch (o) {
        case "input":
          l = ma(e, l), a = ma(e, a), d = [];
          break;
        case "select":
          l = N({}, l, { value: void 0 }), a = N({}, a, { value: void 0 }), d = [];
          break;
        case "textarea":
          l = ya(e, l), a = ya(e, a), d = [];
          break;
        default:
          typeof l.onClick != "function" && typeof a.onClick == "function" && (e.onclick = Jo);
      }
      wa(o, a);
      var h;
      o = null;
      for (j in l) if (!a.hasOwnProperty(j) && l.hasOwnProperty(j) && l[j] != null) if (j === "style") {
        var b = l[j];
        for (h in b) b.hasOwnProperty(h) && (o || (o = {}), o[h] = "");
      } else j !== "dangerouslySetInnerHTML" && j !== "children" && j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && j !== "autoFocus" && (c.hasOwnProperty(j) ? d || (d = []) : (d = d || []).push(j, null));
      for (j in a) {
        var k = a[j];
        if (b = l != null ? l[j] : void 0, a.hasOwnProperty(j) && k !== b && (k != null || b != null)) if (j === "style") if (b) {
          for (h in b) !b.hasOwnProperty(h) || k && k.hasOwnProperty(h) || (o || (o = {}), o[h] = "");
          for (h in k) k.hasOwnProperty(h) && b[h] !== k[h] && (o || (o = {}), o[h] = k[h]);
        } else o || (d || (d = []), d.push(
          j,
          o
        )), o = k;
        else j === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, b = b ? b.__html : void 0, k != null && b !== k && (d = d || []).push(j, k)) : j === "children" ? typeof k != "string" && typeof k != "number" || (d = d || []).push(j, "" + k) : j !== "suppressContentEditableWarning" && j !== "suppressHydrationWarning" && (c.hasOwnProperty(j) ? (k != null && j === "onScroll" && Ee("scroll", e), d || b === k || (d = [])) : (d = d || []).push(j, k));
      }
      o && (d = d || []).push("style", o);
      var j = d;
      (t.updateQueue = j) && (t.flags |= 4);
    }
  }, ap = function(e, t, o, a) {
    o !== a && (t.flags |= 4);
  };
  function ao(e, t) {
    if (!Me) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var o = null; t !== null; ) t.alternate !== null && (o = t), t = t.sibling;
        o === null ? e.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = e.tail;
        for (var a = null; o !== null; ) o.alternate !== null && (a = o), o = o.sibling;
        a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
    }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, o = 0, a = 0;
    if (t) for (var l = e.child; l !== null; ) o |= l.lanes | l.childLanes, a |= l.subtreeFlags & 14680064, a |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) o |= l.lanes | l.childLanes, a |= l.subtreeFlags, a |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= a, e.childLanes = o, t;
  }
  function Av(e, t, o) {
    var a = t.pendingProps;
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
        return at(t.type) && ti(), Qe(t), null;
      case 3:
        return a = t.stateNode, un(), Pe(it), Pe(qe), bs(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (ai(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Et !== null && (Qs(Et), Et = null))), Os(e, t), Qe(t), null;
      case 5:
        xs(t);
        var l = Rr(to.current);
        if (o = t.type, e !== null && t.stateNode != null) ip(e, t, o, a, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(i(166));
            return Qe(t), null;
          }
          if (e = Rr(It.current), ai(t)) {
            a = t.stateNode, o = t.type;
            var d = t.memoizedProps;
            switch (a[Vt] = t, a[Xn] = d, e = (t.mode & 1) !== 0, o) {
              case "dialog":
                Ee("cancel", a), Ee("close", a);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ee("load", a);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Gn.length; l++) Ee(Gn[l], a);
                break;
              case "source":
                Ee("error", a);
                break;
              case "img":
              case "image":
              case "link":
                Ee(
                  "error",
                  a
                ), Ee("load", a);
                break;
              case "details":
                Ee("toggle", a);
                break;
              case "input":
                Oc(a, d), Ee("invalid", a);
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple }, Ee("invalid", a);
                break;
              case "textarea":
                Uc(a, d), Ee("invalid", a);
            }
            wa(o, d), l = null;
            for (var h in d) if (d.hasOwnProperty(h)) {
              var b = d[h];
              h === "children" ? typeof b == "string" ? a.textContent !== b && (d.suppressHydrationWarning !== !0 && Zo(a.textContent, b, e), l = ["children", b]) : typeof b == "number" && a.textContent !== "" + b && (d.suppressHydrationWarning !== !0 && Zo(
                a.textContent,
                b,
                e
              ), l = ["children", "" + b]) : c.hasOwnProperty(h) && b != null && h === "onScroll" && Ee("scroll", a);
            }
            switch (o) {
              case "input":
                jo(a), $c(a, d, !0);
                break;
              case "textarea":
                jo(a), Hc(a);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (a.onclick = Jo);
            }
            a = l, t.updateQueue = a, a !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Kc(o)), e === "http://www.w3.org/1999/xhtml" ? o === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof a.is == "string" ? e = h.createElement(o, { is: a.is }) : (e = h.createElement(o), o === "select" && (h = e, a.multiple ? h.multiple = !0 : a.size && (h.size = a.size))) : e = h.createElementNS(e, o), e[Vt] = t, e[Xn] = a, op(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = ba(o, a), o) {
                case "dialog":
                  Ee("cancel", e), Ee("close", e), l = a;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ee("load", e), l = a;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Gn.length; l++) Ee(Gn[l], e);
                  l = a;
                  break;
                case "source":
                  Ee("error", e), l = a;
                  break;
                case "img":
                case "image":
                case "link":
                  Ee(
                    "error",
                    e
                  ), Ee("load", e), l = a;
                  break;
                case "details":
                  Ee("toggle", e), l = a;
                  break;
                case "input":
                  Oc(e, a), l = ma(e, a), Ee("invalid", e);
                  break;
                case "option":
                  l = a;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!a.multiple }, l = N({}, a, { value: void 0 }), Ee("invalid", e);
                  break;
                case "textarea":
                  Uc(e, a), l = ya(e, a), Ee("invalid", e);
                  break;
                default:
                  l = a;
              }
              wa(o, l), b = l;
              for (d in b) if (b.hasOwnProperty(d)) {
                var k = b[d];
                d === "style" ? qc(e, k) : d === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && Gc(e, k)) : d === "children" ? typeof k == "string" ? (o !== "textarea" || k !== "") && Pn(e, k) : typeof k == "number" && Pn(e, "" + k) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (c.hasOwnProperty(d) ? k != null && d === "onScroll" && Ee("scroll", e) : k != null && U(e, d, k, h));
              }
              switch (o) {
                case "input":
                  jo(e), $c(e, a, !1);
                  break;
                case "textarea":
                  jo(e), Hc(e);
                  break;
                case "option":
                  a.value != null && e.setAttribute("value", "" + xe(a.value));
                  break;
                case "select":
                  e.multiple = !!a.multiple, d = a.value, d != null ? Hr(e, !!a.multiple, d, !1) : a.defaultValue != null && Hr(
                    e,
                    !!a.multiple,
                    a.defaultValue,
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
                  a = !!a.autoFocus;
                  break e;
                case "img":
                  a = !0;
                  break e;
                default:
                  a = !1;
              }
            }
            a && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Qe(t), null;
      case 6:
        if (e && t.stateNode != null) ap(e, t, e.memoizedProps, a);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(i(166));
          if (o = Rr(to.current), Rr(It.current), ai(t)) {
            if (a = t.stateNode, o = t.memoizedProps, a[Vt] = t, (d = a.nodeValue !== o) && (e = ht, e !== null)) switch (e.tag) {
              case 3:
                Zo(a.nodeValue, o, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Zo(a.nodeValue, o, (e.mode & 1) !== 0);
            }
            d && (t.flags |= 4);
          } else a = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(a), a[Vt] = t, t.stateNode = a;
        }
        return Qe(t), null;
      case 13:
        if (Pe(ze), a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Me && mt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) cu(), sn(), t.flags |= 98560, d = !1;
          else if (d = ai(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(i(318));
              if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(i(317));
              d[Vt] = t;
            } else sn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), d = !1;
          } else Et !== null && (Qs(Et), Et = null), d = !0;
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = o, t) : (a = a !== null, a !== (e !== null && e.memoizedState !== null) && a && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ze.current & 1) !== 0 ? Oe === 0 && (Oe = 3) : el())), t.updateQueue !== null && (t.flags |= 4), Qe(t), null);
      case 4:
        return un(), Os(e, t), e === null && Yn(t.stateNode.containerInfo), Qe(t), null;
      case 10:
        return hs(t.type._context), Qe(t), null;
      case 17:
        return at(t.type) && ti(), Qe(t), null;
      case 19:
        if (Pe(ze), d = t.memoizedState, d === null) return Qe(t), null;
        if (a = (t.flags & 128) !== 0, h = d.rendering, h === null) if (a) ao(d, !1);
        else {
          if (Oe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = pi(e), h !== null) {
              for (t.flags |= 128, ao(d, !1), a = h.updateQueue, a !== null && (t.updateQueue = a, t.flags |= 4), t.subtreeFlags = 0, a = o, o = t.child; o !== null; ) d = o, e = a, d.flags &= 14680066, h = d.alternate, h === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = h.childLanes, d.lanes = h.lanes, d.child = h.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = h.memoizedProps, d.memoizedState = h.memoizedState, d.updateQueue = h.updateQueue, d.type = h.type, e = h.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), o = o.sibling;
              return Ce(ze, ze.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          d.tail !== null && Ne() > mn && (t.flags |= 128, a = !0, ao(d, !1), t.lanes = 4194304);
        }
        else {
          if (!a) if (e = pi(h), e !== null) {
            if (t.flags |= 128, a = !0, o = e.updateQueue, o !== null && (t.updateQueue = o, t.flags |= 4), ao(d, !0), d.tail === null && d.tailMode === "hidden" && !h.alternate && !Me) return Qe(t), null;
          } else 2 * Ne() - d.renderingStartTime > mn && o !== 1073741824 && (t.flags |= 128, a = !0, ao(d, !1), t.lanes = 4194304);
          d.isBackwards ? (h.sibling = t.child, t.child = h) : (o = d.last, o !== null ? o.sibling = h : t.child = h, d.last = h);
        }
        return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = Ne(), t.sibling = null, o = ze.current, Ce(ze, a ? o & 1 | 2 : o & 1), t) : (Qe(t), null);
      case 22:
      case 23:
        return Js(), a = t.memoizedState !== null, e !== null && e.memoizedState !== null !== a && (t.flags |= 8192), a && (t.mode & 1) !== 0 ? (gt & 1073741824) !== 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(i(156, t.tag));
  }
  function Lv(e, t) {
    switch (ls(t), t.tag) {
      case 1:
        return at(t.type) && ti(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return un(), Pe(it), Pe(qe), bs(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return xs(t), null;
      case 13:
        if (Pe(ze), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(i(340));
          sn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Pe(ze), null;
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
  var bi = !1, Ze = !1, Nv = typeof WeakSet == "function" ? WeakSet : Set, q = null;
  function fn(e, t) {
    var o = e.ref;
    if (o !== null) if (typeof o == "function") try {
      o(null);
    } catch (a) {
      Le(e, t, a);
    }
    else o.current = null;
  }
  function Bs(e, t, o) {
    try {
      o();
    } catch (a) {
      Le(e, t, a);
    }
  }
  var sp = !1;
  function Dv(e, t) {
    if (Ja = Bo, e = Fd(), Ha(e)) {
      if ("selectionStart" in e) var o = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        o = (o = e.ownerDocument) && o.defaultView || window;
        var a = o.getSelection && o.getSelection();
        if (a && a.rangeCount !== 0) {
          o = a.anchorNode;
          var l = a.anchorOffset, d = a.focusNode;
          a = a.focusOffset;
          try {
            o.nodeType, d.nodeType;
          } catch {
            o = null;
            break e;
          }
          var h = 0, b = -1, k = -1, j = 0, F = 0, O = e, I = null;
          t: for (; ; ) {
            for (var Y; O !== o || l !== 0 && O.nodeType !== 3 || (b = h + l), O !== d || a !== 0 && O.nodeType !== 3 || (k = h + a), O.nodeType === 3 && (h += O.nodeValue.length), (Y = O.firstChild) !== null; )
              I = O, O = Y;
            for (; ; ) {
              if (O === e) break t;
              if (I === o && ++j === l && (b = h), I === d && ++F === a && (k = h), (Y = O.nextSibling) !== null) break;
              O = I, I = O.parentNode;
            }
            O = Y;
          }
          o = b === -1 || k === -1 ? null : { start: b, end: k };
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
            throw Error(i(163));
        }
      } catch (H) {
        Le(t, t.return, H);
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
    var a = t.updateQueue;
    if (a = a !== null ? a.lastEffect : null, a !== null) {
      var l = a = a.next;
      do {
        if ((l.tag & e) === e) {
          var d = l.destroy;
          l.destroy = void 0, d !== void 0 && Bs(t, o, d);
        }
        l = l.next;
      } while (l !== a);
    }
  }
  function ki(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var o = t = t.next;
      do {
        if ((o.tag & e) === e) {
          var a = o.create;
          o.destroy = a();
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
    t !== null && (e.alternate = null, lp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Vt], delete t[Xn], delete t[os], delete t[yv], delete t[xv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function cp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function dp(e) {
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
  function Us(e, t, o) {
    var a = e.tag;
    if (a === 5 || a === 6) e = e.stateNode, t ? o.nodeType === 8 ? o.parentNode.insertBefore(e, t) : o.insertBefore(e, t) : (o.nodeType === 8 ? (t = o.parentNode, t.insertBefore(e, o)) : (t = o, t.appendChild(e)), o = o._reactRootContainer, o != null || t.onclick !== null || (t.onclick = Jo));
    else if (a !== 4 && (e = e.child, e !== null)) for (Us(e, t, o), e = e.sibling; e !== null; ) Us(e, t, o), e = e.sibling;
  }
  function Ws(e, t, o) {
    var a = e.tag;
    if (a === 5 || a === 6) e = e.stateNode, t ? o.insertBefore(e, t) : o.appendChild(e);
    else if (a !== 4 && (e = e.child, e !== null)) for (Ws(e, t, o), e = e.sibling; e !== null; ) Ws(e, t, o), e = e.sibling;
  }
  var He = null, jt = !1;
  function fr(e, t, o) {
    for (o = o.child; o !== null; ) up(e, t, o), o = o.sibling;
  }
  function up(e, t, o) {
    if (Dt && typeof Dt.onCommitFiberUnmount == "function") try {
      Dt.onCommitFiberUnmount(No, o);
    } catch {
    }
    switch (o.tag) {
      case 5:
        Ze || fn(o, t);
      case 6:
        var a = He, l = jt;
        He = null, fr(e, t, o), He = a, jt = l, He !== null && (jt ? (e = He, o = o.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(o) : e.removeChild(o)) : He.removeChild(o.stateNode));
        break;
      case 18:
        He !== null && (jt ? (e = He, o = o.stateNode, e.nodeType === 8 ? ns(e.parentNode, o) : e.nodeType === 1 && ns(e, o), Fn(e)) : ns(He, o.stateNode));
        break;
      case 4:
        a = He, l = jt, He = o.stateNode.containerInfo, jt = !0, fr(e, t, o), He = a, jt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (a = o.updateQueue, a !== null && (a = a.lastEffect, a !== null))) {
          l = a = a.next;
          do {
            var d = l, h = d.destroy;
            d = d.tag, h !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && Bs(o, t, h), l = l.next;
          } while (l !== a);
        }
        fr(e, t, o);
        break;
      case 1:
        if (!Ze && (fn(o, t), a = o.stateNode, typeof a.componentWillUnmount == "function")) try {
          a.props = o.memoizedProps, a.state = o.memoizedState, a.componentWillUnmount();
        } catch (b) {
          Le(o, t, b);
        }
        fr(e, t, o);
        break;
      case 21:
        fr(e, t, o);
        break;
      case 22:
        o.mode & 1 ? (Ze = (a = Ze) || o.memoizedState !== null, fr(e, t, o), Ze = a) : fr(e, t, o);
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
      o === null && (o = e.stateNode = new Nv()), t.forEach(function(a) {
        var l = Hv.bind(null, e, a);
        o.has(a) || (o.add(a), a.then(l, l));
      });
    }
  }
  function Mt(e, t) {
    var o = t.deletions;
    if (o !== null) for (var a = 0; a < o.length; a++) {
      var l = o[a];
      try {
        var d = e, h = t, b = h;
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
        if (He === null) throw Error(i(160));
        up(d, h, l), He = null, jt = !1;
        var k = l.alternate;
        k !== null && (k.return = null), l.return = null;
      } catch (j) {
        Le(l, t, j);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) fp(t, e), t = t.sibling;
  }
  function fp(e, t) {
    var o = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Mt(t, e), Ot(e), a & 4) {
          try {
            so(3, e, e.return), ki(3, e);
          } catch (ee) {
            Le(e, e.return, ee);
          }
          try {
            so(5, e, e.return);
          } catch (ee) {
            Le(e, e.return, ee);
          }
        }
        break;
      case 1:
        Mt(t, e), Ot(e), a & 512 && o !== null && fn(o, o.return);
        break;
      case 5:
        if (Mt(t, e), Ot(e), a & 512 && o !== null && fn(o, o.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Pn(l, "");
          } catch (ee) {
            Le(e, e.return, ee);
          }
        }
        if (a & 4 && (l = e.stateNode, l != null)) {
          var d = e.memoizedProps, h = o !== null ? o.memoizedProps : d, b = e.type, k = e.updateQueue;
          if (e.updateQueue = null, k !== null) try {
            b === "input" && d.type === "radio" && d.name != null && Bc(l, d), ba(b, h);
            var j = ba(b, d);
            for (h = 0; h < k.length; h += 2) {
              var F = k[h], O = k[h + 1];
              F === "style" ? qc(l, O) : F === "dangerouslySetInnerHTML" ? Gc(l, O) : F === "children" ? Pn(l, O) : U(l, F, O, j);
            }
            switch (b) {
              case "input":
                ga(l, d);
                break;
              case "textarea":
                Wc(l, d);
                break;
              case "select":
                var I = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!d.multiple;
                var Y = d.value;
                Y != null ? Hr(l, !!d.multiple, Y, !1) : I !== !!d.multiple && (d.defaultValue != null ? Hr(
                  l,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : Hr(l, !!d.multiple, d.multiple ? [] : "", !1));
            }
            l[Xn] = d;
          } catch (ee) {
            Le(e, e.return, ee);
          }
        }
        break;
      case 6:
        if (Mt(t, e), Ot(e), a & 4) {
          if (e.stateNode === null) throw Error(i(162));
          l = e.stateNode, d = e.memoizedProps;
          try {
            l.nodeValue = d;
          } catch (ee) {
            Le(e, e.return, ee);
          }
        }
        break;
      case 3:
        if (Mt(t, e), Ot(e), a & 4 && o !== null && o.memoizedState.isDehydrated) try {
          Fn(t.containerInfo);
        } catch (ee) {
          Le(e, e.return, ee);
        }
        break;
      case 4:
        Mt(t, e), Ot(e);
        break;
      case 13:
        Mt(t, e), Ot(e), l = e.child, l.flags & 8192 && (d = l.memoizedState !== null, l.stateNode.isHidden = d, !d || l.alternate !== null && l.alternate.memoizedState !== null || (Gs = Ne())), a & 4 && pp(e);
        break;
      case 22:
        if (F = o !== null && o.memoizedState !== null, e.mode & 1 ? (Ze = (j = Ze) || F, Mt(t, e), Ze = j) : Mt(t, e), Ot(e), a & 8192) {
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
                    a = I, o = I.return;
                    try {
                      t = a, Q.props = t.memoizedProps, Q.state = t.memoizedState, Q.componentWillUnmount();
                    } catch (ee) {
                      Le(a, o, ee);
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
                  l = O.stateNode, j ? (d = l.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (b = O.stateNode, k = O.memoizedProps.style, h = k != null && k.hasOwnProperty("display") ? k.display : null, b.style.display = Yc("display", h));
                } catch (ee) {
                  Le(e, e.return, ee);
                }
              }
            } else if (O.tag === 6) {
              if (F === null) try {
                O.stateNode.nodeValue = j ? "" : O.memoizedProps;
              } catch (ee) {
                Le(e, e.return, ee);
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
        Mt(t, e), Ot(e), a & 4 && pp(e);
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
            if (cp(o)) {
              var a = o;
              break e;
            }
            o = o.return;
          }
          throw Error(i(160));
        }
        switch (a.tag) {
          case 5:
            var l = a.stateNode;
            a.flags & 32 && (Pn(l, ""), a.flags &= -33);
            var d = dp(e);
            Ws(e, d, l);
            break;
          case 3:
          case 4:
            var h = a.stateNode.containerInfo, b = dp(e);
            Us(e, b, h);
            break;
          default:
            throw Error(i(161));
        }
      } catch (k) {
        Le(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Vv(e, t, o) {
    q = e, hp(e);
  }
  function hp(e, t, o) {
    for (var a = (e.mode & 1) !== 0; q !== null; ) {
      var l = q, d = l.child;
      if (l.tag === 22 && a) {
        var h = l.memoizedState !== null || bi;
        if (!h) {
          var b = l.alternate, k = b !== null && b.memoizedState !== null || Ze;
          b = bi;
          var j = Ze;
          if (bi = h, (Ze = k) && !j) for (q = l; q !== null; ) h = q, k = h.child, h.tag === 22 && h.memoizedState !== null ? vp(l) : k !== null ? (k.return = h, q = k) : vp(l);
          for (; d !== null; ) q = d, hp(d), d = d.sibling;
          q = l, bi = b, Ze = j;
        }
        mp(e);
      } else (l.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = l, q = d) : mp(e);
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
              Ze || ki(5, t);
              break;
            case 1:
              var a = t.stateNode;
              if (t.flags & 4 && !Ze) if (o === null) a.componentDidMount();
              else {
                var l = t.elementType === t.type ? o.memoizedProps : Pt(t.type, o.memoizedProps);
                a.componentDidUpdate(l, o.memoizedState, a.__reactInternalSnapshotBeforeUpdate);
              }
              var d = t.updateQueue;
              d !== null && gu(t, d, a);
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
                var k = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    k.autoFocus && o.focus();
                    break;
                  case "img":
                    k.src && (o.src = k.src);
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
              throw Error(i(163));
          }
          Ze || t.flags & 512 && $s(t);
        } catch (I) {
          Le(t, t.return, I);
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
              ki(4, t);
            } catch (k) {
              Le(t, o, k);
            }
            break;
          case 1:
            var a = t.stateNode;
            if (typeof a.componentDidMount == "function") {
              var l = t.return;
              try {
                a.componentDidMount();
              } catch (k) {
                Le(t, l, k);
              }
            }
            var d = t.return;
            try {
              $s(t);
            } catch (k) {
              Le(t, d, k);
            }
            break;
          case 5:
            var h = t.return;
            try {
              $s(t);
            } catch (k) {
              Le(t, h, k);
            }
        }
      } catch (k) {
        Le(t, t.return, k);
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
  var Iv = Math.ceil, _i = $.ReactCurrentDispatcher, Hs = $.ReactCurrentOwner, bt = $.ReactCurrentBatchConfig, ge = 0, Ue = null, Ve = null, Ke = 0, gt = 0, hn = lr(0), Oe = 0, lo = null, Lr = 0, Si = 0, Ks = 0, co = null, lt = null, Gs = 0, mn = 1 / 0, Zt = null, Ci = !1, Ys = null, hr = null, Ti = !1, mr = null, Ei = 0, uo = 0, qs = null, Pi = -1, ji = 0;
  function tt() {
    return (ge & 6) !== 0 ? Ne() : Pi !== -1 ? Pi : Pi = Ne();
  }
  function gr(e) {
    return (e.mode & 1) === 0 ? 1 : (ge & 2) !== 0 && Ke !== 0 ? Ke & -Ke : bv.transition !== null ? (ji === 0 && (ji = dd()), ji) : (e = we, e !== 0 || (e = window.event, e = e === void 0 ? 16 : xd(e.type)), e);
  }
  function zt(e, t, o, a) {
    if (50 < uo) throw uo = 0, qs = null, Error(i(185));
    Ln(e, o, a), ((ge & 2) === 0 || e !== Ue) && (e === Ue && ((ge & 2) === 0 && (Si |= o), Oe === 4 && vr(e, Ke)), ct(e, a), o === 1 && ge === 0 && (t.mode & 1) === 0 && (mn = Ne() + 500, ni && dr()));
  }
  function ct(e, t) {
    var o = e.callbackNode;
    bg(e, t);
    var a = Io(e, e === Ue ? Ke : 0);
    if (a === 0) o !== null && sd(o), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = a & -a, e.callbackPriority !== t) {
      if (o != null && sd(o), t === 1) e.tag === 0 ? wv(xp.bind(null, e)) : ou(xp.bind(null, e)), gv(function() {
        (ge & 6) === 0 && dr();
      }), o = null;
      else {
        switch (ud(a)) {
          case 1:
            o = Pa;
            break;
          case 4:
            o = ld;
            break;
          case 16:
            o = Lo;
            break;
          case 536870912:
            o = cd;
            break;
          default:
            o = Lo;
        }
        o = Ep(o, yp.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = o;
    }
  }
  function yp(e, t) {
    if (Pi = -1, ji = 0, (ge & 6) !== 0) throw Error(i(327));
    var o = e.callbackNode;
    if (gn() && e.callbackNode !== o) return null;
    var a = Io(e, e === Ue ? Ke : 0);
    if (a === 0) return null;
    if ((a & 30) !== 0 || (a & e.expiredLanes) !== 0 || t) t = Mi(e, a);
    else {
      t = a;
      var l = ge;
      ge |= 2;
      var d = bp();
      (Ue !== e || Ke !== t) && (Zt = null, mn = Ne() + 500, Dr(e, t));
      do
        try {
          Bv();
          break;
        } catch (b) {
          wp(e, b);
        }
      while (!0);
      fs(), _i.current = d, ge = l, Ve !== null ? t = 0 : (Ue = null, Ke = 0, t = Oe);
    }
    if (t !== 0) {
      if (t === 2 && (l = ja(e), l !== 0 && (a = l, t = Xs(e, l))), t === 1) throw o = lo, Dr(e, 0), vr(e, a), ct(e, Ne()), o;
      if (t === 6) vr(e, a);
      else {
        if (l = e.current.alternate, (a & 30) === 0 && !Fv(l) && (t = Mi(e, a), t === 2 && (d = ja(e), d !== 0 && (a = d, t = Xs(e, d))), t === 1)) throw o = lo, Dr(e, 0), vr(e, a), ct(e, Ne()), o;
        switch (e.finishedWork = l, e.finishedLanes = a, t) {
          case 0:
          case 1:
            throw Error(i(345));
          case 2:
            Vr(e, lt, Zt);
            break;
          case 3:
            if (vr(e, a), (a & 130023424) === a && (t = Gs + 500 - Ne(), 10 < t)) {
              if (Io(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & a) !== a) {
                tt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = rs(Vr.bind(null, e, lt, Zt), t);
              break;
            }
            Vr(e, lt, Zt);
            break;
          case 4:
            if (vr(e, a), (a & 4194240) === a) break;
            for (t = e.eventTimes, l = -1; 0 < a; ) {
              var h = 31 - Ct(a);
              d = 1 << h, h = t[h], h > l && (l = h), a &= ~d;
            }
            if (a = l, a = Ne() - a, a = (120 > a ? 120 : 480 > a ? 480 : 1080 > a ? 1080 : 1920 > a ? 1920 : 3e3 > a ? 3e3 : 4320 > a ? 4320 : 1960 * Iv(a / 1960)) - a, 10 < a) {
              e.timeoutHandle = rs(Vr.bind(null, e, lt, Zt), a);
              break;
            }
            Vr(e, lt, Zt);
            break;
          case 5:
            Vr(e, lt, Zt);
            break;
          default:
            throw Error(i(329));
        }
      }
    }
    return ct(e, Ne()), e.callbackNode === o ? yp.bind(null, e) : null;
  }
  function Xs(e, t) {
    var o = co;
    return e.current.memoizedState.isDehydrated && (Dr(e, t).flags |= 256), e = Mi(e, t), e !== 2 && (t = lt, lt = o, t !== null && Qs(t)), e;
  }
  function Qs(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function Fv(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var o = t.updateQueue;
        if (o !== null && (o = o.stores, o !== null)) for (var a = 0; a < o.length; a++) {
          var l = o[a], d = l.getSnapshot;
          l = l.value;
          try {
            if (!Tt(d(), l)) return !1;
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
    for (t &= ~Ks, t &= ~Si, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var o = 31 - Ct(t), a = 1 << o;
      e[o] = -1, t &= ~a;
    }
  }
  function xp(e) {
    if ((ge & 6) !== 0) throw Error(i(327));
    gn();
    var t = Io(e, 0);
    if ((t & 1) === 0) return ct(e, Ne()), null;
    var o = Mi(e, t);
    if (e.tag !== 0 && o === 2) {
      var a = ja(e);
      a !== 0 && (t = a, o = Xs(e, a));
    }
    if (o === 1) throw o = lo, Dr(e, 0), vr(e, t), ct(e, Ne()), o;
    if (o === 6) throw Error(i(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Vr(e, lt, Zt), ct(e, Ne()), null;
  }
  function Zs(e, t) {
    var o = ge;
    ge |= 1;
    try {
      return e(t);
    } finally {
      ge = o, ge === 0 && (mn = Ne() + 500, ni && dr());
    }
  }
  function Nr(e) {
    mr !== null && mr.tag === 0 && (ge & 6) === 0 && gn();
    var t = ge;
    ge |= 1;
    var o = bt.transition, a = we;
    try {
      if (bt.transition = null, we = 1, e) return e();
    } finally {
      we = a, bt.transition = o, ge = t, (ge & 6) === 0 && dr();
    }
  }
  function Js() {
    gt = hn.current, Pe(hn);
  }
  function Dr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var o = e.timeoutHandle;
    if (o !== -1 && (e.timeoutHandle = -1, mv(o)), Ve !== null) for (o = Ve.return; o !== null; ) {
      var a = o;
      switch (ls(a), a.tag) {
        case 1:
          a = a.type.childContextTypes, a != null && ti();
          break;
        case 3:
          un(), Pe(it), Pe(qe), bs();
          break;
        case 5:
          xs(a);
          break;
        case 4:
          un();
          break;
        case 13:
          Pe(ze);
          break;
        case 19:
          Pe(ze);
          break;
        case 10:
          hs(a.type._context);
          break;
        case 22:
        case 23:
          Js();
      }
      o = o.return;
    }
    if (Ue = e, Ve = e = yr(e.current, null), Ke = gt = t, Oe = 0, lo = null, Ks = Si = Lr = 0, lt = co = null, zr !== null) {
      for (t = 0; t < zr.length; t++) if (o = zr[t], a = o.interleaved, a !== null) {
        o.interleaved = null;
        var l = a.next, d = o.pending;
        if (d !== null) {
          var h = d.next;
          d.next = l, a.next = h;
        }
        o.pending = a;
      }
      zr = null;
    }
    return e;
  }
  function wp(e, t) {
    do {
      var o = Ve;
      try {
        if (fs(), fi.current = vi, hi) {
          for (var a = Re.memoizedState; a !== null; ) {
            var l = a.queue;
            l !== null && (l.pending = null), a = a.next;
          }
          hi = !1;
        }
        if (Ar = 0, $e = Fe = Re = null, ro = !1, no = 0, Hs.current = null, o === null || o.return === null) {
          Oe = 1, lo = t, Ve = null;
          break;
        }
        e: {
          var d = e, h = o.return, b = o, k = t;
          if (t = Ke, b.flags |= 32768, k !== null && typeof k == "object" && typeof k.then == "function") {
            var j = k, F = b, O = F.tag;
            if ((F.mode & 1) === 0 && (O === 0 || O === 11 || O === 15)) {
              var I = F.alternate;
              I ? (F.updateQueue = I.updateQueue, F.memoizedState = I.memoizedState, F.lanes = I.lanes) : (F.updateQueue = null, F.memoizedState = null);
            }
            var Y = Hu(h);
            if (Y !== null) {
              Y.flags &= -257, Ku(Y, h, b, d, t), Y.mode & 1 && Wu(d, j, t), t = Y, k = j;
              var Q = t.updateQueue;
              if (Q === null) {
                var ee = /* @__PURE__ */ new Set();
                ee.add(k), t.updateQueue = ee;
              } else Q.add(k);
              break e;
            } else {
              if ((t & 1) === 0) {
                Wu(d, j, t), el();
                break e;
              }
              k = Error(i(426));
            }
          } else if (Me && b.mode & 1) {
            var De = Hu(h);
            if (De !== null) {
              (De.flags & 65536) === 0 && (De.flags |= 256), Ku(De, h, b, d, t), us(pn(k, b));
              break e;
            }
          }
          d = k = pn(k, b), Oe !== 4 && (Oe = 2), co === null ? co = [d] : co.push(d), d = h;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, t &= -t, d.lanes |= t;
                var T = $u(d, k, t);
                mu(d, T);
                break e;
              case 1:
                b = k;
                var S = d.type, E = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof S.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (hr === null || !hr.has(E)))) {
                  d.flags |= 65536, t &= -t, d.lanes |= t;
                  var H = Uu(d, b, t);
                  mu(d, H);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        _p(o);
      } catch (te) {
        t = te, Ve === o && o !== null && (Ve = o = o.return);
        continue;
      }
      break;
    } while (!0);
  }
  function bp() {
    var e = _i.current;
    return _i.current = vi, e === null ? vi : e;
  }
  function el() {
    (Oe === 0 || Oe === 3 || Oe === 2) && (Oe = 4), Ue === null || (Lr & 268435455) === 0 && (Si & 268435455) === 0 || vr(Ue, Ke);
  }
  function Mi(e, t) {
    var o = ge;
    ge |= 2;
    var a = bp();
    (Ue !== e || Ke !== t) && (Zt = null, Dr(e, t));
    do
      try {
        Ov();
        break;
      } catch (l) {
        wp(e, l);
      }
    while (!0);
    if (fs(), ge = o, _i.current = a, Ve !== null) throw Error(i(261));
    return Ue = null, Ke = 0, Oe;
  }
  function Ov() {
    for (; Ve !== null; ) kp(Ve);
  }
  function Bv() {
    for (; Ve !== null && !pg(); ) kp(Ve);
  }
  function kp(e) {
    var t = Tp(e.alternate, e, gt);
    e.memoizedProps = e.pendingProps, t === null ? _p(e) : Ve = t, Hs.current = null;
  }
  function _p(e) {
    var t = e;
    do {
      var o = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (o = Av(o, t, gt), o !== null) {
          Ve = o;
          return;
        }
      } else {
        if (o = Lv(o, t), o !== null) {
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
    var a = we, l = bt.transition;
    try {
      bt.transition = null, we = 1, $v(e, t, o, a);
    } finally {
      bt.transition = l, we = a;
    }
    return null;
  }
  function $v(e, t, o, a) {
    do
      gn();
    while (mr !== null);
    if ((ge & 6) !== 0) throw Error(i(327));
    o = e.finishedWork;
    var l = e.finishedLanes;
    if (o === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, o === e.current) throw Error(i(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = o.lanes | o.childLanes;
    if (kg(e, d), e === Ue && (Ve = Ue = null, Ke = 0), (o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0 || Ti || (Ti = !0, Ep(Lo, function() {
      return gn(), null;
    })), d = (o.flags & 15990) !== 0, (o.subtreeFlags & 15990) !== 0 || d) {
      d = bt.transition, bt.transition = null;
      var h = we;
      we = 1;
      var b = ge;
      ge |= 4, Hs.current = null, Dv(e, o), fp(o, e), lv(es), Bo = !!Ja, es = Ja = null, e.current = o, Vv(o), fg(), ge = b, we = h, bt.transition = d;
    } else e.current = o;
    if (Ti && (Ti = !1, mr = e, Ei = l), d = e.pendingLanes, d === 0 && (hr = null), gg(o.stateNode), ct(e, Ne()), t !== null) for (a = e.onRecoverableError, o = 0; o < t.length; o++) l = t[o], a(l.value, { componentStack: l.stack, digest: l.digest });
    if (Ci) throw Ci = !1, e = Ys, Ys = null, e;
    return (Ei & 1) !== 0 && e.tag !== 0 && gn(), d = e.pendingLanes, (d & 1) !== 0 ? e === qs ? uo++ : (uo = 0, qs = e) : uo = 0, dr(), null;
  }
  function gn() {
    if (mr !== null) {
      var e = ud(Ei), t = bt.transition, o = we;
      try {
        if (bt.transition = null, we = 16 > e ? 16 : e, mr === null) var a = !1;
        else {
          if (e = mr, mr = null, Ei = 0, (ge & 6) !== 0) throw Error(i(331));
          var l = ge;
          for (ge |= 4, q = e.current; q !== null; ) {
            var d = q, h = d.child;
            if ((q.flags & 16) !== 0) {
              var b = d.deletions;
              if (b !== null) {
                for (var k = 0; k < b.length; k++) {
                  var j = b[k];
                  for (q = j; q !== null; ) {
                    var F = q;
                    switch (F.tag) {
                      case 0:
                      case 11:
                      case 15:
                        so(8, F, d);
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
                var Q = d.alternate;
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
                q = d;
              }
            }
            if ((d.subtreeFlags & 2064) !== 0 && h !== null) h.return = d, q = h;
            else e: for (; q !== null; ) {
              if (d = q, (d.flags & 2048) !== 0) switch (d.tag) {
                case 0:
                case 11:
                case 15:
                  so(9, d, d.return);
              }
              var T = d.sibling;
              if (T !== null) {
                T.return = d.return, q = T;
                break e;
              }
              q = d.return;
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
                    ki(9, b);
                }
              } catch (te) {
                Le(b, b.return, te);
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
          if (ge = l, dr(), Dt && typeof Dt.onPostCommitFiberRoot == "function") try {
            Dt.onPostCommitFiberRoot(No, e);
          } catch {
          }
          a = !0;
        }
        return a;
      } finally {
        we = o, bt.transition = t;
      }
    }
    return !1;
  }
  function Sp(e, t, o) {
    t = pn(o, t), t = $u(e, t, 1), e = pr(e, t, 1), t = tt(), e !== null && (Ln(e, 1, t), ct(e, t));
  }
  function Le(e, t, o) {
    if (e.tag === 3) Sp(e, e, o);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Sp(t, e, o);
        break;
      } else if (t.tag === 1) {
        var a = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (hr === null || !hr.has(a))) {
          e = pn(o, e), e = Uu(t, e, 1), t = pr(t, e, 1), e = tt(), t !== null && (Ln(t, 1, e), ct(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Uv(e, t, o) {
    var a = e.pingCache;
    a !== null && a.delete(t), t = tt(), e.pingedLanes |= e.suspendedLanes & o, Ue === e && (Ke & o) === o && (Oe === 4 || Oe === 3 && (Ke & 130023424) === Ke && 500 > Ne() - Gs ? Dr(e, 0) : Ks |= o), ct(e, t);
  }
  function Cp(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Vo, Vo <<= 1, (Vo & 130023424) === 0 && (Vo = 4194304)));
    var o = tt();
    e = qt(e, t), e !== null && (Ln(e, t, o), ct(e, o));
  }
  function Wv(e) {
    var t = e.memoizedState, o = 0;
    t !== null && (o = t.retryLane), Cp(e, o);
  }
  function Hv(e, t) {
    var o = 0;
    switch (e.tag) {
      case 13:
        var a = e.stateNode, l = e.memoizedState;
        l !== null && (o = l.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      default:
        throw Error(i(314));
    }
    a !== null && a.delete(t), Cp(e, o);
  }
  var Tp;
  Tp = function(e, t, o) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || it.current) st = !0;
    else {
      if ((e.lanes & o) === 0 && (t.flags & 128) === 0) return st = !1, Rv(e, t, o);
      st = (e.flags & 131072) !== 0;
    }
    else st = !1, Me && (t.flags & 1048576) !== 0 && iu(t, ii, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var a = t.type;
        wi(e, t), e = t.pendingProps;
        var l = nn(t, qe.current);
        dn(t, o), l = Ss(null, t, a, e, l, o);
        var d = Cs();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, at(a) ? (d = !0, ri(t)) : d = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, vs(t), l.updater = yi, t.stateNode = l, l._reactInternals = t, zs(t, a, e, o), t = Ns(null, t, a, !0, d, o)) : (t.tag = 0, Me && d && ss(t), et(null, t, l, o), t = t.child), t;
      case 16:
        a = t.elementType;
        e: {
          switch (wi(e, t), e = t.pendingProps, l = a._init, a = l(a._payload), t.type = a, l = t.tag = Gv(a), e = Pt(a, e), l) {
            case 0:
              t = Ls(null, t, a, e, o);
              break e;
            case 1:
              t = Zu(null, t, a, e, o);
              break e;
            case 11:
              t = Gu(null, t, a, e, o);
              break e;
            case 14:
              t = Yu(null, t, a, Pt(a.type, e), o);
              break e;
          }
          throw Error(i(
            306,
            a,
            ""
          ));
        }
        return t;
      case 0:
        return a = t.type, l = t.pendingProps, l = t.elementType === a ? l : Pt(a, l), Ls(e, t, a, l, o);
      case 1:
        return a = t.type, l = t.pendingProps, l = t.elementType === a ? l : Pt(a, l), Zu(e, t, a, l, o);
      case 3:
        e: {
          if (Ju(t), e === null) throw Error(i(387));
          a = t.pendingProps, d = t.memoizedState, l = d.element, hu(e, t), ui(t, a, null, o);
          var h = t.memoizedState;
          if (a = h.element, d.isDehydrated) if (d = { element: a, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
            l = pn(Error(i(423)), t), t = ep(e, t, a, o, l);
            break e;
          } else if (a !== l) {
            l = pn(Error(i(424)), t), t = ep(e, t, a, o, l);
            break e;
          } else for (mt = sr(t.stateNode.containerInfo.firstChild), ht = t, Me = !0, Et = null, o = pu(t, null, a, o), t.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (sn(), a === l) {
              t = Qt(e, t, o);
              break e;
            }
            et(e, t, a, o);
          }
          t = t.child;
        }
        return t;
      case 5:
        return vu(t), e === null && ds(t), a = t.type, l = t.pendingProps, d = e !== null ? e.memoizedProps : null, h = l.children, ts(a, l) ? h = null : d !== null && ts(a, d) && (t.flags |= 32), Qu(e, t), et(e, t, h, o), t.child;
      case 6:
        return e === null && ds(t), null;
      case 13:
        return tp(e, t, o);
      case 4:
        return ys(t, t.stateNode.containerInfo), a = t.pendingProps, e === null ? t.child = ln(t, null, a, o) : et(e, t, a, o), t.child;
      case 11:
        return a = t.type, l = t.pendingProps, l = t.elementType === a ? l : Pt(a, l), Gu(e, t, a, l, o);
      case 7:
        return et(e, t, t.pendingProps, o), t.child;
      case 8:
        return et(e, t, t.pendingProps.children, o), t.child;
      case 12:
        return et(e, t, t.pendingProps.children, o), t.child;
      case 10:
        e: {
          if (a = t.type._context, l = t.pendingProps, d = t.memoizedProps, h = l.value, Ce(li, a._currentValue), a._currentValue = h, d !== null) if (Tt(d.value, h)) {
            if (d.children === l.children && !it.current) {
              t = Qt(e, t, o);
              break e;
            }
          } else for (d = t.child, d !== null && (d.return = t); d !== null; ) {
            var b = d.dependencies;
            if (b !== null) {
              h = d.child;
              for (var k = b.firstContext; k !== null; ) {
                if (k.context === a) {
                  if (d.tag === 1) {
                    k = Xt(-1, o & -o), k.tag = 2;
                    var j = d.updateQueue;
                    if (j !== null) {
                      j = j.shared;
                      var F = j.pending;
                      F === null ? k.next = k : (k.next = F.next, F.next = k), j.pending = k;
                    }
                  }
                  d.lanes |= o, k = d.alternate, k !== null && (k.lanes |= o), ms(
                    d.return,
                    o,
                    t
                  ), b.lanes |= o;
                  break;
                }
                k = k.next;
              }
            } else if (d.tag === 10) h = d.type === t.type ? null : d.child;
            else if (d.tag === 18) {
              if (h = d.return, h === null) throw Error(i(341));
              h.lanes |= o, b = h.alternate, b !== null && (b.lanes |= o), ms(h, o, t), h = d.sibling;
            } else h = d.child;
            if (h !== null) h.return = d;
            else for (h = d; h !== null; ) {
              if (h === t) {
                h = null;
                break;
              }
              if (d = h.sibling, d !== null) {
                d.return = h.return, h = d;
                break;
              }
              h = h.return;
            }
            d = h;
          }
          et(e, t, l.children, o), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, a = t.pendingProps.children, dn(t, o), l = xt(l), a = a(l), t.flags |= 1, et(e, t, a, o), t.child;
      case 14:
        return a = t.type, l = Pt(a, t.pendingProps), l = Pt(a.type, l), Yu(e, t, a, l, o);
      case 15:
        return qu(e, t, t.type, t.pendingProps, o);
      case 17:
        return a = t.type, l = t.pendingProps, l = t.elementType === a ? l : Pt(a, l), wi(e, t), t.tag = 1, at(a) ? (e = !0, ri(t)) : e = !1, dn(t, o), Ou(t, a, l), zs(t, a, l, o), Ns(null, t, a, !0, e, o);
      case 19:
        return np(e, t, o);
      case 22:
        return Xu(e, t, o);
    }
    throw Error(i(156, t.tag));
  };
  function Ep(e, t) {
    return ad(e, t);
  }
  function Kv(e, t, o, a) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function kt(e, t, o, a) {
    return new Kv(e, t, o, a);
  }
  function tl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Gv(e) {
    if (typeof e == "function") return tl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === se) return 11;
      if (e === de) return 14;
    }
    return 2;
  }
  function yr(e, t) {
    var o = e.alternate;
    return o === null ? (o = kt(e.tag, t, e.key, e.mode), o.elementType = e.elementType, o.type = e.type, o.stateNode = e.stateNode, o.alternate = e, e.alternate = o) : (o.pendingProps = t, o.type = e.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = e.flags & 14680064, o.childLanes = e.childLanes, o.lanes = e.lanes, o.child = e.child, o.memoizedProps = e.memoizedProps, o.memoizedState = e.memoizedState, o.updateQueue = e.updateQueue, t = e.dependencies, o.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, o.sibling = e.sibling, o.index = e.index, o.ref = e.ref, o;
  }
  function zi(e, t, o, a, l, d) {
    var h = 2;
    if (a = e, typeof e == "function") tl(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case J:
        return Ir(o.children, l, d, t);
      case V:
        h = 8, l |= 8;
        break;
      case G:
        return e = kt(12, o, t, l | 2), e.elementType = G, e.lanes = d, e;
      case pe:
        return e = kt(13, o, t, l), e.elementType = pe, e.lanes = d, e;
      case ie:
        return e = kt(19, o, t, l), e.elementType = ie, e.lanes = d, e;
      case Te:
        return Ri(o, l, d, t);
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
          case de:
            h = 14;
            break e;
          case ye:
            h = 16, a = null;
            break e;
        }
        throw Error(i(130, e == null ? e : typeof e, ""));
    }
    return t = kt(h, o, t, l), t.elementType = e, t.type = a, t.lanes = d, t;
  }
  function Ir(e, t, o, a) {
    return e = kt(7, e, a, t), e.lanes = o, e;
  }
  function Ri(e, t, o, a) {
    return e = kt(22, e, a, t), e.elementType = Te, e.lanes = o, e.stateNode = { isHidden: !1 }, e;
  }
  function rl(e, t, o) {
    return e = kt(6, e, null, t), e.lanes = o, e;
  }
  function nl(e, t, o) {
    return t = kt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = o, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Yv(e, t, o, a, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ma(0), this.expirationTimes = Ma(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ma(0), this.identifierPrefix = a, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ol(e, t, o, a, l, d, h, b, k) {
    return e = new Yv(e, t, o, b, k), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = kt(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = { element: a, isDehydrated: o, cache: null, transitions: null, pendingSuspenseBoundaries: null }, vs(d), e;
  }
  function qv(e, t, o) {
    var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: oe, key: a == null ? null : "" + a, children: e, containerInfo: t, implementation: o };
  }
  function Pp(e) {
    if (!e) return cr;
    e = e._reactInternals;
    e: {
      if (Tr(e) !== e || e.tag !== 1) throw Error(i(170));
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
      throw Error(i(171));
    }
    if (e.tag === 1) {
      var o = e.type;
      if (at(o)) return ru(e, o, t);
    }
    return t;
  }
  function jp(e, t, o, a, l, d, h, b, k) {
    return e = ol(o, a, !0, e, l, d, h, b, k), e.context = Pp(null), o = e.current, a = tt(), l = gr(o), d = Xt(a, l), d.callback = t ?? null, pr(o, d, l), e.current.lanes = l, Ln(e, l, a), ct(e, a), e;
  }
  function Ai(e, t, o, a) {
    var l = t.current, d = tt(), h = gr(l);
    return o = Pp(o), t.context === null ? t.context = o : t.pendingContext = o, t = Xt(d, h), t.payload = { element: e }, a = a === void 0 ? null : a, a !== null && (t.callback = a), e = pr(l, t, h), e !== null && (zt(e, l, h, d), di(e, l, h)), h;
  }
  function Li(e) {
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
  function il(e, t) {
    Mp(e, t), (e = e.alternate) && Mp(e, t);
  }
  function Xv() {
    return null;
  }
  var zp = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function al(e) {
    this._internalRoot = e;
  }
  Ni.prototype.render = al.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(i(409));
    Ai(e, t, null, null);
  }, Ni.prototype.unmount = al.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nr(function() {
        Ai(null, e, null, null);
      }), t[Ht] = null;
    }
  };
  function Ni(e) {
    this._internalRoot = e;
  }
  Ni.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = hd();
      e = { blockedOn: null, target: e, priority: t };
      for (var o = 0; o < or.length && t !== 0 && t < or[o].priority; o++) ;
      or.splice(o, 0, e), o === 0 && vd(e);
    }
  };
  function sl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Di(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Rp() {
  }
  function Qv(e, t, o, a, l) {
    if (l) {
      if (typeof a == "function") {
        var d = a;
        a = function() {
          var j = Li(h);
          d.call(j);
        };
      }
      var h = jp(t, a, e, 0, null, !1, !1, "", Rp);
      return e._reactRootContainer = h, e[Ht] = h.current, Yn(e.nodeType === 8 ? e.parentNode : e), Nr(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof a == "function") {
      var b = a;
      a = function() {
        var j = Li(k);
        b.call(j);
      };
    }
    var k = ol(e, 0, !1, null, null, !1, !1, "", Rp);
    return e._reactRootContainer = k, e[Ht] = k.current, Yn(e.nodeType === 8 ? e.parentNode : e), Nr(function() {
      Ai(t, k, o, a);
    }), k;
  }
  function Vi(e, t, o, a, l) {
    var d = o._reactRootContainer;
    if (d) {
      var h = d;
      if (typeof l == "function") {
        var b = l;
        l = function() {
          var k = Li(h);
          b.call(k);
        };
      }
      Ai(t, h, e, l);
    } else h = Qv(o, t, e, l, a);
    return Li(h);
  }
  pd = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var o = An(t.pendingLanes);
          o !== 0 && (za(t, o | 1), ct(t, Ne()), (ge & 6) === 0 && (mn = Ne() + 500, dr()));
        }
        break;
      case 13:
        Nr(function() {
          var a = qt(e, 1);
          if (a !== null) {
            var l = tt();
            zt(a, e, 1, l);
          }
        }), il(e, 1);
    }
  }, Ra = function(e) {
    if (e.tag === 13) {
      var t = qt(e, 134217728);
      if (t !== null) {
        var o = tt();
        zt(t, e, 134217728, o);
      }
      il(e, 134217728);
    }
  }, fd = function(e) {
    if (e.tag === 13) {
      var t = gr(e), o = qt(e, t);
      if (o !== null) {
        var a = tt();
        zt(o, e, t, a);
      }
      il(e, t);
    }
  }, hd = function() {
    return we;
  }, md = function(e, t) {
    var o = we;
    try {
      return we = e, t();
    } finally {
      we = o;
    }
  }, Sa = function(e, t, o) {
    switch (t) {
      case "input":
        if (ga(e, o), t = o.name, o.type === "radio" && t != null) {
          for (o = e; o.parentNode; ) o = o.parentNode;
          for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < o.length; t++) {
            var a = o[t];
            if (a !== e && a.form === e.form) {
              var l = ei(a);
              if (!l) throw Error(i(90));
              Fc(a), ga(a, l);
            }
          }
        }
        break;
      case "textarea":
        Wc(e, o);
        break;
      case "select":
        t = o.value, t != null && Hr(e, !!o.multiple, t, !1);
    }
  }, Jc = Zs, ed = Nr;
  var Zv = { usingClientEntryPoint: !1, Events: [Qn, tn, ei, Qc, Zc, Zs] }, po = { findFiberByHostInstance: Er, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Jv = { bundleType: po.bundleType, version: po.version, rendererPackageName: po.rendererPackageName, rendererConfig: po.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: $.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = od(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: po.findFiberByHostInstance || Xv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ii = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ii.isDisabled && Ii.supportsFiber) try {
      No = Ii.inject(Jv), Dt = Ii;
    } catch {
    }
  }
  return dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Zv, dt.createPortal = function(e, t) {
    var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!sl(t)) throw Error(i(200));
    return qv(e, t, null, o);
  }, dt.createRoot = function(e, t) {
    if (!sl(e)) throw Error(i(299));
    var o = !1, a = "", l = zp;
    return t != null && (t.unstable_strictMode === !0 && (o = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ol(e, 1, !1, null, null, o, !1, a, l), e[Ht] = t.current, Yn(e.nodeType === 8 ? e.parentNode : e), new al(t);
  }, dt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
    return e = od(t), e = e === null ? null : e.stateNode, e;
  }, dt.flushSync = function(e) {
    return Nr(e);
  }, dt.hydrate = function(e, t, o) {
    if (!Di(t)) throw Error(i(200));
    return Vi(null, e, t, !0, o);
  }, dt.hydrateRoot = function(e, t, o) {
    if (!sl(e)) throw Error(i(405));
    var a = o != null && o.hydratedSources || null, l = !1, d = "", h = zp;
    if (o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (h = o.onRecoverableError)), t = jp(t, null, e, 1, o ?? null, l, !1, d, h), e[Ht] = t.current, Yn(e), a) for (e = 0; e < a.length; e++) o = a[e], l = o._getVersion, l = l(o._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [o, l] : t.mutableSourceEagerHydrationData.push(
      o,
      l
    );
    return new Ni(t);
  }, dt.render = function(e, t, o) {
    if (!Di(t)) throw Error(i(200));
    return Vi(null, e, t, !1, o);
  }, dt.unmountComponentAtNode = function(e) {
    if (!Di(e)) throw Error(i(40));
    return e._reactRootContainer ? (Nr(function() {
      Vi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ht] = null;
      });
    }), !0) : !1;
  }, dt.unstable_batchedUpdates = Zs, dt.unstable_renderSubtreeIntoContainer = function(e, t, o, a) {
    if (!Di(o)) throw Error(i(200));
    if (e == null || e._reactInternals === void 0) throw Error(i(38));
    return Vi(e, t, o, !1, a);
  }, dt.version = "18.3.1-next-f1338f8080-20240426", dt;
}
var Op;
function sy() {
  if (Op) return dl.exports;
  Op = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (n) {
        console.error(n);
      }
  }
  return r(), dl.exports = ay(), dl.exports;
}
var Bp;
function ly() {
  if (Bp) return Fi;
  Bp = 1;
  var r = sy();
  return Fi.createRoot = r.createRoot, Fi.hydrateRoot = r.hydrateRoot, Fi;
}
var cy = ly(), L = oc();
const ic = L.createContext({});
function ac(r) {
  const n = L.useRef(null);
  return n.current === null && (n.current = r()), n.current;
}
const dy = typeof window < "u", sc = dy ? L.useLayoutEffect : L.useEffect, da = /* @__PURE__ */ L.createContext(null);
function lc(r, n) {
  r.indexOf(n) === -1 && r.push(n);
}
function Ji(r, n) {
  const i = r.indexOf(n);
  i > -1 && r.splice(i, 1);
}
const Wt = (r, n, i) => i > n ? n : i < r ? r : i;
function $p(r, n) {
  return n ? `${r}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${n}` : r;
}
let So = () => {
}, kr = () => {
};
var fh;
typeof process < "u" && ((fh = process.env) == null ? void 0 : fh.NODE_ENV) !== "production" && (So = (r, n, i) => {
  !r && typeof console < "u" && console.warn($p(n, i));
}, kr = (r, n, i) => {
  if (!r)
    throw new Error($p(n, i));
});
const _r = {}, hh = (r) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r), mh = (r) => typeof r == "object" && r !== null, gh = (r) => /^0[^.\s]+$/u.test(r);
// @__NO_SIDE_EFFECTS__
function vh(r) {
  let n;
  return () => (n === void 0 && (n = r()), n);
}
const St = /* @__NO_SIDE_EFFECTS__ */ (r) => r, Co = (...r) => r.reduce((n, i) => (s) => i(n(s))), wo = /* @__NO_SIDE_EFFECTS__ */ (r, n, i) => {
  const s = n - r;
  return s ? (i - r) / s : 1;
};
class cc {
  constructor() {
    this.subscriptions = [];
  }
  add(n) {
    return lc(this.subscriptions, n), () => Ji(this.subscriptions, n);
  }
  notify(n, i, s) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1)
        this.subscriptions[0](n, i, s);
      else
        for (let p = 0; p < c; p++) {
          const u = this.subscriptions[p];
          u && u(n, i, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const ut = /* @__NO_SIDE_EFFECTS__ */ (r) => r * 1e3, _t = /* @__NO_SIDE_EFFECTS__ */ (r) => r / 1e3, yh = /* @__NO_SIDE_EFFECTS__ */ (r, n) => n ? r * (1e3 / n) : 0, xh = (r, n, i) => (((1 - 3 * i + 3 * n) * r + (3 * i - 6 * n)) * r + 3 * n) * r, uy = 1e-7, py = 12;
function fy(r, n, i, s, c) {
  let p, u, f = 0;
  do
    u = n + (i - n) / 2, p = xh(u, s, c) - r, p > 0 ? i = u : n = u;
  while (Math.abs(p) > uy && ++f < py);
  return u;
}
// @__NO_SIDE_EFFECTS__
function To(r, n, i, s) {
  if (r === n && i === s)
    return St;
  const c = (p) => fy(p, 0, 1, r, i);
  return (p) => p === 0 || p === 1 ? p : xh(c(p), n, s);
}
const wh = /* @__NO_SIDE_EFFECTS__ */ (r) => (n) => n <= 0.5 ? r(2 * n) / 2 : (2 - r(2 * (1 - n))) / 2, bh = /* @__NO_SIDE_EFFECTS__ */ (r) => (n) => 1 - r(1 - n), kh = /* @__PURE__ */ To(0.33, 1.53, 0.69, 0.99), dc = /* @__PURE__ */ bh(kh), _h = /* @__PURE__ */ wh(dc), Sh = (r) => r >= 1 ? 1 : (r *= 2) < 1 ? 0.5 * dc(r) : 0.5 * (2 - Math.pow(2, -10 * (r - 1))), uc = (r) => 1 - Math.sin(Math.acos(r)), Ch = /* @__PURE__ */ bh(uc), Th = /* @__PURE__ */ wh(uc), hy = /* @__PURE__ */ To(0.42, 0, 1, 1), my = /* @__PURE__ */ To(0, 0, 0.58, 1), Eh = /* @__PURE__ */ To(0.42, 0, 0.58, 1), gy = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] != "number", Ph = /* @__NO_SIDE_EFFECTS__ */ (r) => Array.isArray(r) && typeof r[0] == "number", Up = {
  linear: St,
  easeIn: hy,
  easeInOut: Eh,
  easeOut: my,
  circIn: uc,
  circInOut: Th,
  circOut: Ch,
  backIn: dc,
  backInOut: _h,
  backOut: kh,
  anticipate: Sh
}, vy = (r) => typeof r == "string", Wp = (r) => {
  if (/* @__PURE__ */ Ph(r)) {
    kr(r.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [n, i, s, c] = r;
    return /* @__PURE__ */ To(n, i, s, c);
  } else if (vy(r))
    return kr(Up[r] !== void 0, `Invalid easing type '${r}'`, "invalid-easing-type"), Up[r];
  return r;
}, Oi = [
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
function yy(r) {
  let n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), s = !1, c = !1;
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
    schedule: (v, y = !1, x = !1) => {
      const C = x && s ? n : i;
      return y && p.add(v), C.add(v), v;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (v) => {
      i.delete(v), p.delete(v);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (v) => {
      if (u = v, s) {
        c = !0;
        return;
      }
      s = !0;
      const y = n;
      n = i, i = y, n.forEach(f), n.clear(), s = !1, c && (c = !1, m.process(v));
    }
  };
  return m;
}
const xy = 40;
function jh(r, n) {
  let i = !1, s = !0;
  const c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, p = () => i = !0, u = Oi.reduce((U, $) => (U[$] = yy(p), U), {}), { setup: f, read: m, resolveKeyframes: v, preUpdate: y, update: x, preRender: w, render: C, postRender: P } = u, z = () => {
    const U = _r.useManualTiming, $ = U ? c.timestamp : performance.now();
    i = !1, U || (c.delta = s ? 1e3 / 60 : Math.max(Math.min($ - c.timestamp, xy), 1)), c.timestamp = $, c.isProcessing = !0, f.process(c), m.process(c), v.process(c), y.process(c), x.process(c), w.process(c), C.process(c), P.process(c), c.isProcessing = !1, i && n && (s = !1, r(z));
  }, M = () => {
    i = !0, s = !0, c.isProcessing || r(z);
  };
  return { schedule: Oi.reduce((U, $) => {
    const X = u[$];
    return U[$] = (oe, J = !1, V = !1) => (i || M(), X.schedule(oe, J, V)), U;
  }, {}), cancel: (U) => {
    for (let $ = 0; $ < Oi.length; $++)
      u[Oi[$]].cancel(U);
  }, state: c, steps: u };
}
const { schedule: _e, cancel: Sr, state: Ge, steps: fl } = /* @__PURE__ */ jh(typeof requestAnimationFrame < "u" ? requestAnimationFrame : St, !0);
let Hi;
function wy() {
  Hi = void 0;
}
const nt = {
  now: () => (Hi === void 0 && nt.set(Ge.isProcessing || _r.useManualTiming ? Ge.timestamp : performance.now()), Hi),
  set: (r) => {
    Hi = r, queueMicrotask(wy);
  }
}, Mh = (r) => (n) => typeof n == "string" && n.startsWith(r), zh = /* @__PURE__ */ Mh("--"), by = /* @__PURE__ */ Mh("var(--"), pc = (r) => by(r) ? ky.test(r.split("/*")[0].trim()) : !1, ky = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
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
}, Bi = {
  ...Sn,
  default: 1
}, go = (r) => Math.round(r * 1e5) / 1e5, fc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function _y(r) {
  return r == null;
}
const Sy = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, hc = (r, n) => (i) => !!(typeof i == "string" && Sy.test(i) && i.startsWith(r) || n && !_y(i) && Object.prototype.hasOwnProperty.call(i, n)), Rh = (r, n, i) => (s) => {
  if (typeof s != "string")
    return s;
  const [c, p, u, f] = s.match(fc);
  return {
    [r]: parseFloat(c),
    [n]: parseFloat(p),
    [i]: parseFloat(u),
    alpha: f !== void 0 ? parseFloat(f) : 1
  };
}, Cy = (r) => Wt(0, 255, r), hl = {
  ...Sn,
  transform: (r) => Math.round(Cy(r))
}, Br = {
  test: /* @__PURE__ */ hc("rgb", "red"),
  parse: /* @__PURE__ */ Rh("red", "green", "blue"),
  transform: ({ red: r, green: n, blue: i, alpha: s = 1 }) => "rgba(" + hl.transform(r) + ", " + hl.transform(n) + ", " + hl.transform(i) + ", " + go(bo.transform(s)) + ")"
};
function Ty(r) {
  let n = "", i = "", s = "", c = "";
  return r.length > 5 ? (n = r.substring(1, 3), i = r.substring(3, 5), s = r.substring(5, 7), c = r.substring(7, 9)) : (n = r.substring(1, 2), i = r.substring(2, 3), s = r.substring(3, 4), c = r.substring(4, 5), n += n, i += i, s += s, c += c), {
    red: parseInt(n, 16),
    green: parseInt(i, 16),
    blue: parseInt(s, 16),
    alpha: c ? parseInt(c, 16) / 255 : 1
  };
}
const Ml = {
  test: /* @__PURE__ */ hc("#"),
  parse: Ty,
  transform: Br.transform
}, Eo = /* @__NO_SIDE_EFFECTS__ */ (r) => ({
  test: (n) => typeof n == "string" && n.endsWith(r) && n.split(" ").length === 1,
  parse: parseFloat,
  transform: (n) => `${n}${r}`
}), er = /* @__PURE__ */ Eo("deg"), Ut = /* @__PURE__ */ Eo("%"), Z = /* @__PURE__ */ Eo("px"), Ey = /* @__PURE__ */ Eo("vh"), Py = /* @__PURE__ */ Eo("vw"), Kp = {
  ...Ut,
  parse: (r) => Ut.parse(r) / 100,
  transform: (r) => Ut.transform(r * 100)
}, yn = {
  test: /* @__PURE__ */ hc("hsl", "hue"),
  parse: /* @__PURE__ */ Rh("hue", "saturation", "lightness"),
  transform: ({ hue: r, saturation: n, lightness: i, alpha: s = 1 }) => "hsla(" + Math.round(r) + ", " + Ut.transform(go(n)) + ", " + Ut.transform(go(i)) + ", " + go(bo.transform(s)) + ")"
}, Ie = {
  test: (r) => Br.test(r) || Ml.test(r) || yn.test(r),
  parse: (r) => Br.test(r) ? Br.parse(r) : yn.test(r) ? yn.parse(r) : Ml.parse(r),
  transform: (r) => typeof r == "string" ? r : r.hasOwnProperty("red") ? Br.transform(r) : yn.transform(r),
  getAnimatableNone: (r) => {
    const n = Ie.parse(r);
    return n.alpha = 0, Ie.transform(n);
  }
}, jy = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function My(r) {
  var n, i;
  return isNaN(r) && typeof r == "string" && (((n = r.match(fc)) == null ? void 0 : n.length) || 0) + (((i = r.match(jy)) == null ? void 0 : i.length) || 0) > 0;
}
const Ah = "number", Lh = "color", zy = "var", Ry = "var(", Gp = "${}", Ay = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function kn(r) {
  const n = r.toString(), i = [], s = {
    color: [],
    number: [],
    var: []
  }, c = [];
  let p = 0;
  const f = n.replace(Ay, (m) => (Ie.test(m) ? (s.color.push(p), c.push(Lh), i.push(Ie.parse(m))) : m.startsWith(Ry) ? (s.var.push(p), c.push(zy), i.push(m)) : (s.number.push(p), c.push(Ah), i.push(parseFloat(m))), ++p, Gp)).split(Gp);
  return { values: i, split: f, indexes: s, types: c };
}
function Ly(r) {
  return kn(r).values;
}
function Nh({ split: r, types: n }) {
  const i = r.length;
  return (s) => {
    let c = "";
    for (let p = 0; p < i; p++)
      if (c += r[p], s[p] !== void 0) {
        const u = n[p];
        u === Ah ? c += go(s[p]) : u === Lh ? c += Ie.transform(s[p]) : c += s[p];
      }
    return c;
  };
}
function Ny(r) {
  return Nh(kn(r));
}
const Dy = (r) => typeof r == "number" ? 0 : Ie.test(r) ? Ie.getAnimatableNone(r) : r, Vy = (r, n) => typeof r == "number" ? n != null && n.trim().endsWith("/") ? r : 0 : Dy(r);
function Iy(r) {
  const n = kn(r);
  return Nh(n)(n.values.map((s, c) => Vy(s, n.split[c])));
}
const Nt = {
  test: My,
  parse: Ly,
  createTransformer: Ny,
  getAnimatableNone: Iy
};
function ml(r, n, i) {
  return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? r + (n - r) * 6 * i : i < 1 / 2 ? n : i < 2 / 3 ? r + (n - r) * (2 / 3 - i) * 6 : r;
}
function Fy({ hue: r, saturation: n, lightness: i, alpha: s }) {
  r /= 360, n /= 100, i /= 100;
  let c = 0, p = 0, u = 0;
  if (!n)
    c = p = u = i;
  else {
    const f = i < 0.5 ? i * (1 + n) : i + n - i * n, m = 2 * i - f;
    c = ml(m, f, r + 1 / 3), p = ml(m, f, r), u = ml(m, f, r - 1 / 3);
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(p * 255),
    blue: Math.round(u * 255),
    alpha: s
  };
}
function ea(r, n) {
  return (i) => i > 0 ? n : r;
}
const ke = (r, n, i) => r + (n - r) * i, gl = (r, n, i) => {
  const s = r * r, c = i * (n * n - s) + s;
  return c < 0 ? 0 : Math.sqrt(c);
}, Oy = [Ml, Br, yn], By = (r) => Oy.find((n) => n.test(r));
function Yp(r) {
  const n = By(r);
  if (So(!!n, `'${r}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !n)
    return !1;
  let i = n.parse(r);
  return n === yn && (i = Fy(i)), i;
}
const qp = (r, n) => {
  const i = Yp(r), s = Yp(n);
  if (!i || !s)
    return ea(r, n);
  const c = { ...i };
  return (p) => (c.red = gl(i.red, s.red, p), c.green = gl(i.green, s.green, p), c.blue = gl(i.blue, s.blue, p), c.alpha = ke(i.alpha, s.alpha, p), Br.transform(c));
}, zl = /* @__PURE__ */ new Set(["none", "hidden"]);
function $y(r, n) {
  return zl.has(r) ? (i) => i <= 0 ? r : n : (i) => i >= 1 ? n : r;
}
function Uy(r, n) {
  return (i) => ke(r, n, i);
}
function mc(r) {
  return typeof r == "number" ? Uy : typeof r == "string" ? pc(r) ? ea : Ie.test(r) ? qp : Ky : Array.isArray(r) ? Dh : typeof r == "object" ? Ie.test(r) ? qp : Wy : ea;
}
function Dh(r, n) {
  const i = [...r], s = i.length, c = r.map((p, u) => mc(p)(p, n[u]));
  return (p) => {
    for (let u = 0; u < s; u++)
      i[u] = c[u](p);
    return i;
  };
}
function Wy(r, n) {
  const i = { ...r, ...n }, s = {};
  for (const c in i)
    r[c] !== void 0 && n[c] !== void 0 && (s[c] = mc(r[c])(r[c], n[c]));
  return (c) => {
    for (const p in s)
      i[p] = s[p](c);
    return i;
  };
}
function Hy(r, n) {
  const i = [], s = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < n.values.length; c++) {
    const p = n.types[c], u = r.indexes[p][s[p]], f = r.values[u] ?? 0;
    i[c] = f, s[p]++;
  }
  return i;
}
const Ky = (r, n) => {
  const i = Nt.createTransformer(n), s = kn(r), c = kn(n);
  return s.indexes.var.length === c.indexes.var.length && s.indexes.color.length === c.indexes.color.length && s.indexes.number.length >= c.indexes.number.length ? zl.has(r) && !c.values.length || zl.has(n) && !s.values.length ? $y(r, n) : Co(Dh(Hy(s, c), c.values), i) : (So(!0, `Complex values '${r}' and '${n}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), ea(r, n));
};
function Vh(r, n, i) {
  return typeof r == "number" && typeof n == "number" && typeof i == "number" ? ke(r, n, i) : mc(r)(r, n);
}
const Gy = (r) => {
  const n = ({ timestamp: i }) => r(i);
  return {
    start: (i = !0) => _e.update(n, i),
    stop: () => Sr(n),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ge.isProcessing ? Ge.timestamp : nt.now()
  };
}, Ih = (r, n, i = 10) => {
  let s = "";
  const c = Math.max(Math.round(n / i), 2);
  for (let p = 0; p < c; p++)
    s += Math.round(r(p / (c - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, ta = 2e4;
function gc(r) {
  let n = 0;
  const i = 50;
  let s = r.next(n);
  for (; !s.done && n < ta; )
    n += i, s = r.next(n);
  return n >= ta ? 1 / 0 : n;
}
function Yy(r, n = 100, i) {
  const s = i({ ...r, keyframes: [0, n] }), c = Math.min(gc(s), ta);
  return {
    type: "keyframes",
    ease: (p) => s.next(c * p).value / n,
    duration: /* @__PURE__ */ _t(c)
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
const qy = 12;
function Xy(r, n, i) {
  let s = i;
  for (let c = 1; c < qy; c++)
    s = s - r(s) / n(s);
  return s;
}
const vl = 1e-3;
function Qy({ duration: r = Ae.duration, bounce: n = Ae.bounce, velocity: i = Ae.velocity, mass: s = Ae.mass }) {
  let c, p;
  So(r <= /* @__PURE__ */ ut(Ae.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let u = 1 - n;
  u = Wt(Ae.minDamping, Ae.maxDamping, u), r = Wt(Ae.minDuration, Ae.maxDuration, /* @__PURE__ */ _t(r)), u < 1 ? (c = (v) => {
    const y = v * u, x = y * r, w = y - i, C = Rl(v, u), P = Math.exp(-x);
    return vl - w / C * P;
  }, p = (v) => {
    const x = v * u * r, w = x * i + i, C = Math.pow(u, 2) * Math.pow(v, 2) * r, P = Math.exp(-x), z = Rl(Math.pow(v, 2), u);
    return (-c(v) + vl > 0 ? -1 : 1) * ((w - C) * P) / z;
  }) : (c = (v) => {
    const y = Math.exp(-v * r), x = (v - i) * r + 1;
    return -vl + y * x;
  }, p = (v) => {
    const y = Math.exp(-v * r), x = (i - v) * (r * r);
    return y * x;
  });
  const f = 5 / r, m = Xy(c, p, f);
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
const Zy = ["duration", "bounce"], Jy = ["stiffness", "damping", "mass"];
function Xp(r, n) {
  return n.some((i) => r[i] !== void 0);
}
function e0(r) {
  let n = {
    velocity: Ae.velocity,
    stiffness: Ae.stiffness,
    damping: Ae.damping,
    mass: Ae.mass,
    isResolvedFromDuration: !1,
    ...r
  };
  if (!Xp(r, Jy) && Xp(r, Zy))
    if (n.velocity = 0, r.visualDuration) {
      const i = r.visualDuration, s = 2 * Math.PI / (i * 1.2), c = s * s, p = 2 * Wt(0.05, 1, 1 - (r.bounce || 0)) * Math.sqrt(c);
      n = {
        ...n,
        mass: Ae.mass,
        stiffness: c,
        damping: p
      };
    } else {
      const i = Qy({ ...r, velocity: 0 });
      n = {
        ...n,
        ...i,
        mass: Ae.mass
      }, n.isResolvedFromDuration = !0;
    }
  return n;
}
function ra(r = Ae.visualDuration, n = Ae.bounce) {
  const i = typeof r != "object" ? {
    visualDuration: r,
    keyframes: [0, 1],
    bounce: n
  } : r;
  let { restSpeed: s, restDelta: c } = i;
  const p = i.keyframes[0], u = i.keyframes[i.keyframes.length - 1], f = { done: !1, value: p }, { stiffness: m, damping: v, mass: y, duration: x, velocity: w, isResolvedFromDuration: C } = e0({
    ...i,
    velocity: -/* @__PURE__ */ _t(i.velocity || 0)
  }), P = w || 0, z = v / (2 * Math.sqrt(m * y)), M = u - p, D = /* @__PURE__ */ _t(Math.sqrt(m / y)), K = Math.abs(M) < 5;
  s || (s = K ? Ae.restSpeed.granular : Ae.restSpeed.default), c || (c = K ? Ae.restDelta.granular : Ae.restDelta.default);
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
    U = (ie) => {
      const de = Math.exp(-z * D * ie), ye = Math.min(B * ie, 300);
      return u - de * ((P + z * D * M) * Math.sinh(ye) + B * M * Math.cosh(ye)) / B;
    };
    const ue = (P + z * D * M) / B, se = z * D * ue - M * B, pe = z * D * M - ue * B;
    $ = (ie) => {
      const de = Math.exp(-z * D * ie), ye = Math.min(B * ie, 300);
      return de * (se * Math.sinh(ye) + pe * Math.cosh(ye));
    };
  }
  const G = {
    calculatedDuration: C && x || null,
    velocity: (B) => /* @__PURE__ */ ut($(B)),
    next: (B) => {
      if (!C && z < 1) {
        const se = Math.exp(-z * D * B), pe = Math.sin(X * B), ie = Math.cos(X * B), de = u - se * (oe * pe + M * ie), ye = /* @__PURE__ */ ut(se * (J * pe + V * ie));
        return f.done = Math.abs(ye) <= s && Math.abs(u - de) <= c, f.value = f.done ? u : de, f;
      }
      const ue = U(B);
      if (C)
        f.done = B >= x;
      else {
        const se = /* @__PURE__ */ ut($(B));
        f.done = Math.abs(se) <= s && Math.abs(u - ue) <= c;
      }
      return f.value = f.done ? u : ue, f;
    },
    toString: () => {
      const B = Math.min(gc(G), ta), ue = Ih((se) => G.next(B * se).value, B, 30);
      return B + "ms " + ue;
    },
    toTransition: () => {
    }
  };
  return G;
}
ra.applyToOptions = (r) => {
  const n = Yy(r, 100, ra);
  return r.ease = n.ease, r.duration = /* @__PURE__ */ ut(n.duration), r.type = "keyframes", r;
};
const t0 = 5;
function Fh(r, n, i) {
  const s = Math.max(n - t0, 0);
  return /* @__PURE__ */ yh(i - r(s), n - s);
}
function Al({ keyframes: r, velocity: n = 0, power: i = 0.8, timeConstant: s = 325, bounceDamping: c = 10, bounceStiffness: p = 500, modifyTarget: u, min: f, max: m, restDelta: v = 0.5, restSpeed: y }) {
  const x = r[0], w = {
    done: !1,
    value: x
  }, C = (V) => f !== void 0 && V < f || m !== void 0 && V > m, P = (V) => f === void 0 ? m : m === void 0 || Math.abs(f - V) < Math.abs(m - V) ? f : m;
  let z = i * n;
  const M = x + z, D = u === void 0 ? M : u(M);
  D !== M && (z = D - x);
  const K = (V) => -z * Math.exp(-V / s), U = (V) => D + K(V), $ = (V) => {
    const G = K(V), B = U(V);
    w.done = Math.abs(G) <= v, w.value = w.done ? D : B;
  };
  let X, oe;
  const J = (V) => {
    C(w.value) && (X = V, oe = ra({
      keyframes: [w.value, P(w.value)],
      velocity: Fh(U, V, w.value),
      // TODO: This should be passing * 1000
      damping: c,
      stiffness: p,
      restDelta: v,
      restSpeed: y
    }));
  };
  return J(0), {
    calculatedDuration: null,
    next: (V) => {
      let G = !1;
      return !oe && X === void 0 && (G = !0, $(V), J(V)), X !== void 0 && V >= X ? oe.next(V - X) : (!G && $(V), w);
    }
  };
}
function r0(r, n, i) {
  const s = [], c = i || _r.mix || Vh, p = r.length - 1;
  for (let u = 0; u < p; u++) {
    let f = c(r[u], r[u + 1]);
    if (n) {
      const m = Array.isArray(n) ? n[u] || St : n;
      f = Co(m, f);
    }
    s.push(f);
  }
  return s;
}
function n0(r, n, { clamp: i = !0, ease: s, mixer: c } = {}) {
  const p = r.length;
  if (kr(p === n.length, "Both input and output ranges must be the same length", "range-length"), p === 1)
    return () => n[0];
  if (p === 2 && n[0] === n[1])
    return () => n[1];
  const u = r[0] === r[1];
  r[0] > r[p - 1] && (r = [...r].reverse(), n = [...n].reverse());
  const f = r0(n, s, c), m = f.length, v = (y) => {
    if (u && y < r[0])
      return n[0];
    let x = 0;
    if (m > 1)
      for (; x < r.length - 2 && !(y < r[x + 1]); x++)
        ;
    const w = /* @__PURE__ */ wo(r[x], r[x + 1], y);
    return f[x](w);
  };
  return i ? (y) => v(Wt(r[0], r[p - 1], y)) : v;
}
function o0(r, n) {
  const i = r[r.length - 1];
  for (let s = 1; s <= n; s++) {
    const c = /* @__PURE__ */ wo(0, n, s);
    r.push(ke(i, 1, c));
  }
}
function i0(r) {
  const n = [0];
  return o0(n, r.length - 1), n;
}
function a0(r, n) {
  return r.map((i) => i * n);
}
function s0(r, n) {
  return r.map(() => n || Eh).splice(0, r.length - 1);
}
function vo({ duration: r = 300, keyframes: n, times: i, ease: s = "easeInOut" }) {
  const c = /* @__PURE__ */ gy(s) ? s.map(Wp) : Wp(s), p = {
    done: !1,
    value: n[0]
  }, u = a0(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    i && i.length === n.length ? i : i0(n),
    r
  ), f = n0(u, n, {
    ease: Array.isArray(c) ? c : s0(n, c)
  });
  return {
    calculatedDuration: r,
    next: (m) => (p.value = f(m), p.done = m >= r, p)
  };
}
const l0 = (r) => r !== null;
function ua(r, { repeat: n, repeatType: i = "loop" }, s, c = 1) {
  const p = r.filter(l0), f = c < 0 || n && i !== "loop" && n % 2 === 1 ? 0 : p.length - 1;
  return !f || s === void 0 ? p[f] : s;
}
const c0 = {
  decay: Al,
  inertia: Al,
  tween: vo,
  keyframes: vo,
  spring: ra
};
function Oh(r) {
  typeof r.type == "string" && (r.type = c0[r.type]);
}
class vc {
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
  then(n, i) {
    return this.finished.then(n, i);
  }
}
const d0 = (r) => r / 100;
class na extends vc {
  constructor(n) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var s, c;
      const { motionValue: i } = this.options;
      i && i.updatedAt !== nt.now() && this.tick(nt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (c = (s = this.options).onStop) == null || c.call(s));
    }, this.options = n, this.initAnimation(), this.play(), n.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: n } = this;
    Oh(n);
    const { type: i = vo, repeat: s = 0, repeatDelay: c = 0, repeatType: p, velocity: u = 0 } = n;
    let { keyframes: f } = n;
    const m = i || vo;
    m !== vo && typeof f[0] != "number" && (this.mixKeyframes = Co(d0, Vh(f[0], f[1])), f = [0, 100]);
    const v = m({ ...n, keyframes: f });
    p === "mirror" && (this.mirroredGenerator = m({
      ...n,
      keyframes: [...f].reverse(),
      velocity: -u
    })), v.calculatedDuration === null && (v.calculatedDuration = gc(v));
    const { calculatedDuration: y } = v;
    this.calculatedDuration = y, this.resolvedDuration = y + c, this.totalDuration = this.resolvedDuration * (s + 1) - c, this.generator = v;
  }
  updateTime(n) {
    const i = Math.round(n - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = i;
  }
  tick(n, i = !1) {
    const { generator: s, totalDuration: c, mixKeyframes: p, mirroredGenerator: u, resolvedDuration: f, calculatedDuration: m } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: v = 0, keyframes: y, repeat: x, repeatType: w, repeatDelay: C, type: P, onUpdate: z, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, n) : this.speed < 0 && (this.startTime = Math.min(n - c / this.speed, this.startTime)), i ? this.currentTime = n : this.updateTime(n);
    const D = this.currentTime - v * (this.playbackSpeed >= 0 ? 1 : -1), K = this.playbackSpeed >= 0 ? D < 0 : D > c;
    this.currentTime = Math.max(D, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
    let U = this.currentTime, $ = s;
    if (x) {
      const V = Math.min(this.currentTime, c) / f;
      let G = Math.floor(V), B = V % 1;
      !B && V >= 1 && (B = 1), B === 1 && G--, G = Math.min(G, x + 1), !!(G % 2) && (w === "reverse" ? (B = 1 - B, C && (B -= C / f)) : w === "mirror" && ($ = u)), U = Wt(0, 1, B) * f;
    }
    let X;
    K ? (this.delayState.value = y[0], X = this.delayState) : X = $.next(U), p && !K && (X.value = p(X.value));
    let { done: oe } = X;
    !K && m !== null && (oe = this.playbackSpeed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const J = this.holdTime === null && (this.state === "finished" || this.state === "running" && oe);
    return J && P !== Al && (X.value = ua(y, this.options, M, this.speed)), z && z(X.value), J && this.finish(), X;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(n, i) {
    return this.finished.then(n, i);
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
    const i = this.generator.next(n).value;
    return Fh((s) => this.generator.next(s).value, n, i);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(n) {
    const i = this.playbackSpeed !== n;
    i && this.driver && this.updateTime(nt.now()), this.playbackSpeed = n, i && this.driver && (this.time = /* @__PURE__ */ _t(this.currentTime));
  }
  play() {
    var c, p;
    if (this.isStopped)
      return;
    const { driver: n = Gy, startTime: i } = this.options;
    this.driver || (this.driver = n((u) => this.tick(u))), (p = (c = this.options).onPlay) == null || p.call(c);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = i ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(nt.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var n, i;
    this.notifyFinished(), this.teardown(), this.state = "finished", (i = (n = this.options).onComplete) == null || i.call(n);
  }
  cancel() {
    var n, i;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (i = (n = this.options).onCancel) == null || i.call(n);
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
    var i;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (i = this.driver) == null || i.stop(), n.observe(this);
  }
}
function u0(r) {
  for (let n = 1; n < r.length; n++)
    r[n] ?? (r[n] = r[n - 1]);
}
const $r = (r) => r * 180 / Math.PI, Ll = (r) => {
  const n = $r(Math.atan2(r[1], r[0]));
  return Nl(n);
}, p0 = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (r) => (Math.abs(r[0]) + Math.abs(r[3])) / 2,
  rotate: Ll,
  rotateZ: Ll,
  skewX: (r) => $r(Math.atan(r[1])),
  skewY: (r) => $r(Math.atan(r[2])),
  skew: (r) => (Math.abs(r[1]) + Math.abs(r[2])) / 2
}, Nl = (r) => (r = r % 360, r < 0 && (r += 360), r), Qp = Ll, Zp = (r) => Math.sqrt(r[0] * r[0] + r[1] * r[1]), Jp = (r) => Math.sqrt(r[4] * r[4] + r[5] * r[5]), f0 = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Zp,
  scaleY: Jp,
  scale: (r) => (Zp(r) + Jp(r)) / 2,
  rotateX: (r) => Nl($r(Math.atan2(r[6], r[5]))),
  rotateY: (r) => Nl($r(Math.atan2(-r[2], r[0]))),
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
  const i = r.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, c;
  if (i)
    s = f0, c = i;
  else {
    const f = r.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = p0, c = f;
  }
  if (!c)
    return Dl(n);
  const p = s[n], u = c[1].split(",").map(m0);
  return typeof p == "function" ? p(u) : u[p];
}
const h0 = (r, n) => {
  const { transform: i = "none" } = getComputedStyle(r);
  return Vl(i, n);
};
function m0(r) {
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
], Tn = /* @__PURE__ */ new Set([...Cn, "pathRotation"]), ef = (r) => r === Sn || r === Z, g0 = /* @__PURE__ */ new Set(["x", "y", "z"]), v0 = Cn.filter((r) => !g0.has(r));
function y0(r) {
  const n = [];
  return v0.forEach((i) => {
    const s = r.getValue(i);
    s !== void 0 && (n.push([i, s.get()]), s.set(i.startsWith("scale") ? 1 : 0));
  }), n;
}
const br = {
  // Dimensions
  width: ({ x: r }, { paddingLeft: n = "0", paddingRight: i = "0", boxSizing: s }) => {
    const c = r.max - r.min;
    return s === "border-box" ? c : c - parseFloat(n) - parseFloat(i);
  },
  height: ({ y: r }, { paddingTop: n = "0", paddingBottom: i = "0", boxSizing: s }) => {
    const c = r.max - r.min;
    return s === "border-box" ? c : c - parseFloat(n) - parseFloat(i);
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
function Bh() {
  if (Fl) {
    const r = Array.from(Ur).filter((s) => s.needsMeasurement), n = new Set(r.map((s) => s.element)), i = /* @__PURE__ */ new Map();
    n.forEach((s) => {
      const c = y0(s);
      c.length && (i.set(s, c), s.render());
    }), r.forEach((s) => s.measureInitialState()), n.forEach((s) => {
      s.render();
      const c = i.get(s);
      c && c.forEach(([p, u]) => {
        var f;
        (f = s.getValue(p)) == null || f.set(u);
      });
    }), r.forEach((s) => s.measureEndState()), r.forEach((s) => {
      s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
    });
  }
  Fl = !1, Il = !1, Ur.forEach((r) => r.complete(Ol)), Ur.clear();
}
function $h() {
  Ur.forEach((r) => {
    r.readKeyframes(), r.needsMeasurement && (Fl = !0);
  });
}
function x0() {
  Ol = !0, $h(), Bh(), Ol = !1;
}
class yc {
  constructor(n, i, s, c, p, u = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...n], this.onComplete = i, this.name = s, this.motionValue = c, this.element = p, this.isAsync = u;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Ur.add(this), Il || (Il = !0, _e.read($h), _e.resolveKeyframes(Bh))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, name: i, element: s, motionValue: c } = this;
    if (n[0] === null) {
      const p = c == null ? void 0 : c.get(), u = n[n.length - 1];
      if (p !== void 0)
        n[0] = p;
      else if (s && i) {
        const f = s.readValue(i, u);
        f != null && (n[0] = f);
      }
      n[0] === void 0 && (n[0] = u), c && p === void 0 && c.set(n[0]);
    }
    u0(n);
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
const w0 = (r) => r.startsWith("--");
function Uh(r, n, i) {
  w0(n) ? r.style.setProperty(n, i) : r.style[n] = i;
}
const b0 = {};
function Wh(r, n) {
  const i = /* @__PURE__ */ vh(r);
  return () => b0[n] ?? i();
}
const k0 = /* @__PURE__ */ Wh(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Hh = /* @__PURE__ */ Wh(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), mo = ([r, n, i, s]) => `cubic-bezier(${r}, ${n}, ${i}, ${s})`, tf = {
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
function Kh(r, n) {
  if (r)
    return typeof r == "function" ? Hh() ? Ih(r, n) : "ease-out" : /* @__PURE__ */ Ph(r) ? mo(r) : Array.isArray(r) ? r.map((i) => Kh(i, n) || tf.easeOut) : tf[r];
}
function _0(r, n, i, { delay: s = 0, duration: c = 300, repeat: p = 0, repeatType: u = "loop", ease: f = "easeOut", times: m } = {}, v = void 0) {
  const y = {
    [n]: i
  };
  m && (y.offset = m);
  const x = Kh(f, c);
  Array.isArray(x) && (y.easing = x);
  const w = {
    delay: s,
    duration: c,
    easing: Array.isArray(x) ? "linear" : x,
    fill: "both",
    iterations: p + 1,
    direction: u === "reverse" ? "alternate" : "normal"
  };
  return v && (w.pseudoElement = v), r.animate(y, w);
}
function Gh(r) {
  return typeof r == "function" && "applyToOptions" in r;
}
function S0({ type: r, ...n }) {
  return Gh(r) && Hh() ? r.applyToOptions(n) : (n.duration ?? (n.duration = 300), n.ease ?? (n.ease = "easeOut"), n);
}
class Yh extends vc {
  constructor(n) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !n)
      return;
    const { element: i, name: s, keyframes: c, pseudoElement: p, allowFlatten: u = !1, finalKeyframe: f, onComplete: m } = n;
    this.isPseudoElement = !!p, this.allowFlatten = u, this.options = n, kr(typeof n.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const v = S0(n);
    this.animation = _0(i, s, c, v, p), v.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !p) {
        const y = ua(c, this.options, f, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), Uh(i, s, y), this.animation.cancel();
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
    var n, i;
    (i = (n = this.animation).finish) == null || i.call(n);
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
    var i, s, c;
    const n = (i = this.options) == null ? void 0 : i.element;
    !this.isPseudoElement && (n != null && n.isConnected) && ((c = (s = this.animation).commitStyles) == null || c.call(s));
  }
  get duration() {
    var i, s;
    const n = ((s = (i = this.animation.effect) == null ? void 0 : i.getComputedTiming) == null ? void 0 : s.call(i).duration) || 0;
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
    const i = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ut(n), i && this.animation.pause();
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
  attachTimeline({ timeline: n, rangeStart: i, rangeEnd: s, observe: c }) {
    var p;
    return this.allowFlatten && ((p = this.animation.effect) == null || p.updateTiming({ easing: "linear" })), this.animation.onfinish = null, n && k0() ? (this.animation.timeline = n, i && (this.animation.rangeStart = i), s && (this.animation.rangeEnd = s), St) : c(this);
  }
}
const qh = {
  anticipate: Sh,
  backInOut: _h,
  circInOut: Th
};
function C0(r) {
  return r in qh;
}
function T0(r) {
  typeof r.ease == "string" && C0(r.ease) && (r.ease = qh[r.ease]);
}
const yl = 10;
class E0 extends Yh {
  constructor(n) {
    T0(n), Oh(n), super(n), n.startTime !== void 0 && n.autoplay !== !1 && (this.startTime = n.startTime), this.options = n;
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
    const { motionValue: i, onUpdate: s, onComplete: c, element: p, ...u } = this.options;
    if (!i)
      return;
    if (n !== void 0) {
      i.set(n);
      return;
    }
    const f = new na({
      ...u,
      autoplay: !1
    }), m = Math.max(yl, nt.now() - this.startTime), v = Wt(0, yl, m - yl), y = f.sample(m).value, { name: x } = this.options;
    p && x && Uh(p, x, y), i.setWithVelocity(f.sample(Math.max(0, m - v)).value, y, v), f.stop();
  }
}
const rf = (r, n) => n === "zIndex" ? !1 : !!(typeof r == "number" || Array.isArray(r) || typeof r == "string" && // It's animatable if we have a string
(Nt.test(r) || r === "0") && // And it contains numbers and/or colors
!r.startsWith("url("));
function P0(r) {
  const n = r[0];
  if (r.length === 1)
    return !0;
  for (let i = 0; i < r.length; i++)
    if (r[i] !== n)
      return !0;
}
function j0(r, n, i, s) {
  const c = r[0];
  if (c === null)
    return !1;
  if (n === "display" || n === "visibility")
    return !0;
  const p = r[r.length - 1], u = rf(c, n), f = rf(p, n);
  return So(u === f, `You are trying to animate ${n} from "${c}" to "${p}". "${u ? p : c}" is not an animatable value.`, "value-not-animatable"), !u || !f ? !1 : P0(r) || (i === "spring" || Gh(i)) && s;
}
function Bl(r) {
  r.duration = 0, r.type = "keyframes";
}
const Xh = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), M0 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function z0(r) {
  for (let n = 0; n < r.length; n++)
    if (typeof r[n] == "string" && M0.test(r[n]))
      return !0;
  return !1;
}
const R0 = /* @__PURE__ */ new Set([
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
]), A0 = /* @__PURE__ */ vh(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function L0(r) {
  var x;
  const { motionValue: n, name: i, repeatDelay: s, repeatType: c, damping: p, type: u, keyframes: f } = r, m = (x = n == null ? void 0 : n.owner) == null ? void 0 : x.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: v, transformTemplate: y } = n.owner.getProps();
  return A0() && i && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Xh.has(i) || R0.has(i) && z0(f)) && (i !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !v && !s && c !== "mirror" && p !== 0 && u !== "inertia";
}
const N0 = 40;
class D0 extends vc {
  constructor({ autoplay: n = !0, delay: i = 0, type: s = "keyframes", repeat: c = 0, repeatDelay: p = 0, repeatType: u = "loop", keyframes: f, name: m, motionValue: v, element: y, ...x }) {
    var P;
    super(), this.stop = () => {
      var z, M;
      this._animation && (this._animation.stop(), (z = this.stopTimeline) == null || z.call(this)), (M = this.keyframeResolver) == null || M.cancel();
    }, this.createdAt = nt.now();
    const w = {
      autoplay: n,
      delay: i,
      type: s,
      repeat: c,
      repeatDelay: p,
      repeatType: u,
      name: m,
      motionValue: v,
      element: y,
      ...x
    }, C = (y == null ? void 0 : y.KeyframeResolver) || yc;
    this.keyframeResolver = new C(f, (z, M, D) => this.onKeyframesResolved(z, M, w, !D), m, v, y), (P = this.keyframeResolver) == null || P.scheduleResolve();
  }
  onKeyframesResolved(n, i, s, c) {
    var D, K;
    this.keyframeResolver = void 0;
    const { name: p, type: u, velocity: f, delay: m, isHandoff: v, onUpdate: y } = s;
    this.resolvedAt = nt.now();
    let x = !0;
    j0(n, p, u, f) || (x = !1, (_r.instantAnimations || !m) && (y == null || y(ua(n, s, i))), n[0] = n[n.length - 1], Bl(s), s.repeat = 0);
    const C = {
      startTime: c ? this.resolvedAt ? this.resolvedAt - this.createdAt > N0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: i,
      ...s,
      keyframes: n
    }, P = x && !v && L0(C), z = (K = (D = C.motionValue) == null ? void 0 : D.owner) == null ? void 0 : K.current;
    let M;
    if (P)
      try {
        M = new E0({
          ...C,
          element: z
        });
      } catch {
        M = new na(C);
      }
    else
      M = new na(C);
    M.finished.then(() => {
      this.notifyFinished();
    }).catch(St), this.pendingTimeline && (this.stopTimeline = M.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = M;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(n, i) {
    return this.finished.finally(n).then(() => {
    });
  }
  get animation() {
    var n;
    return this._animation || ((n = this.keyframeResolver) == null || n.resume(), x0()), this._animation;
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
function Qh(r, n, i, s = 0, c = 1) {
  const p = Array.from(r).sort((v, y) => v.sortNodePosition(y)).indexOf(n), u = r.size, f = (u - 1) * s;
  return typeof i == "function" ? i(p, u) : c === 1 ? p * s : f - p * s;
}
const nf = 30, V0 = (r) => !isNaN(parseFloat(r));
class I0 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(n, i = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      var p;
      const c = nt.now();
      if (this.updatedAt !== c && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && ((p = this.events.change) == null || p.notify(this.current), this.dependents))
        for (const u of this.dependents)
          u.dirty();
    }, this.hasAnimated = !1, this.setCurrent(n), this.owner = i.owner;
  }
  setCurrent(n) {
    this.current = n, this.updatedAt = nt.now(), this.canTrackVelocity === null && n !== void 0 && (this.canTrackVelocity = V0(this.current));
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
  on(n, i) {
    this.events[n] || (this.events[n] = new cc());
    const s = this.events[n].add(i);
    return n === "change" ? () => {
      s(), _e.read(() => {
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
  attach(n, i) {
    this.passiveEffect = n, this.stopPassiveEffect = i;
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
  setWithVelocity(n, i, s) {
    this.set(i), this.prev = void 0, this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(n, i = !0) {
    this.updateAndNotify(n), this.prev = n, this.prevUpdatedAt = this.prevFrameValue = void 0, i && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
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
    const i = Math.min(this.updatedAt - this.prevUpdatedAt, nf);
    return /* @__PURE__ */ yh(parseFloat(this.current) - parseFloat(this.prevFrameValue), i);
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
    return this.stop(), new Promise((i) => {
      this.hasAnimated = !0, this.animation = n(i), this.events.animationStart && this.events.animationStart.notify();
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
    var n, i;
    (n = this.dependents) == null || n.clear(), (i = this.events.destroy) == null || i.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function _n(r, n) {
  return new I0(r, n);
}
function Zh(r, n) {
  if (r != null && r.inherit && n) {
    const { inherit: i, ...s } = r;
    return { ...n, ...s };
  }
  return r;
}
function xc(r, n) {
  const i = (r == null ? void 0 : r[n]) ?? (r == null ? void 0 : r.default) ?? r;
  return i !== r ? Zh(i, r) : i;
}
const F0 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, O0 = (r) => ({
  type: "spring",
  stiffness: 550,
  damping: r === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), B0 = {
  type: "keyframes",
  duration: 0.8
}, $0 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, U0 = (r, { keyframes: n }) => n.length > 2 ? B0 : Tn.has(r) ? r.startsWith("scale") ? O0(n[1]) : F0 : $0, W0 = /* @__PURE__ */ new Set([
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
function H0(r) {
  for (const n in r)
    if (!W0.has(n))
      return !0;
  return !1;
}
const wc = (r, n, i, s = {}, c, p) => (u) => {
  const f = xc(s, r) || {}, m = f.delay || s.delay || 0;
  let { elapsed: v = 0 } = s;
  v = v - /* @__PURE__ */ ut(m);
  const y = {
    keyframes: Array.isArray(i) ? i : [null, i],
    ease: "easeOut",
    velocity: n.getVelocity(),
    ...f,
    delay: -v,
    onUpdate: (w) => {
      n.set(w), f.onUpdate && f.onUpdate(w);
    },
    onComplete: () => {
      u(), f.onComplete && f.onComplete();
    },
    name: r,
    motionValue: n,
    element: p ? void 0 : c
  };
  H0(f) || Object.assign(y, U0(r, y)), y.duration && (y.duration = /* @__PURE__ */ ut(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ ut(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let x = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (Bl(y), y.delay === 0 && (x = !0)), (_r.instantAnimations || _r.skipAnimations || c != null && c.shouldSkipAnimations || f.skipAnimations) && (x = !0, Bl(y), y.delay = 0), y.allowFlatten = !f.type && !f.ease, x && !p && n.get() !== void 0) {
    const w = ua(y.keyframes, f);
    if (w !== void 0) {
      _e.update(() => {
        y.onUpdate(w), y.onComplete();
      });
      return;
    }
  }
  return f.isSync ? new na(y) : new D0(y);
}, K0 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function G0(r) {
  const n = K0.exec(r);
  if (!n)
    return [,];
  const [, i, s, c] = n;
  return [`--${i ?? s}`, c];
}
const Y0 = 4;
function Jh(r, n, i = 1) {
  kr(i <= Y0, `Max CSS variable fallback depth detected in property "${r}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, c] = G0(r);
  if (!s)
    return;
  const p = window.getComputedStyle(n).getPropertyValue(s);
  if (p) {
    const u = p.trim();
    return hh(u) ? parseFloat(u) : u;
  }
  return pc(c) ? Jh(c, n, i + 1) : c;
}
function of(r) {
  const n = [{}, {}];
  return r == null || r.values.forEach((i, s) => {
    n[0][s] = i.get(), n[1][s] = i.getVelocity();
  }), n;
}
function bc(r, n, i, s) {
  if (typeof n == "function") {
    const [c, p] = of(s);
    n = n(i !== void 0 ? i : r.custom, c, p);
  }
  if (typeof n == "string" && (n = r.variants && r.variants[n]), typeof n == "function") {
    const [c, p] = of(s);
    n = n(i !== void 0 ? i : r.custom, c, p);
  }
  return n;
}
function Wr(r, n, i) {
  const s = r.getProps();
  return bc(s, n, i !== void 0 ? i : s.custom, r);
}
const em = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Cn
]), $l = (r) => Array.isArray(r);
function q0(r, n, i) {
  r.hasValue(n) ? r.getValue(n).set(i) : r.addValue(n, _n(i));
}
function X0(r) {
  return $l(r) ? r[r.length - 1] || 0 : r;
}
function Q0(r, n) {
  const i = Wr(r, n);
  let { transitionEnd: s = {}, transition: c = {}, ...p } = i || {};
  p = { ...p, ...s };
  for (const u in p) {
    const f = X0(p[u]);
    q0(r, u, f);
  }
}
const Ye = (r) => !!(r && r.getVelocity);
function Z0(r) {
  return !!(Ye(r) && r.add);
}
function Ul(r, n) {
  const i = r.getValue("willChange");
  if (Z0(i))
    return i.add(n);
  if (!i && _r.WillChange) {
    const s = new _r.WillChange("auto");
    r.addValue("willChange", s), s.add(n);
  }
}
function kc(r) {
  return r.replace(/([A-Z])/g, (n) => `-${n.toLowerCase()}`);
}
const J0 = "framerAppearId", tm = "data-" + kc(J0);
function rm(r) {
  return r.props[tm];
}
function ex({ protectedKeys: r, needsAnimating: n }, i) {
  const s = r.hasOwnProperty(i) && n[i] !== !0;
  return n[i] = !1, s;
}
function nm(r, n, { delay: i = 0, transitionOverride: s, type: c } = {}) {
  let { transition: p, transitionEnd: u, ...f } = n;
  const m = r.getDefaultTransition();
  p = p ? Zh(p, m) : m;
  const v = p == null ? void 0 : p.reduceMotion, y = p == null ? void 0 : p.skipAnimations;
  s && (p = s);
  const x = [], w = c && r.animationState && r.animationState.getState()[c], C = p == null ? void 0 : p.path;
  C && C.animateVisualElement(r, f, p, i, x);
  for (const P in f) {
    const z = r.getValue(P, r.latestValues[P] ?? null), M = f[P];
    if (M === void 0 || w && ex(w, P))
      continue;
    const D = {
      delay: i,
      ...xc(p || {}, P)
    };
    y && (D.skipAnimations = !0);
    const K = z.get();
    if (K !== void 0 && !z.isAnimating() && !Array.isArray(M) && M === K && !D.velocity) {
      _e.update(() => z.set(M));
      continue;
    }
    let U = !1;
    if (window.MotionHandoffAnimation) {
      const oe = rm(r);
      if (oe) {
        const J = window.MotionHandoffAnimation(oe, P, _e);
        J !== null && (D.startTime = J, U = !0);
      }
    }
    Ul(r, P);
    const $ = v ?? r.shouldReduceMotion;
    z.start(wc(P, z, M, $ && em.has(P) ? { type: !1 } : D, r, U));
    const X = z.animation;
    X && x.push(X);
  }
  if (u) {
    const P = () => _e.update(() => {
      u && Q0(r, u);
    });
    x.length ? Promise.all(x).then(P) : P();
  }
  return x;
}
function Wl(r, n, i = {}) {
  var m;
  const s = Wr(r, n, i.type === "exit" ? (m = r.presenceContext) == null ? void 0 : m.custom : void 0);
  let { transition: c = r.getDefaultTransition() || {} } = s || {};
  i.transitionOverride && (c = i.transitionOverride);
  const p = s ? () => Promise.all(nm(r, s, i)) : () => Promise.resolve(), u = r.variantChildren && r.variantChildren.size ? (v = 0) => {
    const { delayChildren: y = 0, staggerChildren: x, staggerDirection: w } = c;
    return tx(r, n, v, y, x, w, i);
  } : () => Promise.resolve(), { when: f } = c;
  if (f) {
    const [v, y] = f === "beforeChildren" ? [p, u] : [u, p];
    return v().then(() => y());
  } else
    return Promise.all([p(), u(i.delay)]);
}
function tx(r, n, i = 0, s = 0, c = 0, p = 1, u) {
  const f = [];
  for (const m of r.variantChildren)
    m.notify("AnimationStart", n), f.push(Wl(m, n, {
      ...u,
      delay: i + (typeof s == "function" ? 0 : s) + Qh(r.variantChildren, m, s, c, p)
    }).then(() => m.notify("AnimationComplete", n)));
  return Promise.all(f);
}
function rx(r, n, i = {}) {
  r.notify("AnimationStart", n);
  let s;
  if (Array.isArray(n)) {
    const c = n.map((p) => Wl(r, p, i));
    s = Promise.all(c);
  } else if (typeof n == "string")
    s = Wl(r, n, i);
  else {
    const c = typeof n == "function" ? Wr(r, n, i.custom) : n;
    s = Promise.all(nm(r, c, i));
  }
  return s.then(() => {
    r.notify("AnimationComplete", n);
  });
}
const nx = {
  test: (r) => r === "auto",
  parse: (r) => r
}, om = (r) => (n) => n.test(r), im = [Sn, Z, Ut, er, Py, Ey, nx], af = (r) => im.find(om(r));
function ox(r) {
  return typeof r == "number" ? r === 0 : r !== null ? r === "none" || r === "0" || gh(r) : !0;
}
const ix = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function ax(r) {
  const [n, i] = r.slice(0, -1).split("(");
  if (n === "drop-shadow")
    return r;
  const [s] = i.match(fc) || [];
  if (!s)
    return r;
  const c = i.replace(s, "");
  let p = ix.has(n) ? 1 : 0;
  return s !== i && (p *= 100), n + "(" + p + c + ")";
}
const sx = /\b([a-z-]*)\(.*?\)/gu, Hl = {
  ...Nt,
  getAnimatableNone: (r) => {
    const n = r.match(sx);
    return n ? n.map(ax).join(" ") : r;
  }
}, Kl = {
  ...Nt,
  getAnimatableNone: (r) => {
    const n = Nt.parse(r);
    return Nt.createTransformer(r)(n.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, sf = {
  ...Sn,
  transform: Math.round
}, lx = {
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
  scale: Bi,
  scaleX: Bi,
  scaleY: Bi,
  scaleZ: Bi,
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
}, oa = {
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
  ...lx,
  zIndex: sf,
  // SVG
  fillOpacity: bo,
  strokeOpacity: bo,
  numOctaves: sf
}, cx = {
  ...oa,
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
}, am = (r) => cx[r], dx = /* @__PURE__ */ new Set([Hl, Kl]);
function sm(r, n) {
  let i = am(r);
  return dx.has(i) || (i = Nt), i.getAnimatableNone ? i.getAnimatableNone(n) : void 0;
}
const ux = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function px(r, n, i) {
  let s = 0, c;
  for (; s < r.length && !c; ) {
    const p = r[s];
    typeof p == "string" && !ux.has(p) && kn(p).values.length && (c = r[s]), s++;
  }
  if (c && i)
    for (const p of n)
      r[p] = sm(i, c);
}
class fx extends yc {
  constructor(n, i, s, c, p) {
    super(n, i, s, c, p, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, element: i, name: s } = this;
    if (!i || !i.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < n.length; y++) {
      let x = n[y];
      if (typeof x == "string" && (x = x.trim(), pc(x))) {
        const w = Jh(x, i.current);
        w !== void 0 && (n[y] = w), y === n.length - 1 && (this.finalKeyframe = x);
      }
    }
    if (this.resolveNoneKeyframes(), !em.has(s) || n.length !== 2)
      return;
    const [c, p] = n, u = af(c), f = af(p), m = Hp(c), v = Hp(p);
    if (m !== v && br[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (u !== f)
      if (ef(u) && ef(f))
        for (let y = 0; y < n.length; y++) {
          const x = n[y];
          typeof x == "string" && (n[y] = parseFloat(x));
        }
      else br[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: n, name: i } = this, s = [];
    for (let c = 0; c < n.length; c++)
      (n[c] === null || ox(n[c])) && s.push(c);
    s.length && px(n, s, i);
  }
  measureInitialState() {
    const { element: n, unresolvedKeyframes: i, name: s } = this;
    if (!n || !n.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = br[s](n.measureViewportBox(), window.getComputedStyle(n.current)), i[0] = this.measuredOrigin;
    const c = i[i.length - 1];
    c !== void 0 && n.getValue(s, c).jump(c, !1);
  }
  measureEndState() {
    var f;
    const { element: n, name: i, unresolvedKeyframes: s } = this;
    if (!n || !n.current)
      return;
    const c = n.getValue(i);
    c && c.jump(this.measuredOrigin, !1);
    const p = s.length - 1, u = s[p];
    s[p] = br[i](n.measureViewportBox(), window.getComputedStyle(n.current)), u !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = u), (f = this.removedTransforms) != null && f.length && this.removedTransforms.forEach(([m, v]) => {
      n.getValue(m).set(v);
    }), this.resolveNoneKeyframes();
  }
}
const _c = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Sc(r, n, i) {
  if (r == null)
    return [];
  if (r instanceof EventTarget)
    return [r];
  if (typeof r == "string") {
    const c = document.querySelectorAll(r);
    return c ? Array.from(c) : [];
  }
  return Array.from(r).filter((s) => s != null);
}
const Gl = (r, n) => n && typeof r == "number" ? n.transform(r) : r;
function Ki(r) {
  return mh(r) && "offsetHeight" in r && !("ownerSVGElement" in r);
}
const { schedule: Cc } = /* @__PURE__ */ jh(queueMicrotask, !1), Lt = {
  x: !1,
  y: !1
};
function lm() {
  return Lt.x || Lt.y;
}
function hx(r) {
  return r === "x" || r === "y" ? Lt[r] ? null : (Lt[r] = !0, () => {
    Lt[r] = !1;
  }) : Lt.x || Lt.y ? null : (Lt.x = Lt.y = !0, () => {
    Lt.x = Lt.y = !1;
  });
}
function cm(r, n) {
  const i = Sc(r), s = new AbortController(), c = {
    passive: !0,
    ...n,
    signal: s.signal
  };
  return [i, c, () => s.abort()];
}
function mx(r) {
  return !(r.pointerType === "touch" || lm());
}
function gx(r, n, i = {}) {
  const [s, c, p] = cm(r, i);
  return s.forEach((u) => {
    let f = !1, m = !1, v;
    const y = () => {
      u.removeEventListener("pointerleave", P);
    }, x = (M) => {
      v && (v(M), v = void 0), y();
    }, w = (M) => {
      f = !1, window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), m && (m = !1, x(M));
    }, C = () => {
      f = !0, window.addEventListener("pointerup", w, c), window.addEventListener("pointercancel", w, c);
    }, P = (M) => {
      if (M.pointerType !== "touch") {
        if (f) {
          m = !0;
          return;
        }
        x(M);
      }
    }, z = (M) => {
      if (!mx(M))
        return;
      m = !1;
      const D = n(u, M);
      typeof D == "function" && (v = D, u.addEventListener("pointerleave", P, c));
    };
    u.addEventListener("pointerenter", z, c), u.addEventListener("pointerdown", C, c);
  }), p;
}
const dm = (r, n) => n ? r === n ? !0 : dm(r, n.parentElement) : !1, Tc = (r) => r.pointerType === "mouse" ? typeof r.button != "number" || r.button <= 0 : r.isPrimary !== !1, vx = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function yx(r) {
  return vx.has(r.tagName) || r.isContentEditable === !0;
}
const xx = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function wx(r) {
  return xx.has(r.tagName) || r.isContentEditable === !0;
}
const Gi = /* @__PURE__ */ new WeakSet();
function lf(r) {
  return (n) => {
    n.key === "Enter" && r(n);
  };
}
function xl(r, n) {
  r.dispatchEvent(new PointerEvent("pointer" + n, { isPrimary: !0, bubbles: !0 }));
}
const bx = (r, n) => {
  const i = r.currentTarget;
  if (!i)
    return;
  const s = lf(() => {
    if (Gi.has(i))
      return;
    xl(i, "down");
    const c = lf(() => {
      xl(i, "up");
    }), p = () => xl(i, "cancel");
    i.addEventListener("keyup", c, n), i.addEventListener("blur", p, n);
  });
  i.addEventListener("keydown", s, n), i.addEventListener("blur", () => i.removeEventListener("keydown", s), n);
};
function cf(r) {
  return Tc(r) && !lm();
}
const df = /* @__PURE__ */ new WeakSet();
function kx(r, n, i = {}) {
  const [s, c, p] = cm(r, i), u = (f) => {
    const m = f.currentTarget;
    if (!cf(f) || df.has(f))
      return;
    Gi.add(m), i.stopPropagation && df.add(f);
    const v = n(m, f), y = { ...c, capture: !0 }, x = (P, z) => {
      window.removeEventListener("pointerup", w, y), window.removeEventListener("pointercancel", C, y), Gi.has(m) && Gi.delete(m), cf(P) && typeof v == "function" && v(P, { success: z });
    }, w = (P) => {
      x(P, m === window || m === document || i.useGlobalTarget || dm(m, P.target));
    }, C = (P) => {
      x(P, !1);
    };
    window.addEventListener("pointerup", w, y), window.addEventListener("pointercancel", C, y);
  };
  return s.forEach((f) => {
    (i.useGlobalTarget ? window : f).addEventListener("pointerdown", u, c), Ki(f) && (f.addEventListener("focus", (v) => bx(v, c)), !yx(f) && !f.hasAttribute("tabindex") && (f.tabIndex = 0));
  }), p;
}
function Ec(r) {
  return mh(r) && "ownerSVGElement" in r;
}
const Yi = /* @__PURE__ */ new WeakMap();
let wr;
const um = (r, n, i) => (s, c) => c && c[0] ? c[0][r + "Size"] : Ec(s) && "getBBox" in s ? s.getBBox()[n] : s[i], _x = /* @__PURE__ */ um("inline", "width", "offsetWidth"), Sx = /* @__PURE__ */ um("block", "height", "offsetHeight");
function Cx({ target: r, borderBoxSize: n }) {
  var i;
  (i = Yi.get(r)) == null || i.forEach((s) => {
    s(r, {
      get width() {
        return _x(r, n);
      },
      get height() {
        return Sx(r, n);
      }
    });
  });
}
function Tx(r) {
  r.forEach(Cx);
}
function Ex() {
  typeof ResizeObserver > "u" || (wr = new ResizeObserver(Tx));
}
function Px(r, n) {
  wr || Ex();
  const i = Sc(r);
  return i.forEach((s) => {
    let c = Yi.get(s);
    c || (c = /* @__PURE__ */ new Set(), Yi.set(s, c)), c.add(n), wr == null || wr.observe(s);
  }), () => {
    i.forEach((s) => {
      const c = Yi.get(s);
      c == null || c.delete(n), c != null && c.size || wr == null || wr.unobserve(s);
    });
  };
}
const qi = /* @__PURE__ */ new Set();
let xn;
function jx() {
  xn = () => {
    const r = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    qi.forEach((n) => n(r));
  }, window.addEventListener("resize", xn);
}
function Mx(r) {
  return qi.add(r), xn || jx(), () => {
    qi.delete(r), !qi.size && typeof xn == "function" && (window.removeEventListener("resize", xn), xn = void 0);
  };
}
function uf(r, n) {
  return typeof r == "function" ? Mx(r) : Px(r, n);
}
function zx(r) {
  return Ec(r) && r.tagName === "svg";
}
const Rx = [...im, Ie, Nt], Ax = (r) => Rx.find(om(r)), pf = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), wn = () => ({
  x: pf(),
  y: pf()
}), ff = () => ({ min: 0, max: 0 }), Be = () => ({
  x: ff(),
  y: ff()
}), Lx = /* @__PURE__ */ new WeakMap();
function pa(r) {
  return r !== null && typeof r == "object" && typeof r.start == "function";
}
function ko(r) {
  return typeof r == "string" || Array.isArray(r);
}
const Pc = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], jc = ["initial", ...Pc];
function fa(r) {
  return pa(r.animate) || jc.some((n) => ko(r[n]));
}
function pm(r) {
  return !!(fa(r) || r.variants);
}
function Nx(r, n, i) {
  for (const s in n) {
    const c = n[s], p = i[s];
    if (Ye(c))
      r.addValue(s, c);
    else if (Ye(p))
      r.addValue(s, _n(c, { owner: r }));
    else if (p !== c)
      if (r.hasValue(s)) {
        const u = r.getValue(s);
        u.liveStyle === !0 ? u.jump(c) : u.hasAnimated || u.set(c);
      } else {
        const u = r.getStaticValue(s);
        r.addValue(s, _n(u !== void 0 ? u : c, { owner: r }));
      }
  }
  for (const s in i)
    n[s] === void 0 && r.removeValue(s);
  return n;
}
const ia = { current: null }, Mc = { current: !1 }, Dx = typeof window < "u";
function fm() {
  if (Mc.current = !0, !!Dx)
    if (window.matchMedia) {
      const r = window.matchMedia("(prefers-reduced-motion)"), n = () => ia.current = r.matches;
      r.addEventListener("change", n), n();
    } else
      ia.current = !1;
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
let aa = {};
function hm(r) {
  aa = r;
}
function Vx() {
  return aa;
}
class Ix {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(n, i, s) {
    return {};
  }
  constructor({ parent: n, props: i, presenceContext: s, reducedMotionConfig: c, skipAnimations: p, blockInitialAnimation: u, visualState: f }, m = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = yc, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const C = nt.now();
      this.renderScheduledAt < C && (this.renderScheduledAt = C, _e.render(this.render, !1, !0));
    };
    const { latestValues: v, renderState: y } = f;
    this.latestValues = v, this.baseTarget = { ...v }, this.initialValues = i.initial ? { ...v } : {}, this.renderState = y, this.parent = n, this.props = i, this.presenceContext = s, this.depth = n ? n.depth + 1 : 0, this.reducedMotionConfig = c, this.skipAnimationsConfig = p, this.options = m, this.blockInitialAnimation = !!u, this.isControllingVariants = fa(i), this.isVariantNode = pm(i), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(n && n.current);
    const { willChange: x, ...w } = this.scrapeMotionValuesFromProps(i, {}, this);
    for (const C in w) {
      const P = w[C];
      v[C] !== void 0 && Ye(P) && P.set(v[C]);
    }
  }
  mount(n) {
    var i, s;
    if (this.hasBeenMounted)
      for (const c in this.initialValues)
        (i = this.values.get(c)) == null || i.jump(this.initialValues[c]), this.latestValues[c] = this.initialValues[c];
    this.current = n, Lx.set(n, this), this.projection && !this.projection.instance && this.projection.mount(n), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((c, p) => this.bindToMotionValue(p, c)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Mc.current || fm(), this.shouldReduceMotion = ia.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (s = this.parent) == null || s.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var n;
    this.projection && this.projection.unmount(), Sr(this.notifyUpdate), Sr(this.render), this.valueSubscriptions.forEach((i) => i()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (n = this.parent) == null || n.removeChild(this);
    for (const i in this.events)
      this.events[i].clear();
    for (const i in this.features) {
      const s = this.features[i];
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
  bindToMotionValue(n, i) {
    if (this.valueSubscriptions.has(n) && this.valueSubscriptions.get(n)(), i.accelerate && Xh.has(n) && this.current instanceof HTMLElement) {
      const { factory: u, keyframes: f, times: m, ease: v, duration: y } = i.accelerate, x = new Yh({
        element: this.current,
        name: n,
        keyframes: f,
        times: m,
        ease: v,
        duration: /* @__PURE__ */ ut(y)
      }), w = u(x);
      this.valueSubscriptions.set(n, () => {
        w(), x.cancel();
      });
      return;
    }
    const s = Tn.has(n);
    s && this.onBindTransform && this.onBindTransform();
    const c = i.on("change", (u) => {
      this.latestValues[n] = u, this.props.onUpdate && _e.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let p;
    typeof window < "u" && window.MotionCheckAppearSync && (p = window.MotionCheckAppearSync(this, n, i)), this.valueSubscriptions.set(n, () => {
      c(), p && p();
    });
  }
  sortNodePosition(n) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== n.type ? 0 : this.sortInstanceNodePosition(this.current, n.current);
  }
  updateFeatures() {
    let n = "animation";
    for (n in aa) {
      const i = aa[n];
      if (!i)
        continue;
      const { isEnabled: s, Feature: c } = i;
      if (!this.features[n] && c && s(this.props) && (this.features[n] = new c(this)), this.features[n]) {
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
  setStaticValue(n, i) {
    this.latestValues[n] = i;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(n, i) {
    (n.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = n, this.prevPresenceContext = this.presenceContext, this.presenceContext = i;
    for (let s = 0; s < hf.length; s++) {
      const c = hf[s];
      this.propEventSubscriptions[c] && (this.propEventSubscriptions[c](), delete this.propEventSubscriptions[c]);
      const p = "on" + c, u = n[p];
      u && (this.propEventSubscriptions[c] = this.on(c, u));
    }
    this.prevMotionValues = Nx(this, this.scrapeMotionValuesFromProps(n, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    const i = this.getClosestVariantNode();
    if (i)
      return i.variantChildren && i.variantChildren.add(n), () => i.variantChildren.delete(n);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(n, i) {
    const s = this.values.get(n);
    i !== s && (s && this.removeValue(n), this.bindToMotionValue(n, i), this.values.set(n, i), this.latestValues[n] = i.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(n) {
    this.values.delete(n);
    const i = this.valueSubscriptions.get(n);
    i && (i(), this.valueSubscriptions.delete(n)), delete this.latestValues[n], this.removeValueFromRenderState(n, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(n) {
    return this.values.has(n);
  }
  getValue(n, i) {
    if (this.props.values && this.props.values[n])
      return this.props.values[n];
    let s = this.values.get(n);
    return s === void 0 && i !== void 0 && (s = _n(i === null ? void 0 : i, { owner: this }), this.addValue(n, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(n, i) {
    let s = this.latestValues[n] !== void 0 || !this.current ? this.latestValues[n] : this.getBaseTargetFromProps(this.props, n) ?? this.readValueFromInstance(this.current, n, this.options);
    return s != null && (typeof s == "string" && (hh(s) || gh(s)) ? s = parseFloat(s) : !Ax(s) && Nt.test(i) && (s = sm(n, i)), this.setBaseTarget(n, Ye(s) ? s.get() : s)), Ye(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(n, i) {
    this.baseTarget[n] = i;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(n) {
    var p;
    const { initial: i } = this.props;
    let s;
    if (typeof i == "string" || typeof i == "object") {
      const u = bc(this.props, i, (p = this.presenceContext) == null ? void 0 : p.custom);
      u && (s = u[n]);
    }
    if (i && s !== void 0)
      return s;
    const c = this.getBaseTargetFromProps(this.props, n);
    return c !== void 0 && !Ye(c) ? c : this.initialValues[n] !== void 0 && s === void 0 ? void 0 : this.baseTarget[n];
  }
  on(n, i) {
    return this.events[n] || (this.events[n] = new cc()), this.events[n].add(i);
  }
  notify(n, ...i) {
    this.events[n] && this.events[n].notify(...i);
  }
  scheduleRenderMicrotask() {
    Cc.render(this.render);
  }
}
class mm extends Ix {
  constructor() {
    super(...arguments), this.KeyframeResolver = fx;
  }
  sortInstanceNodePosition(n, i) {
    return n.compareDocumentPosition(i) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(n, i) {
    const s = n.style;
    return s ? s[i] : void 0;
  }
  removeValueFromRenderState(n, { vars: i, style: s }) {
    delete i[n], delete s[n];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: n } = this.props;
    Ye(n) && (this.childSubscription = n.on("change", (i) => {
      this.current && (this.current.textContent = `${i}`);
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
function gm({ top: r, left: n, right: i, bottom: s }) {
  return {
    x: { min: n, max: i },
    y: { min: r, max: s }
  };
}
function Fx({ x: r, y: n }) {
  return { top: n.min, right: r.max, bottom: n.max, left: r.min };
}
function Ox(r, n) {
  if (!n)
    return r;
  const i = n({ x: r.left, y: r.top }), s = n({ x: r.right, y: r.bottom });
  return {
    top: i.y,
    left: i.x,
    bottom: s.y,
    right: s.x
  };
}
function wl(r) {
  return r === void 0 || r === 1;
}
function Yl({ scale: r, scaleX: n, scaleY: i }) {
  return !wl(r) || !wl(n) || !wl(i);
}
function Or(r) {
  return Yl(r) || vm(r) || r.z || r.rotate || r.rotateX || r.rotateY || r.skewX || r.skewY;
}
function vm(r) {
  return mf(r.x) || mf(r.y);
}
function mf(r) {
  return r && r !== "0%";
}
function sa(r, n, i) {
  const s = r - i, c = n * s;
  return i + c;
}
function gf(r, n, i, s, c) {
  return c !== void 0 && (r = sa(r, c, s)), sa(r, i, s) + n;
}
function ql(r, n = 0, i = 1, s, c) {
  r.min = gf(r.min, n, i, s, c), r.max = gf(r.max, n, i, s, c);
}
function ym(r, { x: n, y: i }) {
  ql(r.x, n.translate, n.scale, n.originPoint), ql(r.y, i.translate, i.scale, i.originPoint);
}
const vf = 0.999999999999, yf = 1.0000000000001;
function Bx(r, n, i, s = !1) {
  var f;
  const c = i.length;
  if (!c)
    return;
  n.x = n.y = 1;
  let p, u;
  for (let m = 0; m < c; m++) {
    p = i[m], u = p.projectionDelta;
    const { visualElement: v } = p.options;
    v && v.props.style && v.props.style.display === "contents" || (s && p.options.layoutScroll && p.scroll && p !== p.root && ($t(r.x, -p.scroll.offset.x), $t(r.y, -p.scroll.offset.y)), u && (n.x *= u.x.scale, n.y *= u.y.scale, ym(r, u)), s && Or(p.latestValues) && Xi(r, p.latestValues, (f = p.layout) == null ? void 0 : f.layoutBox));
  }
  n.x < yf && n.x > vf && (n.x = 1), n.y < yf && n.y > vf && (n.y = 1);
}
function $t(r, n) {
  r.min += n, r.max += n;
}
function xf(r, n, i, s, c = 0.5) {
  const p = ke(r.min, r.max, c);
  ql(r, n, i, p, s);
}
function wf(r, n) {
  return typeof r == "string" ? parseFloat(r) / 100 * (n.max - n.min) : r;
}
function Xi(r, n, i) {
  const s = i ?? r;
  xf(r.x, wf(n.x, s.x), n.scaleX, n.scale, n.originX), xf(r.y, wf(n.y, s.y), n.scaleY, n.scale, n.originY);
}
function xm(r, n) {
  return gm(Ox(r.getBoundingClientRect(), n));
}
function $x(r, n, i) {
  const s = xm(r, i), { scroll: c } = n;
  return c && ($t(s.x, c.offset.x), $t(s.y, c.offset.y)), s;
}
const Ux = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Wx = Cn.length;
function Hx(r, n, i) {
  let s = "", c = !0;
  for (let u = 0; u < Wx; u++) {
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
    if (!v || i) {
      const y = Gl(m, oa[f]);
      if (!v) {
        c = !1;
        const x = Ux[f] || f;
        s += `${x}(${y}) `;
      }
      i && (n[f] = y);
    }
  }
  const p = r.pathRotation;
  return p && (c = !1, s += `rotate(${Gl(p, oa.pathRotation)}) `), s = s.trim(), i ? s = i(n, c ? "" : s) : c && (s = "none"), s;
}
function zc(r, n, i) {
  const { style: s, vars: c, transformOrigin: p } = r;
  let u = !1, f = !1;
  for (const m in n) {
    const v = n[m];
    if (Tn.has(m)) {
      u = !0;
      continue;
    } else if (zh(m)) {
      c[m] = v;
      continue;
    } else {
      const y = Gl(v, oa[m]);
      m.startsWith("origin") ? (f = !0, p[m] = y) : s[m] = y;
    }
  }
  if (n.transform || (u || i ? s.transform = Hx(n, r.transform, i) : s.transform && (s.transform = "none")), f) {
    const { originX: m = "50%", originY: v = "50%", originZ: y = 0 } = p;
    s.transformOrigin = `${m} ${v} ${y}`;
  }
}
function wm(r, { style: n, vars: i }, s, c) {
  const p = r.style;
  let u;
  for (u in n)
    p[u] = n[u];
  c == null || c.applyProjectionStyles(p, s);
  for (u in i)
    p.setProperty(u, i[u]);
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
    const i = bf(r, n.target.x), s = bf(r, n.target.y);
    return `${i}% ${s}%`;
  }
}, Kx = {
  correct: (r, { treeScale: n, projectionDelta: i }) => {
    const s = r, c = Nt.parse(r);
    if (c.length > 5)
      return s;
    const p = Nt.createTransformer(r), u = typeof c[0] != "number" ? 1 : 0, f = i.x.scale * n.x, m = i.y.scale * n.y;
    c[0 + u] /= f, c[1 + u] /= m;
    const v = ke(f, m, 0.5);
    return typeof c[2 + u] == "number" && (c[2 + u] /= v), typeof c[3 + u] == "number" && (c[3 + u] /= v), p(c);
  }
}, Xl = {
  borderRadius: {
    ...ho,
    applyTo: [..._c]
  },
  borderTopLeftRadius: ho,
  borderTopRightRadius: ho,
  borderBottomLeftRadius: ho,
  borderBottomRightRadius: ho,
  boxShadow: Kx
};
function bm(r, { layout: n, layoutId: i }) {
  return Tn.has(r) || r.startsWith("origin") || (n || i !== void 0) && (!!Xl[r] || r === "opacity");
}
function Rc(r, n, i) {
  var u;
  const s = r.style, c = n == null ? void 0 : n.style, p = {};
  if (!s)
    return p;
  for (const f in s)
    (Ye(s[f]) || c && Ye(c[f]) || bm(f, r) || ((u = i == null ? void 0 : i.getValue(f)) == null ? void 0 : u.liveStyle) !== void 0) && (p[f] = s[f]);
  return p;
}
function Gx(r) {
  return window.getComputedStyle(r);
}
class Yx extends mm {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = wm;
  }
  mount(n) {
    kr(!!n.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(n);
  }
  readValueFromInstance(n, i) {
    var s;
    if (Tn.has(i))
      return (s = this.projection) != null && s.isProjecting ? Dl(i) : h0(n, i);
    {
      const c = Gx(n), p = (zh(i) ? c.getPropertyValue(i) : c[i]) || 0;
      return typeof p == "string" ? p.trim() : p;
    }
  }
  measureInstanceViewportBox(n, { transformPagePoint: i }) {
    return xm(n, i);
  }
  build(n, i, s) {
    zc(n, i, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(n, i, s) {
    return Rc(n, i, s);
  }
}
const qx = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Xx = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Qx(r, n, i = 1, s = 0, c = !0) {
  r.pathLength = 1;
  const p = c ? qx : Xx;
  r[p.offset] = `${-s}`, r[p.array] = `${n} ${i}`;
}
const Zx = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function km(r, {
  attrX: n,
  attrY: i,
  attrScale: s,
  pathLength: c,
  pathSpacing: p = 1,
  pathOffset: u = 0,
  // This is object creation, which we try to avoid per-frame.
  ...f
}, m, v, y) {
  if (zc(r, f, v), m) {
    r.style.viewBox && (r.attrs.viewBox = r.style.viewBox);
    return;
  }
  r.attrs = r.style, r.style = {};
  const { attrs: x, style: w } = r;
  x.transform && (w.transform = x.transform, delete x.transform), (w.transform || x.transformOrigin) && (w.transformOrigin = x.transformOrigin ?? "50% 50%", delete x.transformOrigin), w.transform && (w.transformBox = (y == null ? void 0 : y.transformBox) ?? "fill-box", delete x.transformBox);
  for (const C of Zx)
    x[C] !== void 0 && (w[C] = x[C], delete x[C]);
  n !== void 0 && (x.x = n), i !== void 0 && (x.y = i), s !== void 0 && (x.scale = s), c !== void 0 && Qx(x, c, p, u, !1);
}
const _m = /* @__PURE__ */ new Set([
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
]), Sm = (r) => typeof r == "string" && r.toLowerCase() === "svg";
function Jx(r, n, i, s) {
  wm(r, n, void 0, s);
  for (const c in n.attrs)
    r.setAttribute(_m.has(c) ? c : kc(c), n.attrs[c]);
}
function Cm(r, n, i) {
  const s = Rc(r, n, i);
  for (const c in r)
    if (Ye(r[c]) || Ye(n[c])) {
      const p = Cn.indexOf(c) !== -1 ? "attr" + c.charAt(0).toUpperCase() + c.substring(1) : c;
      s[p] = r[c];
    }
  return s;
}
class ew extends mm {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Be;
  }
  getBaseTargetFromProps(n, i) {
    return n[i];
  }
  readValueFromInstance(n, i) {
    if (Tn.has(i)) {
      const s = am(i);
      return s && s.default || 0;
    }
    return i = _m.has(i) ? i : kc(i), n.getAttribute(i);
  }
  scrapeMotionValuesFromProps(n, i, s) {
    return Cm(n, i, s);
  }
  build(n, i, s) {
    km(n, i, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(n, i, s, c) {
    Jx(n, i, s, c);
  }
  mount(n) {
    this.isSVGTag = Sm(n.tagName), super.mount(n);
  }
}
const tw = jc.length;
function Tm(r) {
  if (!r)
    return;
  if (!r.isControllingVariants) {
    const i = r.parent ? Tm(r.parent) || {} : {};
    return r.props.initial !== void 0 && (i.initial = r.props.initial), i;
  }
  const n = {};
  for (let i = 0; i < tw; i++) {
    const s = jc[i], c = r.props[s];
    (ko(c) || c === !1) && (n[s] = c);
  }
  return n;
}
function Em(r, n) {
  if (!Array.isArray(n))
    return !1;
  const i = n.length;
  if (i !== r.length)
    return !1;
  for (let s = 0; s < i; s++)
    if (n[s] !== r[s])
      return !1;
  return !0;
}
const rw = [...Pc].reverse(), nw = Pc.length;
function ow(r) {
  return (n) => Promise.all(n.map(({ animation: i, options: s }) => rx(r, i, s)));
}
function iw(r) {
  let n = ow(r), i = kf(), s = !0, c = !1;
  const p = (v) => (y, x) => {
    var C;
    const w = Wr(r, x, v === "exit" ? (C = r.presenceContext) == null ? void 0 : C.custom : void 0);
    if (w) {
      const { transition: P, transitionEnd: z, ...M } = w;
      y = { ...y, ...M, ...z };
    }
    return y;
  };
  function u(v) {
    n = v(r);
  }
  function f(v) {
    const { props: y } = r, x = Tm(r.parent) || {}, w = [], C = /* @__PURE__ */ new Set();
    let P = {}, z = 1 / 0;
    for (let D = 0; D < nw; D++) {
      const K = rw[D], U = i[K], $ = y[K] !== void 0 ? y[K] : x[K], X = ko($), oe = K === v ? U.isActive : null;
      oe === !1 && (z = D);
      let J = $ === x[K] && $ !== y[K] && X;
      if (J && (s || c) && r.manuallyAnimateOnMount && (J = !1), U.protectedKeys = { ...P }, // If it isn't active and hasn't *just* been set as inactive
      !U.isActive && oe === null || // If we didn't and don't have any defined prop for this animation type
      !$ && !U.prevProp || // Or if the prop doesn't define an animation
      pa($) || typeof $ == "boolean")
        continue;
      if (K === "exit" && U.isActive && oe !== !0) {
        U.prevResolvedValues && (P = {
          ...P,
          ...U.prevResolvedValues
        });
        continue;
      }
      const V = aw(U.prevProp, $);
      let G = V || // If we're making this variant active, we want to always make it active
      K === v && U.isActive && !J && X || // If we removed a higher-priority variant (i is in reverse order)
      D > z && X, B = !1;
      const ue = Array.isArray($) ? $ : [$];
      let se = ue.reduce(p(K), {});
      oe === !1 && (se = {});
      const { prevResolvedValues: pe = {} } = U, ie = {
        ...pe,
        ...se
      }, de = (W) => {
        G = !0, C.has(W) && (B = !0, C.delete(W)), U.needsAnimating[W] = !0;
        const R = r.getValue(W);
        R && (R.liveStyle = !1);
      };
      for (const W in ie) {
        const R = se[W], N = pe[W];
        if (P.hasOwnProperty(W))
          continue;
        let _ = !1;
        $l(R) && $l(N) ? _ = !Em(R, N) || V : _ = R !== N, _ ? R != null ? de(W) : C.add(W) : R !== void 0 && C.has(W) ? de(W) : U.protectedKeys[W] = !0;
      }
      U.prevProp = $, U.prevResolvedValues = se, U.isActive && (P = { ...P, ...se }), (s || c) && r.blockInitialAnimation && (G = !1);
      const ye = J && V;
      G && (!ye || B) && w.push(...ue.map((W) => {
        const R = { type: K };
        if (typeof W == "string" && (s || c) && !ye && r.manuallyAnimateOnMount && r.parent) {
          const { parent: N } = r, _ = Wr(N, W);
          if (N.enteringChildren && _) {
            const { delayChildren: A } = _.transition || {};
            R.delay = Qh(N.enteringChildren, r, A);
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
      }), w.push({ animation: D });
    }
    let M = !!w.length;
    return s && (y.initial === !1 || y.initial === y.animate) && !r.manuallyAnimateOnMount && (M = !1), s = !1, c = !1, M ? n(w) : Promise.resolve();
  }
  function m(v, y) {
    var w;
    if (i[v].isActive === y)
      return Promise.resolve();
    (w = r.variantChildren) == null || w.forEach((C) => {
      var P;
      return (P = C.animationState) == null ? void 0 : P.setActive(v, y);
    }), i[v].isActive = y;
    const x = f(v);
    for (const C in i)
      i[C].protectedKeys = {};
    return x;
  }
  return {
    animateChanges: f,
    setActive: m,
    setAnimateFunction: u,
    getState: () => i,
    reset: () => {
      i = kf(), c = !0;
    }
  };
}
function aw(r, n) {
  return typeof n == "string" ? n !== r : Array.isArray(n) ? !Em(n, r) : !1;
}
function Fr(r = !1) {
  return {
    isActive: r,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function kf() {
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
function _f(r, n) {
  r.translate = n.translate, r.scale = n.scale, r.originPoint = n.originPoint, r.origin = n.origin;
}
const Pm = 1e-4, sw = 1 - Pm, lw = 1 + Pm, jm = 0.01, cw = 0 - jm, dw = 0 + jm;
function ot(r) {
  return r.max - r.min;
}
function uw(r, n, i) {
  return Math.abs(r - n) <= i;
}
function Sf(r, n, i, s = 0.5) {
  r.origin = s, r.originPoint = ke(n.min, n.max, r.origin), r.scale = ot(i) / ot(n), r.translate = ke(i.min, i.max, r.origin) - r.originPoint, (r.scale >= sw && r.scale <= lw || isNaN(r.scale)) && (r.scale = 1), (r.translate >= cw && r.translate <= dw || isNaN(r.translate)) && (r.translate = 0);
}
function yo(r, n, i, s) {
  Sf(r.x, n.x, i.x, s ? s.originX : void 0), Sf(r.y, n.y, i.y, s ? s.originY : void 0);
}
function Cf(r, n, i, s = 0) {
  const c = s ? ke(i.min, i.max, s) : i.min;
  r.min = c + n.min, r.max = r.min + ot(n);
}
function pw(r, n, i, s) {
  Cf(r.x, n.x, i.x, s == null ? void 0 : s.x), Cf(r.y, n.y, i.y, s == null ? void 0 : s.y);
}
function Tf(r, n, i, s = 0) {
  const c = s ? ke(i.min, i.max, s) : i.min;
  r.min = n.min - c, r.max = r.min + ot(n);
}
function la(r, n, i, s) {
  Tf(r.x, n.x, i.x, s == null ? void 0 : s.x), Tf(r.y, n.y, i.y, s == null ? void 0 : s.y);
}
function Ef(r, n, i, s, c) {
  return r -= n, r = sa(r, 1 / i, s), c !== void 0 && (r = sa(r, 1 / c, s)), r;
}
function fw(r, n = 0, i = 1, s = 0.5, c, p = r, u = r) {
  if (Ut.test(n) && (n = parseFloat(n), n = ke(u.min, u.max, n / 100) - u.min), typeof n != "number")
    return;
  let f = ke(p.min, p.max, s);
  r === p && (f -= n), r.min = Ef(r.min, n, i, f, c), r.max = Ef(r.max, n, i, f, c);
}
function Pf(r, n, [i, s, c], p, u) {
  fw(r, n[i], n[s], n[c], n.scale, p, u);
}
const hw = ["x", "scaleX", "originX"], mw = ["y", "scaleY", "originY"];
function jf(r, n, i, s) {
  Pf(r.x, n, hw, i ? i.x : void 0, s ? s.x : void 0), Pf(r.y, n, mw, i ? i.y : void 0, s ? s.y : void 0);
}
function Mf(r) {
  return r.translate === 0 && r.scale === 1;
}
function Mm(r) {
  return Mf(r.x) && Mf(r.y);
}
function zf(r, n) {
  return r.min === n.min && r.max === n.max;
}
function gw(r, n) {
  return zf(r.x, n.x) && zf(r.y, n.y);
}
function Rf(r, n) {
  return Math.round(r.min) === Math.round(n.min) && Math.round(r.max) === Math.round(n.max);
}
function zm(r, n) {
  return Rf(r.x, n.x) && Rf(r.y, n.y);
}
function Af(r) {
  return ot(r.x) / ot(r.y);
}
function Lf(r, n) {
  return r.translate === n.translate && r.scale === n.scale && r.originPoint === n.originPoint;
}
function Bt(r) {
  return [r("x"), r("y")];
}
function vw(r, n, i) {
  let s = "";
  const c = r.x.translate / n.x, p = r.y.translate / n.y, u = (i == null ? void 0 : i.z) || 0;
  if ((c || p || u) && (s = `translate3d(${c}px, ${p}px, ${u}px) `), (n.x !== 1 || n.y !== 1) && (s += `scale(${1 / n.x}, ${1 / n.y}) `), i) {
    const { transformPerspective: v, rotate: y, pathRotation: x, rotateX: w, rotateY: C, skewX: P, skewY: z } = i;
    v && (s = `perspective(${v}px) ${s}`), y && (s += `rotate(${y}deg) `), x && (s += `rotate(${x}deg) `), w && (s += `rotateX(${w}deg) `), C && (s += `rotateY(${C}deg) `), P && (s += `skewX(${P}deg) `), z && (s += `skewY(${z}deg) `);
  }
  const f = r.x.scale * n.x, m = r.y.scale * n.y;
  return (f !== 1 || m !== 1) && (s += `scale(${f}, ${m})`), s || "none";
}
const yw = _c.length, Nf = (r) => typeof r == "string" ? parseFloat(r) : r, Df = (r) => typeof r == "number" || Z.test(r);
function xw(r, n, i, s, c, p) {
  c ? (r.opacity = ke(0, i.opacity ?? 1, ww(s)), r.opacityExit = ke(n.opacity ?? 1, 0, bw(s))) : p && (r.opacity = ke(n.opacity ?? 1, i.opacity ?? 1, s));
  for (let u = 0; u < yw; u++) {
    const f = _c[u];
    let m = Vf(n, f), v = Vf(i, f);
    if (m === void 0 && v === void 0)
      continue;
    m || (m = 0), v || (v = 0), m === 0 || v === 0 || Df(m) === Df(v) ? (r[f] = Math.max(ke(Nf(m), Nf(v), s), 0), (Ut.test(v) || Ut.test(m)) && (r[f] += "%")) : r[f] = v;
  }
  (n.rotate || i.rotate) && (r.rotate = ke(n.rotate || 0, i.rotate || 0, s));
}
function Vf(r, n) {
  return r[n] !== void 0 ? r[n] : r.borderRadius;
}
const ww = /* @__PURE__ */ Rm(0, 0.5, Ch), bw = /* @__PURE__ */ Rm(0.5, 0.95, St);
function Rm(r, n, i) {
  return (s) => s < r ? 0 : s > n ? 1 : i(/* @__PURE__ */ wo(r, n, s));
}
function kw(r, n, i) {
  const s = Ye(r) ? r : _n(r);
  return s.start(wc("", s, n, i)), s.animation;
}
function _o(r, n, i, s = { passive: !0 }) {
  return r.addEventListener(n, i, s), () => r.removeEventListener(n, i, s);
}
const _w = (r, n) => r.depth - n.depth;
class Sw {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(n) {
    lc(this.children, n), this.isDirty = !0;
  }
  remove(n) {
    Ji(this.children, n), this.isDirty = !0;
  }
  forEach(n) {
    this.isDirty && this.children.sort(_w), this.isDirty = !1, this.children.forEach(n);
  }
}
function Cw(r, n) {
  const i = nt.now(), s = ({ timestamp: c }) => {
    const p = c - i;
    p >= n && (Sr(s), r(p - n));
  };
  return _e.setup(s, !0), () => Sr(s);
}
function Qi(r) {
  return Ye(r) ? r.get() : r;
}
class Tw {
  constructor() {
    this.members = [];
  }
  add(n) {
    lc(this.members, n);
    for (let i = this.members.length - 1; i >= 0; i--) {
      const s = this.members[i];
      if (s === n || s === this.lead || s === this.prevLead)
        continue;
      const c = s.instance;
      (!c || c.isConnected === !1) && !s.snapshot && (Ji(this.members, s), s.unmount());
    }
    n.scheduleRender();
  }
  remove(n) {
    if (Ji(this.members, n), n === this.prevLead && (this.prevLead = void 0), n === this.lead) {
      const i = this.members[this.members.length - 1];
      i && this.promote(i);
    }
  }
  relegate(n) {
    var i;
    for (let s = this.members.indexOf(n) - 1; s >= 0; s--) {
      const c = this.members[s];
      if (c.isPresent !== !1 && ((i = c.instance) == null ? void 0 : i.isConnected) !== !1)
        return this.promote(c), !0;
    }
    return !1;
  }
  promote(n, i) {
    var c;
    const s = this.lead;
    if (n !== s && (this.prevLead = s, this.lead = n, n.show(), s)) {
      s.updateSnapshot(), n.scheduleRender();
      const { layoutDependency: p } = s.options, { layoutDependency: u } = n.options;
      (p === void 0 || p !== u) && (n.resumeFrom = s, i && (s.preserveOpacity = !0), s.snapshot && (n.snapshot = s.snapshot, n.snapshot.latestValues = s.animationValues || s.latestValues), (c = n.root) != null && c.isUpdating && (n.isLayoutDirty = !0)), n.options.crossfade === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((n) => {
      var i, s, c, p, u;
      (s = (i = n.options).onExitComplete) == null || s.call(i), (u = (c = n.resumingFrom) == null ? void 0 : (p = c.options).onExitComplete) == null || u.call(p);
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
const Zi = {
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
}, bl = ["", "X", "Y", "Z"], Ew = 1e3;
let Pw = 0;
function kl(r, n, i, s) {
  const { latestValues: c } = n;
  c[r] && (i[r] = c[r], n.setStaticValue(r, 0), s && (s[r] = 0));
}
function Am(r) {
  if (r.hasCheckedOptimisedAppear = !0, r.root === r)
    return;
  const { visualElement: n } = r.options;
  if (!n)
    return;
  const i = rm(n);
  if (window.MotionHasOptimisedAnimation(i, "transform")) {
    const { layout: c, layoutId: p } = r.options;
    window.MotionCancelOptimisedAnimation(i, "transform", _e, !(c || p));
  }
  const { parent: s } = r;
  s && !s.hasCheckedOptimisedAppear && Am(s);
}
function Lm({ attachResizeListener: r, defaultParent: n, measureScroll: i, checkIsScrollRoot: s, resetTransform: c }) {
  return class {
    constructor(u = {}, f = n == null ? void 0 : n()) {
      this.id = Pw++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(zw), this.nodes.forEach(Vw), this.nodes.forEach(Iw), this.nodes.forEach(Rw);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = u, this.root = f ? f.root || f : this, this.path = f ? [...f.path, f] : [], this.parent = f, this.depth = f ? f.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Sw());
    }
    addEventListener(u, f) {
      return this.eventHandlers.has(u) || this.eventHandlers.set(u, new cc()), this.eventHandlers.get(u).add(f);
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
      this.isSVG = Ec(u) && !zx(u), this.instance = u;
      const { layoutId: f, layout: m, visualElement: v } = this.options;
      if (v && !v.current && v.mount(u), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || f) && (this.isLayoutDirty = !0), r) {
        let y, x = 0;
        const w = () => this.root.updateBlockedByResize = !1;
        _e.read(() => {
          x = window.innerWidth;
        }), r(u, () => {
          const C = window.innerWidth;
          C !== x && (x = C, this.root.updateBlockedByResize = !0, y && y(), y = Cw(w, 250), Zi.hasAnimatedSinceResize && (Zi.hasAnimatedSinceResize = !1, this.nodes.forEach(Of)));
        });
      }
      f && this.root.registerSharedNode(f, this), this.options.animate !== !1 && v && (f || m) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: x, hasRelativeLayoutChanged: w, layout: C }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const P = this.options.transition || v.getDefaultTransition() || Uw, { onLayoutAnimationStart: z, onLayoutAnimationComplete: M } = v.getProps(), D = !this.targetLayout || !zm(this.targetLayout, C), K = !x && w;
        if (this.options.layoutRoot || this.resumeFrom || K || x && (D || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const U = {
            ...xc(P, "layout"),
            onPlay: z,
            onComplete: M
          };
          (v.shouldReduceMotion || this.options.layoutRoot) && (U.delay = 0, U.type = !1), this.startAnimation(U), this.setAnimationOrigin(y, K, U.path);
        } else
          x || Of(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Fw), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Am(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const x = this.path[y];
        x.shouldResetTransform = !0, (typeof x.latestValues.x == "string" || typeof x.latestValues.y == "string") && (x.isLayoutDirty = !0), x.updateScroll("snapshot"), x.options.layoutRoot && x.willUpdate(!1);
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
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(Lw), this.nodes.forEach(If);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Ff);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Nw), this.nodes.forEach(Dw), this.nodes.forEach(jw), this.nodes.forEach(Mw)) : this.nodes.forEach(Ff), this.clearAllSnapshots();
      const f = nt.now();
      Ge.delta = Wt(0, 1e3 / 60, f - Ge.timestamp), Ge.timestamp = f, Ge.isProcessing = !0, fl.update.process(Ge), fl.preRender.process(Ge), fl.render.process(Ge), Ge.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Cc.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(Aw), this.sharedNodes.forEach(Ow);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, _e.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      _e.postRender(() => {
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
          offset: i(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : m
        };
      }
    }
    resetTransform() {
      if (!c)
        return;
      const u = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, f = this.projectionDelta && !Mm(this.projectionDelta), m = this.getTransformTemplate(), v = m ? m(this.latestValues, "") : void 0, y = v !== this.prevTransformTemplateValue;
      u && this.instance && (f || Or(this.latestValues) || y) && (c(this.instance, v), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(u = !0) {
      const f = this.measurePageBox();
      let m = this.removeElementScroll(f);
      return u && (m = this.removeTransform(m)), Ww(m), {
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
      if (!(((v = this.scroll) == null ? void 0 : v.wasRoot) || this.path.some(Hw))) {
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
        const y = this.path[v], { scroll: x, options: w } = y;
        y !== this.root && x && w.layoutScroll && (x.wasRoot && Rt(f, u), $t(f.x, x.offset.x), $t(f.y, x.offset.y));
      }
      return f;
    }
    applyTransform(u, f = !1, m) {
      var y, x;
      const v = m || Be();
      Rt(v, u);
      for (let w = 0; w < this.path.length; w++) {
        const C = this.path[w];
        !f && C.options.layoutScroll && C.scroll && C !== C.root && ($t(v.x, -C.scroll.offset.x), $t(v.y, -C.scroll.offset.y)), Or(C.latestValues) && Xi(v, C.latestValues, (y = C.layout) == null ? void 0 : y.layoutBox);
      }
      return Or(this.latestValues) && Xi(v, this.latestValues, (x = this.layout) == null ? void 0 : x.layoutBox), v;
    }
    removeTransform(u) {
      var m;
      const f = Be();
      Rt(f, u);
      for (let v = 0; v < this.path.length; v++) {
        const y = this.path[v];
        if (!Or(y.latestValues))
          continue;
        let x;
        y.instance && (Yl(y.latestValues) && y.updateSnapshot(), x = Be(), Rt(x, y.measurePageBox())), jf(f, y.latestValues, (m = y.snapshot) == null ? void 0 : m.layoutBox, x);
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
      const { layout: y, layoutId: x } = this.options;
      if (!this.layout || !(y || x))
        return;
      this.resolvedRelativeTargetAt = Ge.timestamp;
      const w = this.getClosestProjectingParent();
      w && this.linkedParentVersion !== w.layoutVersion && !w.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && w && w.layout ? this.createRelativeTarget(w, this.layout.layoutBox, w.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Be(), this.targetWithTransforms = Be()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), pw(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Rt(this.target, this.layout.layoutBox), ym(this.target, this.targetDelta)) : Rt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && w && !!w.resumingFrom == !!this.resumingFrom && !w.options.layoutScroll && w.target && this.animationProgress !== 1 ? this.createRelativeTarget(w, this.target, w.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Yl(this.parent.latestValues) || vm(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(u, f, m) {
      this.relativeParent = u, this.linkedParentVersion = u.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Be(), this.relativeTargetOrigin = Be(), la(this.relativeTargetOrigin, f, m, this.options.layoutAnchor || void 0), Rt(this.relativeTarget, this.relativeTargetOrigin);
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
      const x = this.treeScale.x, w = this.treeScale.y;
      Bx(this.layoutCorrected, this.treeScale, this.path, f), u.layout && !u.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (u.target = u.layout.layoutBox, u.targetWithTransforms = Be());
      const { target: C } = u;
      if (!C) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (_f(this.prevProjectionDelta.x, this.projectionDelta.x), _f(this.prevProjectionDelta.y, this.projectionDelta.y)), yo(this.projectionDelta, this.layoutCorrected, C, this.latestValues), (this.treeScale.x !== x || this.treeScale.y !== w || !Lf(this.projectionDelta.x, this.prevProjectionDelta.x) || !Lf(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", C));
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
      this.prevProjectionDelta = wn(), this.projectionDelta = wn(), this.projectionDeltaWithTransform = wn();
    }
    setAnimationOrigin(u, f = !1, m) {
      const v = this.snapshot, y = v ? v.latestValues : {}, x = { ...this.latestValues }, w = wn();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !f;
      const C = Be(), P = v ? v.source : void 0, z = this.layout ? this.layout.source : void 0, M = P !== z, D = this.getStack(), K = !D || D.members.length <= 1, U = !!(M && !K && this.options.crossfade === !0 && !this.path.some($w));
      this.animationProgress = 0;
      let $;
      const X = m == null ? void 0 : m.interpolateProjection(u);
      this.mixTargetDelta = (oe) => {
        const J = oe / 1e3, V = X == null ? void 0 : X(J);
        V ? (w.x.translate = V.x, w.x.scale = ke(u.x.scale, 1, J), w.x.origin = u.x.origin, w.x.originPoint = u.x.originPoint, w.y.translate = V.y, w.y.scale = ke(u.y.scale, 1, J), w.y.origin = u.y.origin, w.y.originPoint = u.y.originPoint) : (Bf(w.x, u.x, J), Bf(w.y, u.y, J)), this.setTargetDelta(w), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (la(C, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Bw(this.relativeTarget, this.relativeTargetOrigin, C, J), $ && gw(this.relativeTarget, $) && (this.isProjectionDirty = !1), $ || ($ = Be()), Rt($, this.relativeTarget)), M && (this.animationValues = x, xw(x, y, this.latestValues, J, U, K)), V && V.rotate !== void 0 && (this.animationValues || (this.animationValues = x), this.animationValues.pathRotation = V.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = J;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(u) {
      var f, m, v;
      this.notifyListeners("animationStart"), (f = this.currentAnimation) == null || f.stop(), (v = (m = this.resumingFrom) == null ? void 0 : m.currentAnimation) == null || v.stop(), this.pendingAnimation && (Sr(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = _e.update(() => {
        Zi.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = _n(0)), this.motionValue.jump(0, !1), this.currentAnimation = kw(this.motionValue, [0, 1e3], {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Ew), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const u = this.getLead();
      let { targetWithTransforms: f, target: m, layout: v, latestValues: y } = u;
      if (!(!f || !m || !v)) {
        if (this !== u && this.layout && v && Nm(this.options.animationType, this.layout.layoutBox, v.layoutBox)) {
          m = this.target || Be();
          const x = ot(this.layout.layoutBox.x);
          m.x.min = u.target.x.min, m.x.max = m.x.min + x;
          const w = ot(this.layout.layoutBox.y);
          m.y.min = u.target.y.min, m.y.max = m.y.min + w;
        }
        Rt(f, m), Xi(f, y), yo(this.projectionDeltaWithTransform, this.layoutCorrected, f, y);
      }
    }
    registerSharedNode(u, f) {
      this.sharedNodes.has(u) || this.sharedNodes.set(u, new Tw()), this.sharedNodes.get(u).add(f);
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
      m.z && kl("z", u, v, this.animationValues);
      for (let y = 0; y < bl.length; y++)
        kl(`rotate${bl[y]}`, u, v, this.animationValues), kl(`skew${bl[y]}`, u, v, this.animationValues);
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
        this.needsReset = !1, u.visibility = "", u.opacity = "", u.pointerEvents = Qi(f == null ? void 0 : f.pointerEvents) || "", u.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const v = this.getLead();
      if (!this.projectionDelta || !this.layout || !v.target) {
        this.options.layoutId && (u.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, u.pointerEvents = Qi(f == null ? void 0 : f.pointerEvents) || ""), this.hasProjected && !Or(this.latestValues) && (u.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      u.visibility = "";
      const y = v.animationValues || v.latestValues;
      this.applyTransformsToTarget();
      let x = vw(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (x = m(y, x)), u.transform = x;
      const { x: w, y: C } = this.projectionDelta;
      u.transformOrigin = `${w.origin * 100}% ${C.origin * 100}% 0`, v.animationValues ? u.opacity = v === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : u.opacity = v === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const P in Xl) {
        if (y[P] === void 0)
          continue;
        const { correct: z, applyTo: M, isCSSVariable: D } = Xl[P], K = x === "none" ? y[P] : z(y[P], v);
        if (M) {
          const U = M.length;
          for (let $ = 0; $ < U; $++)
            u[M[$]] = K;
        } else
          D ? this.options.visualElement.renderState.vars[P] = K : u[P] = K;
      }
      this.options.layoutId && (u.pointerEvents = v === this ? Qi(f == null ? void 0 : f.pointerEvents) || "" : "none");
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
function jw(r) {
  r.updateLayout();
}
function Mw(r) {
  var i;
  const n = ((i = r.resumeFrom) == null ? void 0 : i.snapshot) || r.snapshot;
  if (r.isLead() && r.layout && n && r.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: c } = r.layout, { animationType: p } = r.options, u = n.source !== r.layout.source;
    if (p === "size")
      Bt((x) => {
        const w = u ? n.measuredBox[x] : n.layoutBox[x], C = ot(w);
        w.min = s[x].min, w.max = w.min + C;
      });
    else if (p === "x" || p === "y") {
      const x = p === "x" ? "y" : "x";
      Ql(u ? n.measuredBox[x] : n.layoutBox[x], s[x]);
    } else Nm(p, n.layoutBox, s) && Bt((x) => {
      const w = u ? n.measuredBox[x] : n.layoutBox[x], C = ot(s[x]);
      w.max = w.min + C, r.relativeTarget && !r.currentAnimation && (r.isProjectionDirty = !0, r.relativeTarget[x].max = r.relativeTarget[x].min + C);
    });
    const f = wn();
    yo(f, s, n.layoutBox);
    const m = wn();
    u ? yo(m, r.applyTransform(c, !0), n.measuredBox) : yo(m, s, n.layoutBox);
    const v = !Mm(f);
    let y = !1;
    if (!r.resumeFrom) {
      const x = r.getClosestProjectingParent();
      if (x && !x.resumeFrom) {
        const { snapshot: w, layout: C } = x;
        if (w && C) {
          const P = r.options.layoutAnchor || void 0, z = Be();
          la(z, n.layoutBox, w.layoutBox, P);
          const M = Be();
          la(M, s, C.layoutBox, P), zm(z, M) || (y = !0), x.options.layoutRoot && (r.relativeTarget = M, r.relativeTargetOrigin = z, r.relativeParent = x);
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
function zw(r) {
  r.parent && (r.isProjecting() || (r.isProjectionDirty = r.parent.isProjectionDirty), r.isSharedProjectionDirty || (r.isSharedProjectionDirty = !!(r.isProjectionDirty || r.parent.isProjectionDirty || r.parent.isSharedProjectionDirty)), r.isTransformDirty || (r.isTransformDirty = r.parent.isTransformDirty));
}
function Rw(r) {
  r.isProjectionDirty = r.isSharedProjectionDirty = r.isTransformDirty = !1;
}
function Aw(r) {
  r.clearSnapshot();
}
function If(r) {
  r.clearMeasurements();
}
function Lw(r) {
  r.isLayoutDirty = !0, r.updateLayout();
}
function Ff(r) {
  r.isLayoutDirty = !1;
}
function Nw(r) {
  r.isAnimationBlocked && r.layout && !r.isLayoutDirty && (r.snapshot = r.layout, r.isLayoutDirty = !0);
}
function Dw(r) {
  const { visualElement: n } = r.options;
  n && n.getProps().onBeforeLayoutMeasure && n.notify("BeforeLayoutMeasure"), r.resetTransform();
}
function Of(r) {
  r.finishAnimation(), r.targetDelta = r.relativeTarget = r.target = void 0, r.isProjectionDirty = !0;
}
function Vw(r) {
  r.resolveTargetDelta();
}
function Iw(r) {
  r.calcProjection();
}
function Fw(r) {
  r.resetSkewAndRotation();
}
function Ow(r) {
  r.removeLeadSnapshot();
}
function Bf(r, n, i) {
  r.translate = ke(n.translate, 0, i), r.scale = ke(n.scale, 1, i), r.origin = n.origin, r.originPoint = n.originPoint;
}
function $f(r, n, i, s) {
  r.min = ke(n.min, i.min, s), r.max = ke(n.max, i.max, s);
}
function Bw(r, n, i, s) {
  $f(r.x, n.x, i.x, s), $f(r.y, n.y, i.y, s);
}
function $w(r) {
  return r.animationValues && r.animationValues.opacityExit !== void 0;
}
const Uw = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Uf = (r) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(r), Wf = Uf("applewebkit/") && !Uf("chrome/") ? Math.round : St;
function Hf(r) {
  r.min = Wf(r.min), r.max = Wf(r.max);
}
function Ww(r) {
  Hf(r.x), Hf(r.y);
}
function Nm(r, n, i) {
  return r === "position" || r === "preserve-aspect" && !uw(Af(n), Af(i), 0.2);
}
function Hw(r) {
  var n;
  return r !== r.root && ((n = r.scroll) == null ? void 0 : n.wasRoot);
}
const Kw = Lm({
  attachResizeListener: (r, n) => _o(r, "resize", n),
  measureScroll: () => {
    var r, n;
    return {
      x: document.documentElement.scrollLeft || ((r = document.body) == null ? void 0 : r.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((n = document.body) == null ? void 0 : n.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), _l = {
  current: void 0
}, Dm = Lm({
  measureScroll: (r) => ({
    x: r.scrollLeft,
    y: r.scrollTop
  }),
  defaultParent: () => {
    if (!_l.current) {
      const r = new Kw({});
      r.mount(window), r.setOptions({ layoutScroll: !0 }), _l.current = r;
    }
    return _l.current;
  },
  resetTransform: (r, n) => {
    r.style.transform = n !== void 0 ? n : "none";
  },
  checkIsScrollRoot: (r) => window.getComputedStyle(r).position === "fixed"
}), Ac = L.createContext({
  transformPagePoint: (r) => r,
  isStatic: !1,
  reducedMotion: "never"
});
function Kf(r, n) {
  if (typeof r == "function")
    return r(n);
  r != null && (r.current = n);
}
function Gw(...r) {
  return (n) => {
    let i = !1;
    const s = r.map((c) => {
      const p = Kf(c, n);
      return !i && typeof p == "function" && (i = !0), p;
    });
    if (i)
      return () => {
        for (let c = 0; c < s.length; c++) {
          const p = s[c];
          typeof p == "function" ? p() : Kf(r[c], null);
        }
      };
  };
}
function Yw(...r) {
  return L.useCallback(Gw(...r), r);
}
class qw extends L.Component {
  getSnapshotBeforeUpdate(n) {
    const i = this.props.childRef.current;
    if (Ki(i) && n.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = i.offsetParent, c = Ki(s) && s.offsetWidth || 0, p = Ki(s) && s.offsetHeight || 0, u = getComputedStyle(i), f = this.props.sizeRef.current;
      f.height = parseFloat(u.height), f.width = parseFloat(u.width), f.top = i.offsetTop, f.left = i.offsetLeft, f.right = c - f.width - f.left, f.bottom = p - f.height - f.top, f.direction = u.direction;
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
function Xw({ children: r, isPresent: n, anchorX: i, anchorY: s, root: c, pop: p }) {
  var w;
  const u = L.useId(), f = L.useRef(null), m = L.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: v } = L.useContext(Ac), y = p !== !1 ? ((w = r.props) == null ? void 0 : w.ref) ?? (r == null ? void 0 : r.ref) : void 0, x = Yw(f, y);
  return L.useInsertionEffect(() => {
    const { width: C, height: P, top: z, left: M, right: D, bottom: K, direction: U } = m.current;
    if (n || p === !1 || !f.current || !C || !P)
      return;
    const $ = U === "rtl", X = i === "left" ? $ ? `right: ${D}` : `left: ${M}` : $ ? `left: ${M}` : `right: ${D}`, oe = s === "bottom" ? `bottom: ${K}` : `top: ${z}`;
    f.current.dataset.motionPopId = u;
    const J = document.createElement("style");
    v && (J.nonce = v);
    const V = c ?? document.head;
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
  }, [n]), g.jsx(qw, { isPresent: n, childRef: f, sizeRef: m, pop: p, children: p === !1 ? r : L.cloneElement(r, { ref: x }) });
}
const Qw = ({ children: r, initial: n, isPresent: i, onExitComplete: s, custom: c, presenceAffectsLayout: p, mode: u, anchorX: f, anchorY: m, root: v }) => {
  const y = ac(Zw), x = L.useId(), w = L.useRef(i), C = L.useRef(s);
  sc(() => {
    w.current = i, C.current = s;
  });
  let P = !0, z = L.useMemo(() => (P = !1, {
    id: x,
    initial: n,
    isPresent: i,
    custom: c,
    onExitComplete: (M) => {
      y.set(M, !0);
      for (const D of y.values())
        if (!D)
          return;
      s && s();
    },
    register: (M) => (y.set(M, !1), () => {
      var D;
      y.delete(M), !w.current && !y.size && ((D = C.current) == null || D.call(C));
    })
  }), [i, y, s]);
  return p && P && (z = { ...z }), L.useMemo(() => {
    y.forEach((M, D) => y.set(D, !1));
  }, [i]), L.useEffect(() => {
    !i && !y.size && s && s();
  }, [i]), r = g.jsx(Xw, { pop: u === "popLayout", isPresent: i, anchorX: f, anchorY: m, root: v, children: r }), g.jsx(da.Provider, { value: z, children: r });
};
function Zw() {
  return /* @__PURE__ */ new Map();
}
function Vm(r = !0) {
  const n = L.useContext(da);
  if (n === null)
    return [!0, null];
  const { isPresent: i, onExitComplete: s, register: c } = n, p = L.useId();
  L.useEffect(() => {
    if (r)
      return c(p);
  }, [r]);
  const u = L.useCallback(() => r && s && s(p), [p, s, r]);
  return !i && s ? [!1, u] : [!0];
}
const $i = (r) => r.key || "";
function Gf(r) {
  const n = [];
  return L.Children.forEach(r, (i) => {
    L.isValidElement(i) && n.push(i);
  }), n;
}
const Jw = ({ children: r, custom: n, initial: i = !0, onExitComplete: s, presenceAffectsLayout: c = !0, mode: p = "sync", propagate: u = !1, anchorX: f = "left", anchorY: m = "top", root: v }) => {
  const [y, x] = Vm(u), w = L.useMemo(() => Gf(r), [r]), C = u && !y ? [] : w.map($i), P = L.useRef(!0), z = L.useRef(w), M = ac(() => /* @__PURE__ */ new Map()), D = L.useRef(/* @__PURE__ */ new Set()), [K, U] = L.useState(w), [$, X] = L.useState(w);
  sc(() => {
    P.current = !1, z.current = w;
    for (let V = 0; V < $.length; V++) {
      const G = $i($[V]);
      C.includes(G) ? (M.delete(G), D.current.delete(G)) : M.get(G) !== !0 && M.set(G, !1);
    }
  }, [$, C.length, C.join("-")]);
  const oe = [];
  if (w !== K) {
    let V = [...w];
    for (let G = 0; G < $.length; G++) {
      const B = $[G], ue = $i(B);
      C.includes(ue) || (V.splice(G, 0, B), oe.push(B));
    }
    return p === "wait" && oe.length && (V = oe), X(Gf(V)), U(w), null;
  }
  const { forceRender: J } = L.useContext(ic);
  return g.jsx(g.Fragment, { children: $.map((V) => {
    const G = $i(V), B = u && !y ? !1 : w === $ || C.includes(G), ue = () => {
      if (D.current.has(G))
        return;
      if (M.has(G))
        D.current.add(G), M.set(G, !0);
      else
        return;
      let se = !0;
      M.forEach((pe) => {
        pe || (se = !1);
      }), se && (J == null || J(), X(z.current), u && (x == null || x()), s && s());
    };
    return g.jsx(Qw, { isPresent: B, initial: !P.current || i ? void 0 : !1, custom: n, presenceAffectsLayout: c, mode: p, root: v, onExitComplete: B ? void 0 : ue, anchorX: f, anchorY: m, children: V }, G);
  }) });
}, Im = L.createContext({ strict: !1 }), Yf = {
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
let qf = !1;
function e1() {
  if (qf)
    return;
  const r = {};
  for (const n in Yf)
    r[n] = {
      isEnabled: (i) => Yf[n].some((s) => !!i[s])
    };
  hm(r), qf = !0;
}
function Fm() {
  return e1(), Vx();
}
function t1(r) {
  const n = Fm();
  for (const i in r)
    n[i] = {
      ...n[i],
      ...r[i]
    };
  hm(n);
}
const r1 = /* @__PURE__ */ new Set([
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
function ca(r) {
  return r.startsWith("while") || r.startsWith("drag") && r !== "draggable" || r.startsWith("layout") || r.startsWith("onTap") || r.startsWith("onPan") || r.startsWith("onLayout") || r1.has(r);
}
let Om = (r) => !ca(r);
function n1(r) {
  typeof r == "function" && (Om = (n) => n.startsWith("on") ? !ca(n) : r(n));
}
try {
  n1(require("@emotion/is-prop-valid").default);
} catch {
}
function o1(r, n, i) {
  const s = {};
  for (const c in r)
    c === "values" && typeof r.values == "object" || Ye(r[c]) || (Om(c) || i === !0 && ca(c) || !n && !ca(c) || // If trying to use native HTML drag events, forward drag listeners
    r.draggable && c.startsWith("onDrag")) && (s[c] = r[c]);
  return s;
}
const ha = /* @__PURE__ */ L.createContext({});
function i1(r, n) {
  if (fa(r)) {
    const { initial: i, animate: s } = r;
    return {
      initial: i === !1 || ko(i) ? i : void 0,
      animate: ko(s) ? s : void 0
    };
  }
  return r.inherit !== !1 ? n : {};
}
function a1(r) {
  const { initial: n, animate: i } = i1(r, L.useContext(ha));
  return L.useMemo(() => ({ initial: n, animate: i }), [Xf(n), Xf(i)]);
}
function Xf(r) {
  return Array.isArray(r) ? r.join(" ") : r;
}
const Lc = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Bm(r, n, i) {
  for (const s in n)
    !Ye(n[s]) && !bm(s, i) && (r[s] = n[s]);
}
function s1({ transformTemplate: r }, n) {
  return L.useMemo(() => {
    const i = Lc();
    return zc(i, n, r), Object.assign({}, i.vars, i.style);
  }, [n]);
}
function l1(r, n) {
  const i = r.style || {}, s = {};
  return Bm(s, i, r), Object.assign(s, s1(r, n)), s;
}
function c1(r, n) {
  const i = {}, s = l1(r, n);
  return r.drag && r.dragListener !== !1 && (i.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = r.drag === !0 ? "none" : `pan-${r.drag === "x" ? "y" : "x"}`), r.tabIndex === void 0 && (r.onTap || r.onTapStart || r.whileTap) && (i.tabIndex = 0), i.style = s, i;
}
const $m = () => ({
  ...Lc(),
  attrs: {}
});
function d1(r, n, i, s) {
  const c = L.useMemo(() => {
    const p = $m();
    return km(p, n, Sm(s), r.transformTemplate, r.style), {
      ...p.attrs,
      style: { ...p.style }
    };
  }, [n]);
  if (r.style) {
    const p = {};
    Bm(p, r.style, r), c.style = { ...p, ...c.style };
  }
  return c;
}
const u1 = [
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
function Nc(r) {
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
      !!(u1.indexOf(r) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(r))
    )
  );
}
function p1(r, n, i, { latestValues: s }, c, p = !1, u) {
  const m = (u ?? Nc(r) ? d1 : c1)(n, s, c, r), v = o1(n, typeof r == "string", p), y = r !== L.Fragment ? { ...v, ...m, ref: i } : {}, { children: x } = n, w = L.useMemo(() => Ye(x) ? x.get() : x, [x]);
  return L.createElement(r, {
    ...y,
    children: w
  });
}
function f1({ scrapeMotionValuesFromProps: r, createRenderState: n }, i, s, c) {
  return {
    latestValues: h1(i, s, c, r),
    renderState: n()
  };
}
function h1(r, n, i, s) {
  const c = {}, p = s(r, {});
  for (const w in p)
    c[w] = Qi(p[w]);
  let { initial: u, animate: f } = r;
  const m = fa(r), v = pm(r);
  n && v && !m && r.inherit !== !1 && (u === void 0 && (u = n.initial), f === void 0 && (f = n.animate));
  let y = i ? i.initial === !1 : !1;
  y = y || u === !1;
  const x = y ? f : u;
  if (x && typeof x != "boolean" && !pa(x)) {
    const w = Array.isArray(x) ? x : [x];
    for (let C = 0; C < w.length; C++) {
      const P = bc(r, w[C]);
      if (P) {
        const { transitionEnd: z, transition: M, ...D } = P;
        for (const K in D) {
          let U = D[K];
          if (Array.isArray(U)) {
            const $ = y ? U.length - 1 : 0;
            U = U[$];
          }
          U !== null && (c[K] = U);
        }
        for (const K in z)
          c[K] = z[K];
      }
    }
  }
  return c;
}
const Um = (r) => (n, i) => {
  const s = L.useContext(ha), c = L.useContext(da), p = () => f1(r, n, s, c);
  return i ? p() : ac(p);
}, m1 = /* @__PURE__ */ Um({
  scrapeMotionValuesFromProps: Rc,
  createRenderState: Lc
}), g1 = /* @__PURE__ */ Um({
  scrapeMotionValuesFromProps: Cm,
  createRenderState: $m
}), v1 = Symbol.for("motionComponentSymbol");
function y1(r, n, i) {
  const s = L.useRef(i);
  L.useInsertionEffect(() => {
    s.current = i;
  });
  const c = L.useRef(null);
  return L.useCallback((p) => {
    var f;
    p && ((f = r.onMount) == null || f.call(r, p)), n && (p ? n.mount(p) : n.unmount());
    const u = s.current;
    if (typeof u == "function")
      if (p) {
        const m = u(p);
        typeof m == "function" && (c.current = m);
      } else c.current ? (c.current(), c.current = null) : u(p);
    else u && (u.current = p);
  }, [n]);
}
const Wm = L.createContext({});
function vn(r) {
  return r && typeof r == "object" && Object.prototype.hasOwnProperty.call(r, "current");
}
function x1(r, n, i, s, c, p) {
  var U, $;
  const { visualElement: u } = L.useContext(ha), f = L.useContext(Im), m = L.useContext(da), v = L.useContext(Ac), y = v.reducedMotion, x = v.skipAnimations, w = L.useRef(null), C = L.useRef(!1);
  s = s || f.renderer, !w.current && s && (w.current = s(r, {
    visualState: n,
    parent: u,
    props: i,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: x,
    isSVG: p
  }), C.current && w.current && (w.current.manuallyAnimateOnMount = !0));
  const P = w.current, z = L.useContext(Wm);
  P && !P.projection && c && (P.type === "html" || P.type === "svg") && w1(w.current, i, c, z);
  const M = L.useRef(!1);
  L.useInsertionEffect(() => {
    P && M.current && P.update(i, m);
  });
  const D = i[tm], K = L.useRef(!!D && typeof window < "u" && !((U = window.MotionHandoffIsComplete) != null && U.call(window, D)) && (($ = window.MotionHasOptimisedAnimation) == null ? void 0 : $.call(window, D)));
  return sc(() => {
    C.current = !0, P && (M.current = !0, window.MotionIsMounted = !0, P.updateFeatures(), P.scheduleRenderMicrotask(), K.current && P.animationState && P.animationState.animateChanges());
  }), L.useEffect(() => {
    P && (!K.current && P.animationState && P.animationState.animateChanges(), K.current && (queueMicrotask(() => {
      var X;
      (X = window.MotionHandoffMarkAsComplete) == null || X.call(window, D);
    }), K.current = !1), P.enteringChildren = void 0);
  }), P;
}
function w1(r, n, i, s) {
  const { layoutId: c, layout: p, drag: u, dragConstraints: f, layoutScroll: m, layoutRoot: v, layoutAnchor: y, layoutCrossfade: x } = n;
  r.projection = new i(r.latestValues, n["data-framer-portal-id"] ? void 0 : Hm(r.parent)), r.projection.setOptions({
    layoutId: c,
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
    crossfade: x,
    layoutScroll: m,
    layoutRoot: v,
    layoutAnchor: y
  });
}
function Hm(r) {
  if (r)
    return r.options.allowProjection !== !1 ? r.projection : Hm(r.parent);
}
function Sl(r, { forwardMotionProps: n = !1, type: i } = {}, s, c) {
  s && t1(s);
  const p = i ? i === "svg" : Nc(r), u = p ? g1 : m1;
  function f(v, y) {
    let x;
    const w = {
      ...L.useContext(Ac),
      ...v,
      layoutId: b1(v)
    }, { isStatic: C } = w, P = a1(v), z = u(v, C);
    if (!C && typeof window < "u") {
      k1();
      const M = _1(w);
      x = M.MeasureLayout, P.visualElement = x1(r, z, w, c, M.ProjectionNode, p);
    }
    return g.jsxs(ha.Provider, { value: P, children: [x && P.visualElement ? g.jsx(x, { visualElement: P.visualElement, ...w }) : null, p1(r, v, y1(z, P.visualElement, y), z, C, n, p)] });
  }
  f.displayName = `motion.${typeof r == "string" ? r : `create(${r.displayName ?? r.name ?? ""})`}`;
  const m = L.forwardRef(f);
  return m[v1] = r, m;
}
function b1({ layoutId: r }) {
  const n = L.useContext(ic).id;
  return n && r !== void 0 ? n + "-" + r : r;
}
function k1(r, n) {
  L.useContext(Im).strict;
}
function _1(r) {
  const n = Fm(), { drag: i, layout: s } = n;
  if (!i && !s)
    return {};
  const c = { ...i, ...s };
  return {
    MeasureLayout: i != null && i.isEnabled(r) || s != null && s.isEnabled(r) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode
  };
}
function S1(r, n) {
  if (typeof Proxy > "u")
    return Sl;
  const i = /* @__PURE__ */ new Map(), s = (p, u) => Sl(p, u, r, n), c = (p, u) => s(p, u);
  return new Proxy(c, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (p, u) => u === "create" ? s : (i.has(u) || i.set(u, Sl(u, void 0, r, n)), i.get(u))
  });
}
const C1 = (r, n) => n.isSVG ?? Nc(r) ? new ew(n) : new Yx(n, {
  allowProjection: r !== L.Fragment
});
class T1 extends Cr {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(n) {
    super(n), n.animationState || (n.animationState = iw(n));
  }
  updateAnimationControlsSubscription() {
    const { animate: n } = this.node.getProps();
    pa(n) && (this.unmountControls = n.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: n } = this.node.getProps(), { animate: i } = this.node.prevProps || {};
    n !== i && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var n;
    this.node.animationState.reset(), (n = this.unmountControls) == null || n.call(this);
  }
}
let E1 = 0;
class P1 extends Cr {
  constructor() {
    super(...arguments), this.id = E1++, this.isExitComplete = !1;
  }
  update() {
    var p;
    if (!this.node.presenceContext)
      return;
    const { isPresent: n, onExitComplete: i } = this.node.presenceContext, { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || n === s)
      return;
    if (n && s === !1) {
      if (this.isExitComplete) {
        const { initial: u, custom: f } = this.node.getProps();
        if (typeof u == "string" || typeof u == "object" && u !== null && !Array.isArray(u)) {
          const m = Wr(this.node, u, f);
          if (m) {
            const { transition: v, transitionEnd: y, ...x } = m;
            for (const w in x)
              (p = this.node.getValue(w)) == null || p.jump(x[w]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const c = this.node.animationState.setActive("exit", !n);
    i && !n && c.then(() => {
      this.isExitComplete = !0, i(this.id);
    });
  }
  mount() {
    const { register: n, onExitComplete: i } = this.node.presenceContext || {};
    i && i(this.id), n && (this.unmount = n(this.id));
  }
  unmount() {
  }
}
const j1 = {
  animation: {
    Feature: T1
  },
  exit: {
    Feature: P1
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
const M1 = (r) => (n) => Tc(n) && r(n, Po(n));
function xo(r, n, i, s) {
  return _o(r, n, M1(i), s);
}
const Km = ({ current: r }) => r ? r.ownerDocument.defaultView : null, Qf = (r, n) => Math.abs(r - n);
function z1(r, n) {
  const i = Qf(r.x, n.x), s = Qf(r.y, n.y);
  return Math.sqrt(i ** 2 + s ** 2);
}
const Zf = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Gm {
  constructor(n, i, { transformPagePoint: s, contextWindow: c = window, dragSnapToOrigin: p = !1, distanceThreshold: u = 3, element: f } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (P) => {
      this.handleScroll(P.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ui(this.lastRawMoveEventInfo, this.transformPagePoint));
      const P = Cl(this.lastMoveEventInfo, this.history), z = this.startEvent !== null, M = z1(P.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!z && !M)
        return;
      const { point: D } = P, { timestamp: K } = Ge;
      this.history.push({ ...D, timestamp: K });
      const { onStart: U, onMove: $ } = this.handlers;
      z || (U && U(this.lastMoveEvent, P), this.startEvent = this.lastMoveEvent), $ && $(this.lastMoveEvent, P);
    }, this.handlePointerMove = (P, z) => {
      this.lastMoveEvent = P, this.lastRawMoveEventInfo = z, this.lastMoveEventInfo = Ui(z, this.transformPagePoint), _e.update(this.updatePoint, !0);
    }, this.handlePointerUp = (P, z) => {
      this.end();
      const { onEnd: M, onSessionEnd: D, resumeAnimation: K } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && K && K(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const U = Cl(P.type === "pointercancel" ? this.lastMoveEventInfo : Ui(z, this.transformPagePoint), this.history);
      this.startEvent && M && M(P, U), D && D(P, U);
    }, !Tc(n))
      return;
    this.dragSnapToOrigin = p, this.handlers = i, this.transformPagePoint = s, this.distanceThreshold = u, this.contextWindow = c || window;
    const m = Po(n), v = Ui(m, this.transformPagePoint), { point: y } = v, { timestamp: x } = Ge;
    this.history = [{ ...y, timestamp: x }];
    const { onSessionStart: w } = i;
    w && w(n, Cl(v, this.history));
    const C = { passive: !0, capture: !0 };
    this.removeListeners = Co(xo(this.contextWindow, "pointermove", this.handlePointerMove, C), xo(this.contextWindow, "pointerup", this.handlePointerUp, C), xo(this.contextWindow, "pointercancel", this.handlePointerUp, C)), f && this.startScrollTracking(f);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(n) {
    let i = n.parentElement;
    for (; i; ) {
      const s = getComputedStyle(i);
      (Zf.has(s.overflowX) || Zf.has(s.overflowY)) && this.scrollPositions.set(i, {
        x: i.scrollLeft,
        y: i.scrollTop
      }), i = i.parentElement;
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
    const i = this.scrollPositions.get(n);
    if (!i)
      return;
    const s = n === window, c = s ? { x: window.scrollX, y: window.scrollY } : {
      x: n.scrollLeft,
      y: n.scrollTop
    }, p = { x: c.x - i.x, y: c.y - i.y };
    p.x === 0 && p.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += p.x, this.lastMoveEventInfo.point.y += p.y) : this.history.length > 0 && (this.history[0].x -= p.x, this.history[0].y -= p.y), this.scrollPositions.set(n, c), _e.update(this.updatePoint, !0));
  }
  updateHandlers(n) {
    this.handlers = n;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Sr(this.updatePoint);
  }
}
function Ui(r, n) {
  return n ? { point: n(r.point) } : r;
}
function Jf(r, n) {
  return { x: r.x - n.x, y: r.y - n.y };
}
function Cl({ point: r }, n) {
  return {
    point: r,
    delta: Jf(r, Ym(n)),
    offset: Jf(r, R1(n)),
    velocity: A1(n, 0.1)
  };
}
function R1(r) {
  return r[0];
}
function Ym(r) {
  return r[r.length - 1];
}
function A1(r, n) {
  if (r.length < 2)
    return { x: 0, y: 0 };
  let i = r.length - 1, s = null;
  const c = Ym(r);
  for (; i >= 0 && (s = r[i], !(c.timestamp - s.timestamp > /* @__PURE__ */ ut(n))); )
    i--;
  if (!s)
    return { x: 0, y: 0 };
  s === r[0] && r.length > 2 && c.timestamp - s.timestamp > /* @__PURE__ */ ut(n) * 2 && (s = r[1]);
  const p = /* @__PURE__ */ _t(c.timestamp - s.timestamp);
  if (p === 0)
    return { x: 0, y: 0 };
  const u = {
    x: (c.x - s.x) / p,
    y: (c.y - s.y) / p
  };
  return u.x === 1 / 0 && (u.x = 0), u.y === 1 / 0 && (u.y = 0), u;
}
function L1(r, { min: n, max: i }, s) {
  return n !== void 0 && r < n ? r = s ? ke(n, r, s.min) : Math.max(r, n) : i !== void 0 && r > i && (r = s ? ke(i, r, s.max) : Math.min(r, i)), r;
}
function eh(r, n, i) {
  return {
    min: n !== void 0 ? r.min + n : void 0,
    max: i !== void 0 ? r.max + i - (r.max - r.min) : void 0
  };
}
function N1(r, { top: n, left: i, bottom: s, right: c }) {
  return {
    x: eh(r.x, i, c),
    y: eh(r.y, n, s)
  };
}
function th(r, n) {
  let i = n.min - r.min, s = n.max - r.max;
  return n.max - n.min < r.max - r.min && ([i, s] = [s, i]), { min: i, max: s };
}
function D1(r, n) {
  return {
    x: th(r.x, n.x),
    y: th(r.y, n.y)
  };
}
function V1(r, n) {
  let i = 0.5;
  const s = ot(r), c = ot(n);
  return c > s ? i = /* @__PURE__ */ wo(n.min, n.max - s, r.min) : s > c && (i = /* @__PURE__ */ wo(r.min, r.max - c, n.min)), Wt(0, 1, i);
}
function I1(r, n) {
  const i = {};
  return n.min !== void 0 && (i.min = n.min - r.min), n.max !== void 0 && (i.max = n.max - r.min), i;
}
const Zl = 0.35;
function F1(r = Zl) {
  return r === !1 ? r = 0 : r === !0 && (r = Zl), {
    x: rh(r, "left", "right"),
    y: rh(r, "top", "bottom")
  };
}
function rh(r, n, i) {
  return {
    min: nh(r, n),
    max: nh(r, i)
  };
}
function nh(r, n) {
  return typeof r == "number" ? r : r[n] || 0;
}
const O1 = /* @__PURE__ */ new WeakMap();
class B1 {
  constructor(n) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Be(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = n;
  }
  start(n, { snapToCursor: i = !1, distanceThreshold: s } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1)
      return;
    const p = (x) => {
      i && this.snapToCursor(Po(x).point), this.stopAnimation();
    }, u = (x, w) => {
      const { drag: C, dragPropagation: P, onDragStart: z } = this.getProps();
      if (C && !P && (this.openDragLock && this.openDragLock(), this.openDragLock = hx(C), !this.openDragLock))
        return;
      this.latestPointerEvent = x, this.latestPanInfo = w, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Bt((D) => {
        let K = this.getAxisMotionValue(D).get() || 0;
        if (Ut.test(K)) {
          const { projection: U } = this.visualElement;
          if (U && U.layout) {
            const $ = U.layout.layoutBox[D];
            $ && (K = ot($) * (parseFloat(K) / 100));
          }
        }
        this.originPoint[D] = K;
      }), z && _e.update(() => z(x, w), !1, !0), Ul(this.visualElement, "transform");
      const { animationState: M } = this.visualElement;
      M && M.setActive("whileDrag", !0);
    }, f = (x, w) => {
      this.latestPointerEvent = x, this.latestPanInfo = w;
      const { dragPropagation: C, dragDirectionLock: P, onDirectionLock: z, onDrag: M } = this.getProps();
      if (!C && !this.openDragLock)
        return;
      const { offset: D } = w;
      if (P && this.currentDirection === null) {
        this.currentDirection = U1(D), this.currentDirection !== null && z && z(this.currentDirection);
        return;
      }
      this.updateAxis("x", w.point, D), this.updateAxis("y", w.point, D), this.visualElement.render(), M && _e.update(() => M(x, w), !1, !0);
    }, m = (x, w) => {
      this.latestPointerEvent = x, this.latestPanInfo = w, this.stop(x, w), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, v = () => {
      const { dragSnapToOrigin: x } = this.getProps();
      (x || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new Gm(n, {
      onSessionStart: p,
      onStart: u,
      onMove: f,
      onSessionEnd: m,
      resumeAnimation: v
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: s,
      contextWindow: Km(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(n, i) {
    const s = n || this.latestPointerEvent, c = i || this.latestPanInfo, p = this.isDragging;
    if (this.cancel(), !p || !c || !s)
      return;
    const { velocity: u } = c;
    this.startAnimation(u);
    const { onDragEnd: f } = this.getProps();
    f && _e.postRender(() => f(s, c));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: n, animationState: i } = this.visualElement;
    n && (n.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: s } = this.getProps();
    !s && this.openDragLock && (this.openDragLock(), this.openDragLock = null), i && i.setActive("whileDrag", !1);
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
  updateAxis(n, i, s) {
    const { drag: c } = this.getProps();
    if (!s || !Wi(n, c, this.currentDirection))
      return;
    const p = this.getAxisMotionValue(n);
    let u = this.originPoint[n] + s[n];
    this.constraints && this.constraints[n] && (u = L1(u, this.constraints[n], this.elastic[n])), p.set(u);
  }
  resolveConstraints() {
    var p;
    const { dragConstraints: n, dragElastic: i } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (p = this.visualElement.projection) == null ? void 0 : p.layout, c = this.constraints;
    n && vn(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && s ? this.constraints = N1(s.layoutBox, n) : this.constraints = !1, this.elastic = F1(i), c !== this.constraints && !vn(n) && s && this.constraints && !this.hasMutatedConstraints && Bt((u) => {
      this.constraints !== !1 && this.getAxisMotionValue(u) && (this.constraints[u] = I1(s.layoutBox[u], this.constraints[u]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: n, onMeasureDragConstraints: i } = this.getProps();
    if (!n || !vn(n))
      return !1;
    const s = n.current;
    kr(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: c } = this.visualElement;
    if (!c || !c.layout)
      return !1;
    c.root && (c.root.scroll = void 0, c.root.updateScroll());
    const p = $x(s, c.root, this.visualElement.getTransformPagePoint());
    let u = D1(c.layout.layoutBox, p);
    if (i) {
      const f = i(Fx(u));
      this.hasMutatedConstraints = !!f, f && (u = gm(f));
    }
    return u;
  }
  startAnimation(n) {
    const { drag: i, dragMomentum: s, dragElastic: c, dragTransition: p, dragSnapToOrigin: u, onDragTransitionEnd: f } = this.getProps(), m = this.constraints || {}, v = Bt((y) => {
      if (!Wi(y, i, this.currentDirection))
        return;
      let x = m && m[y] || {};
      (u === !0 || u === y) && (x = { min: 0, max: 0 });
      const w = c ? 200 : 1e6, C = c ? 40 : 1e7, P = {
        type: "inertia",
        velocity: s ? n[y] : 0,
        bounceStiffness: w,
        bounceDamping: C,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...p,
        ...x
      };
      return this.startAxisValueAnimation(y, P);
    });
    return Promise.all(v).then(f);
  }
  startAxisValueAnimation(n, i) {
    const s = this.getAxisMotionValue(n);
    return Ul(this.visualElement, n), s.start(wc(n, s, 0, i, this.visualElement, !1));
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
    const i = `_drag${n.toUpperCase()}`, c = this.visualElement.getProps()[i];
    return c || this.visualElement.getValue(n, this.visualElement.latestValues[n] ?? 0);
  }
  snapToCursor(n) {
    Bt((i) => {
      const { drag: s } = this.getProps();
      if (!Wi(i, s, this.currentDirection))
        return;
      const { projection: c } = this.visualElement, p = this.getAxisMotionValue(i);
      if (c && c.layout) {
        const { min: u, max: f } = c.layout.layoutBox[i], m = p.get() || 0;
        p.set(n[i] - ke(u, f, 0.5) + m);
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
    const { drag: n, dragConstraints: i } = this.getProps(), { projection: s } = this.visualElement;
    if (!vn(i) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    Bt((u) => {
      const f = this.getAxisMotionValue(u);
      if (f && this.constraints !== !1) {
        const m = f.get();
        c[u] = V1({ min: m, max: m }, this.constraints[u]);
      }
    });
    const { transformTemplate: p } = this.visualElement.getProps();
    this.visualElement.current.style.transform = p ? p({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), Bt((u) => {
      if (!Wi(u, n, null))
        return;
      const f = this.getAxisMotionValue(u), { min: m, max: v } = this.constraints[u];
      f.set(ke(m, v, c[u]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    O1.set(this.visualElement, this);
    const n = this.visualElement.current, i = xo(n, "pointerdown", (v) => {
      const { drag: y, dragListener: x = !0 } = this.getProps(), w = v.target, C = w !== n && wx(w);
      y && x && !C && this.start(v);
    });
    let s;
    const c = () => {
      const { dragConstraints: v } = this.getProps();
      vn(v) && v.current && (this.constraints = this.resolveRefConstraints(), s || (s = $1(n, v.current, () => this.scalePositionWithinConstraints())));
    }, { projection: p } = this.visualElement, u = p.addEventListener("measure", c);
    p && !p.layout && (p.root && p.root.updateScroll(), p.updateLayout()), _e.read(c);
    const f = _o(window, "resize", () => this.scalePositionWithinConstraints()), m = p.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: y }) => {
      this.isDragging && y && (Bt((x) => {
        const w = this.getAxisMotionValue(x);
        w && (this.originPoint[x] += v[x].translate, w.set(w.get() + v[x].translate));
      }), this.visualElement.render());
    }));
    return () => {
      f(), i(), u(), m && m(), s && s();
    };
  }
  getProps() {
    const n = this.visualElement.getProps(), { drag: i = !1, dragDirectionLock: s = !1, dragPropagation: c = !1, dragConstraints: p = !1, dragElastic: u = Zl, dragMomentum: f = !0 } = n;
    return {
      ...n,
      drag: i,
      dragDirectionLock: s,
      dragPropagation: c,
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
function $1(r, n, i) {
  const s = uf(r, oh(i)), c = uf(n, oh(i));
  return () => {
    s(), c();
  };
}
function Wi(r, n, i) {
  return (n === !0 || n === r) && (i === null || i === r);
}
function U1(r, n = 10) {
  let i = null;
  return Math.abs(r.y) > n ? i = "y" : Math.abs(r.x) > n && (i = "x"), i;
}
class W1 extends Cr {
  constructor(n) {
    super(n), this.removeGroupControls = St, this.removeListeners = St, this.controls = new B1(n);
  }
  mount() {
    const { dragControls: n } = this.node.getProps();
    n && (this.removeGroupControls = n.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || St;
  }
  update() {
    const { dragControls: n } = this.node.getProps(), { dragControls: i } = this.node.prevProps || {};
    n !== i && (this.removeGroupControls(), n && (this.removeGroupControls = n.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Tl = (r) => (n, i) => {
  r && _e.update(() => r(n, i), !1, !0);
};
class H1 extends Cr {
  constructor() {
    super(...arguments), this.removePointerDownListener = St;
  }
  onPointerDown(n) {
    this.session = new Gm(n, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Km(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: n, onPanStart: i, onPan: s, onPanEnd: c } = this.node.getProps();
    return {
      onSessionStart: Tl(n),
      onStart: Tl(i),
      onMove: Tl(s),
      onEnd: (p, u) => {
        delete this.session, c && _e.postRender(() => c(p, u));
      }
    };
  }
  mount() {
    this.removePointerDownListener = xo(this.node.current, "pointerdown", (n) => this.onPointerDown(n));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let El = !1;
class K1 extends L.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: n, layoutGroup: i, switchLayoutGroup: s, layoutId: c } = this.props, { projection: p } = n;
    p && (i.group && i.group.add(p), s && s.register && c && s.register(p), El && p.root.didUpdate(), p.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), p.setOptions({
      ...p.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Zi.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(n) {
    const { layoutDependency: i, visualElement: s, drag: c, isPresent: p } = this.props, { projection: u } = s;
    return u && (u.isPresent = p, n.layoutDependency !== i && u.setOptions({
      ...u.options,
      layoutDependency: i
    }), El = !0, c || n.layoutDependency !== i || i === void 0 || n.isPresent !== p ? u.willUpdate() : this.safeToRemove(), n.isPresent !== p && (p ? u.promote() : u.relegate() || _e.postRender(() => {
      const f = u.getStack();
      (!f || !f.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: n, layoutAnchor: i } = this.props, { projection: s } = n;
    s && (s.options.layoutAnchor = i, s.root.didUpdate(), Cc.postRender(() => {
      !s.currentAnimation && s.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: n, layoutGroup: i, switchLayoutGroup: s } = this.props, { projection: c } = n;
    El = !0, c && (c.scheduleCheckAfterUnmount(), i && i.group && i.group.remove(c), s && s.deregister && s.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: n } = this.props;
    n && n();
  }
  render() {
    return null;
  }
}
function qm(r) {
  const [n, i] = Vm(), s = L.useContext(ic);
  return g.jsx(K1, { ...r, layoutGroup: s, switchLayoutGroup: L.useContext(Wm), isPresent: n, safeToRemove: i });
}
const G1 = {
  pan: {
    Feature: H1
  },
  drag: {
    Feature: W1,
    ProjectionNode: Dm,
    MeasureLayout: qm
  }
};
function ih(r, n, i) {
  const { props: s } = r;
  r.animationState && s.whileHover && r.animationState.setActive("whileHover", i === "Start");
  const c = "onHover" + i, p = s[c];
  p && _e.postRender(() => p(n, Po(n)));
}
class Y1 extends Cr {
  mount() {
    const { current: n } = this.node;
    n && (this.unmount = gx(n, (i, s) => (ih(this.node, s, "Start"), (c) => ih(this.node, c, "End"))));
  }
  unmount() {
  }
}
class q1 extends Cr {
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
    this.unmount = Co(_o(this.node.current, "focus", () => this.onFocus()), _o(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function ah(r, n, i) {
  const { props: s } = r;
  if (r.current instanceof HTMLButtonElement && r.current.disabled)
    return;
  r.animationState && s.whileTap && r.animationState.setActive("whileTap", i === "Start");
  const c = "onTap" + (i === "End" ? "" : i), p = s[c];
  p && _e.postRender(() => p(n, Po(n)));
}
class X1 extends Cr {
  mount() {
    const { current: n } = this.node;
    if (!n)
      return;
    const { globalTapTarget: i, propagate: s } = this.node.props;
    this.unmount = kx(n, (c, p) => (ah(this.node, p, "Start"), (u, { success: f }) => ah(this.node, u, f ? "End" : "Cancel")), {
      useGlobalTarget: i,
      stopPropagation: (s == null ? void 0 : s.tap) === !1
    });
  }
  unmount() {
  }
}
const Jl = /* @__PURE__ */ new WeakMap(), Pl = /* @__PURE__ */ new WeakMap(), Q1 = (r) => {
  const n = Jl.get(r.target);
  n && n(r);
}, Z1 = (r) => {
  r.forEach(Q1);
};
function J1({ root: r, ...n }) {
  const i = r || document;
  Pl.has(i) || Pl.set(i, {});
  const s = Pl.get(i), c = JSON.stringify(n);
  return s[c] || (s[c] = new IntersectionObserver(Z1, { root: r, ...n })), s[c];
}
function eb(r, n, i) {
  const s = J1(n);
  return Jl.set(r, i), s.observe(r), () => {
    Jl.delete(r), s.unobserve(r);
  };
}
const tb = {
  some: 0,
  all: 1
};
class rb extends Cr {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var m;
    (m = this.stopObserver) == null || m.call(this);
    const { viewport: n = {} } = this.node.getProps(), { root: i, margin: s, amount: c = "some", once: p } = n, u = {
      root: i ? i.current : void 0,
      rootMargin: s,
      threshold: typeof c == "number" ? c : tb[c]
    }, f = (v) => {
      const { isIntersecting: y } = v;
      if (this.isInView === y || (this.isInView = y, p && !y && this.hasEnteredView))
        return;
      y && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", y);
      const { onViewportEnter: x, onViewportLeave: w } = this.node.getProps(), C = y ? x : w;
      C && C(v);
    };
    this.stopObserver = eb(this.node.current, u, f);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: n, prevProps: i } = this.node;
    ["amount", "margin", "root"].some(nb(n, i)) && this.startObserver();
  }
  unmount() {
    var n;
    (n = this.stopObserver) == null || n.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function nb({ viewport: r = {} }, { viewport: n = {} } = {}) {
  return (i) => r[i] !== n[i];
}
const ob = {
  inView: {
    Feature: rb
  },
  tap: {
    Feature: X1
  },
  focus: {
    Feature: q1
  },
  hover: {
    Feature: Y1
  }
}, ib = {
  layout: {
    ProjectionNode: Dm,
    MeasureLayout: qm
  }
}, ab = {
  ...j1,
  ...ob,
  ...G1,
  ...ib
}, Je = /* @__PURE__ */ S1(ab, C1);
function Dc() {
  !Mc.current && fm();
  const [r] = L.useState(ia.current);
  return r;
}
const sb = {
  some: 0,
  all: 1
};
function lb(r, n, { root: i, margin: s, amount: c = "some" } = {}) {
  const p = Sc(r), u = /* @__PURE__ */ new WeakMap(), f = (v) => {
    v.forEach((y) => {
      const x = u.get(y.target);
      if (y.isIntersecting !== !!x)
        if (y.isIntersecting) {
          const w = n(y.target, y);
          typeof w == "function" ? u.set(y.target, w) : m.unobserve(y.target);
        } else typeof x == "function" && (x(y), u.delete(y.target));
    });
  }, m = new IntersectionObserver(f, {
    root: i,
    rootMargin: s,
    threshold: typeof c == "number" ? c : sb[c]
  });
  return p.forEach((v) => m.observe(v)), () => m.disconnect();
}
function sh(r, { root: n, margin: i, amount: s, once: c = !1, initial: p = !1 } = {}) {
  const [u, f] = L.useState(p);
  return L.useEffect(() => {
    if (!r.current || c && u)
      return;
    const m = () => (f(!0), c ? void 0 : () => f(!1)), v = {
      root: n && n.current || void 0,
      margin: i,
      amount: s
    };
    return lb(r.current, m, v);
  }, [n, r, i, c, s]), u;
}
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cb = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Xm = (...r) => r.filter((n, i, s) => !!n && n.trim() !== "" && s.indexOf(n) === i).join(" ").trim();
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var db = {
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
const ub = L.forwardRef(
  ({
    color: r = "currentColor",
    size: n = 24,
    strokeWidth: i = 2,
    absoluteStrokeWidth: s,
    className: c = "",
    children: p,
    iconNode: u,
    ...f
  }, m) => L.createElement(
    "svg",
    {
      ref: m,
      ...db,
      width: n,
      height: n,
      stroke: r,
      strokeWidth: s ? Number(i) * 24 / Number(n) : i,
      className: Xm("lucide", c),
      ...f
    },
    [
      ...u.map(([v, y]) => L.createElement(v, y)),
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
const be = (r, n) => {
  const i = L.forwardRef(
    ({ className: s, ...c }, p) => L.createElement(ub, {
      ref: p,
      iconNode: n,
      className: Xm(`lucide-${cb(r)}`, s),
      ...c
    })
  );
  return i.displayName = `${r}`, i;
};
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lh = be("Activity", [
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
const pb = be("ArrowDownToLine", [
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
const fb = be("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hb = be("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vc = be("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mb = be("BookOpen", [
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
const gb = be("Brain", [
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
const ec = be("CalendarDays", [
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
const bn = be("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ic = be("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vb = be("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yb = be("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xb = be("Dumbbell", [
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
const Qm = be("FileText", [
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
const wb = be("HeartPulse", [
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
const bb = be("LayoutDashboard", [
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
const kb = be("Maximize2", [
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
const Zm = be("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tc = be("Pill", [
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
const Jm = be("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _b = be("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sb = be("ScanLine", [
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
const Cb = be("ShieldAlert", [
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
const Tb = be("Users", [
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
const rc = be("Wallet", [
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
const eg = be("Wind", [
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
const Eb = be("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pb = be("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), jb = [
  { key: "mon", day: "Monday" },
  { key: "tue", day: "Tuesday" },
  { key: "wed", day: "Wednesday" },
  { key: "thu", day: "Thursday" },
  { key: "fri", day: "Friday" },
  { key: "sat", day: "Saturday" },
  { key: "sun", day: "Sunday" }
];
function jl(r, n, i, s = !1) {
  const c = jb.map((u, f) => ({
    ...u,
    value: r[f],
    x: 12 + f * 116,
    y: 232 - (r[f] - n) / (i - n) * 208
  })), p = c.reduce((u, f, m) => {
    if (m === 0) return `M${f.x} ${f.y}`;
    const v = c[m - 1];
    if (s) return `${u} H${(v.x + f.x) / 2} V${f.y} H${f.x}`;
    const y = (v.x + f.x) / 2;
    return `${u} C${y} ${v.y} ${y} ${f.y} ${f.x} ${f.y}`;
  }, "");
  return {
    points: Object.fromEntries(c.map((u) => [u.key, u])),
    path: p
  };
}
const ch = {
  pain: {
    name: "Pain & CRPS",
    title: "Pain level · 0–10",
    metric: "Pain level",
    included: { heading: "What changed during a flare?", text: "Rate your pain from 0 to 10 and note where it hurts. Record swelling or changes in skin colour and temperature so you can show your specialist how a flare unfolded." },
    description: "Illustrative daily pain entries on a scale from 0 to 10.",
    format: (r) => `${r}/10`,
    ...jl([3, 7, 4, 8, 5, 6, 4], 0, 10)
  },
  asthma: {
    name: "Asthma",
    title: "Peak flow · L/min",
    metric: "Peak flow",
    included: { heading: "When did breathing feel harder?", text: "Log your peak flow, symptoms and inhaler use alongside possible triggers like pollen or exercise. Review these notes with your GP to see when symptoms were worse." },
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (r) => `${r} L/min`,
    ...jl([360, 390, 350, 420, 400, 440, 410], 200, 600)
  },
  epilepsy: {
    name: "Epilepsy",
    title: "Seizure entries · per day",
    metric: "Seizures recorded",
    included: { heading: "What happened before and after a seizure?", text: "Record the seizure type, how long it lasted and any possible triggers. Add notes about your recovery so you can give your neurologist a clearer timeline." },
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (r) => `${r} ${r === 1 ? "seizure" : "seizures"}`,
    ...jl([0, 1, 0, 2, 1, 0, 1], 0, 4, !0)
  }
}, Mb = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" }, nc = [0.42, 0, 0.58, 1], dh = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 }
}, Jt = {
  hidden: { opacity: 0 },
  visible: (r) => ({
    opacity: 1,
    transition: { delay: Math.max(0, r), duration: r < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }
  })
}, zb = {
  hidden: { opacity: 0 },
  visible: (r) => ({
    opacity: 1,
    transition: { delay: r ? 0 : 0.55, duration: r ? 0 : 0.95, ease: nc }
  })
};
function Rb({ onPreview: r }) {
  const [n, i] = L.useState("pain"), [s, c] = L.useState(!0), [p, u] = L.useState(null), [f, m] = L.useState(null), v = L.useRef(null), y = sh(v, { once: !0, amount: 0.4 }), x = sh(v, { amount: 0.25 }), w = Dc(), [C, P] = L.useState(() => !w), [z, M] = L.useState(!1), [D, K] = L.useState(!1), [U, $] = L.useState(() => document.visibilityState === "visible");
  L.useEffect(() => {
    const de = () => $(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", de), () => document.removeEventListener("visibilitychange", de);
  }, []), L.useEffect(() => {
    if (!C || !x || !U || z || D) return;
    const de = window.setTimeout(() => {
      u(null), m(null), i((ye) => Mb[ye]);
    }, 7e3);
    return () => window.clearTimeout(de);
  }, [n, C, x, U, z, D]);
  function X(de) {
    u(null), m(null), i(de);
  }
  const oe = y || w ? "visible" : "hidden", J = {
    pathLength: { delay: w ? 0 : 0.08, duration: w ? 0 : 1.8, ease: nc },
    opacity: { duration: w ? 0 : 0.42, ease: nc }
  }, V = L.useId().replace(/:/g, ""), G = ch[n], B = G.points, ue = G.path, se = p ?? f, pe = se ? B[se] : null, ie = pe ?? B.sat;
  return /* @__PURE__ */ g.jsx(
    "article",
    {
      "aria-labelledby": `${V}-heading`,
      onPointerEnter: (de) => {
        de.pointerType !== "touch" && M(!0);
      },
      onPointerLeave: () => M(!1),
      onFocusCapture: () => K(!0),
      onBlurCapture: (de) => {
        de.currentTarget.contains(de.relatedTarget) || K(!1);
      },
      className: "tracker",
      children: /* @__PURE__ */ g.jsxs("div", { className: "tracker-layout", children: [
        /* @__PURE__ */ g.jsxs("div", { className: "tracker-copy", children: [
          /* @__PURE__ */ g.jsxs("header", { children: [
            /* @__PURE__ */ g.jsxs("svg", { className: "pulse-art", viewBox: "0 0 210 146", "aria-hidden": "true", fill: "none", children: [
              /* @__PURE__ */ g.jsx("defs", { children: /* @__PURE__ */ g.jsxs("linearGradient", { id: V + "-heart", x2: ".5", y2: "1", children: [
                /* @__PURE__ */ g.jsx("stop", { stopColor: "#f6ffd6" }),
                /* @__PURE__ */ g.jsx("stop", { offset: "1", stopColor: "#bdef68" })
              ] }) }),
              /* @__PURE__ */ g.jsxs("g", { transform: "rotate(-22 105 72)", stroke: "#d8ffac", opacity: ".23", children: [
                /* @__PURE__ */ g.jsx("ellipse", { cx: "105", cy: "72", rx: "98", ry: "43" }),
                /* @__PURE__ */ g.jsx("ellipse", { cx: "105", cy: "72", rx: "111", ry: "55" }),
                /* @__PURE__ */ g.jsx("ellipse", { cx: "105", cy: "72", rx: "124", ry: "67" })
              ] }),
              /* @__PURE__ */ g.jsxs("g", { transform: "rotate(-10 105 74)", children: [
                /* @__PURE__ */ g.jsx("path", { d: "M105 135C91 126 43 91 43 60a35 35 0 0 1 62-23 35 35 0 0 1 62 23c0 31-48 66-62 75", fill: "#5bb580" }),
                /* @__PURE__ */ g.jsx("path", { d: "M105 127C91 118 43 83 43 52a35 35 0 0 1 62-23 35 35 0 0 1 62 23c0 31-48 66-62 75", fill: `url(#${V}-heart)` }),
                /* @__PURE__ */ g.jsx("path", { d: "M56 45q5-16 23-17", stroke: "white", strokeWidth: "6", strokeLinecap: "round" }),
                /* @__PURE__ */ g.jsx("path", { d: "M64 68h19l10-20 13 42 11-30 6 8h20", stroke: "#166346", strokeWidth: "6", strokeLinecap: "round", strokeLinejoin: "round" })
              ] }),
              /* @__PURE__ */ g.jsx("path", { fill: "#e5ffa8", d: "M23 35q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M179 8q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M42 111q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7" }),
              /* @__PURE__ */ g.jsx("circle", { cx: "157", cy: "102", r: "23", fill: "#f6fff9", stroke: "#b6e7c8", strokeWidth: "3" }),
              /* @__PURE__ */ g.jsx("path", { d: "M147 102h20m-10-10v20", stroke: "#20795a", strokeWidth: "7", strokeLinecap: "round" })
            ] }),
            /* @__PURE__ */ g.jsxs("p", { children: [
              /* @__PURE__ */ g.jsx(lh, { "aria-hidden": "true" }),
              "Condition by condition. Day by day."
            ] }),
            /* @__PURE__ */ g.jsxs("h3", { id: `${V}-heading`, children: [
              "Track each condition ",
              /* @__PURE__ */ g.jsx("span", { children: "in detail." })
            ] })
          ] }),
          /* @__PURE__ */ g.jsx("div", { role: "group", "aria-label": "Choose a condition to explore", className: "conditions", children: ["pain", "asthma", "epilepsy"].map((de) => {
            const ye = { pain: lh, asthma: eg, epilepsy: gb }[de];
            return /* @__PURE__ */ g.jsxs("button", { type: "button", "aria-pressed": n === de, onClick: () => X(de), children: [
              /* @__PURE__ */ g.jsx(ye, { "aria-hidden": "true" }),
              ch[de].name
            ] }, de);
          }) }),
          /* @__PURE__ */ g.jsx("div", { id: `${V}-included`, hidden: !s, className: "included", children: /* @__PURE__ */ g.jsx(Jw, { mode: "wait", initial: !1, children: /* @__PURE__ */ g.jsxs(
            Je.div,
            {
              "aria-live": "polite",
              initial: w ? !1 : { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              exit: w ? { opacity: 0 } : { opacity: 0, y: -6 },
              transition: { duration: w ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] },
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
          /* @__PURE__ */ g.jsxs("div", { className: "tracker-actions", children: [
            /* @__PURE__ */ g.jsxs("button", { type: "button", onClick: r, className: "ds-button ds-button-primary", children: [
              "Explore symptom tracking ",
              /* @__PURE__ */ g.jsx(Vc, { size: 18, "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ g.jsxs(
              "button",
              {
                type: "button",
                "aria-expanded": s,
                "aria-controls": `${V}-included`,
                onClick: () => c(!s),
                className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary",
                children: [
                  "What’s included",
                  /* @__PURE__ */ g.jsx(Ic, { "aria-hidden": "true", "data-expanded": s, className: "size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" })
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
                  onClick: () => P((de) => !de),
                  "aria-label": C ? "Pause automatic condition cycling" : "Start automatic condition cycling",
                  title: C ? "Pause cycling · pauses while exploring" : "Start cycling",
                  className: "ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary",
                  children: C ? /* @__PURE__ */ g.jsx(Zm, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ g.jsx(Jm, { "aria-hidden": "true", className: "size-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs("div", { className: "relative mt-ds-md max-sm:pt-ds-md", children: [
            /* @__PURE__ */ g.jsxs("div", { className: "relative", onKeyDown: (de) => {
              de.key === "Escape" && (u(null), m(null));
            }, children: [
              /* @__PURE__ */ g.jsxs(Je.svg, { initial: w ? !1 : "hidden", animate: oe, viewBox: "0 0 720 250", role: "img", "aria-labelledby": `${V}-chart-title ${V}-chart-desc`, className: "block h-auto w-full overflow-visible", children: [
                /* @__PURE__ */ g.jsx("title", { id: `${V}-chart-title`, children: `${G.name}: example entries from Monday to Sunday` }),
                /* @__PURE__ */ g.jsx("desc", { id: `${V}-chart-desc`, children: `${G.description} These are example data, not medical advice or predicted outcomes.` }),
                /* @__PURE__ */ g.jsxs("defs", { children: [
                  /* @__PURE__ */ g.jsxs("linearGradient", { id: `${V}-area`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ g.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.38" }),
                    /* @__PURE__ */ g.jsx("stop", { offset: "65%", stopColor: "var(--primary)", stopOpacity: "0.12" }),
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
                  /* @__PURE__ */ g.jsxs("linearGradient", { id: `${V}-guide`, x1: "0", y1: ie.y, x2: "0", y2: "250", gradientUnits: "userSpaceOnUse", children: [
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
                /* @__PURE__ */ g.jsx(Je.path, { variants: zb, custom: !!w, d: `${ue} L708 232 L12 232Z`, fill: `url(#${V}-area)` }),
                /* @__PURE__ */ g.jsx(Je.path, { variants: Jt, custom: w ? -1 : 1.4, d: `M${ie.x} ${ie.y}V250`, stroke: `url(#${V}-guide)`, strokeWidth: "1" }),
                /* @__PURE__ */ g.jsx(Je.path, { variants: dh, transition: J, d: ue, fill: "none", stroke: "var(--primary)", strokeOpacity: "0.28", strokeWidth: "7", strokeLinecap: "round", filter: `url(#${V}-line-glow)` }),
                /* @__PURE__ */ g.jsx(Je.path, { variants: dh, transition: J, d: ue, fill: "none", stroke: `url(#${V}-line)`, strokeWidth: "3", vectorEffect: "non-scaling-stroke", strokeLinecap: "round", strokeLinejoin: "round" }),
                /* @__PURE__ */ g.jsxs("g", { fill: "var(--secondary)", stroke: "var(--primary)", strokeWidth: "2", strokeOpacity: "0.8", children: [
                  /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: w ? -1 : 0.08, cx: "12", cy: B.mon.y, r: "4" }),
                  /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: w ? -1 : 0.52, cx: "128", cy: B.tue.y, r: "4" }),
                  /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: w ? -1 : 0.78, cx: "244", cy: B.wed.y, r: "4" }),
                  /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: w ? -1 : 0.98, cx: "360", cy: B.thu.y, r: "4" }),
                  /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: w ? -1 : 1.18, cx: "476", cy: B.fri.y, r: "4" }),
                  /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: w ? -1 : 1.4, cx: "592", cy: B.sat.y, r: "4" }),
                  /* @__PURE__ */ g.jsx(Je.circle, { variants: Jt, custom: w ? -1 : 1.82, cx: "708", cy: B.sun.y, r: "4" })
                ] }),
                /* @__PURE__ */ g.jsxs(Je.g, { variants: Jt, custom: w ? -1 : 1.4, children: [
                  /* @__PURE__ */ g.jsx("circle", { cx: ie.x, cy: ie.y, r: "30", fill: `url(#${V}-point-halo)` }),
                  /* @__PURE__ */ g.jsx("circle", { cx: ie.x, cy: ie.y, r: "14", fill: "var(--primary)", fillOpacity: "0.05", stroke: "var(--primary)", strokeOpacity: "0.3", strokeWidth: "1" }),
                  /* @__PURE__ */ g.jsx("circle", { cx: ie.x, cy: ie.y, r: "7", fill: "var(--primary)", stroke: "var(--secondary)", strokeWidth: "3" }),
                  /* @__PURE__ */ g.jsx("circle", { cx: ie.x, cy: ie.y, r: "2", fill: "var(--secondary-foreground)", fillOpacity: "0.9" })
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
              /* @__PURE__ */ g.jsx("span", { "data-active": ie.key === "mon", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Mon" }),
              /* @__PURE__ */ g.jsx("span", { "data-active": ie.key === "tue", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Tue" }),
              /* @__PURE__ */ g.jsx("span", { "data-active": ie.key === "wed", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Wed" }),
              /* @__PURE__ */ g.jsx("span", { "data-active": ie.key === "thu", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Thu" }),
              /* @__PURE__ */ g.jsx("span", { "data-active": ie.key === "fri", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Fri" }),
              /* @__PURE__ */ g.jsx("span", { "data-active": ie.key === "sat", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sat" }),
              /* @__PURE__ */ g.jsx("span", { "data-active": ie.key === "sun", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sun" })
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs("figcaption", { children: [
            /* @__PURE__ */ g.jsxs("div", { children: [
              /* @__PURE__ */ g.jsx("strong", { children: G.name }),
              /* @__PURE__ */ g.jsxs("span", { children: [
                ie.day,
                " · ",
                G.metric
              ] })
            ] }),
            /* @__PURE__ */ g.jsx("b", { children: G.format(ie.value) })
          ] })
        ] })
      ] })
    }
  );
}
const Ab = {
  hidden: { opacity: 0, y: "var(--ds-space-lg)" },
  visible: { opacity: 1, y: 0 }
}, Lb = {
  hidden: { opacity: 0, y: "var(--ds-space-sm)" },
  visible: { opacity: 1, y: 0 }
};
function tg() {
  const r = Dc(), [n, i] = L.useState(
    () => typeof window < "u" && window.matchMedia("(max-width: 639px)").matches
  );
  return L.useEffect(() => {
    const s = window.matchMedia("(max-width: 639px)"), c = () => i(s.matches);
    return c(), s.addEventListener("change", c), () => s.removeEventListener("change", c);
  }, []), {
    variants: n ? Lb : Ab,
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
function Nb(r) {
  const n = r === "week" ? "12-18 August 2026" : "1-30 August 2026", i = (v) => v.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"), s = (v, y, x, w = 11) => `BT /F1 ${w} Tf ${y} ${x} Td (${i(v)}) Tj ET`, c = [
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
    `<< /Length ${c.length} >>
stream
${c}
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
function rg({ kind: r }) {
  const n = r === "report", i = n ? "#25855e" : "#e0ff95";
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
    /* @__PURE__ */ g.jsxs("g", { stroke: i, opacity: ".2", transform: "rotate(-22 110 78)", children: [
      /* @__PURE__ */ g.jsx("ellipse", { cx: "110", cy: "78", rx: "112", ry: "51" }),
      /* @__PURE__ */ g.jsx("ellipse", { cx: "110", cy: "78", rx: "129", ry: "66" }),
      /* @__PURE__ */ g.jsx("ellipse", { cx: "110", cy: "78", rx: "147", ry: "81" })
    ] }),
    /* @__PURE__ */ g.jsx("path", { fill: i, d: "M28 32q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M177 12q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M35 114q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7" }),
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
        Array.from({ length: 15 }, (s, c) => /* @__PURE__ */ g.jsx("rect", { x: 62 + c % 5 * 19, y: 65 + Math.floor(c / 5) * 17, width: "11", height: "9", rx: "3", fill: "#b9d6ca" }, c)),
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
const Db = {
  week: [6, 6.5, 4, 5, 7, 4.5, 5],
  month: [3, 3.5, 5, 4, 4.5, 6, 4.5, 4, 5, 5.5, 5, 6, 6.5, 4, 5, 7, 4.5, 5, 4, 3, 3.5, 4, 6, 5.5, 4.5, 4, 5, 4, 3, 4]
};
function Vb({ range: r }) {
  const n = r === "week", i = Db[r], s = (m) => 100 * m / (i.length - 1), c = (m) => 100 - m * 10, p = i.indexOf(Math.max(...i)), u = n ? [12, 13, 14, 15, 16, 17, 18] : [1, 6, 11, 16, 21, 26, 30], f = i.reduce((m, v, y) => {
    if (!y) return `M0 ${c(v)}`;
    const x = (s(y) + s(y - 1)) / 2;
    return m + ` C${x} ${c(i[y - 1])} ${x} ${c(v)} ${s(y)} ${c(v)}`;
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
      i.map((m, v) => (n || v === p) && /* @__PURE__ */ g.jsx("span", { className: v === p ? "point peak" : "point", style: { left: s(v) + "%", top: c(m) + "%" }, children: v === p && /* @__PURE__ */ g.jsxs("b", { children: [
        m,
        "/10"
      ] }) }, v))
    ] }),
    /* @__PURE__ */ g.jsx("div", { className: "dates", children: u.map((m) => /* @__PURE__ */ g.jsx("span", { style: { left: s(m - u[0]) + "%" }, children: m }, m)) })
  ] });
}
function Ib() {
  const r = tg(), [n, i] = L.useState("week"), [s, c] = L.useState("");
  return L.useEffect(() => {
    const p = URL.createObjectURL(Nb(n));
    return c(p), () => URL.revokeObjectURL(p);
  }, [n]), /* @__PURE__ */ g.jsxs(Je.article, { ...r, "aria-labelledby": "records-card-title", className: "records-care-card report", children: [
    /* @__PURE__ */ g.jsxs("header", { children: [
      /* @__PURE__ */ g.jsx(rg, { kind: "report" }),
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
          /* @__PURE__ */ g.jsx("button", { type: "button", "aria-pressed": n === "week", onClick: () => i("week"), children: "7 days" }),
          /* @__PURE__ */ g.jsx("button", { type: "button", "aria-pressed": n === "month", onClick: () => i("month"), children: "30 days" })
        ] })
      ] }),
      /* @__PURE__ */ g.jsx(Vb, { range: n }),
      /* @__PURE__ */ g.jsxs("figcaption", { children: [
        /* @__PURE__ */ g.jsxs("span", { children: [
          /* @__PURE__ */ g.jsx(Qm, { "aria-hidden": "true" }),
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
        /* @__PURE__ */ g.jsx(Vc, { "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ g.jsx("a", { href: s || void 0, download: "wellnest-example-report.pdf", "aria-label": "Download the example health report as a PDF", title: "Download sample PDF", className: "download", children: /* @__PURE__ */ g.jsx(pb, { "aria-hidden": "true" }) }),
      /* @__PURE__ */ g.jsxs("details", { children: [
        /* @__PURE__ */ g.jsxs("summary", { children: [
          "What’s included",
          /* @__PURE__ */ g.jsx(Ic, { "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ g.jsx("p", { children: "Turn your daily notes into clear, dated reports. Walk into your next appointment feeling prepared, not put on the spot. Bring together symptom history, medication notes and questions for your care team." })
      ] })
    ] })
  ] });
}
function Fb({ onPreview: r }) {
  const n = tg(), [i, s] = L.useState("medications"), [c, p] = L.useState(!1), u = Dc(), [f, m] = L.useState(!1), [v, y] = L.useState(!1);
  L.useEffect(() => {
    if (u || f || v) return;
    const w = window.setTimeout(() => {
      document.visibilityState === "visible" && s((C) => C === "medications" ? "appointments" : C === "appointments" ? "costs" : "medications");
    }, 5e3);
    return () => window.clearTimeout(w);
  }, [i, u, f, v]);
  const x = (w) => {
    var M;
    const C = ["medications", "appointments", "costs"], P = C.indexOf(i);
    let z = P;
    if (w.key === "ArrowRight") z = (P + 1) % C.length;
    else if (w.key === "ArrowLeft") z = (P + C.length - 1) % C.length;
    else if (w.key === "Home") z = 0;
    else if (w.key === "End") z = C.length - 1;
    else return;
    w.preventDefault(), s(C[z]), (M = w.currentTarget.querySelectorAll('[role="tab"]')[z]) == null || M.focus();
  };
  return /* @__PURE__ */ g.jsxs(
    Je.article,
    {
      ...n,
      onPointerEnter: (w) => {
        w.pointerType !== "touch" && m(!0);
      },
      onPointerLeave: () => m(!1),
      onFocusCapture: () => y(!0),
      onBlurCapture: (w) => {
        w.currentTarget.contains(w.relatedTarget) || y(!1);
      },
      "aria-labelledby": "care-card-title",
      className: "records-care-card care",
      children: [
        /* @__PURE__ */ g.jsxs("header", { children: [
          /* @__PURE__ */ g.jsx(rg, { kind: "calendar" }),
          /* @__PURE__ */ g.jsxs("h3", { id: "care-card-title", children: [
            "Medications, appointments ",
            /* @__PURE__ */ g.jsx("br", {}),
            "and ",
            /* @__PURE__ */ g.jsx("span", { children: "health costs." })
          ] }),
          /* @__PURE__ */ g.jsx("ul", { "aria-label": "Everyday care features", children: ["Daily routines", "eScripts & refills", "Exercise log"].map((w) => /* @__PURE__ */ g.jsxs("li", { children: [
            /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }),
            w
          ] }, w)) })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "demo", children: [
          /* @__PURE__ */ g.jsxs("div", { className: "demo-heading", children: [
            /* @__PURE__ */ g.jsx("h4", { children: "Your day at a glance" }),
            /* @__PURE__ */ g.jsx("span", { children: "Example data only" })
          ] }),
          /* @__PURE__ */ g.jsx("div", { role: "tablist", "aria-label": "Explore everyday care", onKeyDown: x, className: "switcher", children: ["medications", "appointments", "costs"].map((w, C) => /* @__PURE__ */ g.jsx(
            "button",
            {
              id: `care-${w}-tab`,
              type: "button",
              role: "tab",
              tabIndex: i === w ? 0 : -1,
              "aria-selected": i === w,
              "aria-controls": `care-${w}-panel`,
              onClick: () => s(w),
              children: ["Medications", "Appointments", "Health costs"][C]
            },
            w
          )) }),
          /* @__PURE__ */ g.jsxs("div", { className: "care-panels", children: [
            /* @__PURE__ */ g.jsxs("div", { id: "care-medications-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-medications-tab", hidden: i !== "medications", children: [
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(tc, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Daily medication" }),
                  /* @__PURE__ */ g.jsx("p", { children: "As prescribed · 8:00 am" })
                ] }),
                /* @__PURE__ */ g.jsx("button", { type: "button", "aria-label": c ? "Reset the example medication entry" : "Mark the example medication as taken", "aria-pressed": c, onClick: () => p(!c), children: c ? /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }) : /* @__PURE__ */ g.jsx(_b, { "aria-hidden": "true" }) })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(Sb, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "eScripts & refills" }),
                  /* @__PURE__ */ g.jsx("p", { children: "QR codes and refill notes, together." })
                ] })
              ] }),
              /* @__PURE__ */ g.jsxs("p", { "aria-live": "polite", children: [
                /* @__PURE__ */ g.jsx(bn, { "aria-hidden": "true" }),
                c ? "Example dose recorded. Nothing is stored." : "Try marking the example dose as taken."
              ] })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { id: "care-appointments-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-appointments-tab", hidden: i !== "appointments", children: [
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(ec, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "GP review" }),
                  /* @__PURE__ */ g.jsx("p", { children: "20 Aug · 10:30 am" })
                ] }),
                /* @__PURE__ */ g.jsx(yb, { "aria-hidden": "true" })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(Qm, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Ready for your visit" }),
                  /* @__PURE__ */ g.jsx("p", { children: "Symptom notes and questions to bring." })
                ] })
              ] }),
              /* @__PURE__ */ g.jsxs("p", { children: [
                /* @__PURE__ */ g.jsx(ec, { "aria-hidden": "true" }),
                "A little less to keep in your head."
              ] })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { id: "care-costs-panel", role: "tabpanel", tabIndex: 0, "aria-labelledby": "care-costs-tab", hidden: i !== "costs", children: [
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(rc, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Appointment expense" }),
                  /* @__PURE__ */ g.jsx("p", { children: "20 Aug · Example entry" })
                ] }),
                /* @__PURE__ */ g.jsx("strong", { children: "$45.00" })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "entry", children: [
                /* @__PURE__ */ g.jsx(tc, { "aria-hidden": "true" }),
                /* @__PURE__ */ g.jsxs("div", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: "Pharmacy expense" }),
                  /* @__PURE__ */ g.jsx("p", { children: "18 Aug · Example entry" })
                ] }),
                /* @__PURE__ */ g.jsx("strong", { children: "$12.50" })
              ] }),
              /* @__PURE__ */ g.jsxs("p", { children: [
                /* @__PURE__ */ g.jsx(rc, { "aria-hidden": "true" }),
                "Example total · $57.50 AUD"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ g.jsxs("footer", { children: [
          /* @__PURE__ */ g.jsxs("button", { type: "button", onClick: r, className: "action", children: [
            "Try the free diary",
            /* @__PURE__ */ g.jsx(Vc, { "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ g.jsxs("details", { children: [
            /* @__PURE__ */ g.jsxs("summary", { children: [
              "What’s included",
              /* @__PURE__ */ g.jsx(Ic, { "aria-hidden": "true" })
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
    icon: bb,
    className: "tour-dashboard",
    description: "Your health records, together in one overview.",
    src: At + "/landing/product-tour/dashboard.webp"
  },
  {
    id: "chronic-pain",
    label: "Chronic Pain",
    icon: wb,
    className: "tour-chronic-pain",
    description: "Pain entries, flares and the details you want to remember.",
    src: At + "/landing/product-tour/chronic-pain.webp"
  },
  {
    id: "asthma",
    label: "Asthma",
    icon: eg,
    className: "tour-asthma",
    description: "Keep peak flow readings and asthma notes in one place.",
    src: At + "/landing/product-tour/asthma.webp"
  },
  {
    id: "epilepsy",
    label: "Epilepsy",
    icon: Pb,
    className: "tour-epilepsy",
    description: "Seizure events, warning signs, duration and recovery.",
    src: At + "/landing/product-tour/epilepsy.webp"
  },
  {
    id: "medications",
    label: "Medications",
    icon: tc,
    className: "tour-medications",
    description: "A clearer view of medications, schedules and dose records.",
    src: At + "/landing/product-tour/medications.webp"
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: ec,
    className: "tour-appointments",
    description: "Keep appointments and the notes that go with them together.",
    src: At + "/landing/product-tour/appointments.webp"
  },
  {
    id: "care-circle",
    label: "Care Circle",
    icon: Tb,
    className: "tour-care-circle",
    description: "Keep the people involved in your care close at hand.",
    src: At + "/landing/product-tour/care-circle.webp"
  },
  {
    id: "exercises",
    label: "Exercises",
    icon: xb,
    className: "tour-exercises",
    description: "A place for your exercise routines and activity records.",
    src: At + "/landing/product-tour/exercises.webp"
  },
  {
    id: "reflection",
    label: "Reflection",
    icon: mb,
    className: "tour-reflection",
    description: "Make space for personal reflections and everyday observations.",
    src: At + "/landing/product-tour/reflection.webp"
  },
  {
    id: "expenses",
    label: "Expenses",
    icon: rc,
    className: "tour-expenses",
    description: "Keep health-related expenses organised in one place.",
    src: At + "/landing/product-tour/expenses.webp"
  },
  {
    id: "emergency-plan",
    label: "Emergency Plan",
    icon: Cb,
    className: "tour-emergency-plan",
    description: "Keep important care instructions and emergency details together.",
    src: At + "/landing/product-tour/emergency-plan.webp"
  }
];
function ng({ initialSlide: r = 0, onExpand: n, onClose: i }) {
  const s = L.useId(), c = L.useRef(null), p = L.useRef(null), u = L.useRef([]), f = L.useRef(null), m = L.useRef(1e4), [v, y] = L.useState(r), [x, w] = L.useState(() => !(typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)), [C, P] = L.useState(!1), [z, M] = L.useState(!1), [D, K] = L.useState(!1), [U, $] = L.useState(!0), [X, oe] = L.useState(!1), [J, V] = L.useState(!1), [G, B] = L.useState({}), ue = rt[v], se = ue.icon, pe = x && C && !z && !D && U && !J;
  L.useEffect(() => {
    const R = window.matchMedia("(max-width: 1023px)"), N = window.matchMedia("(prefers-reduced-motion: reduce)"), _ = () => oe(R.matches), A = () => {
      V(N.matches), N.matches && w(!1);
    }, ae = () => $(document.visibilityState === "visible");
    _(), A(), ae(), document.addEventListener("visibilitychange", ae), R.addEventListener("change", _), N.addEventListener("change", A);
    const ce = new IntersectionObserver(([fe]) => P(fe.isIntersecting), { threshold: 0.25 });
    return c.current && ce.observe(c.current), () => {
      R.removeEventListener("change", _), N.removeEventListener("change", A), document.removeEventListener("visibilitychange", ae), ce.disconnect();
    };
  }, []), L.useEffect(() => {
    m.current = 1e4;
  }, [v, x]), L.useEffect(() => {
    if (!pe) return;
    const R = performance.now(), N = window.setTimeout(() => {
      y((_) => (_ + 1) % rt.length);
    }, m.current);
    return () => {
      window.clearTimeout(N), m.current = Math.max(0, m.current - (performance.now() - R));
    };
  }, [v, x, pe]), L.useEffect(() => {
    const R = p.current, N = u.current[v];
    X && R && N && R.scrollTo({ left: N.offsetLeft - R.offsetLeft - (R.clientWidth - N.clientWidth) / 2, behavior: J ? "instant" : "smooth" });
  }, [v, X, J]);
  const ie = (R) => {
    y((R + rt.length) % rt.length), w(!1);
  }, de = (R) => {
    if (R.touches.length !== 1) {
      f.current = null;
      return;
    }
    const N = R.touches[0];
    f.current = { x: N.clientX, y: N.clientY, time: performance.now() };
  }, ye = (R) => {
    const N = f.current;
    if (!N) return;
    if (R.touches.length !== 1) {
      f.current = null;
      return;
    }
    const _ = R.touches[0], A = Math.abs(_.clientX - N.x), ae = Math.abs(_.clientY - N.y);
    ae > 12 && ae > A && (f.current = null);
  }, Te = (R) => {
    const N = f.current;
    if (f.current = null, !N || R.touches.length || !R.changedTouches.length) return;
    const _ = R.changedTouches[0], A = _.clientX - N.x, ae = _.clientY - N.y, ce = Math.max(1, performance.now() - N.time), fe = Math.abs(A), me = Math.min(64, R.currentTarget.clientWidth * 0.16);
    fe > Math.abs(ae) * 1.4 && (fe > me || fe > 28 && fe / ce > 0.4) && ie(v + (A < 0 ? 1 : -1));
  }, W = (R, N) => {
    var A;
    let _ = N;
    if (R.key === "ArrowDown" || R.key === "ArrowRight") _ = (N + 1) % rt.length;
    else if (R.key === "ArrowUp" || R.key === "ArrowLeft") _ = (N - 1 + rt.length) % rt.length;
    else if (R.key === "Home") _ = 0;
    else if (R.key === "End") _ = rt.length - 1;
    else return;
    R.preventDefault(), ie(_), (A = u.current[_]) == null || A.focus({ preventScroll: !0 });
  };
  return /* @__PURE__ */ g.jsxs("section", { ref: c, "aria-labelledby": `${s}-title`, "data-expanded": !!i, className: "relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-xl border border-ring/15 bg-card shadow-[0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_3%,transparent),0_var(--ds-space-xl)_var(--ds-space-3xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_17%,transparent)] data-[expanded=true]:max-w-none", children: [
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
        /* @__PURE__ */ g.jsx("button", { type: "button", onClick: () => ie(v - 1), "aria-label": "Previous screenshot", className: "ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ g.jsx(fb, { className: "size-4", "aria-hidden": "true" }) }),
        /* @__PURE__ */ g.jsx("output", { "aria-label": "Current slide", "aria-live": x ? "off" : "polite", className: "type-caption min-w-16 text-center tabular-nums text-muted-foreground", children: `${String(v + 1).padStart(2, "0")} / ${rt.length}` }),
        /* @__PURE__ */ g.jsx("button", { type: "button", onClick: () => ie(v + 1), "aria-label": "Next screenshot", className: "ds-button ds-button-secondary size-11 border-border bg-card p-ds-sm text-foreground transition-[background-color,border-color,box-shadow] duration-300 hover:border-ring/30 hover:bg-background hover:shadow-[0_0_0_var(--ds-space-xs)_color-mix(in_srgb,var(--ring)_6%,transparent)] active:bg-muted focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: /* @__PURE__ */ g.jsx(hb, { className: "size-4", "aria-hidden": "true" }) }),
        i && /* @__PURE__ */ g.jsx("button", { type: "button", autoFocus: !0, onClick: i, "aria-label": "Close product tour", className: "ds-button ds-button-secondary ml-ds-sm size-11 border-border bg-background p-ds-sm text-foreground hover:bg-muted motion-reduce:transition-none", children: /* @__PURE__ */ g.jsx(Eb, { className: "size-5", "aria-hidden": "true" }) })
      ] })
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "ds-tabs grid gap-0 lg:grid-cols-[224px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]", children: [
      /* @__PURE__ */ g.jsxs("aside", { className: "flex min-w-0 flex-col px-ds-md pb-ds-sm md:px-ds-lg md:pb-ds-md lg:pb-ds-xl", children: [
        /* @__PURE__ */ g.jsx("p", { className: "type-caption mb-ds-sm hidden px-ds-sm font-semibold uppercase text-muted-foreground lg:block", children: "Explore" }),
        /* @__PURE__ */ g.jsx("div", { ref: p, role: "tablist", "aria-label": "WellNest product screens", "aria-orientation": X ? "horizontal" : "vertical", className: "ds-tab-list relative snap-x snap-proximity scroll-px-ds-xs flex-row gap-ds-xs overflow-x-auto overscroll-x-contain border-0 p-ds-xs [scrollbar-width:none] lg:snap-none lg:flex-col lg:overflow-x-visible lg:p-0", children: rt.map((R, N) => {
          const _ = R.icon;
          return /* @__PURE__ */ g.jsxs("button", { ref: (A) => {
            u.current[N] = A;
          }, id: `${s}-tab-${R.id}`, role: "tab", type: "button", "aria-selected": v === N, "aria-controls": `${s}-panel`, tabIndex: v === N ? 0 : -1, onClick: () => ie(N), onKeyDown: (A) => W(A, N), className: `ds-tab group relative flex min-h-11 shrink-0 snap-center items-center gap-ds-sm whitespace-nowrap rounded-md border-0 bg-transparent px-ds-md py-ds-sm text-left text-muted-foreground shadow-none transition-[background-color,color,box-shadow] duration-300 hover:bg-background hover:text-foreground hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--ring)_12%,transparent)] active:bg-muted aria-selected:bg-secondary aria-selected:bg-[linear-gradient(115deg,color-mix(in_srgb,var(--ring)_40%,var(--secondary)),var(--secondary))] aria-selected:text-secondary-foreground aria-selected:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--primary)_20%,transparent),0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_12%,transparent)] focus-visible:outline-ring lg:gap-ds-md motion-reduce:transition-none ${R.className}`, children: [
            /* @__PURE__ */ g.jsx(_, { className: "size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-ring group-aria-selected:text-primary motion-reduce:transition-none", strokeWidth: 1.6, "aria-hidden": "true" }),
            /* @__PURE__ */ g.jsx("span", { className: "type-label font-medium group-aria-selected:font-semibold", children: R.label }),
            /* @__PURE__ */ g.jsx(vb, { className: "ml-auto hidden size-3.5 shrink-0 text-primary opacity-0 transition-opacity duration-300 group-aria-selected:opacity-100 lg:block motion-reduce:transition-none", "aria-hidden": "true" })
          ] }, R.id);
        }) }),
        /* @__PURE__ */ g.jsx("p", { className: "type-caption mt-auto hidden px-ds-sm pt-ds-xl text-muted-foreground/75 lg:block", children: "No sign-up needed." })
      ] }),
      /* @__PURE__ */ g.jsx("div", { className: "min-w-0 px-ds-sm pb-ds-sm md:px-ds-md md:pb-ds-md lg:pl-0", children: /* @__PURE__ */ g.jsxs("section", { id: `${s}-panel`, role: "tabpanel", "aria-labelledby": `${s}-tab-${ue.id}`, tabIndex: 0, onFocusCapture: () => K(!0), onBlurCapture: (R) => {
        R.currentTarget.contains(R.relatedTarget) || K(!1);
      }, onKeyDown: (R) => {
        R.target === R.currentTarget && (R.key === "ArrowRight" || R.key === "ArrowLeft") && (R.preventDefault(), ie(v + (R.key === "ArrowRight" ? 1 : -1)));
      }, className: "ds-tab-panel relative isolate overflow-hidden rounded-lg border border-secondary-foreground/10 bg-secondary p-ds-sm text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-ds-md", children: [
        /* @__PURE__ */ g.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_70%)]" }),
        /* @__PURE__ */ g.jsxs("div", { onPointerEnter: (R) => {
          R.pointerType === "mouse" && M(!0);
        }, onPointerLeave: (R) => {
          R.pointerType === "mouse" && M(!1);
        }, onTouchStart: de, onTouchMove: ye, onTouchEnd: Te, onTouchCancel: () => {
          f.current = null;
        }, className: "relative isolate aspect-[4/3] w-full touch-pan-y touch-pinch-zoom select-none overflow-hidden rounded-md border border-secondary-foreground/10 bg-secondary shadow-[0_var(--ds-space-lg)_var(--ds-space-xl)_color-mix(in_srgb,var(--secondary)_65%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_4%,transparent)] sm:aspect-[3/2] lg:aspect-[16/10]", children: [
          rt.map((R, N) => {
            const _ = N === v, A = G[R.id], ae = _ || N === (v + 1) % rt.length || !!A;
            return /* @__PURE__ */ g.jsxs("figure", { "aria-hidden": !_, "data-active": _, className: `pointer-events-none absolute inset-0 m-0 opacity-0 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[active=true]:z-10 data-[active=true]:opacity-100 sm:duration-700 sm:motion-safe:translate-y-ds-xs sm:motion-safe:scale-[1.018] sm:motion-safe:blur-[1px] sm:motion-safe:data-[active=true]:translate-y-0 sm:motion-safe:data-[active=true]:scale-100 sm:motion-safe:data-[active=true]:blur-none motion-reduce:transition-none lg:duration-1000 ${R.className}-preview`, children: [
              _ && A !== "loaded" && /* @__PURE__ */ g.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center p-ds-lg", children: /* @__PURE__ */ g.jsx("p", { role: "status", className: "type-caption text-center text-secondary-foreground/75", children: A === "error" ? "Screenshot unavailable. Please try again later." : "Loading screenshot…" }) }),
              ae && R.src && A !== "error" && /* @__PURE__ */ g.jsx("img", { src: R.src, alt: `WellNest ${R.label} screenshot`, width: 1600, height: 1e3, decoding: "async", loading: _ ? "eager" : "lazy", "data-loaded": A === "loaded", onLoad: () => B((ce) => ({ ...ce, [R.id]: "loaded" })), onError: (ce) => {
                ce.currentTarget.hidden = !0, B((fe) => ({ ...fe, [R.id]: "error" }));
              }, className: "absolute inset-0 h-full w-full object-contain object-center opacity-0 transition-opacity duration-300 ease-out data-[loaded=true]:opacity-100 sm:duration-700 motion-reduce:transition-none lg:object-top" })
            ] }, R.id);
          }),
          /* @__PURE__ */ g.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-inset ring-secondary-foreground/5" })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col items-start justify-between gap-ds-sm px-ds-sm pb-ds-xs pt-ds-md sm:flex-row sm:items-center sm:gap-ds-md md:px-0 lg:flex-wrap", children: [
          /* @__PURE__ */ g.jsxs("div", { "aria-live": x ? "off" : "polite", "aria-atomic": "true", className: "min-w-0", children: [
            /* @__PURE__ */ g.jsxs("h3", { className: "type-body flex items-center gap-ds-sm font-semibold text-secondary-foreground", children: [
              /* @__PURE__ */ g.jsx(se, { className: "size-4 text-primary", strokeWidth: 1.6, "aria-hidden": "true" }),
              ue.label
            ] }),
            /* @__PURE__ */ g.jsx("p", { className: "type-caption mt-ds-xs min-h-[3lh] max-w-lg text-pretty text-secondary-foreground/75 sm:min-h-0", children: ue.description })
          ] }),
          n && /* @__PURE__ */ g.jsxs("button", { type: "button", onClick: () => {
            w(!1), n(v);
          }, className: "ds-button ds-button-secondary min-h-11 w-full shrink-0 gap-ds-sm border-secondary-foreground/20 px-ds-md text-secondary-foreground hover:border-primary/40 hover:bg-secondary-foreground/10 hover:text-secondary-foreground focus-visible:outline-primary sm:w-auto motion-reduce:transform-none motion-reduce:transition-none", children: [
            "Expand view",
            /* @__PURE__ */ g.jsx(kb, { className: "size-3.5", "aria-hidden": "true" })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ g.jsxs("footer", { className: "grid grid-cols-[minmax(0,1fr)_auto] items-center justify-between gap-ds-sm border-t border-border/75 px-ds-md py-ds-sm sm:flex sm:flex-wrap sm:gap-ds-md lg:px-ds-lg", children: [
      /* @__PURE__ */ g.jsx("p", { className: "type-caption text-muted-foreground", children: "Provided screenshots · Non-interactive previews" }),
      /* @__PURE__ */ g.jsx("div", { role: "progressbar", "aria-label": "Product tour slide progress", "aria-valuemin": 1, "aria-valuemax": rt.length, "aria-valuenow": v + 1, "aria-valuetext": `${v + 1} of ${rt.length}: ${ue.label}`, className: "order-last col-span-2 flex w-full items-center gap-ds-xs pb-ds-xs sm:order-none sm:max-w-xs sm:flex-1 sm:pb-0", children: rt.map((R, N) => /* @__PURE__ */ g.jsx("span", { "data-complete": N < v, className: `relative h-0.5 min-w-0 flex-1 overflow-hidden rounded-full bg-border transition-colors duration-300 data-[complete=true]:bg-ring/35 motion-reduce:transition-none ${R.className}-progress`, children: N === v && /* @__PURE__ */ g.jsx("span", { "data-playing": x, "data-running": pe, className: "wellnest-tour-progress-fill pointer-events-none absolute inset-0 origin-left rounded-full bg-ring" }, `${v}-${x}`) }, R.id)) }),
      /* @__PURE__ */ g.jsxs("button", { type: "button", disabled: J, "aria-pressed": x, onClick: () => w((R) => !R), className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-muted-foreground hover:text-foreground aria-pressed:text-foreground motion-reduce:transition-none", children: [
        x ? /* @__PURE__ */ g.jsx(Zm, { className: "size-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ g.jsx(Jm, { className: "size-3.5", "aria-hidden": "true" }),
        J ? "Manual tour" : x ? "Pause tour" : "Play tour"
      ] })
    ] })
  ] });
}
function Ob({ onClose: r, initialSlide: n = 0 }) {
  const i = L.useRef(null);
  return L.useEffect(() => {
    var p, u;
    const s = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    (p = i.current) != null && p.open || (u = i.current) == null || u.showModal();
    const c = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = c, s == null || s.focus({ preventScroll: !0 });
    };
  }, []), /* @__PURE__ */ g.jsx(
    "dialog",
    {
      ref: i,
      "aria-label": "WellNest product tour",
      onClose: r,
      onCancel: (s) => {
        s.preventDefault(), r();
      },
      onClick: (s) => {
        s.target === s.currentTarget && r();
      },
      className: "fixed inset-0 m-auto max-h-[94dvh] w-[96%] max-w-[1600px] overflow-y-auto rounded-xl border-0 bg-card p-0 font-body text-foreground shadow-2xl backdrop:bg-secondary/75 backdrop:backdrop-blur-md",
      children: /* @__PURE__ */ g.jsx(ng, { initialSlide: n, onClose: r })
    }
  );
}
function Bb() {
  const [r, n] = L.useState(null);
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(ng, { onExpand: n }),
    r !== null && /* @__PURE__ */ g.jsx(Ob, { initialSlide: r, onClose: () => n(null) })
  ] });
}
const $b = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-border-style:solid;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.top-0{top:0}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-auto{margin-top:auto}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-auto{height:auto}.h-full{height:100%}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-lg{max-width:var(--container-lg)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-primary,.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-transparent{background-color:#0000}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-pretty{text-wrap:pretty}.whitespace-nowrap{white-space:nowrap}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}@media(hover:hover){.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:bg-muted:active{background-color:var(--muted)}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}}@media(min-width:40rem){.sm\\:order-none{order:0}.sm\\:flex{display:flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:pb-0{padding-bottom:0}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', Ub = ".wellnest-tour-progress-fill[data-playing=true]{animation:wellnest-tour-progress 10s linear both;animation-play-state:paused}.wellnest-tour-progress-fill[data-playing=true][data-running=true]{animation-play-state:running}@keyframes wellnest-tour-progress{0%{transform:scaleX(0)}to{transform:scaleX(1)}}@media(prefers-reduced-motion:reduce){.wellnest-tour-progress-fill[data-playing=true]{animation:none}}", Wb = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-border-style:solid;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.top-0{top:0}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-auto{margin-top:auto}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-auto{height:auto}.h-full{height:100%}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-lg{max-width:var(--container-lg)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-primary,.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-transparent{background-color:#0000}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-pretty{text-wrap:pretty}.whitespace-nowrap{white-space:nowrap}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}@media(hover:hover){.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:bg-muted:active{background-color:var(--muted)}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}}@media(min-width:40rem){.sm\\:order-none{order:0}.sm\\:flex{display:flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:pb-0{padding-bottom:0}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}.tracker{color:#fff;background:radial-gradient(at 34% 0,#29795b,#0000 56%),linear-gradient(125deg,#124536,#0a2c27 76%);border:1px solid #144837;border-radius:clamp(20px,2.4vw,30px);box-shadow:0 14px 36px -24px #0a442740}.tracker-layout{grid-template-columns:minmax(0,1fr) minmax(0,1.14fr);align-items:center;gap:clamp(24px,3vw,56px);padding:clamp(20px,1.6vw,30px) clamp(22px,2.2vw,38px);display:grid}.tracker-copy{min-width:0;container-type:inline-size}header{position:relative}.pulse-art{filter:drop-shadow(0 6px 5px #08231e44);pointer-events:none;width:29%;position:absolute;top:50%;right:0;transform:translateY(-50%)}header p,.conditions button,.tracker-actions,figcaption{align-items:center;gap:8px;display:flex}header p{color:#dcf3e8;letter-spacing:.07em;text-transform:uppercase;margin-bottom:10px;font-size:clamp(10px,2.3cqw,13px);font-weight:650;line-height:1.35}header p svg{width:17px;height:17px;color:var(--primary)}h3{font:800 min(6.65cqw,52px)/1.03 var(--font-body);letter-spacing:-.035em}h3 span{color:var(--primary);display:block}.conditions{background:#092f28da;border:1px solid #bafbd32e;border-radius:32px;grid-template-columns:1.14fr 1fr 1fr;margin-top:clamp(16px,3.6cqw,28px);padding:4px;display:grid}.conditions button{cursor:pointer;border-radius:inherit;color:#d6ede4;justify-content:center;min-height:44px;font-size:clamp(13px,3.2cqw,16px);font-weight:650}.conditions svg{width:18px;height:18px}.conditions button:hover{background:#ffffff16}.conditions button[aria-pressed=true]{color:#10392d;background:var(--primary)}.tracker button:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.included{min-height:50px;margin-top:16px}.included>div{align-items:center;gap:12px}.included>div>span{background:#dbfa9730;width:34px;height:34px}.included .type-label,figcaption strong{font-size:16px;font-weight:700}.included .type-caption,figcaption span{color:#cde7da;margin-top:1px;font-size:14px;display:block}.tracker-actions{flex-wrap:wrap;justify-content:space-between;margin-top:16px}.tracker-actions .ds-button{color:#fff;padding-inline:0;font-size:14px;font-weight:700}.tracker-actions .ds-button-primary{background:var(--primary);color:#10392d;gap:10px;min-height:46px;padding:10px 20px;font-size:15px}.tracker-actions .ds-button-primary:hover{background:#eaffbb}.tracker-actions button[aria-expanded]:hover{color:var(--primary)}.tracker figure{background:#092e28a8;border:1px solid #b8ffdd35;border-radius:20px;padding:14px clamp(16px,1.6vw,26px) 16px}.tracker figure>div:first-child>p{font-size:clamp(16px,1.25vw,20px);font-weight:700}.tracker figure>div:first-child button{color:var(--primary);background:#ffffff14;width:40px;height:40px}.tracker figure>div:first-child button:hover{background:#ffffff29}.tracker figure>div:nth-child(2){margin:2px 0 0;padding:0}.tracker figure [data-active=false].type-caption{color:#bed7cd}.tracker figcaption{border-top:1px solid #ffffff26;justify-content:space-between;margin-top:12px;padding-top:12px;line-height:1.35}figcaption b{letter-spacing:-.025em;color:var(--primary);white-space:nowrap;background:#dcfa9715;border-radius:12px;padding:5px 13px;font-size:clamp(17px,1.55vw,26px);font-weight:750}@container (max-width:435px){.conditions svg{display:none}.tracker-actions .ds-button-primary{padding-inline:14px;font-size:14px}.tracker-actions button[aria-expanded]{font-size:13px}header p{letter-spacing:0}}@container (max-width:364px){header p{display:none}h3{max-width:72%;font-size:8.2cqw}h3 span{display:inline}.conditions button{font-size:12px}.tracker-actions{gap:2px}.tracker-actions .ds-button{width:100%}.tracker-actions button[aria-expanded]{justify-content:space-between}}@media(max-width:900px){.tracker-layout{grid-template-columns:minmax(0,1fr);gap:14px;padding:clamp(14px,3vw,24px)}.tracker-copy{grid-template-columns:minmax(0,1fr);display:grid}.tracker-actions{margin-top:10px}.tracker figure{padding:12px 14px}}@media(max-width:480px){.tracker figure>div:first-child{flex-wrap:nowrap;gap:3px}.tracker figure>div:first-child>p{gap:5px;font-size:14px}.tracker figure>div:first-child span.type-caption{white-space:nowrap;padding:0;font-size:11px}.tracker figure>div:first-child button{width:35px;min-width:35px;height:36px;min-height:36px}.tracker figure [role=tooltip]{max-width:190px}.tracker figure [role=group] button{width:min(12vw,44px);height:38px}.tracker figcaption span{font-size:12px}.tracker figcaption b{padding-inline:8px;font-size:16px}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', Hb = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-scroll-snap-strictness:proximity;--tw-border-style:solid;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-outline-style:solid;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1}}}@layer theme{:root,:host{--font-sans:var(--font-body);--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-xs:20rem;--container-lg:32rem;--container-7xl:80rem;--font-weight-medium:500;--font-weight-semibold:600;--radius-lg:1rem;--ease-out:cubic-bezier(0, 0, .2, 1);--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.ds-tabs{gap:var(--ds-space-sm);color:var(--foreground);font-family:var(--font-body);flex-direction:column;display:flex}.ds-tab-list{gap:var(--ds-space-sm);border-bottom:1px solid var(--border);display:flex}.ds-tab{padding:0 0 var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);background:0 0;border:0;border-bottom:2px solid #0000;margin:0}.ds-tab:hover{color:var(--foreground)}.ds-tab[aria-selected=true]{border-bottom-color:var(--primary);color:var(--primary)}.ds-tab-panel{min-height:1lh;color:var(--muted-foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);margin:0}.ds-field{gap:var(--ds-space-xs);color:var(--foreground);flex-direction:column;display:flex}.ds-field-label{color:var(--foreground);font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-input{box-sizing:border-box;min-height:42px;padding:var(--ds-space-sm);border:1px solid var(--input);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:block}.ds-input::placeholder{color:var(--muted-foreground)}.ds-input:hover{border-color:var(--input)}@supports (color:color-mix(in lab,red,red)){.ds-input:hover{border-color:color-mix(in srgb,var(--input) 65%,var(--foreground))}}.ds-menu{display:inline-flex;position:relative}.ds-menu-trigger{border-radius:var(--radius-lg)}.ds-menu-trigger[aria-expanded=true]{border-color:var(--ring);box-shadow:0 0 0 1px var(--ring)}.ds-menu-popover{z-index:20;top:calc(100% + var(--ds-space-xs));box-sizing:border-box;min-width:100%;padding:var(--ds-space-xs);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--popover);box-shadow:var(--ds-menu-shadow,0 10px 24px var(--foreground));flex-direction:column;gap:2px;display:flex;position:absolute;left:0}@supports (color:color-mix(in lab,red,red)){.ds-menu-popover{box-shadow:var(--ds-menu-shadow,0 10px 24px color-mix(in srgb, var(--foreground) 14%, transparent))}}.ds-menu-popover{color:var(--popover-foreground);font-family:var(--font-label,var(--font-sans));font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height)}.ds-menu-item{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:inherit;cursor:pointer;font:inherit;text-align:left;white-space:nowrap;background:0 0;border:0}.ds-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}.ds-radio-group{gap:var(--ds-space-xs);color:var(--foreground);border:0;flex-direction:column;margin:0;padding:0;display:flex}.ds-radio{align-items:center;gap:var(--ds-space-xs);color:var(--muted-foreground);cursor:pointer;font-family:var(--font-body);font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);display:flex}.ds-radio:has(input:checked){color:var(--foreground)}.ds-radio input{border:1.5px solid var(--border);-webkit-appearance:none;-moz-appearance:none;appearance:none;background:var(--background);cursor:pointer;border-radius:50%;flex:none;width:16px;height:16px;margin:0;position:relative}.ds-radio input:checked{border-color:var(--primary)}.ds-radio input:checked:after{background:var(--primary);content:"";border-radius:50%;width:8px;height:8px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.ds-listbox{box-sizing:border-box;padding:var(--ds-space-sm) var(--ds-space-md);border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--background);color:var(--foreground);flex-direction:column;gap:2px;display:flex}.ds-listbox-option{width:100%;padding:var(--ds-space-xs) var(--ds-space-sm);border-radius:max(var(--radius-lg),2px);color:var(--foreground);cursor:pointer;font-family:var(--font-body,var(--font-sans));font-size:var(--text-body);font-style:var(--font-style-body,normal);font-weight:var(--font-weight-body);line-height:var(--text-body--line-height);text-align:left;background:0 0;border:0}.ds-listbox-option:hover{background:var(--muted)}.ds-listbox-option[aria-selected=true]{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{inset-inline:0}.top-0{top:0}.isolate{isolation:isolate}.-z-10{z-index:-10}.z-10{z-index:10}.z-20{z-index:20}.order-last{order:9999}.col-span-2{grid-column:span 2/span 2}.m-0{margin:0}.m-auto{margin:auto}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-auto{margin-top:auto}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-sm{margin-top:var(--ds-space-sm)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mt-px{margin-top:1px}.mb-ds-sm{margin-bottom:var(--ds-space-sm)}.ml-auto{margin-left:auto}.ml-ds-sm{margin-left:var(--ds-space-sm)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.aspect-\\[4\\/3\\]{aspect-ratio:4/3}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1\\/2{height:50%}.h-auto{height:auto}.h-full{height:100%}.max-h-\\[94dvh\\]{max-height:94dvh}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-\\[3lh\\]{min-height:3lh}.min-h-screen{min-height:100vh}.w-\\[96\\%\\]{width:96%}.w-full{width:100%}.w-max{width:max-content}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[1680px\\]{max-width:1680px}.max-w-lg{max-width:var(--container-lg)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.min-w-16{min-width:calc(var(--spacing) * 16)}.flex-1{flex:1}.shrink-0{flex-shrink:0}.origin-left{transform-origin:0}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.touch-pan-y{--tw-pan-y:pan-y;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-proximity{--tw-scroll-snap-strictness:proximity}.snap-center{scroll-snap-align:center}.scroll-px-ds-xs{scroll-padding-inline:var(--ds-space-xs)}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0{gap:0}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-border,.border-border\\/75{border-color:var(--border)}@supports (color:color-mix(in lab,red,red)){.border-border\\/75{border-color:color-mix(in oklab,var(--border) 75%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring\\/15{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.border-ring\\/15{border-color:color-mix(in oklab,var(--ring) 15%,transparent)}}.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-border{background-color:var(--border)}.bg-card{background-color:var(--card)}.bg-primary,.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-ring{background-color:var(--ring)}.bg-secondary,.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-transparent{background-color:#0000}.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,var(--ring),transparent 70%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_50\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_70\\%\\)\\]{background-image:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 70%)}}.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,var(--primary),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_90\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\,transparent_65\\%\\)\\]{background-image:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--primary) 16%,transparent),transparent 65%)}}.object-contain{object-fit:contain}.object-center{object-position:center}.p-0{padding:0}.p-ds-lg{padding:var(--ds-space-lg)}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.pt-ds-xl{padding-top:var(--ds-space-xl)}.pb-ds-sm{padding-bottom:var(--ds-space-sm)}.pb-ds-xs{padding-bottom:var(--ds-space-xs)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--ds-font-inter)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.text-pretty{text-wrap:pretty}.whitespace-nowrap{white-space:nowrap}.text-foreground{color:var(--foreground)}.text-muted-foreground,.text-muted-foreground\\/75{color:var(--muted-foreground)}@supports (color:color-mix(in lab,red,red)){.text-muted-foreground\\/75{color:color-mix(in oklab,var(--muted-foreground) 75%,transparent)}}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-lg) var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 65%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 4%,transparent))}}.shadow-\\[0_var\\(--ds-space-lg\\)_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_65\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_4\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 3%,transparent)), 0 var(--ds-space-xl) var(--ds-space-3xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 17%,transparent))}}.shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_3\\%\\,transparent\\)\\,0_var\\(--ds-space-xl\\)_var\\(--ds-space-3xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_17\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-secondary-foreground\\/5{--tw-ring-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.ring-secondary-foreground\\/5{--tw-ring-color:color-mix(in oklab, var(--secondary-foreground) 5%, transparent)}}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,color\\,box-shadow\\]{transition-property:background-color,color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\,filter\\]{transition-property:opacity,transform,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-500{--tw-duration:.5s;transition-duration:.5s}.ease-\\[cubic-bezier\\(0\\.22\\,1\\,0\\.36\\,1\\)\\]{--tw-ease:cubic-bezier(.22,1,.36,1);transition-timing-function:cubic-bezier(.22,1,.36,1)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.select-none{-webkit-user-select:none;user-select:none}.ring-inset{--tw-ring-inset:inset}@media(hover:hover){:is(:where(.group):hover .group-hover\\:text-ring){color:var(--ring)}}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:font-semibold){--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:text-primary){color:var(--primary)}:is(:where(.group)[aria-selected=true] .group-aria-selected\\:opacity-100){opacity:1}.backdrop\\:bg-secondary\\/75::backdrop{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.backdrop\\:bg-secondary\\/75::backdrop{background-color:color-mix(in oklab,var(--secondary) 75%,transparent)}}.backdrop\\:backdrop-blur-md::backdrop{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}@media(hover:hover){.hover\\:border-primary\\/40:hover{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-primary\\/40:hover{border-color:color-mix(in oklab,var(--primary) 40%,transparent)}}.hover\\:border-ring\\/30:hover{border-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-ring\\/30:hover{border-color:color-mix(in oklab,var(--ring) 30%,transparent)}}.hover\\:bg-background:hover{background-color:var(--background)}.hover\\:bg-muted:hover{background-color:var(--muted)}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-foreground:hover{color:var(--foreground)}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{--tw-shadow:0 0 0 var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--ring) 6%,transparent))}}.hover\\:shadow-\\[0_0_0_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--ring\\)_6\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--ring))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--ring) 12%,transparent))}}.hover\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--ring\\)_12\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--ring)}.active\\:bg-muted:active{background-color:var(--muted)}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--foreground)}.aria-selected\\:bg-secondary[aria-selected=true]{background-color:var(--secondary)}.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,var(--ring),var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:bg-\\[linear-gradient\\(115deg\\,color-mix\\(in_srgb\\,var\\(--ring\\)_40\\%\\,var\\(--secondary\\)\\)\\,var\\(--secondary\\)\\)\\][aria-selected=true]{background-image:linear-gradient(115deg,color-mix(in srgb,var(--ring) 40%,var(--secondary)),var(--secondary))}}.aria-selected\\:text-secondary-foreground[aria-selected=true]{color:var(--secondary-foreground)}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--primary)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,color-mix(in srgb,var(--primary) 20%,transparent)), 0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 12%,transparent))}}.aria-selected\\:shadow-\\[inset_0_0_0_1px_color-mix\\(in_srgb\\,var\\(--primary\\)_20\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_12\\%\\,transparent\\)\\][aria-selected=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:z-10[data-active=true]{z-index:10}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[active\\=true\\]\\:opacity-100[data-active=true]{opacity:1}.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){.data-\\[complete\\=true\\]\\:bg-ring\\/35[data-complete=true]{background-color:color-mix(in oklab,var(--ring) 35%,transparent)}}.data-\\[expanded\\=true\\]\\:max-w-none[data-expanded=true]{max-width:none}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[loaded\\=true\\]\\:opacity-100[data-loaded=true],.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}}@media(min-width:40rem){.sm\\:order-none{order:0}.sm\\:flex{display:flex}.sm\\:aspect-\\[3\\/2\\]{aspect-ratio:3/2}.sm\\:min-h-0{min-height:0}.sm\\:w-auto{width:auto}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:flex-1{flex:1}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:justify-start{justify-content:flex-start}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:pb-0{padding-bottom:0}.sm\\:duration-700{--tw-duration:.7s;transition-duration:.7s}@media(prefers-reduced-motion:no-preference){.sm\\:motion-safe\\:translate-y-ds-xs{--tw-translate-y:var(--ds-space-xs);translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:scale-\\[1\\.018\\]{scale:1.018}.sm\\:motion-safe\\:blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:translate-y-0[data-active=true]{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:scale-100[data-active=true]{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.sm\\:motion-safe\\:data-\\[active\\=true\\]\\:blur-none[data-active=true]{--tw-blur: ;filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}}}@media(min-width:48rem){.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-md{padding:var(--ds-space-md)}.md\\:px-0{padding-inline:0}.md\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.md\\:px-ds-md{padding-inline:var(--ds-space-md)}.md\\:pb-ds-md{padding-bottom:var(--ds-space-md)}}@media(min-width:64rem){.lg\\:block{display:block}.lg\\:aspect-\\[16\\/10\\]{aspect-ratio:16/10}.lg\\:snap-none{scroll-snap-type:none}.lg\\:grid-cols-\\[224px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:224px minmax(0,1fr)}.lg\\:flex-col{flex-direction:column}.lg\\:flex-wrap{flex-wrap:wrap}.lg\\:gap-ds-lg{gap:var(--ds-space-lg)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:overflow-x-visible{overflow-x:visible}.lg\\:object-top{object-position:top}.lg\\:p-0{padding:0}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:p-ds-lg{padding:var(--ds-space-lg)}.lg\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.lg\\:pb-ds-xl{padding-bottom:var(--ds-space-xl)}.lg\\:pl-0{padding-left:0}.lg\\:duration-1000{--tw-duration:1s;transition-duration:1s}}@media(min-width:80rem){.xl\\:grid-cols-\\[248px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:248px minmax(0,1fr)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-pan-x{syntax:"*";inherits:false}@property --tw-pan-y{syntax:"*";inherits:false}@property --tw-pinch-zoom{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}', Kb = '.wn-cc-root{container-type:inline-size}.records-care-card{--gap: clamp(14px, 3cqw, 24px);--soft: #436757;--accent: #16704e;--line: #18573830;--wash: #eef6ec;--label: clamp(13px, 2.5cqw, 16px);--small: clamp(12px, 2.35cqw, 14px);display:flex;flex-direction:column;gap:var(--gap);padding:clamp(16px,4.4cqw,36px);overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:clamp(20px,4cqw,30px);background:radial-gradient(ellipse at 100% 0%,#d4fd96,transparent 58%),linear-gradient(140deg,#f7fff0,#e3f4e8);color:#103b30;box-shadow:0 14px 36px -24px #0a442740;font-size:var(--small);line-height:1.35}.care{--accent: #dcfa97;--soft: #d3e9df;--line: #c1ffe02e;--wash: #0b3029;color:#fff;background:radial-gradient(ellipse at 95% 0%,#28795b,transparent 60%),linear-gradient(135deg,#103e34,#092a25)}header{position:relative}.card-art{position:absolute;z-index:-1;top:-2.4cqw;right:-1.8cqw;width:27cqw;max-width:238px;overflow:visible;pointer-events:none}.paper-shadow{filter:drop-shadow(0 7px 6px #0e362939)}h3{font-size:clamp(24px,5.38cqw,46px);font-weight:800;line-height:1.06;letter-spacing:-.035em}.care h3{font-size:min(5.12cqw,43.8px);line-height:1.114}h3 span{color:var(--accent)}header ul,header li,figcaption,figcaption>*,.demo-heading,.entry,.entry button,[role=tabpanel]>p,.action,.download,summary{display:flex;align-items:center;gap:6px}header ul{margin-top:clamp(12px,2.4cqw,20px);gap:6px clamp(10px,3cqw,24px);flex-wrap:wrap;color:var(--soft);font-weight:550}header li svg{width:1.18em;height:1.18em;padding:2px;border-radius:50%;background:var(--accent);color:#fff;stroke-width:3}.care header li svg{color:#103b30}button,summary{cursor:pointer}button,a,summary{touch-action:manipulation}:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.demo{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(14px,3.2cqw,24px);border-radius:18px;background:#fff;border:1px solid #16422c1c;box-shadow:0 8px 20px -12px #123a3033}.care .demo{gap:12px;background:#ffffff0d;border-color:var(--line)}.demo-heading,figcaption{justify-content:space-between;color:var(--soft)}h4{font-weight:750;font-size:clamp(17px,3.4cqw,23px);letter-spacing:-.025em;color:#113e31}.care h4{color:#fff}.switcher{display:flex;border-radius:32px;padding:4px;background:var(--wash)}.switcher button{flex:1;font-weight:650;font-size:clamp(13px,2.5cqw,15px);min-height:38px;border-radius:inherit;color:var(--soft);white-space:nowrap}.report .switcher button{padding-inline:clamp(10px,2.8cqw,22px)}.switcher button:hover:where(:not([aria-pressed=true],[aria-selected=true])){background:var(--line)}.switcher [aria-pressed=true]{color:#fff;background:#123f32}.switcher [aria-selected=true]{color:#0e372b;background:var(--accent)}.switcher :is([aria-selected=true],[aria-pressed=true]):hover{filter:brightness(.96)}.trend{display:flex;flex-direction:column;flex:1;margin:10px 10px 14px;min-height:164px;color:var(--soft)}.plot{position:relative;flex:1}.plot svg{width:100%;height:100%;position:absolute;top:0;right:0;bottom:0;left:0;overflow:visible}.point{position:absolute;transform:translate(-50%,-50%);width:11px;height:11px;border:2.5px solid #10835e;background:#fff;border-radius:50%}.peak{width:15px;height:15px;background:#dcfa97;box-shadow:0 0 0 5px #ace7875c}.peak b{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translate(-50%);border-radius:8px;padding:3px 9px;font-size:13px;background:#134635;color:#fff}.dates{position:relative;height:1.4em;margin-top:4px;font-variant-numeric:tabular-nums}.dates span{position:absolute;transform:translate(-50%)}figcaption{padding-top:12px;border-top:1px solid #dfece4}figcaption strong{color:#1c5336;background:#e5fabb;padding:6px 11px;border-radius:20px;font-weight:650}figcaption svg,[role=tabpanel]>p svg{width:17px;height:17px;flex-shrink:0}.care-panels{display:grid;flex:1}[role=tabpanel]{grid-area:1 / 1;display:grid;gap:8px;grid-template-rows:1fr 1fr auto}[role=tabpanel][hidden]{display:grid!important;visibility:hidden}.entry{border-radius:13px;background:#fff;gap:clamp(8px,2cqw,16px);padding:10px 14px;color:#133c32}.entry div{flex:1}.entry strong{font-size:var(--label);font-weight:700}.entry p{color:#45675c;margin-top:2px}.entry>svg:first-child{background:#ddf6e6;color:#126544;width:44px;height:44px;padding:10px;border-radius:12px;flex-shrink:0}.entry+.entry{background:#ffffff12;color:#fff;border:1px solid var(--line)}.entry+.entry p{color:var(--soft)}.entry+.entry>svg:first-child{color:#183e59;background:#dcedfe}#care-costs-panel .entry:first-child>svg,#care-appointments-panel .entry:first-child>svg:first-child{background:#ffe6cb;color:#8c481a}.entry button{width:44px;height:44px;border-radius:100%;justify-content:center;background:var(--accent)}.entry button[aria-pressed=true],.entry button:hover{background:#186349;color:#fff}.entry button:focus-visible{outline-color:#15553d}[role=tabpanel]>p{font-weight:550;color:var(--accent);margin-top:4px;min-height:1.6em}footer{display:grid;grid-template-columns:auto auto 1fr;align-items:center;column-gap:10px}details{display:contents}details::details-content{grid-column:1/-1}details>:is(p,ul){margin-top:12px;grid-column:1/-1;color:var(--soft);font-size:15px;line-height:1.5}summary,.action,.download{justify-content:center;min-height:46px;font-size:var(--label);font-weight:700;border-radius:30px}summary{grid-column:3;justify-self:end;list-style:none;font-size:var(--small)}summary::-webkit-details-marker{display:none}summary svg,footer a svg,.action svg{width:19px;height:19px;stroke-width:2}details[open] summary svg{transform:rotate(180deg)}summary:hover{color:var(--accent)}.action{padding:10px clamp(14px,3cqw,24px);background:#103e33;color:#fff;gap:10px}.care .action{background:var(--accent);color:#0b372a}.download{background:#fff9;width:46px;border:1px solid var(--line)}.action:hover,.download:hover{filter:brightness(1.12);box-shadow:0 4px 10px #093c2924}@media(prefers-reduced-motion:no-preference){.action,.download,.action svg,summary svg,.switcher button,.paper-shadow{transition:.22s ease}.action:hover svg{transform:translate(2px,-2px)}@media(hover:hover){.records-care-card:hover .paper-shadow{transform:translateY(-3px)}}}@container (max-width: 470px){.records-care-card{padding:14px}header ul{justify-content:space-between;gap:5px;margin-top:14px}header li{gap:3px}.card-art{width:25cqw;top:-.5cqw;right:-1cqw}h3{font-size:6.3cqw}.care h3{font-size:5.2cqw;line-height:1.284}.demo{padding:12px}.care .demo{gap:9px}.report .demo-heading{align-items:stretch;flex-direction:column;gap:10px}.report .demo-heading>div:first-child{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}.entry{padding:9px}.entry>svg:first-child{width:36px;height:36px;padding:8px}.switcher button{font-size:12px}footer{column-gap:6px}.report summary{grid-column:1/-1;justify-self:stretch;justify-content:space-between;min-height:38px}.report footer{grid-template-columns:1fr auto}figcaption strong{padding:6px 8px}.action{gap:5px}}@container (max-width: 399px){h3,.care h3{font-size:clamp(22px,6.9cqw,28px);line-height:1.05}.care h3{max-width:74%}.care br{display:none}.card-art{width:29cqw}.care .card-art{top:1cqw;width:32cqw}header li svg{width:13px;height:13px}footer{grid-template-columns:1fr}.care summary{grid-column:1/-1;justify-self:stretch;justify-content:space-between;min-height:38px}.trend{min-height:148px}}@container (max-width: 365px){header li svg,.care .demo-heading>span,figcaption span svg{display:none}header li+li:before{content:"•";color:var(--accent);margin-right:1cqw}.switcher button{font-size:11.5px}.care .switcher{margin-inline:-6px}.entry{gap:6px;padding:8px}.entry>svg:first-child{width:30px;height:30px;padding:6px}}@container (max-width: 320px){header ul{font-size:11.5px;gap:3px}header li+li:before{margin:0}figcaption{gap:2px;font-size:11.5px}figcaption strong{gap:2px;padding-inline:5px}.report .demo-heading>div:first-child{gap:2px}.care .switcher button{font-size:11px}}', uh = Hb + `
` + Kb, Gb = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "", ph = () => {
  location.href = Gb + "/chronic-pain-diary";
}, Yb = [
  { selector: "#hb-features .hb-card-mint", id: "wn-condition-card", css: Wb, full: !0, render: () => /* @__PURE__ */ g.jsx(Rb, { onPreview: ph }) },
  { selector: "#hb-features .hb-card-lilac", id: "wn-records-card", css: uh, render: () => /* @__PURE__ */ g.jsx(Ib, {}) },
  { selector: "#hb-features .hb-card-peach", id: "wn-care-card", css: uh, render: () => /* @__PURE__ */ g.jsx(Fb, { onPreview: ph }) },
  { selector: "section.hb-product-tour .wn-tour", id: "wn-tour-card", css: $b + `
` + Ub + `
section[data-expanded='false']{border:1.5px solid color-mix(in srgb, var(--ring) 42%, transparent) !important;box-shadow:0 0 0 4px color-mix(in srgb, var(--ring) 6%, transparent),0 24px 48px -32px color-mix(in srgb, var(--secondary) 35%, transparent) !important;}`, render: () => /* @__PURE__ */ g.jsx(Bb, {}) }
];
function qb(r) {
  const n = document.querySelector(`#homebeta ${r.selector}`);
  if (!n || document.getElementById(r.id)) return;
  const i = document.createElement("div");
  i.id = r.id, i.className = "wn-react-card", i.style.minWidth = "0", r.full && (i.style.gridColumn = "1 / -1"), r.id === "wn-condition-card" ? n.parentElement.append(i) : n.before(i), n.style.display = "none", n.setAttribute("data-wn-replaced", "1");
  const s = i.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = r.css + `
.wn-cc-root{height:100%;color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}
.wn-cc-root>*{height:100%;}`;
  const p = document.createElement("div");
  p.className = "wn-cc-root", s.append(c, p), cy.createRoot(p).render(r.render());
}
const og = () => Yb.forEach(qb);
new MutationObserver(og).observe(document.documentElement, { childList: !0, subtree: !0 });
og();
