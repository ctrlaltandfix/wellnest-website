var nl = { exports: {} }, ui = {}, rl = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xf;
function My() {
  if (xf) return ce;
  xf = 1;
  var n = Symbol.for("react.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), v = Symbol.iterator;
  function x(_) {
    return _ === null || typeof _ != "object" ? null : (_ = v && _[v] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var P = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, E = Object.assign, R = {};
  function A(_, D, ue) {
    this.props = _, this.context = D, this.refs = R, this.updater = ue || P;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(_, D) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, _, D, "setState");
  }, A.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function j() {
  }
  j.prototype = A.prototype;
  function $(_, D, ue) {
    this.props = _, this.context = D, this.refs = R, this.updater = ue || P;
  }
  var O = $.prototype = new j();
  O.constructor = $, E(O, A.prototype), O.isPureReactComponent = !0;
  var U = Array.isArray, J = Object.prototype.hasOwnProperty, se = { current: null }, ie = { key: !0, ref: !0, __self: !0, __source: !0 };
  function F(_, D, ue) {
    var de, me = {}, ge = null, Se = null;
    if (D != null) for (de in D.ref !== void 0 && (Se = D.ref), D.key !== void 0 && (ge = "" + D.key), D) J.call(D, de) && !ie.hasOwnProperty(de) && (me[de] = D[de]);
    var ve = arguments.length - 2;
    if (ve === 1) me.children = ue;
    else if (1 < ve) {
      for (var Pe = Array(ve), ut = 0; ut < ve; ut++) Pe[ut] = arguments[ut + 2];
      me.children = Pe;
    }
    if (_ && _.defaultProps) for (de in ve = _.defaultProps, ve) me[de] === void 0 && (me[de] = ve[de]);
    return { $$typeof: n, type: _, key: ge, ref: Se, props: me, _owner: se.current };
  }
  function ee(_, D) {
    return { $$typeof: n, type: _.type, key: D, ref: _.ref, props: _.props, _owner: _._owner };
  }
  function B(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === n;
  }
  function he(_) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(ue) {
      return D[ue];
    });
  }
  var ae = /\/+/g;
  function fe(_, D) {
    return typeof _ == "object" && _ !== null && _.key != null ? he("" + _.key) : D.toString(36);
  }
  function oe(_, D, ue, de, me) {
    var ge = typeof _;
    (ge === "undefined" || ge === "boolean") && (_ = null);
    var Se = !1;
    if (_ === null) Se = !0;
    else switch (ge) {
      case "string":
      case "number":
        Se = !0;
        break;
      case "object":
        switch (_.$$typeof) {
          case n:
          case r:
            Se = !0;
        }
    }
    if (Se) return Se = _, me = me(Se), _ = de === "" ? "." + fe(Se, 0) : de, U(me) ? (ue = "", _ != null && (ue = _.replace(ae, "$&/") + "/"), oe(me, D, ue, "", function(ut) {
      return ut;
    })) : me != null && (B(me) && (me = ee(me, ue + (!me.key || Se && Se.key === me.key ? "" : ("" + me.key).replace(ae, "$&/") + "/") + _)), D.push(me)), 1;
    if (Se = 0, de = de === "" ? "." : de + ":", U(_)) for (var ve = 0; ve < _.length; ve++) {
      ge = _[ve];
      var Pe = de + fe(ge, ve);
      Se += oe(ge, D, ue, Pe, me);
    }
    else if (Pe = x(_), typeof Pe == "function") for (_ = Pe.call(_), ve = 0; !(ge = _.next()).done; ) ge = ge.value, Pe = de + fe(ge, ve++), Se += oe(ge, D, ue, Pe, me);
    else if (ge === "object") throw D = String(_), Error("Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead.");
    return Se;
  }
  function De(_, D, ue) {
    if (_ == null) return _;
    var de = [], me = 0;
    return oe(_, de, "", "", function(ge) {
      return D.call(ue, ge, me++);
    }), de;
  }
  function le(_) {
    if (_._status === -1) {
      var D = _._result;
      D = D(), D.then(function(ue) {
        (_._status === 0 || _._status === -1) && (_._status = 1, _._result = ue);
      }, function(ue) {
        (_._status === 0 || _._status === -1) && (_._status = 2, _._result = ue);
      }), _._status === -1 && (_._status = 0, _._result = D);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var be = { current: null }, z = { transition: null }, X = { ReactCurrentDispatcher: be, ReactCurrentBatchConfig: z, ReactCurrentOwner: se };
  function W() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ce.Children = { map: De, forEach: function(_, D, ue) {
    De(_, function() {
      D.apply(this, arguments);
    }, ue);
  }, count: function(_) {
    var D = 0;
    return De(_, function() {
      D++;
    }), D;
  }, toArray: function(_) {
    return De(_, function(D) {
      return D;
    }) || [];
  }, only: function(_) {
    if (!B(_)) throw Error("React.Children.only expected to receive a single React element child.");
    return _;
  } }, ce.Component = A, ce.Fragment = o, ce.Profiler = c, ce.PureComponent = $, ce.StrictMode = a, ce.Suspense = m, ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = X, ce.act = W, ce.cloneElement = function(_, D, ue) {
    if (_ == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + _ + ".");
    var de = E({}, _.props), me = _.key, ge = _.ref, Se = _._owner;
    if (D != null) {
      if (D.ref !== void 0 && (ge = D.ref, Se = se.current), D.key !== void 0 && (me = "" + D.key), _.type && _.type.defaultProps) var ve = _.type.defaultProps;
      for (Pe in D) J.call(D, Pe) && !ie.hasOwnProperty(Pe) && (de[Pe] = D[Pe] === void 0 && ve !== void 0 ? ve[Pe] : D[Pe]);
    }
    var Pe = arguments.length - 2;
    if (Pe === 1) de.children = ue;
    else if (1 < Pe) {
      ve = Array(Pe);
      for (var ut = 0; ut < Pe; ut++) ve[ut] = arguments[ut + 2];
      de.children = ve;
    }
    return { $$typeof: n, type: _.type, key: me, ref: ge, props: de, _owner: Se };
  }, ce.createContext = function(_) {
    return _ = { $$typeof: d, _currentValue: _, _currentValue2: _, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, _.Provider = { $$typeof: f, _context: _ }, _.Consumer = _;
  }, ce.createElement = F, ce.createFactory = function(_) {
    var D = F.bind(null, _);
    return D.type = _, D;
  }, ce.createRef = function() {
    return { current: null };
  }, ce.forwardRef = function(_) {
    return { $$typeof: h, render: _ };
  }, ce.isValidElement = B, ce.lazy = function(_) {
    return { $$typeof: y, _payload: { _status: -1, _result: _ }, _init: le };
  }, ce.memo = function(_, D) {
    return { $$typeof: g, type: _, compare: D === void 0 ? null : D };
  }, ce.startTransition = function(_) {
    var D = z.transition;
    z.transition = {};
    try {
      _();
    } finally {
      z.transition = D;
    }
  }, ce.unstable_act = W, ce.useCallback = function(_, D) {
    return be.current.useCallback(_, D);
  }, ce.useContext = function(_) {
    return be.current.useContext(_);
  }, ce.useDebugValue = function() {
  }, ce.useDeferredValue = function(_) {
    return be.current.useDeferredValue(_);
  }, ce.useEffect = function(_, D) {
    return be.current.useEffect(_, D);
  }, ce.useId = function() {
    return be.current.useId();
  }, ce.useImperativeHandle = function(_, D, ue) {
    return be.current.useImperativeHandle(_, D, ue);
  }, ce.useInsertionEffect = function(_, D) {
    return be.current.useInsertionEffect(_, D);
  }, ce.useLayoutEffect = function(_, D) {
    return be.current.useLayoutEffect(_, D);
  }, ce.useMemo = function(_, D) {
    return be.current.useMemo(_, D);
  }, ce.useReducer = function(_, D, ue) {
    return be.current.useReducer(_, D, ue);
  }, ce.useRef = function(_) {
    return be.current.useRef(_);
  }, ce.useState = function(_) {
    return be.current.useState(_);
  }, ce.useSyncExternalStore = function(_, D, ue) {
    return be.current.useSyncExternalStore(_, D, ue);
  }, ce.useTransition = function() {
    return be.current.useTransition();
  }, ce.version = "18.3.1", ce;
}
var kf;
function Xl() {
  return kf || (kf = 1, rl.exports = My()), rl.exports;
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
var Sf;
function Ay() {
  if (Sf) return ui;
  Sf = 1;
  var n = Xl(), r = Symbol.for("react.element"), o = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, c = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function d(h, m, g) {
    var y, v = {}, x = null, P = null;
    g !== void 0 && (x = "" + g), m.key !== void 0 && (x = "" + m.key), m.ref !== void 0 && (P = m.ref);
    for (y in m) a.call(m, y) && !f.hasOwnProperty(y) && (v[y] = m[y]);
    if (h && h.defaultProps) for (y in m = h.defaultProps, m) v[y] === void 0 && (v[y] = m[y]);
    return { $$typeof: r, type: h, key: x, ref: P, props: v, _owner: c.current };
  }
  return ui.Fragment = o, ui.jsx = d, ui.jsxs = d, ui;
}
var _f;
function Ry() {
  return _f || (_f = 1, nl.exports = Ay()), nl.exports;
}
var M = Ry(), jo = {}, il = { exports: {} }, at = {}, ol = { exports: {} }, sl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bf;
function Dy() {
  return bf || (bf = 1, (function(n) {
    function r(z, X) {
      var W = z.length;
      z.push(X);
      e: for (; 0 < W; ) {
        var _ = W - 1 >>> 1, D = z[_];
        if (0 < c(D, X)) z[_] = X, z[W] = D, W = _;
        else break e;
      }
    }
    function o(z) {
      return z.length === 0 ? null : z[0];
    }
    function a(z) {
      if (z.length === 0) return null;
      var X = z[0], W = z.pop();
      if (W !== X) {
        z[0] = W;
        e: for (var _ = 0, D = z.length, ue = D >>> 1; _ < ue; ) {
          var de = 2 * (_ + 1) - 1, me = z[de], ge = de + 1, Se = z[ge];
          if (0 > c(me, W)) ge < D && 0 > c(Se, me) ? (z[_] = Se, z[ge] = W, _ = ge) : (z[_] = me, z[de] = W, _ = de);
          else if (ge < D && 0 > c(Se, W)) z[_] = Se, z[ge] = W, _ = ge;
          else break e;
        }
      }
      return X;
    }
    function c(z, X) {
      var W = z.sortIndex - X.sortIndex;
      return W !== 0 ? W : z.id - X.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, h = d.now();
      n.unstable_now = function() {
        return d.now() - h;
      };
    }
    var m = [], g = [], y = 1, v = null, x = 3, P = !1, E = !1, R = !1, A = typeof setTimeout == "function" ? setTimeout : null, j = typeof clearTimeout == "function" ? clearTimeout : null, $ = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function O(z) {
      for (var X = o(g); X !== null; ) {
        if (X.callback === null) a(g);
        else if (X.startTime <= z) a(g), X.sortIndex = X.expirationTime, r(m, X);
        else break;
        X = o(g);
      }
    }
    function U(z) {
      if (R = !1, O(z), !E) if (o(m) !== null) E = !0, le(J);
      else {
        var X = o(g);
        X !== null && be(U, X.startTime - z);
      }
    }
    function J(z, X) {
      E = !1, R && (R = !1, j(F), F = -1), P = !0;
      var W = x;
      try {
        for (O(X), v = o(m); v !== null && (!(v.expirationTime > X) || z && !he()); ) {
          var _ = v.callback;
          if (typeof _ == "function") {
            v.callback = null, x = v.priorityLevel;
            var D = _(v.expirationTime <= X);
            X = n.unstable_now(), typeof D == "function" ? v.callback = D : v === o(m) && a(m), O(X);
          } else a(m);
          v = o(m);
        }
        if (v !== null) var ue = !0;
        else {
          var de = o(g);
          de !== null && be(U, de.startTime - X), ue = !1;
        }
        return ue;
      } finally {
        v = null, x = W, P = !1;
      }
    }
    var se = !1, ie = null, F = -1, ee = 5, B = -1;
    function he() {
      return !(n.unstable_now() - B < ee);
    }
    function ae() {
      if (ie !== null) {
        var z = n.unstable_now();
        B = z;
        var X = !0;
        try {
          X = ie(!0, z);
        } finally {
          X ? fe() : (se = !1, ie = null);
        }
      } else se = !1;
    }
    var fe;
    if (typeof $ == "function") fe = function() {
      $(ae);
    };
    else if (typeof MessageChannel < "u") {
      var oe = new MessageChannel(), De = oe.port2;
      oe.port1.onmessage = ae, fe = function() {
        De.postMessage(null);
      };
    } else fe = function() {
      A(ae, 0);
    };
    function le(z) {
      ie = z, se || (se = !0, fe());
    }
    function be(z, X) {
      F = A(function() {
        z(n.unstable_now());
      }, X);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, n.unstable_continueExecution = function() {
      E || P || (E = !0, le(J));
    }, n.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < z ? Math.floor(1e3 / z) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, n.unstable_getFirstCallbackNode = function() {
      return o(m);
    }, n.unstable_next = function(z) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = x;
      }
      var W = x;
      x = X;
      try {
        return z();
      } finally {
        x = W;
      }
    }, n.unstable_pauseExecution = function() {
    }, n.unstable_requestPaint = function() {
    }, n.unstable_runWithPriority = function(z, X) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var W = x;
      x = z;
      try {
        return X();
      } finally {
        x = W;
      }
    }, n.unstable_scheduleCallback = function(z, X, W) {
      var _ = n.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? _ + W : _) : W = _, z) {
        case 1:
          var D = -1;
          break;
        case 2:
          D = 250;
          break;
        case 5:
          D = 1073741823;
          break;
        case 4:
          D = 1e4;
          break;
        default:
          D = 5e3;
      }
      return D = W + D, z = { id: y++, callback: X, priorityLevel: z, startTime: W, expirationTime: D, sortIndex: -1 }, W > _ ? (z.sortIndex = W, r(g, z), o(m) === null && z === o(g) && (R ? (j(F), F = -1) : R = !0, be(U, W - _))) : (z.sortIndex = D, r(m, z), E || P || (E = !0, le(J))), z;
    }, n.unstable_shouldYield = he, n.unstable_wrapCallback = function(z) {
      var X = x;
      return function() {
        var W = x;
        x = X;
        try {
          return z.apply(this, arguments);
        } finally {
          x = W;
        }
      };
    };
  })(sl)), sl;
}
var Tf;
function Vy() {
  return Tf || (Tf = 1, ol.exports = Dy()), ol.exports;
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
var Cf;
function Ly() {
  if (Cf) return at;
  Cf = 1;
  var n = Xl(), r = Vy();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, i = 1; i < arguments.length; i++) t += "&args[]=" + encodeURIComponent(arguments[i]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var a = /* @__PURE__ */ new Set(), c = {};
  function f(e, t) {
    d(e, t), d(e + "Capture", t);
  }
  function d(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) a.add(t[e]);
  }
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, g = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, v = {};
  function x(e) {
    return m.call(v, e) ? !0 : m.call(y, e) ? !1 : g.test(e) ? v[e] = !0 : (y[e] = !0, !1);
  }
  function P(e, t, i, s) {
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
  function E(e, t, i, s) {
    if (t === null || typeof t > "u" || P(e, t, i, s)) return !0;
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
  function R(e, t, i, s, l, u, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = i, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = p;
  }
  var A = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    A[e] = new R(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    A[t] = new R(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    A[e] = new R(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    A[e] = new R(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    A[e] = new R(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    A[e] = new R(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    A[e] = new R(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    A[e] = new R(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    A[e] = new R(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var j = /[\-:]([a-z])/g;
  function $(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      j,
      $
    );
    A[t] = new R(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(j, $);
    A[t] = new R(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(j, $);
    A[t] = new R(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    A[e] = new R(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), A.xlinkHref = new R("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    A[e] = new R(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function O(e, t, i, s) {
    var l = A.hasOwnProperty(t) ? A[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (E(t, i, l, s) && (i = null), s || l === null ? x(t) && (i === null ? e.removeAttribute(t) : e.setAttribute(t, "" + i)) : l.mustUseProperty ? e[l.propertyName] = i === null ? l.type === 3 ? !1 : "" : i : (t = l.attributeName, s = l.attributeNamespace, i === null ? e.removeAttribute(t) : (l = l.type, i = l === 3 || l === 4 && i === !0 ? "" : "" + i, s ? e.setAttributeNS(s, t, i) : e.setAttribute(t, i))));
  }
  var U = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, J = Symbol.for("react.element"), se = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), F = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), B = Symbol.for("react.provider"), he = Symbol.for("react.context"), ae = Symbol.for("react.forward_ref"), fe = Symbol.for("react.suspense"), oe = Symbol.for("react.suspense_list"), De = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), be = Symbol.for("react.offscreen"), z = Symbol.iterator;
  function X(e) {
    return e === null || typeof e != "object" ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var W = Object.assign, _;
  function D(e) {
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
  function de(e, t) {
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
        } catch (C) {
          var s = C;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (C) {
          s = C;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (C) {
          s = C;
        }
        e();
      }
    } catch (C) {
      if (C && s && typeof C.stack == "string") {
        for (var l = C.stack.split(`
`), u = s.stack.split(`
`), p = l.length - 1, w = u.length - 1; 1 <= p && 0 <= w && l[p] !== u[w]; ) w--;
        for (; 1 <= p && 0 <= w; p--, w--) if (l[p] !== u[w]) {
          if (p !== 1 || w !== 1)
            do
              if (p--, w--, 0 > w || l[p] !== u[w]) {
                var k = `
` + l[p].replace(" at new ", " at ");
                return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
              }
            while (1 <= p && 0 <= w);
          break;
        }
      }
    } finally {
      ue = !1, Error.prepareStackTrace = i;
    }
    return (e = e ? e.displayName || e.name : "") ? D(e) : "";
  }
  function me(e) {
    switch (e.tag) {
      case 5:
        return D(e.type);
      case 16:
        return D("Lazy");
      case 13:
        return D("Suspense");
      case 19:
        return D("SuspenseList");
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
      case ie:
        return "Fragment";
      case se:
        return "Portal";
      case ee:
        return "Profiler";
      case F:
        return "StrictMode";
      case fe:
        return "Suspense";
      case oe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case he:
        return (e.displayName || "Context") + ".Consumer";
      case B:
        return (e._context.displayName || "Context") + ".Provider";
      case ae:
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
        return ge(t);
      case 8:
        return t === F ? "StrictMode" : "Mode";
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
  function ut(e) {
    var t = Pe(e) ? "checked" : "value", i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var l = i.get, u = i.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(p) {
        s = "" + p, u.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: i.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(p) {
        s = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ti(e) {
    e._valueTracker || (e._valueTracker = ut(e));
  }
  function Tu(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), s = "";
    return e && (s = Pe(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== i ? (t.setValue(e), !0) : !1;
  }
  function Ci(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function us(e, t) {
    var i = t.checked;
    return W({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: i ?? e._wrapperState.initialChecked });
  }
  function Cu(e, t) {
    var i = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    i = ve(t.value != null ? t.value : i), e._wrapperState = { initialChecked: s, initialValue: i, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Pu(e, t) {
    t = t.checked, t != null && O(e, "checked", t, !1);
  }
  function cs(e, t) {
    Pu(e, t);
    var i = ve(t.value), s = t.type;
    if (i != null) s === "number" ? (i === 0 && e.value === "" || e.value != i) && (e.value = "" + i) : e.value !== "" + i && (e.value = "" + i);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ds(e, t.type, i) : t.hasOwnProperty("defaultValue") && ds(e, t.type, ve(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Eu(e, t, i) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, i || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = e.name, i !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, i !== "" && (e.name = i);
  }
  function ds(e, t, i) {
    (t !== "number" || Ci(e.ownerDocument) !== e) && (i == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + i && (e.defaultValue = "" + i));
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
  function fs(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return W({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Mu(e, t) {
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
  function Au(e, t) {
    var i = ve(t.value), s = ve(t.defaultValue);
    i != null && (i = "" + i, i !== e.value && (e.value = i), t.defaultValue == null && e.defaultValue !== i && (e.defaultValue = i)), s != null && (e.defaultValue = "" + s);
  }
  function Ru(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Du(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ps(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Du(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Pi, Vu = (function(e) {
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
  function Tr(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Cr = {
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
  }, Vm = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Cr).forEach(function(e) {
    Vm.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Cr[t] = Cr[e];
    });
  });
  function Lu(e, t, i) {
    return t == null || typeof t == "boolean" || t === "" ? "" : i || typeof t != "number" || t === 0 || Cr.hasOwnProperty(e) && Cr[e] ? ("" + t).trim() : t + "px";
  }
  function Nu(e, t) {
    e = e.style;
    for (var i in t) if (t.hasOwnProperty(i)) {
      var s = i.indexOf("--") === 0, l = Lu(i, t[i], s);
      i === "float" && (i = "cssFloat"), s ? e.setProperty(i, l) : e[i] = l;
    }
  }
  var Lm = W({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function hs(e, t) {
    if (t) {
      if (Lm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function ms(e, t) {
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
  var gs = null;
  function ys(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var vs = null, Hn = null, Kn = null;
  function ju(e) {
    if (e = Yr(e)) {
      if (typeof vs != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Xi(t), vs(e.stateNode, e.type, t));
    }
  }
  function zu(e) {
    Hn ? Kn ? Kn.push(e) : Kn = [e] : Hn = e;
  }
  function Iu() {
    if (Hn) {
      var e = Hn, t = Kn;
      if (Kn = Hn = null, ju(e), t) for (e = 0; e < t.length; e++) ju(t[e]);
    }
  }
  function Ou(e, t) {
    return e(t);
  }
  function Fu() {
  }
  var ws = !1;
  function Bu(e, t, i) {
    if (ws) return e(t, i);
    ws = !0;
    try {
      return Ou(e, t, i);
    } finally {
      ws = !1, (Hn !== null || Kn !== null) && (Fu(), Iu());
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
  var xs = !1;
  if (h) try {
    var Er = {};
    Object.defineProperty(Er, "passive", { get: function() {
      xs = !0;
    } }), window.addEventListener("test", Er, Er), window.removeEventListener("test", Er, Er);
  } catch {
    xs = !1;
  }
  function Nm(e, t, i, s, l, u, p, w, k) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(i, C);
    } catch (L) {
      this.onError(L);
    }
  }
  var Mr = !1, Ei = null, Mi = !1, ks = null, jm = { onError: function(e) {
    Mr = !0, Ei = e;
  } };
  function zm(e, t, i, s, l, u, p, w, k) {
    Mr = !1, Ei = null, Nm.apply(jm, arguments);
  }
  function Im(e, t, i, s, l, u, p, w, k) {
    if (zm.apply(this, arguments), Mr) {
      if (Mr) {
        var C = Ei;
        Mr = !1, Ei = null;
      } else throw Error(o(198));
      Mi || (Mi = !0, ks = C);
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
  function $u(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Uu(e) {
    if (bn(e) !== e) throw Error(o(188));
  }
  function Om(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var i = e, s = t; ; ) {
      var l = i.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (s = l.return, s !== null) {
          i = s;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === i) return Uu(l), e;
          if (u === s) return Uu(l), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (i.return !== s.return) i = l, s = u;
      else {
        for (var p = !1, w = l.child; w; ) {
          if (w === i) {
            p = !0, i = l, s = u;
            break;
          }
          if (w === s) {
            p = !0, s = l, i = u;
            break;
          }
          w = w.sibling;
        }
        if (!p) {
          for (w = u.child; w; ) {
            if (w === i) {
              p = !0, i = u, s = l;
              break;
            }
            if (w === s) {
              p = !0, s = u, i = l;
              break;
            }
            w = w.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (i.alternate !== s) throw Error(o(190));
    }
    if (i.tag !== 3) throw Error(o(188));
    return i.stateNode.current === i ? e : t;
  }
  function Wu(e) {
    return e = Om(e), e !== null ? Hu(e) : null;
  }
  function Hu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Hu(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ku = r.unstable_scheduleCallback, Gu = r.unstable_cancelCallback, Fm = r.unstable_shouldYield, Bm = r.unstable_requestPaint, Le = r.unstable_now, $m = r.unstable_getCurrentPriorityLevel, Ss = r.unstable_ImmediatePriority, Yu = r.unstable_UserBlockingPriority, Ai = r.unstable_NormalPriority, Um = r.unstable_LowPriority, Qu = r.unstable_IdlePriority, Ri = null, Vt = null;
  function Wm(e) {
    if (Vt && typeof Vt.onCommitFiberRoot == "function") try {
      Vt.onCommitFiberRoot(Ri, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var _t = Math.clz32 ? Math.clz32 : Gm, Hm = Math.log, Km = Math.LN2;
  function Gm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Hm(e) / Km | 0) | 0;
  }
  var Di = 64, Vi = 4194304;
  function Ar(e) {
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
    var s = 0, l = e.suspendedLanes, u = e.pingedLanes, p = i & 268435455;
    if (p !== 0) {
      var w = p & ~l;
      w !== 0 ? s = Ar(w) : (u &= p, u !== 0 && (s = Ar(u)));
    } else p = i & ~l, p !== 0 ? s = Ar(p) : u !== 0 && (s = Ar(u));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= i & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) i = 31 - _t(t), l = 1 << i, s |= e[i], t &= ~l;
    return s;
  }
  function Ym(e, t) {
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
  function Qm(e, t) {
    for (var i = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var p = 31 - _t(u), w = 1 << p, k = l[p];
      k === -1 ? ((w & i) === 0 || (w & s) !== 0) && (l[p] = Ym(w, t)) : k <= t && (e.expiredLanes |= w), u &= ~w;
    }
  }
  function _s(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Xu() {
    var e = Di;
    return Di <<= 1, (Di & 4194240) === 0 && (Di = 64), e;
  }
  function bs(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function Rr(e, t, i) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - _t(t), e[t] = i;
  }
  function Xm(e, t) {
    var i = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < i; ) {
      var l = 31 - _t(i), u = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, i &= ~u;
    }
  }
  function Ts(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var s = 31 - _t(i), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), i &= ~l;
    }
  }
  var we = 0;
  function Zu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var qu, Cs, Ju, ec, tc, Ps = !1, Ni = [], qt = null, Jt = null, en = null, Dr = /* @__PURE__ */ new Map(), Vr = /* @__PURE__ */ new Map(), tn = [], Zm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function nc(e, t) {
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
  function Lr(e, t, i, s, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: i, eventSystemFlags: s, nativeEvent: u, targetContainers: [l] }, t !== null && (t = Yr(t), t !== null && Cs(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function qm(e, t, i, s, l) {
    switch (t) {
      case "focusin":
        return qt = Lr(qt, e, t, i, s, l), !0;
      case "dragenter":
        return Jt = Lr(Jt, e, t, i, s, l), !0;
      case "mouseover":
        return en = Lr(en, e, t, i, s, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return Dr.set(u, Lr(Dr.get(u) || null, e, t, i, s, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, Vr.set(u, Lr(Vr.get(u) || null, e, t, i, s, l)), !0;
    }
    return !1;
  }
  function rc(e) {
    var t = Tn(e.target);
    if (t !== null) {
      var i = bn(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = $u(i), t !== null) {
            e.blockedOn = t, tc(e.priority, function() {
              Ju(i);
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
  function ji(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = Ms(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var s = new i.constructor(i.type, i);
        gs = s, i.target.dispatchEvent(s), gs = null;
      } else return t = Yr(i), t !== null && Cs(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function ic(e, t, i) {
    ji(e) && i.delete(t);
  }
  function Jm() {
    Ps = !1, qt !== null && ji(qt) && (qt = null), Jt !== null && ji(Jt) && (Jt = null), en !== null && ji(en) && (en = null), Dr.forEach(ic), Vr.forEach(ic);
  }
  function Nr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ps || (Ps = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, Jm)));
  }
  function jr(e) {
    function t(l) {
      return Nr(l, e);
    }
    if (0 < Ni.length) {
      Nr(Ni[0], e);
      for (var i = 1; i < Ni.length; i++) {
        var s = Ni[i];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (qt !== null && Nr(qt, e), Jt !== null && Nr(Jt, e), en !== null && Nr(en, e), Dr.forEach(t), Vr.forEach(t), i = 0; i < tn.length; i++) s = tn[i], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < tn.length && (i = tn[0], i.blockedOn === null); ) rc(i), i.blockedOn === null && tn.shift();
  }
  var Gn = U.ReactCurrentBatchConfig, zi = !0;
  function eg(e, t, i, s) {
    var l = we, u = Gn.transition;
    Gn.transition = null;
    try {
      we = 1, Es(e, t, i, s);
    } finally {
      we = l, Gn.transition = u;
    }
  }
  function tg(e, t, i, s) {
    var l = we, u = Gn.transition;
    Gn.transition = null;
    try {
      we = 4, Es(e, t, i, s);
    } finally {
      we = l, Gn.transition = u;
    }
  }
  function Es(e, t, i, s) {
    if (zi) {
      var l = Ms(e, t, i, s);
      if (l === null) Ks(e, t, s, Ii, i), nc(e, s);
      else if (qm(l, e, t, i, s)) s.stopPropagation();
      else if (nc(e, s), t & 4 && -1 < Zm.indexOf(e)) {
        for (; l !== null; ) {
          var u = Yr(l);
          if (u !== null && qu(u), u = Ms(e, t, i, s), u === null && Ks(e, t, s, Ii, i), u === l) break;
          l = u;
        }
        l !== null && s.stopPropagation();
      } else Ks(e, t, s, null, i);
    }
  }
  var Ii = null;
  function Ms(e, t, i, s) {
    if (Ii = null, e = ys(s), e = Tn(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (i = t.tag, i === 13) {
      if (e = $u(t), e !== null) return e;
      e = null;
    } else if (i === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ii = e, null;
  }
  function oc(e) {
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
        switch ($m()) {
          case Ss:
            return 1;
          case Yu:
            return 4;
          case Ai:
          case Um:
            return 16;
          case Qu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var nn = null, As = null, Oi = null;
  function sc() {
    if (Oi) return Oi;
    var e, t = As, i = t.length, s, l = "value" in nn ? nn.value : nn.textContent, u = l.length;
    for (e = 0; e < i && t[e] === l[e]; e++) ;
    var p = i - e;
    for (s = 1; s <= p && t[i - s] === l[u - s]; s++) ;
    return Oi = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Fi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Bi() {
    return !0;
  }
  function ac() {
    return !1;
  }
  function ct(e) {
    function t(i, s, l, u, p) {
      this._reactName = i, this._targetInst = l, this.type = s, this.nativeEvent = u, this.target = p, this.currentTarget = null;
      for (var w in e) e.hasOwnProperty(w) && (i = e[w], this[w] = i ? i(u) : u[w]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Bi : ac, this.isPropagationStopped = ac, this;
    }
    return W(t.prototype, { preventDefault: function() {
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
  }, defaultPrevented: 0, isTrusted: 0 }, Rs = ct(Yn), zr = W({}, Yn, { view: 0, detail: 0 }), ng = ct(zr), Ds, Vs, Ir, $i = W({}, zr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ns, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ir && (Ir && e.type === "mousemove" ? (Ds = e.screenX - Ir.screenX, Vs = e.screenY - Ir.screenY) : Vs = Ds = 0, Ir = e), Ds);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Vs;
  } }), lc = ct($i), rg = W({}, $i, { dataTransfer: 0 }), ig = ct(rg), og = W({}, zr, { relatedTarget: 0 }), Ls = ct(og), sg = W({}, Yn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), ag = ct(sg), lg = W({}, Yn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), ug = ct(lg), cg = W({}, Yn, { data: 0 }), uc = ct(cg), dg = {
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
  }, fg = {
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
  }, pg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function hg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = pg[e]) ? !!t[e] : !1;
  }
  function Ns() {
    return hg;
  }
  var mg = W({}, zr, { key: function(e) {
    if (e.key) {
      var t = dg[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Fi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? fg[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ns, charCode: function(e) {
    return e.type === "keypress" ? Fi(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Fi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), gg = ct(mg), yg = W({}, $i, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), cc = ct(yg), vg = W({}, zr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ns }), wg = ct(vg), xg = W({}, Yn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), kg = ct(xg), Sg = W({}, $i, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), _g = ct(Sg), bg = [9, 13, 27, 32], js = h && "CompositionEvent" in window, Or = null;
  h && "documentMode" in document && (Or = document.documentMode);
  var Tg = h && "TextEvent" in window && !Or, dc = h && (!js || Or && 8 < Or && 11 >= Or), fc = " ", pc = !1;
  function hc(e, t) {
    switch (e) {
      case "keyup":
        return bg.indexOf(t.keyCode) !== -1;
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
  function mc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Qn = !1;
  function Cg(e, t) {
    switch (e) {
      case "compositionend":
        return mc(t);
      case "keypress":
        return t.which !== 32 ? null : (pc = !0, fc);
      case "textInput":
        return e = t.data, e === fc && pc ? null : e;
      default:
        return null;
    }
  }
  function Pg(e, t) {
    if (Qn) return e === "compositionend" || !js && hc(e, t) ? (e = sc(), Oi = As = nn = null, Qn = !1, e) : null;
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
        return dc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Eg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function gc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Eg[e.type] : t === "textarea";
  }
  function yc(e, t, i, s) {
    zu(s), t = Gi(t, "onChange"), 0 < t.length && (i = new Rs("onChange", "change", null, i, s), e.push({ event: i, listeners: t }));
  }
  var Fr = null, Br = null;
  function Mg(e) {
    Nc(e, 0);
  }
  function Ui(e) {
    var t = er(e);
    if (Tu(t)) return e;
  }
  function Ag(e, t) {
    if (e === "change") return t;
  }
  var vc = !1;
  if (h) {
    var zs;
    if (h) {
      var Is = "oninput" in document;
      if (!Is) {
        var wc = document.createElement("div");
        wc.setAttribute("oninput", "return;"), Is = typeof wc.oninput == "function";
      }
      zs = Is;
    } else zs = !1;
    vc = zs && (!document.documentMode || 9 < document.documentMode);
  }
  function xc() {
    Fr && (Fr.detachEvent("onpropertychange", kc), Br = Fr = null);
  }
  function kc(e) {
    if (e.propertyName === "value" && Ui(Br)) {
      var t = [];
      yc(t, Br, e, ys(e)), Bu(Mg, t);
    }
  }
  function Rg(e, t, i) {
    e === "focusin" ? (xc(), Fr = t, Br = i, Fr.attachEvent("onpropertychange", kc)) : e === "focusout" && xc();
  }
  function Dg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ui(Br);
  }
  function Vg(e, t) {
    if (e === "click") return Ui(t);
  }
  function Lg(e, t) {
    if (e === "input" || e === "change") return Ui(t);
  }
  function Ng(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : Ng;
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
  function Sc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function _c(e, t) {
    var i = Sc(e);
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
      i = Sc(i);
    }
  }
  function bc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? bc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Tc() {
    for (var e = window, t = Ci(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = Ci(e.document);
    }
    return t;
  }
  function Os(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function jg(e) {
    var t = Tc(), i = e.focusedElem, s = e.selectionRange;
    if (t !== i && i && i.ownerDocument && bc(i.ownerDocument.documentElement, i)) {
      if (s !== null && Os(i)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in i) i.selectionStart = t, i.selectionEnd = Math.min(e, i.value.length);
        else if (e = (t = i.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = i.textContent.length, u = Math.min(s.start, l);
          s = s.end === void 0 ? u : Math.min(s.end, l), !e.extend && u > s && (l = s, s = u, u = l), l = _c(i, u);
          var p = _c(
            i,
            s
          );
          l && p && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), u > s ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = i; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof i.focus == "function" && i.focus(), i = 0; i < t.length; i++) e = t[i], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var zg = h && "documentMode" in document && 11 >= document.documentMode, Xn = null, Fs = null, Ur = null, Bs = !1;
  function Cc(e, t, i) {
    var s = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Bs || Xn == null || Xn !== Ci(s) || (s = Xn, "selectionStart" in s && Os(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Ur && $r(Ur, s) || (Ur = s, s = Gi(Fs, "onSelect"), 0 < s.length && (t = new Rs("onSelect", "select", null, t, i), e.push({ event: t, listeners: s }), t.target = Xn)));
  }
  function Wi(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var Zn = { animationend: Wi("Animation", "AnimationEnd"), animationiteration: Wi("Animation", "AnimationIteration"), animationstart: Wi("Animation", "AnimationStart"), transitionend: Wi("Transition", "TransitionEnd") }, $s = {}, Pc = {};
  h && (Pc = document.createElement("div").style, "AnimationEvent" in window || (delete Zn.animationend.animation, delete Zn.animationiteration.animation, delete Zn.animationstart.animation), "TransitionEvent" in window || delete Zn.transitionend.transition);
  function Hi(e) {
    if ($s[e]) return $s[e];
    if (!Zn[e]) return e;
    var t = Zn[e], i;
    for (i in t) if (t.hasOwnProperty(i) && i in Pc) return $s[e] = t[i];
    return e;
  }
  var Ec = Hi("animationend"), Mc = Hi("animationiteration"), Ac = Hi("animationstart"), Rc = Hi("transitionend"), Dc = /* @__PURE__ */ new Map(), Vc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function rn(e, t) {
    Dc.set(e, t), f(t, [e]);
  }
  for (var Us = 0; Us < Vc.length; Us++) {
    var Ws = Vc[Us], Ig = Ws.toLowerCase(), Og = Ws[0].toUpperCase() + Ws.slice(1);
    rn(Ig, "on" + Og);
  }
  rn(Ec, "onAnimationEnd"), rn(Mc, "onAnimationIteration"), rn(Ac, "onAnimationStart"), rn("dblclick", "onDoubleClick"), rn("focusin", "onFocus"), rn("focusout", "onBlur"), rn(Rc, "onTransitionEnd"), d("onMouseEnter", ["mouseout", "mouseover"]), d("onMouseLeave", ["mouseout", "mouseover"]), d("onPointerEnter", ["pointerout", "pointerover"]), d("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Wr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Fg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Wr));
  function Lc(e, t, i) {
    var s = e.type || "unknown-event";
    e.currentTarget = i, Im(s, t, void 0, e), e.currentTarget = null;
  }
  function Nc(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var s = e[i], l = s.event;
      s = s.listeners;
      e: {
        var u = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var w = s[p], k = w.instance, C = w.currentTarget;
          if (w = w.listener, k !== u && l.isPropagationStopped()) break e;
          Lc(l, w, C), u = k;
        }
        else for (p = 0; p < s.length; p++) {
          if (w = s[p], k = w.instance, C = w.currentTarget, w = w.listener, k !== u && l.isPropagationStopped()) break e;
          Lc(l, w, C), u = k;
        }
      }
    }
    if (Mi) throw e = ks, Mi = !1, ks = null, e;
  }
  function Te(e, t) {
    var i = t[qs];
    i === void 0 && (i = t[qs] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    i.has(s) || (jc(t, e, 2, !1), i.add(s));
  }
  function Hs(e, t, i) {
    var s = 0;
    t && (s |= 4), jc(i, e, s, t);
  }
  var Ki = "_reactListening" + Math.random().toString(36).slice(2);
  function Hr(e) {
    if (!e[Ki]) {
      e[Ki] = !0, a.forEach(function(i) {
        i !== "selectionchange" && (Fg.has(i) || Hs(i, !1, e), Hs(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ki] || (t[Ki] = !0, Hs("selectionchange", !1, t));
    }
  }
  function jc(e, t, i, s) {
    switch (oc(t)) {
      case 1:
        var l = eg;
        break;
      case 4:
        l = tg;
        break;
      default:
        l = Es;
    }
    i = l.bind(null, t, i, e), l = void 0, !xs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, i, { capture: !0, passive: l }) : e.addEventListener(t, i, !0) : l !== void 0 ? e.addEventListener(t, i, { passive: l }) : e.addEventListener(t, i, !1);
  }
  function Ks(e, t, i, s, l) {
    var u = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var p = s.tag;
      if (p === 3 || p === 4) {
        var w = s.stateNode.containerInfo;
        if (w === l || w.nodeType === 8 && w.parentNode === l) break;
        if (p === 4) for (p = s.return; p !== null; ) {
          var k = p.tag;
          if ((k === 3 || k === 4) && (k = p.stateNode.containerInfo, k === l || k.nodeType === 8 && k.parentNode === l)) return;
          p = p.return;
        }
        for (; w !== null; ) {
          if (p = Tn(w), p === null) return;
          if (k = p.tag, k === 5 || k === 6) {
            s = u = p;
            continue e;
          }
          w = w.parentNode;
        }
      }
      s = s.return;
    }
    Bu(function() {
      var C = u, L = ys(i), N = [];
      e: {
        var V = Dc.get(e);
        if (V !== void 0) {
          var H = Rs, Y = e;
          switch (e) {
            case "keypress":
              if (Fi(i) === 0) break e;
            case "keydown":
            case "keyup":
              H = gg;
              break;
            case "focusin":
              Y = "focus", H = Ls;
              break;
            case "focusout":
              Y = "blur", H = Ls;
              break;
            case "beforeblur":
            case "afterblur":
              H = Ls;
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
              H = lc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = ig;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = wg;
              break;
            case Ec:
            case Mc:
            case Ac:
              H = ag;
              break;
            case Rc:
              H = kg;
              break;
            case "scroll":
              H = ng;
              break;
            case "wheel":
              H = _g;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = ug;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = cc;
          }
          var Z = (t & 4) !== 0, Ne = !Z && e === "scroll", b = Z ? V !== null ? V + "Capture" : null : V;
          Z = [];
          for (var S = C, T; S !== null; ) {
            T = S;
            var I = T.stateNode;
            if (T.tag === 5 && I !== null && (T = I, b !== null && (I = Pr(S, b), I != null && Z.push(Kr(S, I, T)))), Ne) break;
            S = S.return;
          }
          0 < Z.length && (V = new H(V, Y, null, i, L), N.push({ event: V, listeners: Z }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", H = e === "mouseout" || e === "pointerout", V && i !== gs && (Y = i.relatedTarget || i.fromElement) && (Tn(Y) || Y[$t])) break e;
          if ((H || V) && (V = L.window === L ? L : (V = L.ownerDocument) ? V.defaultView || V.parentWindow : window, H ? (Y = i.relatedTarget || i.toElement, H = C, Y = Y ? Tn(Y) : null, Y !== null && (Ne = bn(Y), Y !== Ne || Y.tag !== 5 && Y.tag !== 6) && (Y = null)) : (H = null, Y = C), H !== Y)) {
            if (Z = lc, I = "onMouseLeave", b = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (Z = cc, I = "onPointerLeave", b = "onPointerEnter", S = "pointer"), Ne = H == null ? V : er(H), T = Y == null ? V : er(Y), V = new Z(I, S + "leave", H, i, L), V.target = Ne, V.relatedTarget = T, I = null, Tn(L) === C && (Z = new Z(b, S + "enter", Y, i, L), Z.target = T, Z.relatedTarget = Ne, I = Z), Ne = I, H && Y) t: {
              for (Z = H, b = Y, S = 0, T = Z; T; T = qn(T)) S++;
              for (T = 0, I = b; I; I = qn(I)) T++;
              for (; 0 < S - T; ) Z = qn(Z), S--;
              for (; 0 < T - S; ) b = qn(b), T--;
              for (; S--; ) {
                if (Z === b || b !== null && Z === b.alternate) break t;
                Z = qn(Z), b = qn(b);
              }
              Z = null;
            }
            else Z = null;
            H !== null && zc(N, V, H, Z, !1), Y !== null && Ne !== null && zc(N, Ne, Y, Z, !0);
          }
        }
        e: {
          if (V = C ? er(C) : window, H = V.nodeName && V.nodeName.toLowerCase(), H === "select" || H === "input" && V.type === "file") var q = Ag;
          else if (gc(V)) if (vc) q = Lg;
          else {
            q = Dg;
            var te = Rg;
          }
          else (H = V.nodeName) && H.toLowerCase() === "input" && (V.type === "checkbox" || V.type === "radio") && (q = Vg);
          if (q && (q = q(e, C))) {
            yc(N, q, i, L);
            break e;
          }
          te && te(e, V, C), e === "focusout" && (te = V._wrapperState) && te.controlled && V.type === "number" && ds(V, "number", V.value);
        }
        switch (te = C ? er(C) : window, e) {
          case "focusin":
            (gc(te) || te.contentEditable === "true") && (Xn = te, Fs = C, Ur = null);
            break;
          case "focusout":
            Ur = Fs = Xn = null;
            break;
          case "mousedown":
            Bs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Bs = !1, Cc(N, i, L);
            break;
          case "selectionchange":
            if (zg) break;
          case "keydown":
          case "keyup":
            Cc(N, i, L);
        }
        var ne;
        if (js) e: {
          switch (e) {
            case "compositionstart":
              var re = "onCompositionStart";
              break e;
            case "compositionend":
              re = "onCompositionEnd";
              break e;
            case "compositionupdate":
              re = "onCompositionUpdate";
              break e;
          }
          re = void 0;
        }
        else Qn ? hc(e, i) && (re = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (re = "onCompositionStart");
        re && (dc && i.locale !== "ko" && (Qn || re !== "onCompositionStart" ? re === "onCompositionEnd" && Qn && (ne = sc()) : (nn = L, As = "value" in nn ? nn.value : nn.textContent, Qn = !0)), te = Gi(C, re), 0 < te.length && (re = new uc(re, e, null, i, L), N.push({ event: re, listeners: te }), ne ? re.data = ne : (ne = mc(i), ne !== null && (re.data = ne)))), (ne = Tg ? Cg(e, i) : Pg(e, i)) && (C = Gi(C, "onBeforeInput"), 0 < C.length && (L = new uc("onBeforeInput", "beforeinput", null, i, L), N.push({ event: L, listeners: C }), L.data = ne));
      }
      Nc(N, t);
    });
  }
  function Kr(e, t, i) {
    return { instance: e, listener: t, currentTarget: i };
  }
  function Gi(e, t) {
    for (var i = t + "Capture", s = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = Pr(e, i), u != null && s.unshift(Kr(e, u, l)), u = Pr(e, t), u != null && s.push(Kr(e, u, l))), e = e.return;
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
  function zc(e, t, i, s, l) {
    for (var u = t._reactName, p = []; i !== null && i !== s; ) {
      var w = i, k = w.alternate, C = w.stateNode;
      if (k !== null && k === s) break;
      w.tag === 5 && C !== null && (w = C, l ? (k = Pr(i, u), k != null && p.unshift(Kr(i, k, w))) : l || (k = Pr(i, u), k != null && p.push(Kr(i, k, w)))), i = i.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Bg = /\r\n?/g, $g = /\u0000|\uFFFD/g;
  function Ic(e) {
    return (typeof e == "string" ? e : "" + e).replace(Bg, `
`).replace($g, "");
  }
  function Yi(e, t, i) {
    if (t = Ic(t), Ic(e) !== t && i) throw Error(o(425));
  }
  function Qi() {
  }
  var Gs = null, Ys = null;
  function Qs(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Xs = typeof setTimeout == "function" ? setTimeout : void 0, Ug = typeof clearTimeout == "function" ? clearTimeout : void 0, Oc = typeof Promise == "function" ? Promise : void 0, Wg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Oc < "u" ? function(e) {
    return Oc.resolve(null).then(e).catch(Hg);
  } : Xs;
  function Hg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Zs(e, t) {
    var i = t, s = 0;
    do {
      var l = i.nextSibling;
      if (e.removeChild(i), l && l.nodeType === 8) if (i = l.data, i === "/$") {
        if (s === 0) {
          e.removeChild(l), jr(t);
          return;
        }
        s--;
      } else i !== "$" && i !== "$?" && i !== "$!" || s++;
      i = l;
    } while (i);
    jr(t);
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
  function Fc(e) {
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
  var Jn = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + Jn, Gr = "__reactProps$" + Jn, $t = "__reactContainer$" + Jn, qs = "__reactEvents$" + Jn, Kg = "__reactListeners$" + Jn, Gg = "__reactHandles$" + Jn;
  function Tn(e) {
    var t = e[Lt];
    if (t) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[$t] || i[Lt]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null) for (e = Fc(e); e !== null; ) {
          if (i = e[Lt]) return i;
          e = Fc(e);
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
  var Js = [], tr = -1;
  function sn(e) {
    return { current: e };
  }
  function Ce(e) {
    0 > tr || (e.current = Js[tr], Js[tr] = null, tr--);
  }
  function _e(e, t) {
    tr++, Js[tr] = e.current, e.current = t;
  }
  var an = {}, Ye = sn(an), nt = sn(!1), Cn = an;
  function nr(e, t) {
    var i = e.type.contextTypes;
    if (!i) return an;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in i) l[u] = t[u];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function rt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Zi() {
    Ce(nt), Ce(Ye);
  }
  function Bc(e, t, i) {
    if (Ye.current !== an) throw Error(o(168));
    _e(Ye, t), _e(nt, i);
  }
  function $c(e, t, i) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return i;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, Se(e) || "Unknown", l));
    return W({}, i, s);
  }
  function qi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || an, Cn = Ye.current, _e(Ye, e), _e(nt, nt.current), !0;
  }
  function Uc(e, t, i) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    i ? (e = $c(e, t, Cn), s.__reactInternalMemoizedMergedChildContext = e, Ce(nt), Ce(Ye), _e(Ye, e)) : Ce(nt), _e(nt, i);
  }
  var Ut = null, Ji = !1, ea = !1;
  function Wc(e) {
    Ut === null ? Ut = [e] : Ut.push(e);
  }
  function Yg(e) {
    Ji = !0, Wc(e);
  }
  function ln() {
    if (!ea && Ut !== null) {
      ea = !0;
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
        throw Ut !== null && (Ut = Ut.slice(e + 1)), Ku(Ss, ln), l;
      } finally {
        we = t, ea = !1;
      }
    }
    return null;
  }
  var rr = [], ir = 0, eo = null, to = 0, mt = [], gt = 0, Pn = null, Wt = 1, Ht = "";
  function En(e, t) {
    rr[ir++] = to, rr[ir++] = eo, eo = e, to = t;
  }
  function Hc(e, t, i) {
    mt[gt++] = Wt, mt[gt++] = Ht, mt[gt++] = Pn, Pn = e;
    var s = Wt;
    e = Ht;
    var l = 32 - _t(s) - 1;
    s &= ~(1 << l), i += 1;
    var u = 32 - _t(t) + l;
    if (30 < u) {
      var p = l - l % 5;
      u = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, Wt = 1 << 32 - _t(t) + l | i << l | s, Ht = u + e;
    } else Wt = 1 << u | i << l | s, Ht = e;
  }
  function ta(e) {
    e.return !== null && (En(e, 1), Hc(e, 1, 0));
  }
  function na(e) {
    for (; e === eo; ) eo = rr[--ir], rr[ir] = null, to = rr[--ir], rr[ir] = null;
    for (; e === Pn; ) Pn = mt[--gt], mt[gt] = null, Ht = mt[--gt], mt[gt] = null, Wt = mt[--gt], mt[gt] = null;
  }
  var dt = null, ft = null, Ee = !1, Tt = null;
  function Kc(e, t) {
    var i = xt(5, null, null, 0);
    i.elementType = "DELETED", i.stateNode = t, i.return = e, t = e.deletions, t === null ? (e.deletions = [i], e.flags |= 16) : t.push(i);
  }
  function Gc(e, t) {
    switch (e.tag) {
      case 5:
        var i = e.type;
        return t = t.nodeType !== 1 || i.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = on(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (i = Pn !== null ? { id: Wt, overflow: Ht } : null, e.memoizedState = { dehydrated: t, treeContext: i, retryLane: 1073741824 }, i = xt(18, null, null, 0), i.stateNode = t, i.return = e, e.child = i, dt = e, ft = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ra(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ia(e) {
    if (Ee) {
      var t = ft;
      if (t) {
        var i = t;
        if (!Gc(e, t)) {
          if (ra(e)) throw Error(o(418));
          t = on(i.nextSibling);
          var s = dt;
          t && Gc(e, t) ? Kc(s, i) : (e.flags = e.flags & -4097 | 2, Ee = !1, dt = e);
        }
      } else {
        if (ra(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Ee = !1, dt = e;
      }
    }
  }
  function Yc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    dt = e;
  }
  function no(e) {
    if (e !== dt) return !1;
    if (!Ee) return Yc(e), Ee = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Qs(e.type, e.memoizedProps)), t && (t = ft)) {
      if (ra(e)) throw Qc(), Error(o(418));
      for (; t; ) Kc(e, t), t = on(t.nextSibling);
    }
    if (Yc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var i = e.data;
            if (i === "/$") {
              if (t === 0) {
                ft = on(e.nextSibling);
                break e;
              }
              t--;
            } else i !== "$" && i !== "$!" && i !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ft = null;
      }
    } else ft = dt ? on(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Qc() {
    for (var e = ft; e; ) e = on(e.nextSibling);
  }
  function or() {
    ft = dt = null, Ee = !1;
  }
  function oa(e) {
    Tt === null ? Tt = [e] : Tt.push(e);
  }
  var Qg = U.ReactCurrentBatchConfig;
  function Qr(e, t, i) {
    if (e = i.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (i._owner) {
        if (i = i._owner, i) {
          if (i.tag !== 1) throw Error(o(309));
          var s = i.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, u = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(p) {
          var w = l.refs;
          p === null ? delete w[u] : w[u] = p;
        }, t._stringRef = u, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!i._owner) throw Error(o(290, e));
    }
    return e;
  }
  function ro(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Xc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Zc(e) {
    function t(b, S) {
      if (e) {
        var T = b.deletions;
        T === null ? (b.deletions = [S], b.flags |= 16) : T.push(S);
      }
    }
    function i(b, S) {
      if (!e) return null;
      for (; S !== null; ) t(b, S), S = S.sibling;
      return null;
    }
    function s(b, S) {
      for (b = /* @__PURE__ */ new Map(); S !== null; ) S.key !== null ? b.set(S.key, S) : b.set(S.index, S), S = S.sibling;
      return b;
    }
    function l(b, S) {
      return b = gn(b, S), b.index = 0, b.sibling = null, b;
    }
    function u(b, S, T) {
      return b.index = T, e ? (T = b.alternate, T !== null ? (T = T.index, T < S ? (b.flags |= 2, S) : T) : (b.flags |= 2, S)) : (b.flags |= 1048576, S);
    }
    function p(b) {
      return e && b.alternate === null && (b.flags |= 2), b;
    }
    function w(b, S, T, I) {
      return S === null || S.tag !== 6 ? (S = Xa(T, b.mode, I), S.return = b, S) : (S = l(S, T), S.return = b, S);
    }
    function k(b, S, T, I) {
      var q = T.type;
      return q === ie ? L(b, S, T.props.children, I, T.key) : S !== null && (S.elementType === q || typeof q == "object" && q !== null && q.$$typeof === le && Xc(q) === S.type) ? (I = l(S, T.props), I.ref = Qr(b, S, T), I.return = b, I) : (I = Eo(T.type, T.key, T.props, null, b.mode, I), I.ref = Qr(b, S, T), I.return = b, I);
    }
    function C(b, S, T, I) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== T.containerInfo || S.stateNode.implementation !== T.implementation ? (S = Za(T, b.mode, I), S.return = b, S) : (S = l(S, T.children || []), S.return = b, S);
    }
    function L(b, S, T, I, q) {
      return S === null || S.tag !== 7 ? (S = jn(T, b.mode, I, q), S.return = b, S) : (S = l(S, T), S.return = b, S);
    }
    function N(b, S, T) {
      if (typeof S == "string" && S !== "" || typeof S == "number") return S = Xa("" + S, b.mode, T), S.return = b, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case J:
            return T = Eo(S.type, S.key, S.props, null, b.mode, T), T.ref = Qr(b, null, S), T.return = b, T;
          case se:
            return S = Za(S, b.mode, T), S.return = b, S;
          case le:
            var I = S._init;
            return N(b, I(S._payload), T);
        }
        if (br(S) || X(S)) return S = jn(S, b.mode, T, null), S.return = b, S;
        ro(b, S);
      }
      return null;
    }
    function V(b, S, T, I) {
      var q = S !== null ? S.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number") return q !== null ? null : w(b, S, "" + T, I);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case J:
            return T.key === q ? k(b, S, T, I) : null;
          case se:
            return T.key === q ? C(b, S, T, I) : null;
          case le:
            return q = T._init, V(
              b,
              S,
              q(T._payload),
              I
            );
        }
        if (br(T) || X(T)) return q !== null ? null : L(b, S, T, I, null);
        ro(b, T);
      }
      return null;
    }
    function H(b, S, T, I, q) {
      if (typeof I == "string" && I !== "" || typeof I == "number") return b = b.get(T) || null, w(S, b, "" + I, q);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case J:
            return b = b.get(I.key === null ? T : I.key) || null, k(S, b, I, q);
          case se:
            return b = b.get(I.key === null ? T : I.key) || null, C(S, b, I, q);
          case le:
            var te = I._init;
            return H(b, S, T, te(I._payload), q);
        }
        if (br(I) || X(I)) return b = b.get(T) || null, L(S, b, I, q, null);
        ro(S, I);
      }
      return null;
    }
    function Y(b, S, T, I) {
      for (var q = null, te = null, ne = S, re = S = 0, Ue = null; ne !== null && re < T.length; re++) {
        ne.index > re ? (Ue = ne, ne = null) : Ue = ne.sibling;
        var ye = V(b, ne, T[re], I);
        if (ye === null) {
          ne === null && (ne = Ue);
          break;
        }
        e && ne && ye.alternate === null && t(b, ne), S = u(ye, S, re), te === null ? q = ye : te.sibling = ye, te = ye, ne = Ue;
      }
      if (re === T.length) return i(b, ne), Ee && En(b, re), q;
      if (ne === null) {
        for (; re < T.length; re++) ne = N(b, T[re], I), ne !== null && (S = u(ne, S, re), te === null ? q = ne : te.sibling = ne, te = ne);
        return Ee && En(b, re), q;
      }
      for (ne = s(b, ne); re < T.length; re++) Ue = H(ne, b, re, T[re], I), Ue !== null && (e && Ue.alternate !== null && ne.delete(Ue.key === null ? re : Ue.key), S = u(Ue, S, re), te === null ? q = Ue : te.sibling = Ue, te = Ue);
      return e && ne.forEach(function(yn) {
        return t(b, yn);
      }), Ee && En(b, re), q;
    }
    function Z(b, S, T, I) {
      var q = X(T);
      if (typeof q != "function") throw Error(o(150));
      if (T = q.call(T), T == null) throw Error(o(151));
      for (var te = q = null, ne = S, re = S = 0, Ue = null, ye = T.next(); ne !== null && !ye.done; re++, ye = T.next()) {
        ne.index > re ? (Ue = ne, ne = null) : Ue = ne.sibling;
        var yn = V(b, ne, ye.value, I);
        if (yn === null) {
          ne === null && (ne = Ue);
          break;
        }
        e && ne && yn.alternate === null && t(b, ne), S = u(yn, S, re), te === null ? q = yn : te.sibling = yn, te = yn, ne = Ue;
      }
      if (ye.done) return i(
        b,
        ne
      ), Ee && En(b, re), q;
      if (ne === null) {
        for (; !ye.done; re++, ye = T.next()) ye = N(b, ye.value, I), ye !== null && (S = u(ye, S, re), te === null ? q = ye : te.sibling = ye, te = ye);
        return Ee && En(b, re), q;
      }
      for (ne = s(b, ne); !ye.done; re++, ye = T.next()) ye = H(ne, b, re, ye.value, I), ye !== null && (e && ye.alternate !== null && ne.delete(ye.key === null ? re : ye.key), S = u(ye, S, re), te === null ? q = ye : te.sibling = ye, te = ye);
      return e && ne.forEach(function(Ey) {
        return t(b, Ey);
      }), Ee && En(b, re), q;
    }
    function Ne(b, S, T, I) {
      if (typeof T == "object" && T !== null && T.type === ie && T.key === null && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case J:
            e: {
              for (var q = T.key, te = S; te !== null; ) {
                if (te.key === q) {
                  if (q = T.type, q === ie) {
                    if (te.tag === 7) {
                      i(b, te.sibling), S = l(te, T.props.children), S.return = b, b = S;
                      break e;
                    }
                  } else if (te.elementType === q || typeof q == "object" && q !== null && q.$$typeof === le && Xc(q) === te.type) {
                    i(b, te.sibling), S = l(te, T.props), S.ref = Qr(b, te, T), S.return = b, b = S;
                    break e;
                  }
                  i(b, te);
                  break;
                } else t(b, te);
                te = te.sibling;
              }
              T.type === ie ? (S = jn(T.props.children, b.mode, I, T.key), S.return = b, b = S) : (I = Eo(T.type, T.key, T.props, null, b.mode, I), I.ref = Qr(b, S, T), I.return = b, b = I);
            }
            return p(b);
          case se:
            e: {
              for (te = T.key; S !== null; ) {
                if (S.key === te) if (S.tag === 4 && S.stateNode.containerInfo === T.containerInfo && S.stateNode.implementation === T.implementation) {
                  i(b, S.sibling), S = l(S, T.children || []), S.return = b, b = S;
                  break e;
                } else {
                  i(b, S);
                  break;
                }
                else t(b, S);
                S = S.sibling;
              }
              S = Za(T, b.mode, I), S.return = b, b = S;
            }
            return p(b);
          case le:
            return te = T._init, Ne(b, S, te(T._payload), I);
        }
        if (br(T)) return Y(b, S, T, I);
        if (X(T)) return Z(b, S, T, I);
        ro(b, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" ? (T = "" + T, S !== null && S.tag === 6 ? (i(b, S.sibling), S = l(S, T), S.return = b, b = S) : (i(b, S), S = Xa(T, b.mode, I), S.return = b, b = S), p(b)) : i(b, S);
    }
    return Ne;
  }
  var sr = Zc(!0), qc = Zc(!1), io = sn(null), oo = null, ar = null, sa = null;
  function aa() {
    sa = ar = oo = null;
  }
  function la(e) {
    var t = io.current;
    Ce(io), e._currentValue = t;
  }
  function ua(e, t, i) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function lr(e, t) {
    oo = e, sa = ar = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (it = !0), e.firstContext = null);
  }
  function yt(e) {
    var t = e._currentValue;
    if (sa !== e) if (e = { context: e, memoizedValue: t, next: null }, ar === null) {
      if (oo === null) throw Error(o(308));
      ar = e, oo.dependencies = { lanes: 0, firstContext: e };
    } else ar = ar.next = e;
    return t;
  }
  var Mn = null;
  function ca(e) {
    Mn === null ? Mn = [e] : Mn.push(e);
  }
  function Jc(e, t, i, s) {
    var l = t.interleaved;
    return l === null ? (i.next = i, ca(t)) : (i.next = l.next, l.next = i), t.interleaved = i, Kt(e, s);
  }
  function Kt(e, t) {
    e.lanes |= t;
    var i = e.alternate;
    for (i !== null && (i.lanes |= t), i = e, e = e.return; e !== null; ) e.childLanes |= t, i = e.alternate, i !== null && (i.childLanes |= t), i = e, e = e.return;
    return i.tag === 3 ? i.stateNode : null;
  }
  var un = !1;
  function da(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function ed(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Gt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function cn(e, t, i) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (pe & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Kt(e, i);
    }
    return l = s.interleaved, l === null ? (t.next = t, ca(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Kt(e, i);
  }
  function so(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, i |= s, t.lanes = i, Ts(e, i);
    }
  }
  function td(e, t) {
    var i = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, i === s)) {
      var l = null, u = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var p = { eventTime: i.eventTime, lane: i.lane, tag: i.tag, payload: i.payload, callback: i.callback, next: null };
          u === null ? l = u = p : u = u.next = p, i = i.next;
        } while (i !== null);
        u === null ? l = u = t : u = u.next = t;
      } else l = u = t;
      i = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: u, shared: s.shared, effects: s.effects }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t;
  }
  function ao(e, t, i, s) {
    var l = e.updateQueue;
    un = !1;
    var u = l.firstBaseUpdate, p = l.lastBaseUpdate, w = l.shared.pending;
    if (w !== null) {
      l.shared.pending = null;
      var k = w, C = k.next;
      k.next = null, p === null ? u = C : p.next = C, p = k;
      var L = e.alternate;
      L !== null && (L = L.updateQueue, w = L.lastBaseUpdate, w !== p && (w === null ? L.firstBaseUpdate = C : w.next = C, L.lastBaseUpdate = k));
    }
    if (u !== null) {
      var N = l.baseState;
      p = 0, L = C = k = null, w = u;
      do {
        var V = w.lane, H = w.eventTime;
        if ((s & V) === V) {
          L !== null && (L = L.next = {
            eventTime: H,
            lane: 0,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          });
          e: {
            var Y = e, Z = w;
            switch (V = t, H = i, Z.tag) {
              case 1:
                if (Y = Z.payload, typeof Y == "function") {
                  N = Y.call(H, N, V);
                  break e;
                }
                N = Y;
                break e;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = Z.payload, V = typeof Y == "function" ? Y.call(H, N, V) : Y, V == null) break e;
                N = W({}, N, V);
                break e;
              case 2:
                un = !0;
            }
          }
          w.callback !== null && w.lane !== 0 && (e.flags |= 64, V = l.effects, V === null ? l.effects = [w] : V.push(w));
        } else H = { eventTime: H, lane: V, tag: w.tag, payload: w.payload, callback: w.callback, next: null }, L === null ? (C = L = H, k = N) : L = L.next = H, p |= V;
        if (w = w.next, w === null) {
          if (w = l.shared.pending, w === null) break;
          V = w, w = V.next, V.next = null, l.lastBaseUpdate = V, l.shared.pending = null;
        }
      } while (!0);
      if (L === null && (k = N), l.baseState = k, l.firstBaseUpdate = C, l.lastBaseUpdate = L, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else u === null && (l.shared.lanes = 0);
      Dn |= p, e.lanes = p, e.memoizedState = N;
    }
  }
  function nd(e, t, i) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = i, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Xr = {}, Nt = sn(Xr), Zr = sn(Xr), qr = sn(Xr);
  function An(e) {
    if (e === Xr) throw Error(o(174));
    return e;
  }
  function fa(e, t) {
    switch (_e(qr, t), _e(Zr, e), _e(Nt, Xr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ps(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ps(t, e);
    }
    Ce(Nt), _e(Nt, t);
  }
  function ur() {
    Ce(Nt), Ce(Zr), Ce(qr);
  }
  function rd(e) {
    An(qr.current);
    var t = An(Nt.current), i = ps(t, e.type);
    t !== i && (_e(Zr, e), _e(Nt, i));
  }
  function pa(e) {
    Zr.current === e && (Ce(Nt), Ce(Zr));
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
  var ha = [];
  function ma() {
    for (var e = 0; e < ha.length; e++) ha[e]._workInProgressVersionPrimary = null;
    ha.length = 0;
  }
  var uo = U.ReactCurrentDispatcher, ga = U.ReactCurrentBatchConfig, Rn = 0, Ae = null, Ie = null, Be = null, co = !1, Jr = !1, ei = 0, Xg = 0;
  function Qe() {
    throw Error(o(321));
  }
  function ya(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++) if (!bt(e[i], t[i])) return !1;
    return !0;
  }
  function va(e, t, i, s, l, u) {
    if (Rn = u, Ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, uo.current = e === null || e.memoizedState === null ? ey : ty, e = i(s, l), Jr) {
      u = 0;
      do {
        if (Jr = !1, ei = 0, 25 <= u) throw Error(o(301));
        u += 1, Be = Ie = null, t.updateQueue = null, uo.current = ny, e = i(s, l);
      } while (Jr);
    }
    if (uo.current = ho, t = Ie !== null && Ie.next !== null, Rn = 0, Be = Ie = Ae = null, co = !1, t) throw Error(o(300));
    return e;
  }
  function wa() {
    var e = ei !== 0;
    return ei = 0, e;
  }
  function jt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Be === null ? Ae.memoizedState = Be = e : Be = Be.next = e, Be;
  }
  function vt() {
    if (Ie === null) {
      var e = Ae.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ie.next;
    var t = Be === null ? Ae.memoizedState : Be.next;
    if (t !== null) Be = t, Ie = e;
    else {
      if (e === null) throw Error(o(310));
      Ie = e, e = { memoizedState: Ie.memoizedState, baseState: Ie.baseState, baseQueue: Ie.baseQueue, queue: Ie.queue, next: null }, Be === null ? Ae.memoizedState = Be = e : Be = Be.next = e;
    }
    return Be;
  }
  function ti(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function xa(e) {
    var t = vt(), i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var s = Ie, l = s.baseQueue, u = i.pending;
    if (u !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = u.next, u.next = p;
      }
      s.baseQueue = l = u, i.pending = null;
    }
    if (l !== null) {
      u = l.next, s = s.baseState;
      var w = p = null, k = null, C = u;
      do {
        var L = C.lane;
        if ((Rn & L) === L) k !== null && (k = k.next = { lane: 0, action: C.action, hasEagerState: C.hasEagerState, eagerState: C.eagerState, next: null }), s = C.hasEagerState ? C.eagerState : e(s, C.action);
        else {
          var N = {
            lane: L,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          };
          k === null ? (w = k = N, p = s) : k = k.next = N, Ae.lanes |= L, Dn |= L;
        }
        C = C.next;
      } while (C !== null && C !== u);
      k === null ? p = s : k.next = w, bt(s, t.memoizedState) || (it = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = k, i.lastRenderedState = s;
    }
    if (e = i.interleaved, e !== null) {
      l = e;
      do
        u = l.lane, Ae.lanes |= u, Dn |= u, l = l.next;
      while (l !== e);
    } else l === null && (i.lanes = 0);
    return [t.memoizedState, i.dispatch];
  }
  function ka(e) {
    var t = vt(), i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var s = i.dispatch, l = i.pending, u = t.memoizedState;
    if (l !== null) {
      i.pending = null;
      var p = l = l.next;
      do
        u = e(u, p.action), p = p.next;
      while (p !== l);
      bt(u, t.memoizedState) || (it = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), i.lastRenderedState = u;
    }
    return [u, s];
  }
  function id() {
  }
  function od(e, t) {
    var i = Ae, s = vt(), l = t(), u = !bt(s.memoizedState, l);
    if (u && (s.memoizedState = l, it = !0), s = s.queue, Sa(ld.bind(null, i, s, e), [e]), s.getSnapshot !== t || u || Be !== null && Be.memoizedState.tag & 1) {
      if (i.flags |= 2048, ni(9, ad.bind(null, i, s, l, t), void 0, null), $e === null) throw Error(o(349));
      (Rn & 30) !== 0 || sd(i, t, l);
    }
    return l;
  }
  function sd(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = Ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ae.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function ad(e, t, i, s) {
    t.value = i, t.getSnapshot = s, ud(t) && cd(e);
  }
  function ld(e, t, i) {
    return i(function() {
      ud(t) && cd(e);
    });
  }
  function ud(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !bt(e, i);
    } catch {
      return !0;
    }
  }
  function cd(e) {
    var t = Kt(e, 1);
    t !== null && Mt(t, e, 1, -1);
  }
  function dd(e) {
    var t = jt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ti, lastRenderedState: e }, t.queue = e, e = e.dispatch = Jg.bind(null, Ae, e), [t.memoizedState, e];
  }
  function ni(e, t, i, s) {
    return e = { tag: e, create: t, destroy: i, deps: s, next: null }, t = Ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ae.updateQueue = t, t.lastEffect = e.next = e) : (i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (s = i.next, i.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function fd() {
    return vt().memoizedState;
  }
  function fo(e, t, i, s) {
    var l = jt();
    Ae.flags |= e, l.memoizedState = ni(1 | t, i, void 0, s === void 0 ? null : s);
  }
  function po(e, t, i, s) {
    var l = vt();
    s = s === void 0 ? null : s;
    var u = void 0;
    if (Ie !== null) {
      var p = Ie.memoizedState;
      if (u = p.destroy, s !== null && ya(s, p.deps)) {
        l.memoizedState = ni(t, i, u, s);
        return;
      }
    }
    Ae.flags |= e, l.memoizedState = ni(1 | t, i, u, s);
  }
  function pd(e, t) {
    return fo(8390656, 8, e, t);
  }
  function Sa(e, t) {
    return po(2048, 8, e, t);
  }
  function hd(e, t) {
    return po(4, 2, e, t);
  }
  function md(e, t) {
    return po(4, 4, e, t);
  }
  function gd(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function yd(e, t, i) {
    return i = i != null ? i.concat([e]) : null, po(4, 4, gd.bind(null, t, e), i);
  }
  function _a() {
  }
  function vd(e, t) {
    var i = vt();
    t = t === void 0 ? null : t;
    var s = i.memoizedState;
    return s !== null && t !== null && ya(t, s[1]) ? s[0] : (i.memoizedState = [e, t], e);
  }
  function wd(e, t) {
    var i = vt();
    t = t === void 0 ? null : t;
    var s = i.memoizedState;
    return s !== null && t !== null && ya(t, s[1]) ? s[0] : (e = e(), i.memoizedState = [e, t], e);
  }
  function xd(e, t, i) {
    return (Rn & 21) === 0 ? (e.baseState && (e.baseState = !1, it = !0), e.memoizedState = i) : (bt(i, t) || (i = Xu(), Ae.lanes |= i, Dn |= i, e.baseState = !0), t);
  }
  function Zg(e, t) {
    var i = we;
    we = i !== 0 && 4 > i ? i : 4, e(!0);
    var s = ga.transition;
    ga.transition = {};
    try {
      e(!1), t();
    } finally {
      we = i, ga.transition = s;
    }
  }
  function kd() {
    return vt().memoizedState;
  }
  function qg(e, t, i) {
    var s = hn(e);
    if (i = { lane: s, action: i, hasEagerState: !1, eagerState: null, next: null }, Sd(e)) _d(t, i);
    else if (i = Jc(e, t, i, s), i !== null) {
      var l = Je();
      Mt(i, e, s, l), bd(i, t, s);
    }
  }
  function Jg(e, t, i) {
    var s = hn(e), l = { lane: s, action: i, hasEagerState: !1, eagerState: null, next: null };
    if (Sd(e)) _d(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var p = t.lastRenderedState, w = u(p, i);
        if (l.hasEagerState = !0, l.eagerState = w, bt(w, p)) {
          var k = t.interleaved;
          k === null ? (l.next = l, ca(t)) : (l.next = k.next, k.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      i = Jc(e, t, l, s), i !== null && (l = Je(), Mt(i, e, s, l), bd(i, t, s));
    }
  }
  function Sd(e) {
    var t = e.alternate;
    return e === Ae || t !== null && t === Ae;
  }
  function _d(e, t) {
    Jr = co = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function bd(e, t, i) {
    if ((i & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, i |= s, t.lanes = i, Ts(e, i);
    }
  }
  var ho = { readContext: yt, useCallback: Qe, useContext: Qe, useEffect: Qe, useImperativeHandle: Qe, useInsertionEffect: Qe, useLayoutEffect: Qe, useMemo: Qe, useReducer: Qe, useRef: Qe, useState: Qe, useDebugValue: Qe, useDeferredValue: Qe, useTransition: Qe, useMutableSource: Qe, useSyncExternalStore: Qe, useId: Qe, unstable_isNewReconciler: !1 }, ey = { readContext: yt, useCallback: function(e, t) {
    return jt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: yt, useEffect: pd, useImperativeHandle: function(e, t, i) {
    return i = i != null ? i.concat([e]) : null, fo(
      4194308,
      4,
      gd.bind(null, t, e),
      i
    );
  }, useLayoutEffect: function(e, t) {
    return fo(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return fo(4, 2, e, t);
  }, useMemo: function(e, t) {
    var i = jt();
    return t = t === void 0 ? null : t, e = e(), i.memoizedState = [e, t], e;
  }, useReducer: function(e, t, i) {
    var s = jt();
    return t = i !== void 0 ? i(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = qg.bind(null, Ae, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = jt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: dd, useDebugValue: _a, useDeferredValue: function(e) {
    return jt().memoizedState = e;
  }, useTransition: function() {
    var e = dd(!1), t = e[0];
    return e = Zg.bind(null, e[1]), jt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, i) {
    var s = Ae, l = jt();
    if (Ee) {
      if (i === void 0) throw Error(o(407));
      i = i();
    } else {
      if (i = t(), $e === null) throw Error(o(349));
      (Rn & 30) !== 0 || sd(s, t, i);
    }
    l.memoizedState = i;
    var u = { value: i, getSnapshot: t };
    return l.queue = u, pd(ld.bind(
      null,
      s,
      u,
      e
    ), [e]), s.flags |= 2048, ni(9, ad.bind(null, s, u, i, t), void 0, null), i;
  }, useId: function() {
    var e = jt(), t = $e.identifierPrefix;
    if (Ee) {
      var i = Ht, s = Wt;
      i = (s & ~(1 << 32 - _t(s) - 1)).toString(32) + i, t = ":" + t + "R" + i, i = ei++, 0 < i && (t += "H" + i.toString(32)), t += ":";
    } else i = Xg++, t = ":" + t + "r" + i.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, ty = {
    readContext: yt,
    useCallback: vd,
    useContext: yt,
    useEffect: Sa,
    useImperativeHandle: yd,
    useInsertionEffect: hd,
    useLayoutEffect: md,
    useMemo: wd,
    useReducer: xa,
    useRef: fd,
    useState: function() {
      return xa(ti);
    },
    useDebugValue: _a,
    useDeferredValue: function(e) {
      var t = vt();
      return xd(t, Ie.memoizedState, e);
    },
    useTransition: function() {
      var e = xa(ti)[0], t = vt().memoizedState;
      return [e, t];
    },
    useMutableSource: id,
    useSyncExternalStore: od,
    useId: kd,
    unstable_isNewReconciler: !1
  }, ny = { readContext: yt, useCallback: vd, useContext: yt, useEffect: Sa, useImperativeHandle: yd, useInsertionEffect: hd, useLayoutEffect: md, useMemo: wd, useReducer: ka, useRef: fd, useState: function() {
    return ka(ti);
  }, useDebugValue: _a, useDeferredValue: function(e) {
    var t = vt();
    return Ie === null ? t.memoizedState = e : xd(t, Ie.memoizedState, e);
  }, useTransition: function() {
    var e = ka(ti)[0], t = vt().memoizedState;
    return [e, t];
  }, useMutableSource: id, useSyncExternalStore: od, useId: kd, unstable_isNewReconciler: !1 };
  function Ct(e, t) {
    if (e && e.defaultProps) {
      t = W({}, t), e = e.defaultProps;
      for (var i in e) t[i] === void 0 && (t[i] = e[i]);
      return t;
    }
    return t;
  }
  function ba(e, t, i, s) {
    t = e.memoizedState, i = i(s, t), i = i == null ? t : W({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var mo = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, i) {
    e = e._reactInternals;
    var s = Je(), l = hn(e), u = Gt(s, l);
    u.payload = t, i != null && (u.callback = i), t = cn(e, u, l), t !== null && (Mt(t, e, l, s), so(t, e, l));
  }, enqueueReplaceState: function(e, t, i) {
    e = e._reactInternals;
    var s = Je(), l = hn(e), u = Gt(s, l);
    u.tag = 1, u.payload = t, i != null && (u.callback = i), t = cn(e, u, l), t !== null && (Mt(t, e, l, s), so(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var i = Je(), s = hn(e), l = Gt(i, s);
    l.tag = 2, t != null && (l.callback = t), t = cn(e, l, s), t !== null && (Mt(t, e, s, i), so(t, e, s));
  } };
  function Td(e, t, i, s, l, u, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, u, p) : t.prototype && t.prototype.isPureReactComponent ? !$r(i, s) || !$r(l, u) : !0;
  }
  function Cd(e, t, i) {
    var s = !1, l = an, u = t.contextType;
    return typeof u == "object" && u !== null ? u = yt(u) : (l = rt(t) ? Cn : Ye.current, s = t.contextTypes, u = (s = s != null) ? nr(e, l) : an), t = new t(i, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = mo, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function Pd(e, t, i, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, s), t.state !== e && mo.enqueueReplaceState(t, t.state, null);
  }
  function Ta(e, t, i, s) {
    var l = e.stateNode;
    l.props = i, l.state = e.memoizedState, l.refs = {}, da(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = yt(u) : (u = rt(t) ? Cn : Ye.current, l.context = nr(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (ba(e, t, u, i), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && mo.enqueueReplaceState(l, l.state, null), ao(e, i, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function cr(e, t) {
    try {
      var i = "", s = t;
      do
        i += me(s), s = s.return;
      while (s);
      var l = i;
    } catch (u) {
      l = `
Error generating stack: ` + u.message + `
` + u.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ca(e, t, i) {
    return { value: e, source: null, stack: i ?? null, digest: t ?? null };
  }
  function Pa(e, t) {
    try {
      console.error(t.value);
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  var ry = typeof WeakMap == "function" ? WeakMap : Map;
  function Ed(e, t, i) {
    i = Gt(-1, i), i.tag = 3, i.payload = { element: null };
    var s = t.value;
    return i.callback = function() {
      So || (So = !0, $a = s), Pa(e, t);
    }, i;
  }
  function Md(e, t, i) {
    i = Gt(-1, i), i.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      i.payload = function() {
        return s(l);
      }, i.callback = function() {
        Pa(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (i.callback = function() {
      Pa(e, t), typeof s != "function" && (fn === null ? fn = /* @__PURE__ */ new Set([this]) : fn.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), i;
  }
  function Ad(e, t, i) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new ry();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(i) || (l.add(i), e = yy.bind(null, e, t, i), t.then(e, e));
  }
  function Rd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Dd(e, t, i, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, i.flags |= 131072, i.flags &= -52805, i.tag === 1 && (i.alternate === null ? i.tag = 17 : (t = Gt(-1, 1), t.tag = 2, cn(i, t, 1))), i.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var iy = U.ReactCurrentOwner, it = !1;
  function qe(e, t, i, s) {
    t.child = e === null ? qc(t, null, i, s) : sr(t, e.child, i, s);
  }
  function Vd(e, t, i, s, l) {
    i = i.render;
    var u = t.ref;
    return lr(t, l), s = va(e, t, i, s, u, l), i = wa(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Yt(e, t, l)) : (Ee && i && ta(t), t.flags |= 1, qe(e, t, s, l), t.child);
  }
  function Ld(e, t, i, s, l) {
    if (e === null) {
      var u = i.type;
      return typeof u == "function" && !Qa(u) && u.defaultProps === void 0 && i.compare === null && i.defaultProps === void 0 ? (t.tag = 15, t.type = u, Nd(e, t, u, s, l)) : (e = Eo(i.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var p = u.memoizedProps;
      if (i = i.compare, i = i !== null ? i : $r, i(p, s) && e.ref === t.ref) return Yt(e, t, l);
    }
    return t.flags |= 1, e = gn(u, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Nd(e, t, i, s, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if ($r(u, s) && e.ref === t.ref) if (it = !1, t.pendingProps = s = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (it = !0);
      else return t.lanes = e.lanes, Yt(e, t, l);
    }
    return Ea(e, t, i, s, l);
  }
  function jd(e, t, i) {
    var s = t.pendingProps, l = s.children, u = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(fr, pt), pt |= i;
    else {
      if ((i & 1073741824) === 0) return e = u !== null ? u.baseLanes | i : i, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(fr, pt), pt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = u !== null ? u.baseLanes : i, _e(fr, pt), pt |= s;
    }
    else u !== null ? (s = u.baseLanes | i, t.memoizedState = null) : s = i, _e(fr, pt), pt |= s;
    return qe(e, t, l, i), t.child;
  }
  function zd(e, t) {
    var i = t.ref;
    (e === null && i !== null || e !== null && e.ref !== i) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ea(e, t, i, s, l) {
    var u = rt(i) ? Cn : Ye.current;
    return u = nr(t, u), lr(t, l), i = va(e, t, i, s, u, l), s = wa(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Yt(e, t, l)) : (Ee && s && ta(t), t.flags |= 1, qe(e, t, i, l), t.child);
  }
  function Id(e, t, i, s, l) {
    if (rt(i)) {
      var u = !0;
      qi(t);
    } else u = !1;
    if (lr(t, l), t.stateNode === null) yo(e, t), Cd(t, i, s), Ta(t, i, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, w = t.memoizedProps;
      p.props = w;
      var k = p.context, C = i.contextType;
      typeof C == "object" && C !== null ? C = yt(C) : (C = rt(i) ? Cn : Ye.current, C = nr(t, C));
      var L = i.getDerivedStateFromProps, N = typeof L == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      N || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (w !== s || k !== C) && Pd(t, p, s, C), un = !1;
      var V = t.memoizedState;
      p.state = V, ao(t, s, p, l), k = t.memoizedState, w !== s || V !== k || nt.current || un ? (typeof L == "function" && (ba(t, i, L, s), k = t.memoizedState), (w = un || Td(t, i, w, s, V, k, C)) ? (N || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = k), p.props = s, p.state = k, p.context = C, s = w) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, ed(e, t), w = t.memoizedProps, C = t.type === t.elementType ? w : Ct(t.type, w), p.props = C, N = t.pendingProps, V = p.context, k = i.contextType, typeof k == "object" && k !== null ? k = yt(k) : (k = rt(i) ? Cn : Ye.current, k = nr(t, k));
      var H = i.getDerivedStateFromProps;
      (L = typeof H == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (w !== N || V !== k) && Pd(t, p, s, k), un = !1, V = t.memoizedState, p.state = V, ao(t, s, p, l);
      var Y = t.memoizedState;
      w !== N || V !== Y || nt.current || un ? (typeof H == "function" && (ba(t, i, H, s), Y = t.memoizedState), (C = un || Td(t, i, C, s, V, Y, k) || !1) ? (L || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Y, k), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Y, k)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Y), p.props = s, p.state = Y, p.context = k, s = C) : (typeof p.componentDidUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Ma(e, t, i, s, u, l);
  }
  function Ma(e, t, i, s, l, u) {
    zd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && Uc(t, i, !1), Yt(e, t, u);
    s = t.stateNode, iy.current = t;
    var w = p && typeof i.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = sr(t, e.child, null, u), t.child = sr(t, null, w, u)) : qe(e, t, w, u), t.memoizedState = s.state, l && Uc(t, i, !0), t.child;
  }
  function Od(e) {
    var t = e.stateNode;
    t.pendingContext ? Bc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Bc(e, t.context, !1), fa(e, t.containerInfo);
  }
  function Fd(e, t, i, s, l) {
    return or(), oa(l), t.flags |= 256, qe(e, t, i, s), t.child;
  }
  var Aa = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ra(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Bd(e, t, i) {
    var s = t.pendingProps, l = Me.current, u = !1, p = (t.flags & 128) !== 0, w;
    if ((w = p) || (w = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), w ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), _e(Me, l & 1), e === null)
      return ia(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, u ? (s = t.mode, u = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = p) : u = Mo(p, s, 0, null), e = jn(e, s, i, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = Ra(i), t.memoizedState = Aa, e) : Da(t, p));
    if (l = e.memoizedState, l !== null && (w = l.dehydrated, w !== null)) return oy(e, t, p, s, w, l, i);
    if (u) {
      u = s.fallback, p = t.mode, l = e.child, w = l.sibling;
      var k = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = k, t.deletions = null) : (s = gn(l, k), s.subtreeFlags = l.subtreeFlags & 14680064), w !== null ? u = gn(w, u) : (u = jn(u, p, i, null), u.flags |= 2), u.return = t, s.return = t, s.sibling = u, t.child = s, s = u, u = t.child, p = e.child.memoizedState, p = p === null ? Ra(i) : { baseLanes: p.baseLanes | i, cachePool: null, transitions: p.transitions }, u.memoizedState = p, u.childLanes = e.childLanes & ~i, t.memoizedState = Aa, s;
    }
    return u = e.child, e = u.sibling, s = gn(u, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = i), s.return = t, s.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Da(e, t) {
    return t = Mo({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function go(e, t, i, s) {
    return s !== null && oa(s), sr(t, e.child, null, i), e = Da(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function oy(e, t, i, s, l, u, p) {
    if (i)
      return t.flags & 256 ? (t.flags &= -257, s = Ca(Error(o(422))), go(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = s.fallback, l = t.mode, s = Mo({ mode: "visible", children: s.children }, l, 0, null), u = jn(u, l, p, null), u.flags |= 2, s.return = t, u.return = t, s.sibling = u, t.child = s, (t.mode & 1) !== 0 && sr(t, e.child, null, p), t.child.memoizedState = Ra(p), t.memoizedState = Aa, u);
    if ((t.mode & 1) === 0) return go(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var w = s.dgst;
      return s = w, u = Error(o(419)), s = Ca(u, s, void 0), go(e, t, p, s);
    }
    if (w = (p & e.childLanes) !== 0, it || w) {
      if (s = $e, s !== null) {
        switch (p & -p) {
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
        l = (l & (s.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Kt(e, l), Mt(s, e, l, -1));
      }
      return Ya(), s = Ca(Error(o(421))), go(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = vy.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, ft = on(l.nextSibling), dt = t, Ee = !0, Tt = null, e !== null && (mt[gt++] = Wt, mt[gt++] = Ht, mt[gt++] = Pn, Wt = e.id, Ht = e.overflow, Pn = t), t = Da(t, s.children), t.flags |= 4096, t);
  }
  function $d(e, t, i) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), ua(e.return, t, i);
  }
  function Va(e, t, i, s, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: i, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = s, u.tail = i, u.tailMode = l);
  }
  function Ud(e, t, i) {
    var s = t.pendingProps, l = s.revealOrder, u = s.tail;
    if (qe(e, t, s.children, i), s = Me.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && $d(e, i, t);
        else if (e.tag === 19) $d(e, i, t);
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
        i = l, i === null ? (l = t.child, t.child = null) : (l = i.sibling, i.sibling = null), Va(t, !1, l, i, u);
        break;
      case "backwards":
        for (i = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && lo(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = i, i = l, l = e;
        }
        Va(t, !0, i, null, u);
        break;
      case "together":
        Va(t, !1, null, null, void 0);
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
  function sy(e, t, i) {
    switch (t.tag) {
      case 3:
        Od(t), or();
        break;
      case 5:
        rd(t);
        break;
      case 1:
        rt(t.type) && qi(t);
        break;
      case 4:
        fa(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        _e(io, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (_e(Me, Me.current & 1), t.flags |= 128, null) : (i & t.child.childLanes) !== 0 ? Bd(e, t, i) : (_e(Me, Me.current & 1), e = Yt(e, t, i), e !== null ? e.sibling : null);
        _e(Me, Me.current & 1);
        break;
      case 19:
        if (s = (i & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return Ud(e, t, i);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), _e(Me, Me.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, jd(e, t, i);
    }
    return Yt(e, t, i);
  }
  var Wd, La, Hd, Kd;
  Wd = function(e, t) {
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
  }, La = function() {
  }, Hd = function(e, t, i, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, An(Nt.current);
      var u = null;
      switch (i) {
        case "input":
          l = us(e, l), s = us(e, s), u = [];
          break;
        case "select":
          l = W({}, l, { value: void 0 }), s = W({}, s, { value: void 0 }), u = [];
          break;
        case "textarea":
          l = fs(e, l), s = fs(e, s), u = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Qi);
      }
      hs(i, s);
      var p;
      i = null;
      for (C in l) if (!s.hasOwnProperty(C) && l.hasOwnProperty(C) && l[C] != null) if (C === "style") {
        var w = l[C];
        for (p in w) w.hasOwnProperty(p) && (i || (i = {}), i[p] = "");
      } else C !== "dangerouslySetInnerHTML" && C !== "children" && C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && C !== "autoFocus" && (c.hasOwnProperty(C) ? u || (u = []) : (u = u || []).push(C, null));
      for (C in s) {
        var k = s[C];
        if (w = l != null ? l[C] : void 0, s.hasOwnProperty(C) && k !== w && (k != null || w != null)) if (C === "style") if (w) {
          for (p in w) !w.hasOwnProperty(p) || k && k.hasOwnProperty(p) || (i || (i = {}), i[p] = "");
          for (p in k) k.hasOwnProperty(p) && w[p] !== k[p] && (i || (i = {}), i[p] = k[p]);
        } else i || (u || (u = []), u.push(
          C,
          i
        )), i = k;
        else C === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, w = w ? w.__html : void 0, k != null && w !== k && (u = u || []).push(C, k)) : C === "children" ? typeof k != "string" && typeof k != "number" || (u = u || []).push(C, "" + k) : C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && (c.hasOwnProperty(C) ? (k != null && C === "onScroll" && Te("scroll", e), u || w === k || (u = [])) : (u = u || []).push(C, k));
      }
      i && (u = u || []).push("style", i);
      var C = u;
      (t.updateQueue = C) && (t.flags |= 4);
    }
  }, Kd = function(e, t, i, s) {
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
  function ay(e, t, i) {
    var s = t.pendingProps;
    switch (na(t), t.tag) {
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
        return s = t.stateNode, ur(), Ce(nt), Ce(Ye), ma(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (no(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Tt !== null && (Ha(Tt), Tt = null))), La(e, t), Xe(t), null;
      case 5:
        pa(t);
        var l = An(qr.current);
        if (i = t.type, e !== null && t.stateNode != null) Hd(e, t, i, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Xe(t), null;
          }
          if (e = An(Nt.current), no(t)) {
            s = t.stateNode, i = t.type;
            var u = t.memoizedProps;
            switch (s[Lt] = t, s[Gr] = u, e = (t.mode & 1) !== 0, i) {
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
                for (l = 0; l < Wr.length; l++) Te(Wr[l], s);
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
                Cu(s, u), Te("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!u.multiple }, Te("invalid", s);
                break;
              case "textarea":
                Mu(s, u), Te("invalid", s);
            }
            hs(i, u), l = null;
            for (var p in u) if (u.hasOwnProperty(p)) {
              var w = u[p];
              p === "children" ? typeof w == "string" ? s.textContent !== w && (u.suppressHydrationWarning !== !0 && Yi(s.textContent, w, e), l = ["children", w]) : typeof w == "number" && s.textContent !== "" + w && (u.suppressHydrationWarning !== !0 && Yi(
                s.textContent,
                w,
                e
              ), l = ["children", "" + w]) : c.hasOwnProperty(p) && w != null && p === "onScroll" && Te("scroll", s);
            }
            switch (i) {
              case "input":
                Ti(s), Eu(s, u, !0);
                break;
              case "textarea":
                Ti(s), Ru(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (s.onclick = Qi);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Du(i)), e === "http://www.w3.org/1999/xhtml" ? i === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(i, { is: s.is }) : (e = p.createElement(i), i === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, i), e[Lt] = t, e[Gr] = s, Wd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = ms(i, s), i) {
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
                  for (l = 0; l < Wr.length; l++) Te(Wr[l], e);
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
                  Cu(e, s), l = us(e, s), Te("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = W({}, s, { value: void 0 }), Te("invalid", e);
                  break;
                case "textarea":
                  Mu(e, s), l = fs(e, s), Te("invalid", e);
                  break;
                default:
                  l = s;
              }
              hs(i, l), w = l;
              for (u in w) if (w.hasOwnProperty(u)) {
                var k = w[u];
                u === "style" ? Nu(e, k) : u === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && Vu(e, k)) : u === "children" ? typeof k == "string" ? (i !== "textarea" || k !== "") && Tr(e, k) : typeof k == "number" && Tr(e, "" + k) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (c.hasOwnProperty(u) ? k != null && u === "onScroll" && Te("scroll", e) : k != null && O(e, u, k, p));
              }
              switch (i) {
                case "input":
                  Ti(e), Eu(e, s, !1);
                  break;
                case "textarea":
                  Ti(e), Ru(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + ve(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, u = s.value, u != null ? Wn(e, !!s.multiple, u, !1) : s.defaultValue != null && Wn(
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
        if (e && t.stateNode != null) Kd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (i = An(qr.current), An(Nt.current), no(t)) {
            if (s = t.stateNode, i = t.memoizedProps, s[Lt] = t, (u = s.nodeValue !== i) && (e = dt, e !== null)) switch (e.tag) {
              case 3:
                Yi(s.nodeValue, i, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Yi(s.nodeValue, i, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else s = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(s), s[Lt] = t, t.stateNode = s;
        }
        return Xe(t), null;
      case 13:
        if (Ce(Me), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ee && ft !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Qc(), or(), t.flags |= 98560, u = !1;
          else if (u = no(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[Lt] = t;
            } else or(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), u = !1;
          } else Tt !== null && (Ha(Tt), Tt = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = i, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Me.current & 1) !== 0 ? Oe === 0 && (Oe = 3) : Ya())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return ur(), La(e, t), e === null && Hr(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return la(t.type._context), Xe(t), null;
      case 17:
        return rt(t.type) && Zi(), Xe(t), null;
      case 19:
        if (Ce(Me), u = t.memoizedState, u === null) return Xe(t), null;
        if (s = (t.flags & 128) !== 0, p = u.rendering, p === null) if (s) ri(u, !1);
        else {
          if (Oe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = lo(e), p !== null) {
              for (t.flags |= 128, ri(u, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = i, i = t.child; i !== null; ) u = i, e = s, u.flags &= 14680066, p = u.alternate, p === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = p.childLanes, u.lanes = p.lanes, u.child = p.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = p.memoizedProps, u.memoizedState = p.memoizedState, u.updateQueue = p.updateQueue, u.type = p.type, e = p.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), i = i.sibling;
              return _e(Me, Me.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && Le() > pr && (t.flags |= 128, s = !0, ri(u, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = lo(p), e !== null) {
            if (t.flags |= 128, s = !0, i = e.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), ri(u, !0), u.tail === null && u.tailMode === "hidden" && !p.alternate && !Ee) return Xe(t), null;
          } else 2 * Le() - u.renderingStartTime > pr && i !== 1073741824 && (t.flags |= 128, s = !0, ri(u, !1), t.lanes = 4194304);
          u.isBackwards ? (p.sibling = t.child, t.child = p) : (i = u.last, i !== null ? i.sibling = p : t.child = p, u.last = p);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = Le(), t.sibling = null, i = Me.current, _e(Me, s ? i & 1 | 2 : i & 1), t) : (Xe(t), null);
      case 22:
      case 23:
        return Ga(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (pt & 1073741824) !== 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function ly(e, t) {
    switch (na(t), t.tag) {
      case 1:
        return rt(t.type) && Zi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ur(), Ce(nt), Ce(Ye), ma(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return pa(t), null;
      case 13:
        if (Ce(Me), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          or();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ce(Me), null;
      case 4:
        return ur(), null;
      case 10:
        return la(t.type._context), null;
      case 22:
      case 23:
        return Ga(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var vo = !1, Ze = !1, uy = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function dr(e, t) {
    var i = e.ref;
    if (i !== null) if (typeof i == "function") try {
      i(null);
    } catch (s) {
      Ve(e, t, s);
    }
    else i.current = null;
  }
  function Na(e, t, i) {
    try {
      i();
    } catch (s) {
      Ve(e, t, s);
    }
  }
  var Gd = !1;
  function cy(e, t) {
    if (Gs = zi, e = Tc(), Os(e)) {
      if ("selectionStart" in e) var i = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        i = (i = e.ownerDocument) && i.defaultView || window;
        var s = i.getSelection && i.getSelection();
        if (s && s.rangeCount !== 0) {
          i = s.anchorNode;
          var l = s.anchorOffset, u = s.focusNode;
          s = s.focusOffset;
          try {
            i.nodeType, u.nodeType;
          } catch {
            i = null;
            break e;
          }
          var p = 0, w = -1, k = -1, C = 0, L = 0, N = e, V = null;
          t: for (; ; ) {
            for (var H; N !== i || l !== 0 && N.nodeType !== 3 || (w = p + l), N !== u || s !== 0 && N.nodeType !== 3 || (k = p + s), N.nodeType === 3 && (p += N.nodeValue.length), (H = N.firstChild) !== null; )
              V = N, N = H;
            for (; ; ) {
              if (N === e) break t;
              if (V === i && ++C === l && (w = p), V === u && ++L === s && (k = p), (H = N.nextSibling) !== null) break;
              N = V, V = N.parentNode;
            }
            N = H;
          }
          i = w === -1 || k === -1 ? null : { start: w, end: k };
        } else i = null;
      }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Ys = { focusedElem: e, selectionRange: i }, zi = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
    else for (; K !== null; ) {
      t = K;
      try {
        var Y = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Y !== null) {
              var Z = Y.memoizedProps, Ne = Y.memoizedState, b = t.stateNode, S = b.getSnapshotBeforeUpdate(t.elementType === t.type ? Z : Ct(t.type, Z), Ne);
              b.__reactInternalSnapshotBeforeUpdate = S;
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
      } catch (I) {
        Ve(t, t.return, I);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return Y = Gd, Gd = !1, Y;
  }
  function ii(e, t, i) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          l.destroy = void 0, u !== void 0 && Na(t, i, u);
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
  function ja(e) {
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
  function Yd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Yd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Gr], delete t[qs], delete t[Kg], delete t[Gg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Qd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Xd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Qd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function za(e, t, i) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? i.nodeType === 8 ? i.parentNode.insertBefore(e, t) : i.insertBefore(e, t) : (i.nodeType === 8 ? (t = i.parentNode, t.insertBefore(e, i)) : (t = i, t.appendChild(e)), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Qi));
    else if (s !== 4 && (e = e.child, e !== null)) for (za(e, t, i), e = e.sibling; e !== null; ) za(e, t, i), e = e.sibling;
  }
  function Ia(e, t, i) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? i.insertBefore(e, t) : i.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (Ia(e, t, i), e = e.sibling; e !== null; ) Ia(e, t, i), e = e.sibling;
  }
  var We = null, Pt = !1;
  function dn(e, t, i) {
    for (i = i.child; i !== null; ) Zd(e, t, i), i = i.sibling;
  }
  function Zd(e, t, i) {
    if (Vt && typeof Vt.onCommitFiberUnmount == "function") try {
      Vt.onCommitFiberUnmount(Ri, i);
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
        We !== null && (Pt ? (e = We, i = i.stateNode, e.nodeType === 8 ? Zs(e.parentNode, i) : e.nodeType === 1 && Zs(e, i), jr(e)) : Zs(We, i.stateNode));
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
            var u = l, p = u.destroy;
            u = u.tag, p !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && Na(i, t, p), l = l.next;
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
  function qd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var i = e.stateNode;
      i === null && (i = e.stateNode = new uy()), t.forEach(function(s) {
        var l = wy.bind(null, e, s);
        i.has(s) || (i.add(s), s.then(l, l));
      });
    }
  }
  function Et(e, t) {
    var i = t.deletions;
    if (i !== null) for (var s = 0; s < i.length; s++) {
      var l = i[s];
      try {
        var u = e, p = t, w = p;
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
        Zd(u, p, l), We = null, Pt = !1;
        var k = l.alternate;
        k !== null && (k.return = null), l.return = null;
      } catch (C) {
        Ve(l, t, C);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Jd(t, e), t = t.sibling;
  }
  function Jd(e, t) {
    var i = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Et(t, e), zt(e), s & 4) {
          try {
            ii(3, e, e.return), wo(3, e);
          } catch (Z) {
            Ve(e, e.return, Z);
          }
          try {
            ii(5, e, e.return);
          } catch (Z) {
            Ve(e, e.return, Z);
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
            Tr(l, "");
          } catch (Z) {
            Ve(e, e.return, Z);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var u = e.memoizedProps, p = i !== null ? i.memoizedProps : u, w = e.type, k = e.updateQueue;
          if (e.updateQueue = null, k !== null) try {
            w === "input" && u.type === "radio" && u.name != null && Pu(l, u), ms(w, p);
            var C = ms(w, u);
            for (p = 0; p < k.length; p += 2) {
              var L = k[p], N = k[p + 1];
              L === "style" ? Nu(l, N) : L === "dangerouslySetInnerHTML" ? Vu(l, N) : L === "children" ? Tr(l, N) : O(l, L, N, C);
            }
            switch (w) {
              case "input":
                cs(l, u);
                break;
              case "textarea":
                Au(l, u);
                break;
              case "select":
                var V = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!u.multiple;
                var H = u.value;
                H != null ? Wn(l, !!u.multiple, H, !1) : V !== !!u.multiple && (u.defaultValue != null ? Wn(
                  l,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : Wn(l, !!u.multiple, u.multiple ? [] : "", !1));
            }
            l[Gr] = u;
          } catch (Z) {
            Ve(e, e.return, Z);
          }
        }
        break;
      case 6:
        if (Et(t, e), zt(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, u = e.memoizedProps;
          try {
            l.nodeValue = u;
          } catch (Z) {
            Ve(e, e.return, Z);
          }
        }
        break;
      case 3:
        if (Et(t, e), zt(e), s & 4 && i !== null && i.memoizedState.isDehydrated) try {
          jr(t.containerInfo);
        } catch (Z) {
          Ve(e, e.return, Z);
        }
        break;
      case 4:
        Et(t, e), zt(e);
        break;
      case 13:
        Et(t, e), zt(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (Ba = Le())), s & 4 && qd(e);
        break;
      case 22:
        if (L = i !== null && i.memoizedState !== null, e.mode & 1 ? (Ze = (C = Ze) || L, Et(t, e), Ze = C) : Et(t, e), zt(e), s & 8192) {
          if (C = e.memoizedState !== null, (e.stateNode.isHidden = C) && !L && (e.mode & 1) !== 0) for (K = e, L = e.child; L !== null; ) {
            for (N = K = L; K !== null; ) {
              switch (V = K, H = V.child, V.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ii(4, V, V.return);
                  break;
                case 1:
                  dr(V, V.return);
                  var Y = V.stateNode;
                  if (typeof Y.componentWillUnmount == "function") {
                    s = V, i = V.return;
                    try {
                      t = s, Y.props = t.memoizedProps, Y.state = t.memoizedState, Y.componentWillUnmount();
                    } catch (Z) {
                      Ve(s, i, Z);
                    }
                  }
                  break;
                case 5:
                  dr(V, V.return);
                  break;
                case 22:
                  if (V.memoizedState !== null) {
                    nf(N);
                    continue;
                  }
              }
              H !== null ? (H.return = V, K = H) : nf(N);
            }
            L = L.sibling;
          }
          e: for (L = null, N = e; ; ) {
            if (N.tag === 5) {
              if (L === null) {
                L = N;
                try {
                  l = N.stateNode, C ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (w = N.stateNode, k = N.memoizedProps.style, p = k != null && k.hasOwnProperty("display") ? k.display : null, w.style.display = Lu("display", p));
                } catch (Z) {
                  Ve(e, e.return, Z);
                }
              }
            } else if (N.tag === 6) {
              if (L === null) try {
                N.stateNode.nodeValue = C ? "" : N.memoizedProps;
              } catch (Z) {
                Ve(e, e.return, Z);
              }
            } else if ((N.tag !== 22 && N.tag !== 23 || N.memoizedState === null || N === e) && N.child !== null) {
              N.child.return = N, N = N.child;
              continue;
            }
            if (N === e) break e;
            for (; N.sibling === null; ) {
              if (N.return === null || N.return === e) break e;
              L === N && (L = null), N = N.return;
            }
            L === N && (L = null), N.sibling.return = N.return, N = N.sibling;
          }
        }
        break;
      case 19:
        Et(t, e), zt(e), s & 4 && qd(e);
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
            if (Qd(i)) {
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
            s.flags & 32 && (Tr(l, ""), s.flags &= -33);
            var u = Xd(e);
            Ia(e, u, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, w = Xd(e);
            za(e, w, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (k) {
        Ve(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function dy(e, t, i) {
    K = e, ef(e);
  }
  function ef(e, t, i) {
    for (var s = (e.mode & 1) !== 0; K !== null; ) {
      var l = K, u = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || vo;
        if (!p) {
          var w = l.alternate, k = w !== null && w.memoizedState !== null || Ze;
          w = vo;
          var C = Ze;
          if (vo = p, (Ze = k) && !C) for (K = l; K !== null; ) p = K, k = p.child, p.tag === 22 && p.memoizedState !== null ? rf(l) : k !== null ? (k.return = p, K = k) : rf(l);
          for (; u !== null; ) K = u, ef(u), u = u.sibling;
          K = l, vo = w, Ze = C;
        }
        tf(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, K = u) : tf(e);
    }
  }
  function tf(e) {
    for (; K !== null; ) {
      var t = K;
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
                var l = t.elementType === t.type ? i.memoizedProps : Ct(t.type, i.memoizedProps);
                s.componentDidUpdate(l, i.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && nd(t, u, s);
              break;
            case 3:
              var p = t.updateQueue;
              if (p !== null) {
                if (i = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    i = t.child.stateNode;
                    break;
                  case 1:
                    i = t.child.stateNode;
                }
                nd(t, p, i);
              }
              break;
            case 5:
              var w = t.stateNode;
              if (i === null && t.flags & 4) {
                i = w;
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
                var C = t.alternate;
                if (C !== null) {
                  var L = C.memoizedState;
                  if (L !== null) {
                    var N = L.dehydrated;
                    N !== null && jr(N);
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
          Ze || t.flags & 512 && ja(t);
        } catch (V) {
          Ve(t, t.return, V);
        }
      }
      if (t === e) {
        K = null;
        break;
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, K = i;
        break;
      }
      K = t.return;
    }
  }
  function nf(e) {
    for (; K !== null; ) {
      var t = K;
      if (t === e) {
        K = null;
        break;
      }
      var i = t.sibling;
      if (i !== null) {
        i.return = t.return, K = i;
        break;
      }
      K = t.return;
    }
  }
  function rf(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var i = t.return;
            try {
              wo(4, t);
            } catch (k) {
              Ve(t, i, k);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (k) {
                Ve(t, l, k);
              }
            }
            var u = t.return;
            try {
              ja(t);
            } catch (k) {
              Ve(t, u, k);
            }
            break;
          case 5:
            var p = t.return;
            try {
              ja(t);
            } catch (k) {
              Ve(t, p, k);
            }
        }
      } catch (k) {
        Ve(t, t.return, k);
      }
      if (t === e) {
        K = null;
        break;
      }
      var w = t.sibling;
      if (w !== null) {
        w.return = t.return, K = w;
        break;
      }
      K = t.return;
    }
  }
  var fy = Math.ceil, xo = U.ReactCurrentDispatcher, Oa = U.ReactCurrentOwner, wt = U.ReactCurrentBatchConfig, pe = 0, $e = null, je = null, He = 0, pt = 0, fr = sn(0), Oe = 0, oi = null, Dn = 0, ko = 0, Fa = 0, si = null, ot = null, Ba = 0, pr = 1 / 0, Qt = null, So = !1, $a = null, fn = null, _o = !1, pn = null, bo = 0, ai = 0, Ua = null, To = -1, Co = 0;
  function Je() {
    return (pe & 6) !== 0 ? Le() : To !== -1 ? To : To = Le();
  }
  function hn(e) {
    return (e.mode & 1) === 0 ? 1 : (pe & 2) !== 0 && He !== 0 ? He & -He : Qg.transition !== null ? (Co === 0 && (Co = Xu()), Co) : (e = we, e !== 0 || (e = window.event, e = e === void 0 ? 16 : oc(e.type)), e);
  }
  function Mt(e, t, i, s) {
    if (50 < ai) throw ai = 0, Ua = null, Error(o(185));
    Rr(e, i, s), ((pe & 2) === 0 || e !== $e) && (e === $e && ((pe & 2) === 0 && (ko |= i), Oe === 4 && mn(e, He)), st(e, s), i === 1 && pe === 0 && (t.mode & 1) === 0 && (pr = Le() + 500, Ji && ln()));
  }
  function st(e, t) {
    var i = e.callbackNode;
    Qm(e, t);
    var s = Li(e, e === $e ? He : 0);
    if (s === 0) i !== null && Gu(i), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (i != null && Gu(i), t === 1) e.tag === 0 ? Yg(sf.bind(null, e)) : Wc(sf.bind(null, e)), Wg(function() {
        (pe & 6) === 0 && ln();
      }), i = null;
      else {
        switch (Zu(s)) {
          case 1:
            i = Ss;
            break;
          case 4:
            i = Yu;
            break;
          case 16:
            i = Ai;
            break;
          case 536870912:
            i = Qu;
            break;
          default:
            i = Ai;
        }
        i = hf(i, of.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = i;
    }
  }
  function of(e, t) {
    if (To = -1, Co = 0, (pe & 6) !== 0) throw Error(o(327));
    var i = e.callbackNode;
    if (hr() && e.callbackNode !== i) return null;
    var s = Li(e, e === $e ? He : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = Po(e, s);
    else {
      t = s;
      var l = pe;
      pe |= 2;
      var u = lf();
      ($e !== e || He !== t) && (Qt = null, pr = Le() + 500, Ln(e, t));
      do
        try {
          my();
          break;
        } catch (w) {
          af(e, w);
        }
      while (!0);
      aa(), xo.current = u, pe = l, je !== null ? t = 0 : ($e = null, He = 0, t = Oe);
    }
    if (t !== 0) {
      if (t === 2 && (l = _s(e), l !== 0 && (s = l, t = Wa(e, l))), t === 1) throw i = oi, Ln(e, 0), mn(e, s), st(e, Le()), i;
      if (t === 6) mn(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !py(l) && (t = Po(e, s), t === 2 && (u = _s(e), u !== 0 && (s = u, t = Wa(e, u))), t === 1)) throw i = oi, Ln(e, 0), mn(e, s), st(e, Le()), i;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Nn(e, ot, Qt);
            break;
          case 3:
            if (mn(e, s), (s & 130023424) === s && (t = Ba + 500 - Le(), 10 < t)) {
              if (Li(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Je(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Xs(Nn.bind(null, e, ot, Qt), t);
              break;
            }
            Nn(e, ot, Qt);
            break;
          case 4:
            if (mn(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - _t(s);
              u = 1 << p, p = t[p], p > l && (l = p), s &= ~u;
            }
            if (s = l, s = Le() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * fy(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = Xs(Nn.bind(null, e, ot, Qt), s);
              break;
            }
            Nn(e, ot, Qt);
            break;
          case 5:
            Nn(e, ot, Qt);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return st(e, Le()), e.callbackNode === i ? of.bind(null, e) : null;
  }
  function Wa(e, t) {
    var i = si;
    return e.current.memoizedState.isDehydrated && (Ln(e, t).flags |= 256), e = Po(e, t), e !== 2 && (t = ot, ot = i, t !== null && Ha(t)), e;
  }
  function Ha(e) {
    ot === null ? ot = e : ot.push.apply(ot, e);
  }
  function py(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var i = t.updateQueue;
        if (i !== null && (i = i.stores, i !== null)) for (var s = 0; s < i.length; s++) {
          var l = i[s], u = l.getSnapshot;
          l = l.value;
          try {
            if (!bt(u(), l)) return !1;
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
    for (t &= ~Fa, t &= ~ko, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var i = 31 - _t(t), s = 1 << i;
      e[i] = -1, t &= ~s;
    }
  }
  function sf(e) {
    if ((pe & 6) !== 0) throw Error(o(327));
    hr();
    var t = Li(e, 0);
    if ((t & 1) === 0) return st(e, Le()), null;
    var i = Po(e, t);
    if (e.tag !== 0 && i === 2) {
      var s = _s(e);
      s !== 0 && (t = s, i = Wa(e, s));
    }
    if (i === 1) throw i = oi, Ln(e, 0), mn(e, t), st(e, Le()), i;
    if (i === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Nn(e, ot, Qt), st(e, Le()), null;
  }
  function Ka(e, t) {
    var i = pe;
    pe |= 1;
    try {
      return e(t);
    } finally {
      pe = i, pe === 0 && (pr = Le() + 500, Ji && ln());
    }
  }
  function Vn(e) {
    pn !== null && pn.tag === 0 && (pe & 6) === 0 && hr();
    var t = pe;
    pe |= 1;
    var i = wt.transition, s = we;
    try {
      if (wt.transition = null, we = 1, e) return e();
    } finally {
      we = s, wt.transition = i, pe = t, (pe & 6) === 0 && ln();
    }
  }
  function Ga() {
    pt = fr.current, Ce(fr);
  }
  function Ln(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var i = e.timeoutHandle;
    if (i !== -1 && (e.timeoutHandle = -1, Ug(i)), je !== null) for (i = je.return; i !== null; ) {
      var s = i;
      switch (na(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Zi();
          break;
        case 3:
          ur(), Ce(nt), Ce(Ye), ma();
          break;
        case 5:
          pa(s);
          break;
        case 4:
          ur();
          break;
        case 13:
          Ce(Me);
          break;
        case 19:
          Ce(Me);
          break;
        case 10:
          la(s.type._context);
          break;
        case 22:
        case 23:
          Ga();
      }
      i = i.return;
    }
    if ($e = e, je = e = gn(e.current, null), He = pt = t, Oe = 0, oi = null, Fa = ko = Dn = 0, ot = si = null, Mn !== null) {
      for (t = 0; t < Mn.length; t++) if (i = Mn[t], s = i.interleaved, s !== null) {
        i.interleaved = null;
        var l = s.next, u = i.pending;
        if (u !== null) {
          var p = u.next;
          u.next = l, s.next = p;
        }
        i.pending = s;
      }
      Mn = null;
    }
    return e;
  }
  function af(e, t) {
    do {
      var i = je;
      try {
        if (aa(), uo.current = ho, co) {
          for (var s = Ae.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          co = !1;
        }
        if (Rn = 0, Be = Ie = Ae = null, Jr = !1, ei = 0, Oa.current = null, i === null || i.return === null) {
          Oe = 1, oi = t, je = null;
          break;
        }
        e: {
          var u = e, p = i.return, w = i, k = t;
          if (t = He, w.flags |= 32768, k !== null && typeof k == "object" && typeof k.then == "function") {
            var C = k, L = w, N = L.tag;
            if ((L.mode & 1) === 0 && (N === 0 || N === 11 || N === 15)) {
              var V = L.alternate;
              V ? (L.updateQueue = V.updateQueue, L.memoizedState = V.memoizedState, L.lanes = V.lanes) : (L.updateQueue = null, L.memoizedState = null);
            }
            var H = Rd(p);
            if (H !== null) {
              H.flags &= -257, Dd(H, p, w, u, t), H.mode & 1 && Ad(u, C, t), t = H, k = C;
              var Y = t.updateQueue;
              if (Y === null) {
                var Z = /* @__PURE__ */ new Set();
                Z.add(k), t.updateQueue = Z;
              } else Y.add(k);
              break e;
            } else {
              if ((t & 1) === 0) {
                Ad(u, C, t), Ya();
                break e;
              }
              k = Error(o(426));
            }
          } else if (Ee && w.mode & 1) {
            var Ne = Rd(p);
            if (Ne !== null) {
              (Ne.flags & 65536) === 0 && (Ne.flags |= 256), Dd(Ne, p, w, u, t), oa(cr(k, w));
              break e;
            }
          }
          u = k = cr(k, w), Oe !== 4 && (Oe = 2), si === null ? si = [u] : si.push(u), u = p;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var b = Ed(u, k, t);
                td(u, b);
                break e;
              case 1:
                w = k;
                var S = u.type, T = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof S.getDerivedStateFromError == "function" || T !== null && typeof T.componentDidCatch == "function" && (fn === null || !fn.has(T)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var I = Md(u, w, t);
                  td(u, I);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        cf(i);
      } catch (q) {
        t = q, je === i && i !== null && (je = i = i.return);
        continue;
      }
      break;
    } while (!0);
  }
  function lf() {
    var e = xo.current;
    return xo.current = ho, e === null ? ho : e;
  }
  function Ya() {
    (Oe === 0 || Oe === 3 || Oe === 2) && (Oe = 4), $e === null || (Dn & 268435455) === 0 && (ko & 268435455) === 0 || mn($e, He);
  }
  function Po(e, t) {
    var i = pe;
    pe |= 2;
    var s = lf();
    ($e !== e || He !== t) && (Qt = null, Ln(e, t));
    do
      try {
        hy();
        break;
      } catch (l) {
        af(e, l);
      }
    while (!0);
    if (aa(), pe = i, xo.current = s, je !== null) throw Error(o(261));
    return $e = null, He = 0, Oe;
  }
  function hy() {
    for (; je !== null; ) uf(je);
  }
  function my() {
    for (; je !== null && !Fm(); ) uf(je);
  }
  function uf(e) {
    var t = pf(e.alternate, e, pt);
    e.memoizedProps = e.pendingProps, t === null ? cf(e) : je = t, Oa.current = null;
  }
  function cf(e) {
    var t = e;
    do {
      var i = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (i = ay(i, t, pt), i !== null) {
          je = i;
          return;
        }
      } else {
        if (i = ly(i, t), i !== null) {
          i.flags &= 32767, je = i;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Oe = 6, je = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        je = t;
        return;
      }
      je = t = e;
    } while (t !== null);
    Oe === 0 && (Oe = 5);
  }
  function Nn(e, t, i) {
    var s = we, l = wt.transition;
    try {
      wt.transition = null, we = 1, gy(e, t, i, s);
    } finally {
      wt.transition = l, we = s;
    }
    return null;
  }
  function gy(e, t, i, s) {
    do
      hr();
    while (pn !== null);
    if ((pe & 6) !== 0) throw Error(o(327));
    i = e.finishedWork;
    var l = e.finishedLanes;
    if (i === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, i === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = i.lanes | i.childLanes;
    if (Xm(e, u), e === $e && (je = $e = null, He = 0), (i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0 || _o || (_o = !0, hf(Ai, function() {
      return hr(), null;
    })), u = (i.flags & 15990) !== 0, (i.subtreeFlags & 15990) !== 0 || u) {
      u = wt.transition, wt.transition = null;
      var p = we;
      we = 1;
      var w = pe;
      pe |= 4, Oa.current = null, cy(e, i), Jd(i, e), jg(Ys), zi = !!Gs, Ys = Gs = null, e.current = i, dy(i), Bm(), pe = w, we = p, wt.transition = u;
    } else e.current = i;
    if (_o && (_o = !1, pn = e, bo = l), u = e.pendingLanes, u === 0 && (fn = null), Wm(i.stateNode), st(e, Le()), t !== null) for (s = e.onRecoverableError, i = 0; i < t.length; i++) l = t[i], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (So) throw So = !1, e = $a, $a = null, e;
    return (bo & 1) !== 0 && e.tag !== 0 && hr(), u = e.pendingLanes, (u & 1) !== 0 ? e === Ua ? ai++ : (ai = 0, Ua = e) : ai = 0, ln(), null;
  }
  function hr() {
    if (pn !== null) {
      var e = Zu(bo), t = wt.transition, i = we;
      try {
        if (wt.transition = null, we = 16 > e ? 16 : e, pn === null) var s = !1;
        else {
          if (e = pn, pn = null, bo = 0, (pe & 6) !== 0) throw Error(o(331));
          var l = pe;
          for (pe |= 4, K = e.current; K !== null; ) {
            var u = K, p = u.child;
            if ((K.flags & 16) !== 0) {
              var w = u.deletions;
              if (w !== null) {
                for (var k = 0; k < w.length; k++) {
                  var C = w[k];
                  for (K = C; K !== null; ) {
                    var L = K;
                    switch (L.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ii(8, L, u);
                    }
                    var N = L.child;
                    if (N !== null) N.return = L, K = N;
                    else for (; K !== null; ) {
                      L = K;
                      var V = L.sibling, H = L.return;
                      if (Yd(L), L === C) {
                        K = null;
                        break;
                      }
                      if (V !== null) {
                        V.return = H, K = V;
                        break;
                      }
                      K = H;
                    }
                  }
                }
                var Y = u.alternate;
                if (Y !== null) {
                  var Z = Y.child;
                  if (Z !== null) {
                    Y.child = null;
                    do {
                      var Ne = Z.sibling;
                      Z.sibling = null, Z = Ne;
                    } while (Z !== null);
                  }
                }
                K = u;
              }
            }
            if ((u.subtreeFlags & 2064) !== 0 && p !== null) p.return = u, K = p;
            else e: for (; K !== null; ) {
              if (u = K, (u.flags & 2048) !== 0) switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  ii(9, u, u.return);
              }
              var b = u.sibling;
              if (b !== null) {
                b.return = u.return, K = b;
                break e;
              }
              K = u.return;
            }
          }
          var S = e.current;
          for (K = S; K !== null; ) {
            p = K;
            var T = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && T !== null) T.return = p, K = T;
            else e: for (p = S; K !== null; ) {
              if (w = K, (w.flags & 2048) !== 0) try {
                switch (w.tag) {
                  case 0:
                  case 11:
                  case 15:
                    wo(9, w);
                }
              } catch (q) {
                Ve(w, w.return, q);
              }
              if (w === p) {
                K = null;
                break e;
              }
              var I = w.sibling;
              if (I !== null) {
                I.return = w.return, K = I;
                break e;
              }
              K = w.return;
            }
          }
          if (pe = l, ln(), Vt && typeof Vt.onPostCommitFiberRoot == "function") try {
            Vt.onPostCommitFiberRoot(Ri, e);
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
  function df(e, t, i) {
    t = cr(i, t), t = Ed(e, t, 1), e = cn(e, t, 1), t = Je(), e !== null && (Rr(e, 1, t), st(e, t));
  }
  function Ve(e, t, i) {
    if (e.tag === 3) df(e, e, i);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        df(t, e, i);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (fn === null || !fn.has(s))) {
          e = cr(i, e), e = Md(t, e, 1), t = cn(t, e, 1), e = Je(), t !== null && (Rr(t, 1, e), st(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function yy(e, t, i) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Je(), e.pingedLanes |= e.suspendedLanes & i, $e === e && (He & i) === i && (Oe === 4 || Oe === 3 && (He & 130023424) === He && 500 > Le() - Ba ? Ln(e, 0) : Fa |= i), st(e, t);
  }
  function ff(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Vi, Vi <<= 1, (Vi & 130023424) === 0 && (Vi = 4194304)));
    var i = Je();
    e = Kt(e, t), e !== null && (Rr(e, t, i), st(e, i));
  }
  function vy(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), ff(e, i);
  }
  function wy(e, t) {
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
    s !== null && s.delete(t), ff(e, i);
  }
  var pf;
  pf = function(e, t, i) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || nt.current) it = !0;
    else {
      if ((e.lanes & i) === 0 && (t.flags & 128) === 0) return it = !1, sy(e, t, i);
      it = (e.flags & 131072) !== 0;
    }
    else it = !1, Ee && (t.flags & 1048576) !== 0 && Hc(t, to, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        yo(e, t), e = t.pendingProps;
        var l = nr(t, Ye.current);
        lr(t, i), l = va(null, t, s, e, l, i);
        var u = wa();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, rt(s) ? (u = !0, qi(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, da(t), l.updater = mo, t.stateNode = l, l._reactInternals = t, Ta(t, s, e, i), t = Ma(null, t, s, !0, u, i)) : (t.tag = 0, Ee && u && ta(t), qe(null, t, l, i), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (yo(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = ky(s), e = Ct(s, e), l) {
            case 0:
              t = Ea(null, t, s, e, i);
              break e;
            case 1:
              t = Id(null, t, s, e, i);
              break e;
            case 11:
              t = Vd(null, t, s, e, i);
              break e;
            case 14:
              t = Ld(null, t, s, Ct(s.type, e), i);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Ct(s, l), Ea(e, t, s, l, i);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Ct(s, l), Id(e, t, s, l, i);
      case 3:
        e: {
          if (Od(t), e === null) throw Error(o(387));
          s = t.pendingProps, u = t.memoizedState, l = u.element, ed(e, t), ao(t, s, null, i);
          var p = t.memoizedState;
          if (s = p.element, u.isDehydrated) if (u = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = cr(Error(o(423)), t), t = Fd(e, t, s, i, l);
            break e;
          } else if (s !== l) {
            l = cr(Error(o(424)), t), t = Fd(e, t, s, i, l);
            break e;
          } else for (ft = on(t.stateNode.containerInfo.firstChild), dt = t, Ee = !0, Tt = null, i = qc(t, null, s, i), t.child = i; i; ) i.flags = i.flags & -3 | 4096, i = i.sibling;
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
        return rd(t), e === null && ia(t), s = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, p = l.children, Qs(s, l) ? p = null : u !== null && Qs(s, u) && (t.flags |= 32), zd(e, t), qe(e, t, p, i), t.child;
      case 6:
        return e === null && ia(t), null;
      case 13:
        return Bd(e, t, i);
      case 4:
        return fa(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = sr(t, null, s, i) : qe(e, t, s, i), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Ct(s, l), Vd(e, t, s, l, i);
      case 7:
        return qe(e, t, t.pendingProps, i), t.child;
      case 8:
        return qe(e, t, t.pendingProps.children, i), t.child;
      case 12:
        return qe(e, t, t.pendingProps.children, i), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, u = t.memoizedProps, p = l.value, _e(io, s._currentValue), s._currentValue = p, u !== null) if (bt(u.value, p)) {
            if (u.children === l.children && !nt.current) {
              t = Yt(e, t, i);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var w = u.dependencies;
            if (w !== null) {
              p = u.child;
              for (var k = w.firstContext; k !== null; ) {
                if (k.context === s) {
                  if (u.tag === 1) {
                    k = Gt(-1, i & -i), k.tag = 2;
                    var C = u.updateQueue;
                    if (C !== null) {
                      C = C.shared;
                      var L = C.pending;
                      L === null ? k.next = k : (k.next = L.next, L.next = k), C.pending = k;
                    }
                  }
                  u.lanes |= i, k = u.alternate, k !== null && (k.lanes |= i), ua(
                    u.return,
                    i,
                    t
                  ), w.lanes |= i;
                  break;
                }
                k = k.next;
              }
            } else if (u.tag === 10) p = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (p = u.return, p === null) throw Error(o(341));
              p.lanes |= i, w = p.alternate, w !== null && (w.lanes |= i), ua(p, i, t), p = u.sibling;
            } else p = u.child;
            if (p !== null) p.return = u;
            else for (p = u; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (u = p.sibling, u !== null) {
                u.return = p.return, p = u;
                break;
              }
              p = p.return;
            }
            u = p;
          }
          qe(e, t, l.children, i), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, lr(t, i), l = yt(l), s = s(l), t.flags |= 1, qe(e, t, s, i), t.child;
      case 14:
        return s = t.type, l = Ct(s, t.pendingProps), l = Ct(s.type, l), Ld(e, t, s, l, i);
      case 15:
        return Nd(e, t, t.type, t.pendingProps, i);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : Ct(s, l), yo(e, t), t.tag = 1, rt(s) ? (e = !0, qi(t)) : e = !1, lr(t, i), Cd(t, s, l), Ta(t, s, l, i), Ma(null, t, s, !0, e, i);
      case 19:
        return Ud(e, t, i);
      case 22:
        return jd(e, t, i);
    }
    throw Error(o(156, t.tag));
  };
  function hf(e, t) {
    return Ku(e, t);
  }
  function xy(e, t, i, s) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, i, s) {
    return new xy(e, t, i, s);
  }
  function Qa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ky(e) {
    if (typeof e == "function") return Qa(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ae) return 11;
      if (e === De) return 14;
    }
    return 2;
  }
  function gn(e, t) {
    var i = e.alternate;
    return i === null ? (i = xt(e.tag, t, e.key, e.mode), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 14680064, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i;
  }
  function Eo(e, t, i, s, l, u) {
    var p = 2;
    if (s = e, typeof e == "function") Qa(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case ie:
        return jn(i.children, l, u, t);
      case F:
        p = 8, l |= 8;
        break;
      case ee:
        return e = xt(12, i, t, l | 2), e.elementType = ee, e.lanes = u, e;
      case fe:
        return e = xt(13, i, t, l), e.elementType = fe, e.lanes = u, e;
      case oe:
        return e = xt(19, i, t, l), e.elementType = oe, e.lanes = u, e;
      case be:
        return Mo(i, l, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case B:
            p = 10;
            break e;
          case he:
            p = 9;
            break e;
          case ae:
            p = 11;
            break e;
          case De:
            p = 14;
            break e;
          case le:
            p = 16, s = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = xt(p, i, t, l), t.elementType = e, t.type = s, t.lanes = u, t;
  }
  function jn(e, t, i, s) {
    return e = xt(7, e, s, t), e.lanes = i, e;
  }
  function Mo(e, t, i, s) {
    return e = xt(22, e, s, t), e.elementType = be, e.lanes = i, e.stateNode = { isHidden: !1 }, e;
  }
  function Xa(e, t, i) {
    return e = xt(6, e, null, t), e.lanes = i, e;
  }
  function Za(e, t, i) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = i, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Sy(e, t, i, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = bs(0), this.expirationTimes = bs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bs(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function qa(e, t, i, s, l, u, p, w, k) {
    return e = new Sy(e, t, i, w, k), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = xt(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: s, isDehydrated: i, cache: null, transitions: null, pendingSuspenseBoundaries: null }, da(u), e;
  }
  function _y(e, t, i) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: se, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: i };
  }
  function mf(e) {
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
      if (rt(i)) return $c(e, i, t);
    }
    return t;
  }
  function gf(e, t, i, s, l, u, p, w, k) {
    return e = qa(i, s, !0, e, l, u, p, w, k), e.context = mf(null), i = e.current, s = Je(), l = hn(i), u = Gt(s, l), u.callback = t ?? null, cn(i, u, l), e.current.lanes = l, Rr(e, l, s), st(e, s), e;
  }
  function Ao(e, t, i, s) {
    var l = t.current, u = Je(), p = hn(l);
    return i = mf(i), t.context === null ? t.context = i : t.pendingContext = i, t = Gt(u, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = cn(l, t, p), e !== null && (Mt(e, l, p, u), so(e, l, p)), p;
  }
  function Ro(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function yf(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function Ja(e, t) {
    yf(e, t), (e = e.alternate) && yf(e, t);
  }
  function by() {
    return null;
  }
  var vf = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function el(e) {
    this._internalRoot = e;
  }
  Do.prototype.render = el.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Ao(e, t, null, null);
  }, Do.prototype.unmount = el.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Vn(function() {
        Ao(null, e, null, null);
      }), t[$t] = null;
    }
  };
  function Do(e) {
    this._internalRoot = e;
  }
  Do.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ec();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < tn.length && t !== 0 && t < tn[i].priority; i++) ;
      tn.splice(i, 0, e), i === 0 && rc(e);
    }
  };
  function tl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Vo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function wf() {
  }
  function Ty(e, t, i, s, l) {
    if (l) {
      if (typeof s == "function") {
        var u = s;
        s = function() {
          var C = Ro(p);
          u.call(C);
        };
      }
      var p = gf(t, s, e, 0, null, !1, !1, "", wf);
      return e._reactRootContainer = p, e[$t] = p.current, Hr(e.nodeType === 8 ? e.parentNode : e), Vn(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var w = s;
      s = function() {
        var C = Ro(k);
        w.call(C);
      };
    }
    var k = qa(e, 0, !1, null, null, !1, !1, "", wf);
    return e._reactRootContainer = k, e[$t] = k.current, Hr(e.nodeType === 8 ? e.parentNode : e), Vn(function() {
      Ao(t, k, i, s);
    }), k;
  }
  function Lo(e, t, i, s, l) {
    var u = i._reactRootContainer;
    if (u) {
      var p = u;
      if (typeof l == "function") {
        var w = l;
        l = function() {
          var k = Ro(p);
          w.call(k);
        };
      }
      Ao(t, p, e, l);
    } else p = Ty(i, t, e, l, s);
    return Ro(p);
  }
  qu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var i = Ar(t.pendingLanes);
          i !== 0 && (Ts(t, i | 1), st(t, Le()), (pe & 6) === 0 && (pr = Le() + 500, ln()));
        }
        break;
      case 13:
        Vn(function() {
          var s = Kt(e, 1);
          if (s !== null) {
            var l = Je();
            Mt(s, e, 1, l);
          }
        }), Ja(e, 1);
    }
  }, Cs = function(e) {
    if (e.tag === 13) {
      var t = Kt(e, 134217728);
      if (t !== null) {
        var i = Je();
        Mt(t, e, 134217728, i);
      }
      Ja(e, 134217728);
    }
  }, Ju = function(e) {
    if (e.tag === 13) {
      var t = hn(e), i = Kt(e, t);
      if (i !== null) {
        var s = Je();
        Mt(i, e, t, s);
      }
      Ja(e, t);
    }
  }, ec = function() {
    return we;
  }, tc = function(e, t) {
    var i = we;
    try {
      return we = e, t();
    } finally {
      we = i;
    }
  }, vs = function(e, t, i) {
    switch (t) {
      case "input":
        if (cs(e, i), t = i.name, i.type === "radio" && t != null) {
          for (i = e; i.parentNode; ) i = i.parentNode;
          for (i = i.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < i.length; t++) {
            var s = i[t];
            if (s !== e && s.form === e.form) {
              var l = Xi(s);
              if (!l) throw Error(o(90));
              Tu(s), cs(s, l);
            }
          }
        }
        break;
      case "textarea":
        Au(e, i);
        break;
      case "select":
        t = i.value, t != null && Wn(e, !!i.multiple, t, !1);
    }
  }, Ou = Ka, Fu = Vn;
  var Cy = { usingClientEntryPoint: !1, Events: [Yr, er, Xi, zu, Iu, Ka] }, li = { findFiberByHostInstance: Tn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Py = { bundleType: li.bundleType, version: li.version, rendererPackageName: li.rendererPackageName, rendererConfig: li.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: U.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Wu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: li.findFiberByHostInstance || by, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var No = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!No.isDisabled && No.supportsFiber) try {
      Ri = No.inject(Py), Vt = No;
    } catch {
    }
  }
  return at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Cy, at.createPortal = function(e, t) {
    var i = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!tl(t)) throw Error(o(200));
    return _y(e, t, null, i);
  }, at.createRoot = function(e, t) {
    if (!tl(e)) throw Error(o(299));
    var i = !1, s = "", l = vf;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = qa(e, 1, !1, null, null, i, !1, s, l), e[$t] = t.current, Hr(e.nodeType === 8 ? e.parentNode : e), new el(t);
  }, at.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Wu(t), e = e === null ? null : e.stateNode, e;
  }, at.flushSync = function(e) {
    return Vn(e);
  }, at.hydrate = function(e, t, i) {
    if (!Vo(t)) throw Error(o(200));
    return Lo(null, e, t, !0, i);
  }, at.hydrateRoot = function(e, t, i) {
    if (!tl(e)) throw Error(o(405));
    var s = i != null && i.hydratedSources || null, l = !1, u = "", p = vf;
    if (i != null && (i.unstable_strictMode === !0 && (l = !0), i.identifierPrefix !== void 0 && (u = i.identifierPrefix), i.onRecoverableError !== void 0 && (p = i.onRecoverableError)), t = gf(t, null, e, 1, i ?? null, l, !1, u, p), e[$t] = t.current, Hr(e), s) for (e = 0; e < s.length; e++) i = s[e], l = i._getVersion, l = l(i._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [i, l] : t.mutableSourceEagerHydrationData.push(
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
  }, at.unstable_batchedUpdates = Ka, at.unstable_renderSubtreeIntoContainer = function(e, t, i, s) {
    if (!Vo(i)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Lo(e, t, i, !1, s);
  }, at.version = "18.3.1-next-f1338f8080-20240426", at;
}
var Pf;
function Ny() {
  if (Pf) return il.exports;
  Pf = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), il.exports = Ly(), il.exports;
}
var Ef;
function jy() {
  if (Ef) return jo;
  Ef = 1;
  var n = Ny();
  return jo.createRoot = n.createRoot, jo.hydrateRoot = n.hydrateRoot, jo;
}
var zy = jy(), G = Xl();
const Yp = G.createContext({});
function Iy(n) {
  const r = G.useRef(null);
  return r.current === null && (r.current = n()), r.current;
}
const Oy = typeof window < "u", Fy = Oy ? G.useLayoutEffect : G.useEffect, Zl = /* @__PURE__ */ G.createContext(null);
function ql(n, r) {
  n.indexOf(r) === -1 && n.push(r);
}
function Yo(n, r) {
  const o = n.indexOf(r);
  o > -1 && n.splice(o, 1);
}
const Bt = (n, r, o) => o > r ? r : o < n ? n : o;
function Mf(n, r) {
  return r ? `${n}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${r}` : n;
}
let xi = () => {
}, xn = () => {
};
var Gp;
typeof process < "u" && ((Gp = process.env) == null ? void 0 : Gp.NODE_ENV) !== "production" && (xi = (n, r, o) => {
  !n && typeof console < "u" && console.warn(Mf(r, o));
}, xn = (n, r, o) => {
  if (!n)
    throw new Error(Mf(r, o));
});
const kn = {}, Qp = (n) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n), Xp = (n) => typeof n == "object" && n !== null, Zp = (n) => /^0[^.\s]+$/u.test(n);
// @__NO_SIDE_EFFECTS__
function qp(n) {
  let r;
  return () => (r === void 0 && (r = n()), r);
}
const St = /* @__NO_SIDE_EFFECTS__ */ (n) => n, ki = (...n) => n.reduce((r, o) => (a) => o(r(a))), gi = /* @__NO_SIDE_EFFECTS__ */ (n, r, o) => {
  const a = r - n;
  return a ? (o - n) / a : 1;
};
class Jl {
  constructor() {
    this.subscriptions = [];
  }
  add(r) {
    return ql(this.subscriptions, r), () => Yo(this.subscriptions, r);
  }
  notify(r, o, a) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1)
        this.subscriptions[0](r, o, a);
      else
        for (let f = 0; f < c; f++) {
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
const lt = /* @__NO_SIDE_EFFECTS__ */ (n) => n * 1e3, kt = /* @__NO_SIDE_EFFECTS__ */ (n) => n / 1e3, Jp = /* @__NO_SIDE_EFFECTS__ */ (n, r) => r ? n * (1e3 / r) : 0, eh = (n, r, o) => (((1 - 3 * o + 3 * r) * n + (3 * o - 6 * r)) * n + 3 * r) * n, By = 1e-7, $y = 12;
function Uy(n, r, o, a, c) {
  let f, d, h = 0;
  do
    d = r + (o - r) / 2, f = eh(d, a, c) - n, f > 0 ? o = d : r = d;
  while (Math.abs(f) > By && ++h < $y);
  return d;
}
// @__NO_SIDE_EFFECTS__
function Si(n, r, o, a) {
  if (n === r && o === a)
    return St;
  const c = (f) => Uy(f, 0, 1, n, o);
  return (f) => f === 0 || f === 1 ? f : eh(c(f), r, a);
}
const th = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => r <= 0.5 ? n(2 * r) / 2 : (2 - n(2 * (1 - r))) / 2, nh = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => 1 - n(1 - r), rh = /* @__PURE__ */ Si(0.33, 1.53, 0.69, 0.99), eu = /* @__PURE__ */ nh(rh), ih = /* @__PURE__ */ th(eu), oh = (n) => n >= 1 ? 1 : (n *= 2) < 1 ? 0.5 * eu(n) : 0.5 * (2 - Math.pow(2, -10 * (n - 1))), tu = (n) => 1 - Math.sin(Math.acos(n)), sh = /* @__PURE__ */ nh(tu), ah = /* @__PURE__ */ th(tu), Wy = /* @__PURE__ */ Si(0.42, 0, 1, 1), Hy = /* @__PURE__ */ Si(0, 0, 0.58, 1), lh = /* @__PURE__ */ Si(0.42, 0, 0.58, 1), Ky = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] != "number", uh = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] == "number", Af = {
  linear: St,
  easeIn: Wy,
  easeInOut: lh,
  easeOut: Hy,
  circIn: tu,
  circInOut: ah,
  circOut: sh,
  backIn: eu,
  backInOut: ih,
  backOut: rh,
  anticipate: oh
}, Gy = (n) => typeof n == "string", Rf = (n) => {
  if (/* @__PURE__ */ uh(n)) {
    xn(n.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [r, o, a, c] = n;
    return /* @__PURE__ */ Si(r, o, a, c);
  } else if (Gy(n))
    return xn(Af[n] !== void 0, `Invalid easing type '${n}'`, "invalid-easing-type"), Af[n];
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
function Yy(n) {
  let r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), a = !1, c = !1;
  const f = /* @__PURE__ */ new WeakSet();
  let d = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function h(g) {
    f.has(g) && (m.schedule(g), n()), g(d);
  }
  const m = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (g, y = !1, v = !1) => {
      const P = v && a ? r : o;
      return y && f.add(g), P.add(g), g;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (g) => {
      o.delete(g), f.delete(g);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (g) => {
      if (d = g, a) {
        c = !0;
        return;
      }
      a = !0;
      const y = r;
      r = o, o = y, r.forEach(h), r.clear(), a = !1, c && (c = !1, m.process(g));
    }
  };
  return m;
}
const Qy = 40;
function ch(n, r) {
  let o = !1, a = !0;
  const c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, f = () => o = !0, d = zo.reduce((O, U) => (O[U] = Yy(f), O), {}), { setup: h, read: m, resolveKeyframes: g, preUpdate: y, update: v, preRender: x, render: P, postRender: E } = d, R = () => {
    const O = kn.useManualTiming, U = O ? c.timestamp : performance.now();
    o = !1, O || (c.delta = a ? 1e3 / 60 : Math.max(Math.min(U - c.timestamp, Qy), 1)), c.timestamp = U, c.isProcessing = !0, h.process(c), m.process(c), g.process(c), y.process(c), v.process(c), x.process(c), P.process(c), E.process(c), c.isProcessing = !1, o && r && (a = !1, n(R));
  }, A = () => {
    o = !0, a = !0, c.isProcessing || n(R);
  };
  return { schedule: zo.reduce((O, U) => {
    const J = d[U];
    return O[U] = (se, ie = !1, F = !1) => (o || A(), J.schedule(se, ie, F)), O;
  }, {}), cancel: (O) => {
    for (let U = 0; U < zo.length; U++)
      d[zo[U]].cancel(O);
  }, state: c, steps: d };
}
const { schedule: ke, cancel: Sn, state: Ke, steps: al } = /* @__PURE__ */ ch(typeof requestAnimationFrame < "u" ? requestAnimationFrame : St, !0);
let Bo;
function Xy() {
  Bo = void 0;
}
const et = {
  now: () => (Bo === void 0 && et.set(Ke.isProcessing || kn.useManualTiming ? Ke.timestamp : performance.now()), Bo),
  set: (n) => {
    Bo = n, queueMicrotask(Xy);
  }
}, dh = (n) => (r) => typeof r == "string" && r.startsWith(n), fh = /* @__PURE__ */ dh("--"), Zy = /* @__PURE__ */ dh("var(--"), nu = (n) => Zy(n) ? qy.test(n.split("/*")[0].trim()) : !1, qy = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Df(n) {
  return typeof n != "string" ? !1 : n.split("/*")[0].includes("var(--");
}
const kr = {
  test: (n) => typeof n == "number",
  parse: parseFloat,
  transform: (n) => n
}, yi = {
  ...kr,
  transform: (n) => Bt(0, 1, n)
}, Io = {
  ...kr,
  default: 1
}, fi = (n) => Math.round(n * 1e5) / 1e5, ru = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Jy(n) {
  return n == null;
}
const ev = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, iu = (n, r) => (o) => !!(typeof o == "string" && ev.test(o) && o.startsWith(n) || r && !Jy(o) && Object.prototype.hasOwnProperty.call(o, r)), ph = (n, r, o) => (a) => {
  if (typeof a != "string")
    return a;
  const [c, f, d, h] = a.match(ru);
  return {
    [n]: parseFloat(c),
    [r]: parseFloat(f),
    [o]: parseFloat(d),
    alpha: h !== void 0 ? parseFloat(h) : 1
  };
}, tv = (n) => Bt(0, 255, n), ll = {
  ...kr,
  transform: (n) => Math.round(tv(n))
}, On = {
  test: /* @__PURE__ */ iu("rgb", "red"),
  parse: /* @__PURE__ */ ph("red", "green", "blue"),
  transform: ({ red: n, green: r, blue: o, alpha: a = 1 }) => "rgba(" + ll.transform(n) + ", " + ll.transform(r) + ", " + ll.transform(o) + ", " + fi(yi.transform(a)) + ")"
};
function nv(n) {
  let r = "", o = "", a = "", c = "";
  return n.length > 5 ? (r = n.substring(1, 3), o = n.substring(3, 5), a = n.substring(5, 7), c = n.substring(7, 9)) : (r = n.substring(1, 2), o = n.substring(2, 3), a = n.substring(3, 4), c = n.substring(4, 5), r += r, o += o, a += a, c += c), {
    red: parseInt(r, 16),
    green: parseInt(o, 16),
    blue: parseInt(a, 16),
    alpha: c ? parseInt(c, 16) / 255 : 1
  };
}
const Tl = {
  test: /* @__PURE__ */ iu("#"),
  parse: nv,
  transform: On.transform
}, _i = /* @__NO_SIDE_EFFECTS__ */ (n) => ({
  test: (r) => typeof r == "string" && r.endsWith(n) && r.split(" ").length === 1,
  parse: parseFloat,
  transform: (r) => `${r}${n}`
}), Zt = /* @__PURE__ */ _i("deg"), Ft = /* @__PURE__ */ _i("%"), Q = /* @__PURE__ */ _i("px"), rv = /* @__PURE__ */ _i("vh"), iv = /* @__PURE__ */ _i("vw"), Vf = {
  ...Ft,
  parse: (n) => Ft.parse(n) / 100,
  transform: (n) => Ft.transform(n * 100)
}, gr = {
  test: /* @__PURE__ */ iu("hsl", "hue"),
  parse: /* @__PURE__ */ ph("hue", "saturation", "lightness"),
  transform: ({ hue: n, saturation: r, lightness: o, alpha: a = 1 }) => "hsla(" + Math.round(n) + ", " + Ft.transform(fi(r)) + ", " + Ft.transform(fi(o)) + ", " + fi(yi.transform(a)) + ")"
}, ze = {
  test: (n) => On.test(n) || Tl.test(n) || gr.test(n),
  parse: (n) => On.test(n) ? On.parse(n) : gr.test(n) ? gr.parse(n) : Tl.parse(n),
  transform: (n) => typeof n == "string" ? n : n.hasOwnProperty("red") ? On.transform(n) : gr.transform(n),
  getAnimatableNone: (n) => {
    const r = ze.parse(n);
    return r.alpha = 0, ze.transform(r);
  }
}, ov = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function sv(n) {
  var r, o;
  return isNaN(n) && typeof n == "string" && (((r = n.match(ru)) == null ? void 0 : r.length) || 0) + (((o = n.match(ov)) == null ? void 0 : o.length) || 0) > 0;
}
const hh = "number", mh = "color", av = "var", lv = "var(", Lf = "${}", uv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function wr(n) {
  const r = n.toString(), o = [], a = {
    color: [],
    number: [],
    var: []
  }, c = [];
  let f = 0;
  const h = r.replace(uv, (m) => (ze.test(m) ? (a.color.push(f), c.push(mh), o.push(ze.parse(m))) : m.startsWith(lv) ? (a.var.push(f), c.push(av), o.push(m)) : (a.number.push(f), c.push(hh), o.push(parseFloat(m))), ++f, Lf)).split(Lf);
  return { values: o, split: h, indexes: a, types: c };
}
function cv(n) {
  return wr(n).values;
}
function gh({ split: n, types: r }) {
  const o = n.length;
  return (a) => {
    let c = "";
    for (let f = 0; f < o; f++)
      if (c += n[f], a[f] !== void 0) {
        const d = r[f];
        d === hh ? c += fi(a[f]) : d === mh ? c += ze.transform(a[f]) : c += a[f];
      }
    return c;
  };
}
function dv(n) {
  return gh(wr(n));
}
const fv = (n) => typeof n == "number" ? 0 : ze.test(n) ? ze.getAnimatableNone(n) : n, pv = (n, r) => typeof n == "number" ? r != null && r.trim().endsWith("/") ? n : 0 : fv(n);
function hv(n) {
  const r = wr(n);
  return gh(r)(r.values.map((a, c) => pv(a, r.split[c])));
}
const Dt = {
  test: sv,
  parse: cv,
  createTransformer: dv,
  getAnimatableNone: hv
};
function ul(n, r, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? n + (r - n) * 6 * o : o < 1 / 2 ? r : o < 2 / 3 ? n + (r - n) * (2 / 3 - o) * 6 : n;
}
function mv({ hue: n, saturation: r, lightness: o, alpha: a }) {
  n /= 360, r /= 100, o /= 100;
  let c = 0, f = 0, d = 0;
  if (!r)
    c = f = d = o;
  else {
    const h = o < 0.5 ? o * (1 + r) : o + r - o * r, m = 2 * o - h;
    c = ul(m, h, n + 1 / 3), f = ul(m, h, n), d = ul(m, h, n - 1 / 3);
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(f * 255),
    blue: Math.round(d * 255),
    alpha: a
  };
}
function Qo(n, r) {
  return (o) => o > 0 ? r : n;
}
const xe = (n, r, o) => n + (r - n) * o, cl = (n, r, o) => {
  const a = n * n, c = o * (r * r - a) + a;
  return c < 0 ? 0 : Math.sqrt(c);
}, gv = [Tl, On, gr], yv = (n) => gv.find((r) => r.test(n));
function Nf(n) {
  const r = yv(n);
  if (xi(!!r, `'${n}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !r)
    return !1;
  let o = r.parse(n);
  return r === gr && (o = mv(o)), o;
}
const jf = (n, r) => {
  const o = Nf(n), a = Nf(r);
  if (!o || !a)
    return Qo(n, r);
  const c = { ...o };
  return (f) => (c.red = cl(o.red, a.red, f), c.green = cl(o.green, a.green, f), c.blue = cl(o.blue, a.blue, f), c.alpha = xe(o.alpha, a.alpha, f), On.transform(c));
}, Cl = /* @__PURE__ */ new Set(["none", "hidden"]);
function vv(n, r) {
  return Cl.has(n) ? (o) => o <= 0 ? n : r : (o) => o >= 1 ? r : n;
}
function wv(n, r) {
  return (o) => xe(n, r, o);
}
function ou(n) {
  return typeof n == "number" ? wv : typeof n == "string" ? nu(n) ? Qo : ze.test(n) ? jf : Sv : Array.isArray(n) ? yh : typeof n == "object" ? ze.test(n) ? jf : xv : Qo;
}
function yh(n, r) {
  const o = [...n], a = o.length, c = n.map((f, d) => ou(f)(f, r[d]));
  return (f) => {
    for (let d = 0; d < a; d++)
      o[d] = c[d](f);
    return o;
  };
}
function xv(n, r) {
  const o = { ...n, ...r }, a = {};
  for (const c in o)
    n[c] !== void 0 && r[c] !== void 0 && (a[c] = ou(n[c])(n[c], r[c]));
  return (c) => {
    for (const f in a)
      o[f] = a[f](c);
    return o;
  };
}
function kv(n, r) {
  const o = [], a = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < r.values.length; c++) {
    const f = r.types[c], d = n.indexes[f][a[f]], h = n.values[d] ?? 0;
    o[c] = h, a[f]++;
  }
  return o;
}
const Sv = (n, r) => {
  const o = Dt.createTransformer(r), a = wr(n), c = wr(r);
  return a.indexes.var.length === c.indexes.var.length && a.indexes.color.length === c.indexes.color.length && a.indexes.number.length >= c.indexes.number.length ? Cl.has(n) && !c.values.length || Cl.has(r) && !a.values.length ? vv(n, r) : ki(yh(kv(a, c), c.values), o) : (xi(!0, `Complex values '${n}' and '${r}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Qo(n, r));
};
function vh(n, r, o) {
  return typeof n == "number" && typeof r == "number" && typeof o == "number" ? xe(n, r, o) : ou(n)(n, r);
}
const _v = (n) => {
  const r = ({ timestamp: o }) => n(o);
  return {
    start: (o = !0) => ke.update(r, o),
    stop: () => Sn(r),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ke.isProcessing ? Ke.timestamp : et.now()
  };
}, wh = (n, r, o = 10) => {
  let a = "";
  const c = Math.max(Math.round(r / o), 2);
  for (let f = 0; f < c; f++)
    a += Math.round(n(f / (c - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, Xo = 2e4;
function su(n) {
  let r = 0;
  const o = 50;
  let a = n.next(r);
  for (; !a.done && r < Xo; )
    r += o, a = n.next(r);
  return r >= Xo ? 1 / 0 : r;
}
function bv(n, r = 100, o) {
  const a = o({ ...n, keyframes: [0, r] }), c = Math.min(su(a), Xo);
  return {
    type: "keyframes",
    ease: (f) => a.next(c * f).value / r,
    duration: /* @__PURE__ */ kt(c)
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
function Pl(n, r) {
  return n * Math.sqrt(1 - r * r);
}
const Tv = 12;
function Cv(n, r, o) {
  let a = o;
  for (let c = 1; c < Tv; c++)
    a = a - n(a) / r(a);
  return a;
}
const dl = 1e-3;
function Pv({ duration: n = Re.duration, bounce: r = Re.bounce, velocity: o = Re.velocity, mass: a = Re.mass }) {
  let c, f;
  xi(n <= /* @__PURE__ */ lt(Re.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let d = 1 - r;
  d = Bt(Re.minDamping, Re.maxDamping, d), n = Bt(Re.minDuration, Re.maxDuration, /* @__PURE__ */ kt(n)), d < 1 ? (c = (g) => {
    const y = g * d, v = y * n, x = y - o, P = Pl(g, d), E = Math.exp(-v);
    return dl - x / P * E;
  }, f = (g) => {
    const v = g * d * n, x = v * o + o, P = Math.pow(d, 2) * Math.pow(g, 2) * n, E = Math.exp(-v), R = Pl(Math.pow(g, 2), d);
    return (-c(g) + dl > 0 ? -1 : 1) * ((x - P) * E) / R;
  }) : (c = (g) => {
    const y = Math.exp(-g * n), v = (g - o) * n + 1;
    return -dl + y * v;
  }, f = (g) => {
    const y = Math.exp(-g * n), v = (o - g) * (n * n);
    return y * v;
  });
  const h = 5 / n, m = Cv(c, f, h);
  if (n = /* @__PURE__ */ lt(n), isNaN(m))
    return {
      stiffness: Re.stiffness,
      damping: Re.damping,
      duration: n
    };
  {
    const g = Math.pow(m, 2) * a;
    return {
      stiffness: g,
      damping: d * 2 * Math.sqrt(a * g),
      duration: n
    };
  }
}
const Ev = ["duration", "bounce"], Mv = ["stiffness", "damping", "mass"];
function zf(n, r) {
  return r.some((o) => n[o] !== void 0);
}
function Av(n) {
  let r = {
    velocity: Re.velocity,
    stiffness: Re.stiffness,
    damping: Re.damping,
    mass: Re.mass,
    isResolvedFromDuration: !1,
    ...n
  };
  if (!zf(n, Mv) && zf(n, Ev))
    if (r.velocity = 0, n.visualDuration) {
      const o = n.visualDuration, a = 2 * Math.PI / (o * 1.2), c = a * a, f = 2 * Bt(0.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(c);
      r = {
        ...r,
        mass: Re.mass,
        stiffness: c,
        damping: f
      };
    } else {
      const o = Pv({ ...n, velocity: 0 });
      r = {
        ...r,
        ...o,
        mass: Re.mass
      }, r.isResolvedFromDuration = !0;
    }
  return r;
}
function Zo(n = Re.visualDuration, r = Re.bounce) {
  const o = typeof n != "object" ? {
    visualDuration: n,
    keyframes: [0, 1],
    bounce: r
  } : n;
  let { restSpeed: a, restDelta: c } = o;
  const f = o.keyframes[0], d = o.keyframes[o.keyframes.length - 1], h = { done: !1, value: f }, { stiffness: m, damping: g, mass: y, duration: v, velocity: x, isResolvedFromDuration: P } = Av({
    ...o,
    velocity: -/* @__PURE__ */ kt(o.velocity || 0)
  }), E = x || 0, R = g / (2 * Math.sqrt(m * y)), A = d - f, j = /* @__PURE__ */ kt(Math.sqrt(m / y)), $ = Math.abs(A) < 5;
  a || (a = $ ? Re.restSpeed.granular : Re.restSpeed.default), c || (c = $ ? Re.restDelta.granular : Re.restDelta.default);
  let O, U, J, se, ie, F;
  if (R < 1)
    J = Pl(j, R), se = (E + R * j * A) / J, O = (B) => {
      const he = Math.exp(-R * j * B);
      return d - he * (se * Math.sin(J * B) + A * Math.cos(J * B));
    }, ie = R * j * se + A * J, F = R * j * A - se * J, U = (B) => Math.exp(-R * j * B) * (ie * Math.sin(J * B) + F * Math.cos(J * B));
  else if (R === 1) {
    O = (he) => d - Math.exp(-j * he) * (A + (E + j * A) * he);
    const B = E + j * A;
    U = (he) => Math.exp(-j * he) * (j * B * he - E);
  } else {
    const B = j * Math.sqrt(R * R - 1);
    O = (oe) => {
      const De = Math.exp(-R * j * oe), le = Math.min(B * oe, 300);
      return d - De * ((E + R * j * A) * Math.sinh(le) + B * A * Math.cosh(le)) / B;
    };
    const he = (E + R * j * A) / B, ae = R * j * he - A * B, fe = R * j * A - he * B;
    U = (oe) => {
      const De = Math.exp(-R * j * oe), le = Math.min(B * oe, 300);
      return De * (ae * Math.sinh(le) + fe * Math.cosh(le));
    };
  }
  const ee = {
    calculatedDuration: P && v || null,
    velocity: (B) => /* @__PURE__ */ lt(U(B)),
    next: (B) => {
      if (!P && R < 1) {
        const ae = Math.exp(-R * j * B), fe = Math.sin(J * B), oe = Math.cos(J * B), De = d - ae * (se * fe + A * oe), le = /* @__PURE__ */ lt(ae * (ie * fe + F * oe));
        return h.done = Math.abs(le) <= a && Math.abs(d - De) <= c, h.value = h.done ? d : De, h;
      }
      const he = O(B);
      if (P)
        h.done = B >= v;
      else {
        const ae = /* @__PURE__ */ lt(U(B));
        h.done = Math.abs(ae) <= a && Math.abs(d - he) <= c;
      }
      return h.value = h.done ? d : he, h;
    },
    toString: () => {
      const B = Math.min(su(ee), Xo), he = wh((ae) => ee.next(B * ae).value, B, 30);
      return B + "ms " + he;
    },
    toTransition: () => {
    }
  };
  return ee;
}
Zo.applyToOptions = (n) => {
  const r = bv(n, 100, Zo);
  return n.ease = r.ease, n.duration = /* @__PURE__ */ lt(r.duration), n.type = "keyframes", n;
};
const Rv = 5;
function xh(n, r, o) {
  const a = Math.max(r - Rv, 0);
  return /* @__PURE__ */ Jp(o - n(a), r - a);
}
function El({ keyframes: n, velocity: r = 0, power: o = 0.8, timeConstant: a = 325, bounceDamping: c = 10, bounceStiffness: f = 500, modifyTarget: d, min: h, max: m, restDelta: g = 0.5, restSpeed: y }) {
  const v = n[0], x = {
    done: !1,
    value: v
  }, P = (F) => h !== void 0 && F < h || m !== void 0 && F > m, E = (F) => h === void 0 ? m : m === void 0 || Math.abs(h - F) < Math.abs(m - F) ? h : m;
  let R = o * r;
  const A = v + R, j = d === void 0 ? A : d(A);
  j !== A && (R = j - v);
  const $ = (F) => -R * Math.exp(-F / a), O = (F) => j + $(F), U = (F) => {
    const ee = $(F), B = O(F);
    x.done = Math.abs(ee) <= g, x.value = x.done ? j : B;
  };
  let J, se;
  const ie = (F) => {
    P(x.value) && (J = F, se = Zo({
      keyframes: [x.value, E(x.value)],
      velocity: xh(O, F, x.value),
      // TODO: This should be passing * 1000
      damping: c,
      stiffness: f,
      restDelta: g,
      restSpeed: y
    }));
  };
  return ie(0), {
    calculatedDuration: null,
    next: (F) => {
      let ee = !1;
      return !se && J === void 0 && (ee = !0, U(F), ie(F)), J !== void 0 && F >= J ? se.next(F - J) : (!ee && U(F), x);
    }
  };
}
function Dv(n, r, o) {
  const a = [], c = o || kn.mix || vh, f = n.length - 1;
  for (let d = 0; d < f; d++) {
    let h = c(n[d], n[d + 1]);
    if (r) {
      const m = Array.isArray(r) ? r[d] || St : r;
      h = ki(m, h);
    }
    a.push(h);
  }
  return a;
}
function Vv(n, r, { clamp: o = !0, ease: a, mixer: c } = {}) {
  const f = n.length;
  if (xn(f === r.length, "Both input and output ranges must be the same length", "range-length"), f === 1)
    return () => r[0];
  if (f === 2 && r[0] === r[1])
    return () => r[1];
  const d = n[0] === n[1];
  n[0] > n[f - 1] && (n = [...n].reverse(), r = [...r].reverse());
  const h = Dv(r, a, c), m = h.length, g = (y) => {
    if (d && y < n[0])
      return r[0];
    let v = 0;
    if (m > 1)
      for (; v < n.length - 2 && !(y < n[v + 1]); v++)
        ;
    const x = /* @__PURE__ */ gi(n[v], n[v + 1], y);
    return h[v](x);
  };
  return o ? (y) => g(Bt(n[0], n[f - 1], y)) : g;
}
function Lv(n, r) {
  const o = n[n.length - 1];
  for (let a = 1; a <= r; a++) {
    const c = /* @__PURE__ */ gi(0, r, a);
    n.push(xe(o, 1, c));
  }
}
function Nv(n) {
  const r = [0];
  return Lv(r, n.length - 1), r;
}
function jv(n, r) {
  return n.map((o) => o * r);
}
function zv(n, r) {
  return n.map(() => r || lh).splice(0, n.length - 1);
}
function pi({ duration: n = 300, keyframes: r, times: o, ease: a = "easeInOut" }) {
  const c = /* @__PURE__ */ Ky(a) ? a.map(Rf) : Rf(a), f = {
    done: !1,
    value: r[0]
  }, d = jv(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    o && o.length === r.length ? o : Nv(r),
    n
  ), h = Vv(d, r, {
    ease: Array.isArray(c) ? c : zv(r, c)
  });
  return {
    calculatedDuration: n,
    next: (m) => (f.value = h(m), f.done = m >= n, f)
  };
}
const Iv = (n) => n !== null;
function os(n, { repeat: r, repeatType: o = "loop" }, a, c = 1) {
  const f = n.filter(Iv), h = c < 0 || r && o !== "loop" && r % 2 === 1 ? 0 : f.length - 1;
  return !h || a === void 0 ? f[h] : a;
}
const Ov = {
  decay: El,
  inertia: El,
  tween: pi,
  keyframes: pi,
  spring: Zo
};
function kh(n) {
  typeof n.type == "string" && (n.type = Ov[n.type]);
}
class au {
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
const Fv = (n) => n / 100;
class qo extends au {
  constructor(r) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var a, c;
      const { motionValue: o } = this.options;
      o && o.updatedAt !== et.now() && this.tick(et.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (c = (a = this.options).onStop) == null || c.call(a));
    }, this.options = r, this.initAnimation(), this.play(), r.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: r } = this;
    kh(r);
    const { type: o = pi, repeat: a = 0, repeatDelay: c = 0, repeatType: f, velocity: d = 0 } = r;
    let { keyframes: h } = r;
    const m = o || pi;
    m !== pi && typeof h[0] != "number" && (this.mixKeyframes = ki(Fv, vh(h[0], h[1])), h = [0, 100]);
    const g = m({ ...r, keyframes: h });
    f === "mirror" && (this.mirroredGenerator = m({
      ...r,
      keyframes: [...h].reverse(),
      velocity: -d
    })), g.calculatedDuration === null && (g.calculatedDuration = su(g));
    const { calculatedDuration: y } = g;
    this.calculatedDuration = y, this.resolvedDuration = y + c, this.totalDuration = this.resolvedDuration * (a + 1) - c, this.generator = g;
  }
  updateTime(r) {
    const o = Math.round(r - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = o;
  }
  tick(r, o = !1) {
    const { generator: a, totalDuration: c, mixKeyframes: f, mirroredGenerator: d, resolvedDuration: h, calculatedDuration: m } = this;
    if (this.startTime === null)
      return a.next(0);
    const { delay: g = 0, keyframes: y, repeat: v, repeatType: x, repeatDelay: P, type: E, onUpdate: R, finalKeyframe: A } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, r) : this.speed < 0 && (this.startTime = Math.min(r - c / this.speed, this.startTime)), o ? this.currentTime = r : this.updateTime(r);
    const j = this.currentTime - g * (this.playbackSpeed >= 0 ? 1 : -1), $ = this.playbackSpeed >= 0 ? j < 0 : j > c;
    this.currentTime = Math.max(j, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
    let O = this.currentTime, U = a;
    if (v) {
      const F = Math.min(this.currentTime, c) / h;
      let ee = Math.floor(F), B = F % 1;
      !B && F >= 1 && (B = 1), B === 1 && ee--, ee = Math.min(ee, v + 1), !!(ee % 2) && (x === "reverse" ? (B = 1 - B, P && (B -= P / h)) : x === "mirror" && (U = d)), O = Bt(0, 1, B) * h;
    }
    let J;
    $ ? (this.delayState.value = y[0], J = this.delayState) : J = U.next(O), f && !$ && (J.value = f(J.value));
    let { done: se } = J;
    !$ && m !== null && (se = this.playbackSpeed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const ie = this.holdTime === null && (this.state === "finished" || this.state === "running" && se);
    return ie && E !== El && (J.value = os(y, this.options, A, this.speed)), R && R(J.value), ie && this.finish(), J;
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
    r = /* @__PURE__ */ lt(r), this.currentTime = r, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = r : this.driver && (this.startTime = this.driver.now() - r / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = r, this.tick(r));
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
    return xh((a) => this.generator.next(a).value, r, o);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(r) {
    const o = this.playbackSpeed !== r;
    o && this.driver && this.updateTime(et.now()), this.playbackSpeed = r, o && this.driver && (this.time = /* @__PURE__ */ kt(this.currentTime));
  }
  play() {
    var c, f;
    if (this.isStopped)
      return;
    const { driver: r = _v, startTime: o } = this.options;
    this.driver || (this.driver = r((d) => this.tick(d))), (f = (c = this.options).onPlay) == null || f.call(c);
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
function Bv(n) {
  for (let r = 1; r < n.length; r++)
    n[r] ?? (n[r] = n[r - 1]);
}
const Fn = (n) => n * 180 / Math.PI, Ml = (n) => {
  const r = Fn(Math.atan2(n[1], n[0]));
  return Al(r);
}, $v = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (n) => (Math.abs(n[0]) + Math.abs(n[3])) / 2,
  rotate: Ml,
  rotateZ: Ml,
  skewX: (n) => Fn(Math.atan(n[1])),
  skewY: (n) => Fn(Math.atan(n[2])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[2])) / 2
}, Al = (n) => (n = n % 360, n < 0 && (n += 360), n), If = Ml, Of = (n) => Math.sqrt(n[0] * n[0] + n[1] * n[1]), Ff = (n) => Math.sqrt(n[4] * n[4] + n[5] * n[5]), Uv = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Of,
  scaleY: Ff,
  scale: (n) => (Of(n) + Ff(n)) / 2,
  rotateX: (n) => Al(Fn(Math.atan2(n[6], n[5]))),
  rotateY: (n) => Al(Fn(Math.atan2(-n[2], n[0]))),
  rotateZ: If,
  rotate: If,
  skewX: (n) => Fn(Math.atan(n[4])),
  skewY: (n) => Fn(Math.atan(n[1])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[4])) / 2
};
function Rl(n) {
  return n.includes("scale") ? 1 : 0;
}
function Dl(n, r) {
  if (!n || n === "none")
    return Rl(r);
  const o = n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let a, c;
  if (o)
    a = Uv, c = o;
  else {
    const h = n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    a = $v, c = h;
  }
  if (!c)
    return Rl(r);
  const f = a[r], d = c[1].split(",").map(Hv);
  return typeof f == "function" ? f(d) : d[f];
}
const Wv = (n, r) => {
  const { transform: o = "none" } = getComputedStyle(n);
  return Dl(o, r);
};
function Hv(n) {
  return parseFloat(n.trim());
}
const Sr = [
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
], _r = /* @__PURE__ */ new Set([...Sr, "pathRotation"]), Bf = (n) => n === kr || n === Q, Kv = /* @__PURE__ */ new Set(["x", "y", "z"]), Gv = Sr.filter((n) => !Kv.has(n));
function Yv(n) {
  const r = [];
  return Gv.forEach((o) => {
    const a = n.getValue(o);
    a !== void 0 && (r.push([o, a.get()]), a.set(o.startsWith("scale") ? 1 : 0));
  }), r;
}
const wn = {
  // Dimensions
  width: ({ x: n }, { paddingLeft: r = "0", paddingRight: o = "0", boxSizing: a }) => {
    const c = n.max - n.min;
    return a === "border-box" ? c : c - parseFloat(r) - parseFloat(o);
  },
  height: ({ y: n }, { paddingTop: r = "0", paddingBottom: o = "0", boxSizing: a }) => {
    const c = n.max - n.min;
    return a === "border-box" ? c : c - parseFloat(r) - parseFloat(o);
  },
  top: (n, { top: r }) => parseFloat(r),
  left: (n, { left: r }) => parseFloat(r),
  bottom: ({ y: n }, { top: r }) => parseFloat(r) + (n.max - n.min),
  right: ({ x: n }, { left: r }) => parseFloat(r) + (n.max - n.min),
  // Transform
  x: (n, { transform: r }) => Dl(r, "x"),
  y: (n, { transform: r }) => Dl(r, "y")
};
wn.translateX = wn.x;
wn.translateY = wn.y;
const Bn = /* @__PURE__ */ new Set();
let Vl = !1, Ll = !1, Nl = !1;
function Sh() {
  if (Ll) {
    const n = Array.from(Bn).filter((a) => a.needsMeasurement), r = new Set(n.map((a) => a.element)), o = /* @__PURE__ */ new Map();
    r.forEach((a) => {
      const c = Yv(a);
      c.length && (o.set(a, c), a.render());
    }), n.forEach((a) => a.measureInitialState()), r.forEach((a) => {
      a.render();
      const c = o.get(a);
      c && c.forEach(([f, d]) => {
        var h;
        (h = a.getValue(f)) == null || h.set(d);
      });
    }), n.forEach((a) => a.measureEndState()), n.forEach((a) => {
      a.suspendedScrollY !== void 0 && window.scrollTo(0, a.suspendedScrollY);
    });
  }
  Ll = !1, Vl = !1, Bn.forEach((n) => n.complete(Nl)), Bn.clear();
}
function _h() {
  Bn.forEach((n) => {
    n.readKeyframes(), n.needsMeasurement && (Ll = !0);
  });
}
function Qv() {
  Nl = !0, _h(), Sh(), Nl = !1;
}
class lu {
  constructor(r, o, a, c, f, d = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...r], this.onComplete = o, this.name = a, this.motionValue = c, this.element = f, this.isAsync = d;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Bn.add(this), Vl || (Vl = !0, ke.read(_h), ke.resolveKeyframes(Sh))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, name: o, element: a, motionValue: c } = this;
    if (r[0] === null) {
      const f = c == null ? void 0 : c.get(), d = r[r.length - 1];
      if (f !== void 0)
        r[0] = f;
      else if (a && o) {
        const h = a.readValue(o, d);
        h != null && (r[0] = h);
      }
      r[0] === void 0 && (r[0] = d), c && f === void 0 && c.set(r[0]);
    }
    Bv(r);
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
const Xv = (n) => n.startsWith("--");
function bh(n, r, o) {
  Xv(r) ? n.style.setProperty(r, o) : n.style[r] = o;
}
const Zv = {};
function Th(n, r) {
  const o = /* @__PURE__ */ qp(n);
  return () => Zv[r] ?? o();
}
const qv = /* @__PURE__ */ Th(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Ch = /* @__PURE__ */ Th(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), di = ([n, r, o, a]) => `cubic-bezier(${n}, ${r}, ${o}, ${a})`, $f = {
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
function Ph(n, r) {
  if (n)
    return typeof n == "function" ? Ch() ? wh(n, r) : "ease-out" : /* @__PURE__ */ uh(n) ? di(n) : Array.isArray(n) ? n.map((o) => Ph(o, r) || $f.easeOut) : $f[n];
}
function Jv(n, r, o, { delay: a = 0, duration: c = 300, repeat: f = 0, repeatType: d = "loop", ease: h = "easeOut", times: m } = {}, g = void 0) {
  const y = {
    [r]: o
  };
  m && (y.offset = m);
  const v = Ph(h, c);
  Array.isArray(v) && (y.easing = v);
  const x = {
    delay: a,
    duration: c,
    easing: Array.isArray(v) ? "linear" : v,
    fill: "both",
    iterations: f + 1,
    direction: d === "reverse" ? "alternate" : "normal"
  };
  return g && (x.pseudoElement = g), n.animate(y, x);
}
function Eh(n) {
  return typeof n == "function" && "applyToOptions" in n;
}
function e0({ type: n, ...r }) {
  return Eh(n) && Ch() ? n.applyToOptions(r) : (r.duration ?? (r.duration = 300), r.ease ?? (r.ease = "easeOut"), r);
}
class Mh extends au {
  constructor(r) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !r)
      return;
    const { element: o, name: a, keyframes: c, pseudoElement: f, allowFlatten: d = !1, finalKeyframe: h, onComplete: m } = r;
    this.isPseudoElement = !!f, this.allowFlatten = d, this.options = r, xn(typeof r.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const g = e0(r);
    this.animation = Jv(o, a, c, g, f), g.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !f) {
        const y = os(c, this.options, h, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), bh(o, a, y), this.animation.cancel();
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
    var o, a, c;
    const r = (o = this.options) == null ? void 0 : o.element;
    !this.isPseudoElement && (r != null && r.isConnected) && ((c = (a = this.animation).commitStyles) == null || c.call(a));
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
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ lt(r), o && this.animation.pause();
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
  attachTimeline({ timeline: r, rangeStart: o, rangeEnd: a, observe: c }) {
    var f;
    return this.allowFlatten && ((f = this.animation.effect) == null || f.updateTiming({ easing: "linear" })), this.animation.onfinish = null, r && qv() ? (this.animation.timeline = r, o && (this.animation.rangeStart = o), a && (this.animation.rangeEnd = a), St) : c(this);
  }
}
const Ah = {
  anticipate: oh,
  backInOut: ih,
  circInOut: ah
};
function t0(n) {
  return n in Ah;
}
function n0(n) {
  typeof n.ease == "string" && t0(n.ease) && (n.ease = Ah[n.ease]);
}
const fl = 10;
class r0 extends Mh {
  constructor(r) {
    n0(r), kh(r), super(r), r.startTime !== void 0 && r.autoplay !== !1 && (this.startTime = r.startTime), this.options = r;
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
    const { motionValue: o, onUpdate: a, onComplete: c, element: f, ...d } = this.options;
    if (!o)
      return;
    if (r !== void 0) {
      o.set(r);
      return;
    }
    const h = new qo({
      ...d,
      autoplay: !1
    }), m = Math.max(fl, et.now() - this.startTime), g = Bt(0, fl, m - fl), y = h.sample(m).value, { name: v } = this.options;
    f && v && bh(f, v, y), o.setWithVelocity(h.sample(Math.max(0, m - g)).value, y, g), h.stop();
  }
}
const Uf = (n, r) => r === "zIndex" ? !1 : !!(typeof n == "number" || Array.isArray(n) || typeof n == "string" && // It's animatable if we have a string
(Dt.test(n) || n === "0") && // And it contains numbers and/or colors
!n.startsWith("url("));
function i0(n) {
  const r = n[0];
  if (n.length === 1)
    return !0;
  for (let o = 0; o < n.length; o++)
    if (n[o] !== r)
      return !0;
}
function o0(n, r, o, a) {
  const c = n[0];
  if (c === null)
    return !1;
  if (r === "display" || r === "visibility")
    return !0;
  const f = n[n.length - 1], d = Uf(c, r), h = Uf(f, r);
  return xi(d === h, `You are trying to animate ${r} from "${c}" to "${f}". "${d ? f : c}" is not an animatable value.`, "value-not-animatable"), !d || !h ? !1 : i0(n) || (o === "spring" || Eh(o)) && a;
}
function jl(n) {
  n.duration = 0, n.type = "keyframes";
}
const Rh = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), s0 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function a0(n) {
  for (let r = 0; r < n.length; r++)
    if (typeof n[r] == "string" && s0.test(n[r]))
      return !0;
  return !1;
}
const l0 = /* @__PURE__ */ new Set([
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
]), u0 = /* @__PURE__ */ qp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function c0(n) {
  var v;
  const { motionValue: r, name: o, repeatDelay: a, repeatType: c, damping: f, type: d, keyframes: h } = n, m = (v = r == null ? void 0 : r.owner) == null ? void 0 : v.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: g, transformTemplate: y } = r.owner.getProps();
  return u0() && o && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Rh.has(o) || l0.has(o) && a0(h)) && (o !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !g && !a && c !== "mirror" && f !== 0 && d !== "inertia";
}
const d0 = 40;
class f0 extends au {
  constructor({ autoplay: r = !0, delay: o = 0, type: a = "keyframes", repeat: c = 0, repeatDelay: f = 0, repeatType: d = "loop", keyframes: h, name: m, motionValue: g, element: y, ...v }) {
    var E;
    super(), this.stop = () => {
      var R, A;
      this._animation && (this._animation.stop(), (R = this.stopTimeline) == null || R.call(this)), (A = this.keyframeResolver) == null || A.cancel();
    }, this.createdAt = et.now();
    const x = {
      autoplay: r,
      delay: o,
      type: a,
      repeat: c,
      repeatDelay: f,
      repeatType: d,
      name: m,
      motionValue: g,
      element: y,
      ...v
    }, P = (y == null ? void 0 : y.KeyframeResolver) || lu;
    this.keyframeResolver = new P(h, (R, A, j) => this.onKeyframesResolved(R, A, x, !j), m, g, y), (E = this.keyframeResolver) == null || E.scheduleResolve();
  }
  onKeyframesResolved(r, o, a, c) {
    var j, $;
    this.keyframeResolver = void 0;
    const { name: f, type: d, velocity: h, delay: m, isHandoff: g, onUpdate: y } = a;
    this.resolvedAt = et.now();
    let v = !0;
    o0(r, f, d, h) || (v = !1, (kn.instantAnimations || !m) && (y == null || y(os(r, a, o))), r[0] = r[r.length - 1], jl(a), a.repeat = 0);
    const P = {
      startTime: c ? this.resolvedAt ? this.resolvedAt - this.createdAt > d0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: o,
      ...a,
      keyframes: r
    }, E = v && !g && c0(P), R = ($ = (j = P.motionValue) == null ? void 0 : j.owner) == null ? void 0 : $.current;
    let A;
    if (E)
      try {
        A = new r0({
          ...P,
          element: R
        });
      } catch {
        A = new qo(P);
      }
    else
      A = new qo(P);
    A.finished.then(() => {
      this.notifyFinished();
    }).catch(St), this.pendingTimeline && (this.stopTimeline = A.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = A;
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
    return this._animation || ((r = this.keyframeResolver) == null || r.resume(), Qv()), this._animation;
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
function Dh(n, r, o, a = 0, c = 1) {
  const f = Array.from(n).sort((g, y) => g.sortNodePosition(y)).indexOf(r), d = n.size, h = (d - 1) * a;
  return typeof o == "function" ? o(f, d) : c === 1 ? f * a : h - f * a;
}
const Wf = 30, p0 = (n) => !isNaN(parseFloat(n));
class h0 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(r, o = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (a) => {
      var f;
      const c = et.now();
      if (this.updatedAt !== c && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(a), this.current !== this.prev && ((f = this.events.change) == null || f.notify(this.current), this.dependents))
        for (const d of this.dependents)
          d.dirty();
    }, this.hasAnimated = !1, this.setCurrent(r), this.owner = o.owner;
  }
  setCurrent(r) {
    this.current = r, this.updatedAt = et.now(), this.canTrackVelocity === null && r !== void 0 && (this.canTrackVelocity = p0(this.current));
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
    this.events[r] || (this.events[r] = new Jl());
    const a = this.events[r].add(o);
    return r === "change" ? () => {
      a(), ke.read(() => {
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
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || r - this.updatedAt > Wf)
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, Wf);
    return /* @__PURE__ */ Jp(parseFloat(this.current) - parseFloat(this.prevFrameValue), o);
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
  return new h0(n, r);
}
function Vh(n, r) {
  if (n != null && n.inherit && r) {
    const { inherit: o, ...a } = n;
    return { ...r, ...a };
  }
  return n;
}
function uu(n, r) {
  const o = (n == null ? void 0 : n[r]) ?? (n == null ? void 0 : n.default) ?? n;
  return o !== n ? Vh(o, n) : o;
}
const m0 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, g0 = (n) => ({
  type: "spring",
  stiffness: 550,
  damping: n === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), y0 = {
  type: "keyframes",
  duration: 0.8
}, v0 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, w0 = (n, { keyframes: r }) => r.length > 2 ? y0 : _r.has(n) ? n.startsWith("scale") ? g0(r[1]) : m0 : v0, x0 = /* @__PURE__ */ new Set([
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
function k0(n) {
  for (const r in n)
    if (!x0.has(r))
      return !0;
  return !1;
}
const cu = (n, r, o, a = {}, c, f) => (d) => {
  const h = uu(a, n) || {}, m = h.delay || a.delay || 0;
  let { elapsed: g = 0 } = a;
  g = g - /* @__PURE__ */ lt(m);
  const y = {
    keyframes: Array.isArray(o) ? o : [null, o],
    ease: "easeOut",
    velocity: r.getVelocity(),
    ...h,
    delay: -g,
    onUpdate: (x) => {
      r.set(x), h.onUpdate && h.onUpdate(x);
    },
    onComplete: () => {
      d(), h.onComplete && h.onComplete();
    },
    name: n,
    motionValue: r,
    element: f ? void 0 : c
  };
  k0(h) || Object.assign(y, w0(n, y)), y.duration && (y.duration = /* @__PURE__ */ lt(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ lt(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let v = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (jl(y), y.delay === 0 && (v = !0)), (kn.instantAnimations || kn.skipAnimations || c != null && c.shouldSkipAnimations || h.skipAnimations) && (v = !0, jl(y), y.delay = 0), y.allowFlatten = !h.type && !h.ease, v && !f && r.get() !== void 0) {
    const x = os(y.keyframes, h);
    if (x !== void 0) {
      ke.update(() => {
        y.onUpdate(x), y.onComplete();
      });
      return;
    }
  }
  return h.isSync ? new qo(y) : new f0(y);
}, S0 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function _0(n) {
  const r = S0.exec(n);
  if (!r)
    return [,];
  const [, o, a, c] = r;
  return [`--${o ?? a}`, c];
}
const b0 = 4;
function Lh(n, r, o = 1) {
  xn(o <= b0, `Max CSS variable fallback depth detected in property "${n}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [a, c] = _0(n);
  if (!a)
    return;
  const f = window.getComputedStyle(r).getPropertyValue(a);
  if (f) {
    const d = f.trim();
    return Qp(d) ? parseFloat(d) : d;
  }
  return nu(c) ? Lh(c, r, o + 1) : c;
}
function Hf(n) {
  const r = [{}, {}];
  return n == null || n.values.forEach((o, a) => {
    r[0][a] = o.get(), r[1][a] = o.getVelocity();
  }), r;
}
function du(n, r, o, a) {
  if (typeof r == "function") {
    const [c, f] = Hf(a);
    r = r(o !== void 0 ? o : n.custom, c, f);
  }
  if (typeof r == "string" && (r = n.variants && n.variants[r]), typeof r == "function") {
    const [c, f] = Hf(a);
    r = r(o !== void 0 ? o : n.custom, c, f);
  }
  return r;
}
function $n(n, r, o) {
  const a = n.getProps();
  return du(a, r, o !== void 0 ? o : a.custom, n);
}
const Nh = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Sr
]), zl = (n) => Array.isArray(n);
function T0(n, r, o) {
  n.hasValue(r) ? n.getValue(r).set(o) : n.addValue(r, xr(o));
}
function C0(n) {
  return zl(n) ? n[n.length - 1] || 0 : n;
}
function P0(n, r) {
  const o = $n(n, r);
  let { transitionEnd: a = {}, transition: c = {}, ...f } = o || {};
  f = { ...f, ...a };
  for (const d in f) {
    const h = C0(f[d]);
    T0(n, d, h);
  }
}
const Ge = (n) => !!(n && n.getVelocity);
function E0(n) {
  return !!(Ge(n) && n.add);
}
function Il(n, r) {
  const o = n.getValue("willChange");
  if (E0(o))
    return o.add(r);
  if (!o && kn.WillChange) {
    const a = new kn.WillChange("auto");
    n.addValue("willChange", a), a.add(r);
  }
}
function fu(n) {
  return n.replace(/([A-Z])/g, (r) => `-${r.toLowerCase()}`);
}
const M0 = "framerAppearId", jh = "data-" + fu(M0);
function zh(n) {
  return n.props[jh];
}
function A0({ protectedKeys: n, needsAnimating: r }, o) {
  const a = n.hasOwnProperty(o) && r[o] !== !0;
  return r[o] = !1, a;
}
function Ih(n, r, { delay: o = 0, transitionOverride: a, type: c } = {}) {
  let { transition: f, transitionEnd: d, ...h } = r;
  const m = n.getDefaultTransition();
  f = f ? Vh(f, m) : m;
  const g = f == null ? void 0 : f.reduceMotion, y = f == null ? void 0 : f.skipAnimations;
  a && (f = a);
  const v = [], x = c && n.animationState && n.animationState.getState()[c], P = f == null ? void 0 : f.path;
  P && P.animateVisualElement(n, h, f, o, v);
  for (const E in h) {
    const R = n.getValue(E, n.latestValues[E] ?? null), A = h[E];
    if (A === void 0 || x && A0(x, E))
      continue;
    const j = {
      delay: o,
      ...uu(f || {}, E)
    };
    y && (j.skipAnimations = !0);
    const $ = R.get();
    if ($ !== void 0 && !R.isAnimating() && !Array.isArray(A) && A === $ && !j.velocity) {
      ke.update(() => R.set(A));
      continue;
    }
    let O = !1;
    if (window.MotionHandoffAnimation) {
      const se = zh(n);
      if (se) {
        const ie = window.MotionHandoffAnimation(se, E, ke);
        ie !== null && (j.startTime = ie, O = !0);
      }
    }
    Il(n, E);
    const U = g ?? n.shouldReduceMotion;
    R.start(cu(E, R, A, U && Nh.has(E) ? { type: !1 } : j, n, O));
    const J = R.animation;
    J && v.push(J);
  }
  if (d) {
    const E = () => ke.update(() => {
      d && P0(n, d);
    });
    v.length ? Promise.all(v).then(E) : E();
  }
  return v;
}
function Ol(n, r, o = {}) {
  var m;
  const a = $n(n, r, o.type === "exit" ? (m = n.presenceContext) == null ? void 0 : m.custom : void 0);
  let { transition: c = n.getDefaultTransition() || {} } = a || {};
  o.transitionOverride && (c = o.transitionOverride);
  const f = a ? () => Promise.all(Ih(n, a, o)) : () => Promise.resolve(), d = n.variantChildren && n.variantChildren.size ? (g = 0) => {
    const { delayChildren: y = 0, staggerChildren: v, staggerDirection: x } = c;
    return R0(n, r, g, y, v, x, o);
  } : () => Promise.resolve(), { when: h } = c;
  if (h) {
    const [g, y] = h === "beforeChildren" ? [f, d] : [d, f];
    return g().then(() => y());
  } else
    return Promise.all([f(), d(o.delay)]);
}
function R0(n, r, o = 0, a = 0, c = 0, f = 1, d) {
  const h = [];
  for (const m of n.variantChildren)
    m.notify("AnimationStart", r), h.push(Ol(m, r, {
      ...d,
      delay: o + (typeof a == "function" ? 0 : a) + Dh(n.variantChildren, m, a, c, f)
    }).then(() => m.notify("AnimationComplete", r)));
  return Promise.all(h);
}
function D0(n, r, o = {}) {
  n.notify("AnimationStart", r);
  let a;
  if (Array.isArray(r)) {
    const c = r.map((f) => Ol(n, f, o));
    a = Promise.all(c);
  } else if (typeof r == "string")
    a = Ol(n, r, o);
  else {
    const c = typeof r == "function" ? $n(n, r, o.custom) : r;
    a = Promise.all(Ih(n, c, o));
  }
  return a.then(() => {
    n.notify("AnimationComplete", r);
  });
}
const V0 = {
  test: (n) => n === "auto",
  parse: (n) => n
}, Oh = (n) => (r) => r.test(n), Fh = [kr, Q, Ft, Zt, iv, rv, V0], Kf = (n) => Fh.find(Oh(n));
function L0(n) {
  return typeof n == "number" ? n === 0 : n !== null ? n === "none" || n === "0" || Zp(n) : !0;
}
const N0 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function j0(n) {
  const [r, o] = n.slice(0, -1).split("(");
  if (r === "drop-shadow")
    return n;
  const [a] = o.match(ru) || [];
  if (!a)
    return n;
  const c = o.replace(a, "");
  let f = N0.has(r) ? 1 : 0;
  return a !== o && (f *= 100), r + "(" + f + c + ")";
}
const z0 = /\b([a-z-]*)\(.*?\)/gu, Fl = {
  ...Dt,
  getAnimatableNone: (n) => {
    const r = n.match(z0);
    return r ? r.map(j0).join(" ") : n;
  }
}, Bl = {
  ...Dt,
  getAnimatableNone: (n) => {
    const r = Dt.parse(n);
    return Dt.createTransformer(n)(r.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
}, Gf = {
  ...kr,
  transform: Math.round
}, I0 = {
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
  distance: Q,
  translateX: Q,
  translateY: Q,
  translateZ: Q,
  x: Q,
  y: Q,
  z: Q,
  perspective: Q,
  transformPerspective: Q,
  opacity: yi,
  originX: Vf,
  originY: Vf,
  originZ: Q
}, Jo = {
  // Border props
  borderWidth: Q,
  borderTopWidth: Q,
  borderRightWidth: Q,
  borderBottomWidth: Q,
  borderLeftWidth: Q,
  borderRadius: Q,
  borderTopLeftRadius: Q,
  borderTopRightRadius: Q,
  borderBottomRightRadius: Q,
  borderBottomLeftRadius: Q,
  // Positioning props
  width: Q,
  maxWidth: Q,
  height: Q,
  maxHeight: Q,
  top: Q,
  right: Q,
  bottom: Q,
  left: Q,
  inset: Q,
  insetBlock: Q,
  insetBlockStart: Q,
  insetBlockEnd: Q,
  insetInline: Q,
  insetInlineStart: Q,
  insetInlineEnd: Q,
  // Spacing props
  padding: Q,
  paddingTop: Q,
  paddingRight: Q,
  paddingBottom: Q,
  paddingLeft: Q,
  paddingBlock: Q,
  paddingBlockStart: Q,
  paddingBlockEnd: Q,
  paddingInline: Q,
  paddingInlineStart: Q,
  paddingInlineEnd: Q,
  margin: Q,
  marginTop: Q,
  marginRight: Q,
  marginBottom: Q,
  marginLeft: Q,
  marginBlock: Q,
  marginBlockStart: Q,
  marginBlockEnd: Q,
  marginInline: Q,
  marginInlineStart: Q,
  marginInlineEnd: Q,
  // Typography
  fontSize: Q,
  // Misc
  backgroundPositionX: Q,
  backgroundPositionY: Q,
  ...I0,
  zIndex: Gf,
  // SVG
  fillOpacity: yi,
  strokeOpacity: yi,
  numOctaves: Gf
}, O0 = {
  ...Jo,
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
  filter: Fl,
  WebkitFilter: Fl,
  mask: Bl,
  WebkitMask: Bl
}, Bh = (n) => O0[n], F0 = /* @__PURE__ */ new Set([Fl, Bl]);
function $h(n, r) {
  let o = Bh(n);
  return F0.has(o) || (o = Dt), o.getAnimatableNone ? o.getAnimatableNone(r) : void 0;
}
const B0 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function $0(n, r, o) {
  let a = 0, c;
  for (; a < n.length && !c; ) {
    const f = n[a];
    typeof f == "string" && !B0.has(f) && wr(f).values.length && (c = n[a]), a++;
  }
  if (c && o)
    for (const f of r)
      n[f] = $h(o, c);
}
class U0 extends lu {
  constructor(r, o, a, c, f) {
    super(r, o, a, c, f, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, element: o, name: a } = this;
    if (!o || !o.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < r.length; y++) {
      let v = r[y];
      if (typeof v == "string" && (v = v.trim(), nu(v))) {
        const x = Lh(v, o.current);
        x !== void 0 && (r[y] = x), y === r.length - 1 && (this.finalKeyframe = v);
      }
    }
    if (this.resolveNoneKeyframes(), !Nh.has(a) || r.length !== 2)
      return;
    const [c, f] = r, d = Kf(c), h = Kf(f), m = Df(c), g = Df(f);
    if (m !== g && wn[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (d !== h)
      if (Bf(d) && Bf(h))
        for (let y = 0; y < r.length; y++) {
          const v = r[y];
          typeof v == "string" && (r[y] = parseFloat(v));
        }
      else wn[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: r, name: o } = this, a = [];
    for (let c = 0; c < r.length; c++)
      (r[c] === null || L0(r[c])) && a.push(c);
    a.length && $0(r, a, o);
  }
  measureInitialState() {
    const { element: r, unresolvedKeyframes: o, name: a } = this;
    if (!r || !r.current)
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = wn[a](r.measureViewportBox(), window.getComputedStyle(r.current)), o[0] = this.measuredOrigin;
    const c = o[o.length - 1];
    c !== void 0 && r.getValue(a, c).jump(c, !1);
  }
  measureEndState() {
    var h;
    const { element: r, name: o, unresolvedKeyframes: a } = this;
    if (!r || !r.current)
      return;
    const c = r.getValue(o);
    c && c.jump(this.measuredOrigin, !1);
    const f = a.length - 1, d = a[f];
    a[f] = wn[o](r.measureViewportBox(), window.getComputedStyle(r.current)), d !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = d), (h = this.removedTransforms) != null && h.length && this.removedTransforms.forEach(([m, g]) => {
      r.getValue(m).set(g);
    }), this.resolveNoneKeyframes();
  }
}
const pu = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function hu(n, r, o) {
  if (n == null)
    return [];
  if (n instanceof EventTarget)
    return [n];
  if (typeof n == "string") {
    const c = document.querySelectorAll(n);
    return c ? Array.from(c) : [];
  }
  return Array.from(n).filter((a) => a != null);
}
const $l = (n, r) => r && typeof n == "number" ? r.transform(n) : n;
function W0(n) {
  return Xp(n) && "offsetHeight" in n && !("ownerSVGElement" in n);
}
const { schedule: mu } = /* @__PURE__ */ ch(queueMicrotask, !1), Rt = {
  x: !1,
  y: !1
};
function Uh() {
  return Rt.x || Rt.y;
}
function H0(n) {
  return n === "x" || n === "y" ? Rt[n] ? null : (Rt[n] = !0, () => {
    Rt[n] = !1;
  }) : Rt.x || Rt.y ? null : (Rt.x = Rt.y = !0, () => {
    Rt.x = Rt.y = !1;
  });
}
function Wh(n, r) {
  const o = hu(n), a = new AbortController(), c = {
    passive: !0,
    ...r,
    signal: a.signal
  };
  return [o, c, () => a.abort()];
}
function K0(n) {
  return !(n.pointerType === "touch" || Uh());
}
function G0(n, r, o = {}) {
  const [a, c, f] = Wh(n, o);
  return a.forEach((d) => {
    let h = !1, m = !1, g;
    const y = () => {
      d.removeEventListener("pointerleave", E);
    }, v = (A) => {
      g && (g(A), g = void 0), y();
    }, x = (A) => {
      h = !1, window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", x), m && (m = !1, v(A));
    }, P = () => {
      h = !0, window.addEventListener("pointerup", x, c), window.addEventListener("pointercancel", x, c);
    }, E = (A) => {
      if (A.pointerType !== "touch") {
        if (h) {
          m = !0;
          return;
        }
        v(A);
      }
    }, R = (A) => {
      if (!K0(A))
        return;
      m = !1;
      const j = r(d, A);
      typeof j == "function" && (g = j, d.addEventListener("pointerleave", E, c));
    };
    d.addEventListener("pointerenter", R, c), d.addEventListener("pointerdown", P, c);
  }), f;
}
const Hh = (n, r) => r ? n === r ? !0 : Hh(n, r.parentElement) : !1, gu = (n) => n.pointerType === "mouse" ? typeof n.button != "number" || n.button <= 0 : n.isPrimary !== !1, Y0 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Q0(n) {
  return Y0.has(n.tagName) || n.isContentEditable === !0;
}
const X0 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Z0(n) {
  return X0.has(n.tagName) || n.isContentEditable === !0;
}
const $o = /* @__PURE__ */ new WeakSet();
function Yf(n) {
  return (r) => {
    r.key === "Enter" && n(r);
  };
}
function pl(n, r) {
  n.dispatchEvent(new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 }));
}
const q0 = (n, r) => {
  const o = n.currentTarget;
  if (!o)
    return;
  const a = Yf(() => {
    if ($o.has(o))
      return;
    pl(o, "down");
    const c = Yf(() => {
      pl(o, "up");
    }), f = () => pl(o, "cancel");
    o.addEventListener("keyup", c, r), o.addEventListener("blur", f, r);
  });
  o.addEventListener("keydown", a, r), o.addEventListener("blur", () => o.removeEventListener("keydown", a), r);
};
function Qf(n) {
  return gu(n) && !Uh();
}
const Xf = /* @__PURE__ */ new WeakSet();
function J0(n, r, o = {}) {
  const [a, c, f] = Wh(n, o), d = (h) => {
    const m = h.currentTarget;
    if (!Qf(h) || Xf.has(h))
      return;
    $o.add(m), o.stopPropagation && Xf.add(h);
    const g = r(m, h), y = { ...c, capture: !0 }, v = (E, R) => {
      window.removeEventListener("pointerup", x, y), window.removeEventListener("pointercancel", P, y), $o.has(m) && $o.delete(m), Qf(E) && typeof g == "function" && g(E, { success: R });
    }, x = (E) => {
      v(E, m === window || m === document || o.useGlobalTarget || Hh(m, E.target));
    }, P = (E) => {
      v(E, !1);
    };
    window.addEventListener("pointerup", x, y), window.addEventListener("pointercancel", P, y);
  };
  return a.forEach((h) => {
    (o.useGlobalTarget ? window : h).addEventListener("pointerdown", d, c), W0(h) && (h.addEventListener("focus", (g) => q0(g, c)), !Q0(h) && !h.hasAttribute("tabindex") && (h.tabIndex = 0));
  }), f;
}
function yu(n) {
  return Xp(n) && "ownerSVGElement" in n;
}
const Uo = /* @__PURE__ */ new WeakMap();
let vn;
const Kh = (n, r, o) => (a, c) => c && c[0] ? c[0][n + "Size"] : yu(a) && "getBBox" in a ? a.getBBox()[r] : a[o], ew = /* @__PURE__ */ Kh("inline", "width", "offsetWidth"), tw = /* @__PURE__ */ Kh("block", "height", "offsetHeight");
function nw({ target: n, borderBoxSize: r }) {
  var o;
  (o = Uo.get(n)) == null || o.forEach((a) => {
    a(n, {
      get width() {
        return ew(n, r);
      },
      get height() {
        return tw(n, r);
      }
    });
  });
}
function rw(n) {
  n.forEach(nw);
}
function iw() {
  typeof ResizeObserver > "u" || (vn = new ResizeObserver(rw));
}
function ow(n, r) {
  vn || iw();
  const o = hu(n);
  return o.forEach((a) => {
    let c = Uo.get(a);
    c || (c = /* @__PURE__ */ new Set(), Uo.set(a, c)), c.add(r), vn == null || vn.observe(a);
  }), () => {
    o.forEach((a) => {
      const c = Uo.get(a);
      c == null || c.delete(r), c != null && c.size || vn == null || vn.unobserve(a);
    });
  };
}
const Wo = /* @__PURE__ */ new Set();
let yr;
function sw() {
  yr = () => {
    const n = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Wo.forEach((r) => r(n));
  }, window.addEventListener("resize", yr);
}
function aw(n) {
  return Wo.add(n), yr || sw(), () => {
    Wo.delete(n), !Wo.size && typeof yr == "function" && (window.removeEventListener("resize", yr), yr = void 0);
  };
}
function Zf(n, r) {
  return typeof n == "function" ? aw(n) : ow(n, r);
}
function lw(n) {
  return yu(n) && n.tagName === "svg";
}
const uw = [...Fh, ze, Dt], cw = (n) => uw.find(Oh(n)), qf = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), vr = () => ({
  x: qf(),
  y: qf()
}), Jf = () => ({ min: 0, max: 0 }), Fe = () => ({
  x: Jf(),
  y: Jf()
}), dw = /* @__PURE__ */ new WeakMap();
function ss(n) {
  return n !== null && typeof n == "object" && typeof n.start == "function";
}
function vi(n) {
  return typeof n == "string" || Array.isArray(n);
}
const vu = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], wu = ["initial", ...vu];
function as(n) {
  return ss(n.animate) || wu.some((r) => vi(n[r]));
}
function Gh(n) {
  return !!(as(n) || n.variants);
}
function fw(n, r, o) {
  for (const a in r) {
    const c = r[a], f = o[a];
    if (Ge(c))
      n.addValue(a, c);
    else if (Ge(f))
      n.addValue(a, xr(c, { owner: n }));
    else if (f !== c)
      if (n.hasValue(a)) {
        const d = n.getValue(a);
        d.liveStyle === !0 ? d.jump(c) : d.hasAnimated || d.set(c);
      } else {
        const d = n.getStaticValue(a);
        n.addValue(a, xr(d !== void 0 ? d : c, { owner: n }));
      }
  }
  for (const a in o)
    r[a] === void 0 && n.removeValue(a);
  return r;
}
const es = { current: null }, xu = { current: !1 }, pw = typeof window < "u";
function Yh() {
  if (xu.current = !0, !!pw)
    if (window.matchMedia) {
      const n = window.matchMedia("(prefers-reduced-motion)"), r = () => es.current = n.matches;
      n.addEventListener("change", r), r();
    } else
      es.current = !1;
}
const ep = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let ts = {};
function Qh(n) {
  ts = n;
}
function hw() {
  return ts;
}
class mw {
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
  constructor({ parent: r, props: o, presenceContext: a, reducedMotionConfig: c, skipAnimations: f, blockInitialAnimation: d, visualState: h }, m = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = lu, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const P = et.now();
      this.renderScheduledAt < P && (this.renderScheduledAt = P, ke.render(this.render, !1, !0));
    };
    const { latestValues: g, renderState: y } = h;
    this.latestValues = g, this.baseTarget = { ...g }, this.initialValues = o.initial ? { ...g } : {}, this.renderState = y, this.parent = r, this.props = o, this.presenceContext = a, this.depth = r ? r.depth + 1 : 0, this.reducedMotionConfig = c, this.skipAnimationsConfig = f, this.options = m, this.blockInitialAnimation = !!d, this.isControllingVariants = as(o), this.isVariantNode = Gh(o), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(r && r.current);
    const { willChange: v, ...x } = this.scrapeMotionValuesFromProps(o, {}, this);
    for (const P in x) {
      const E = x[P];
      g[P] !== void 0 && Ge(E) && E.set(g[P]);
    }
  }
  mount(r) {
    var o, a;
    if (this.hasBeenMounted)
      for (const c in this.initialValues)
        (o = this.values.get(c)) == null || o.jump(this.initialValues[c]), this.latestValues[c] = this.initialValues[c];
    this.current = r, dw.set(r, this), this.projection && !this.projection.instance && this.projection.mount(r), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((c, f) => this.bindToMotionValue(f, c)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (xu.current || Yh(), this.shouldReduceMotion = es.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (a = this.parent) == null || a.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var r;
    this.projection && this.projection.unmount(), Sn(this.notifyUpdate), Sn(this.render), this.valueSubscriptions.forEach((o) => o()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (r = this.parent) == null || r.removeChild(this);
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
    if (this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)(), o.accelerate && Rh.has(r) && this.current instanceof HTMLElement) {
      const { factory: d, keyframes: h, times: m, ease: g, duration: y } = o.accelerate, v = new Mh({
        element: this.current,
        name: r,
        keyframes: h,
        times: m,
        ease: g,
        duration: /* @__PURE__ */ lt(y)
      }), x = d(v);
      this.valueSubscriptions.set(r, () => {
        x(), v.cancel();
      });
      return;
    }
    const a = _r.has(r);
    a && this.onBindTransform && this.onBindTransform();
    const c = o.on("change", (d) => {
      this.latestValues[r] = d, this.props.onUpdate && ke.preRender(this.notifyUpdate), a && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let f;
    typeof window < "u" && window.MotionCheckAppearSync && (f = window.MotionCheckAppearSync(this, r, o)), this.valueSubscriptions.set(r, () => {
      c(), f && f();
    });
  }
  sortNodePosition(r) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== r.type ? 0 : this.sortInstanceNodePosition(this.current, r.current);
  }
  updateFeatures() {
    let r = "animation";
    for (r in ts) {
      const o = ts[r];
      if (!o)
        continue;
      const { isEnabled: a, Feature: c } = o;
      if (!this.features[r] && c && a(this.props) && (this.features[r] = new c(this)), this.features[r]) {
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
    for (let a = 0; a < ep.length; a++) {
      const c = ep[a];
      this.propEventSubscriptions[c] && (this.propEventSubscriptions[c](), delete this.propEventSubscriptions[c]);
      const f = "on" + c, d = r[f];
      d && (this.propEventSubscriptions[c] = this.on(c, d));
    }
    this.prevMotionValues = fw(this, this.scrapeMotionValuesFromProps(r, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return a != null && (typeof a == "string" && (Qp(a) || Zp(a)) ? a = parseFloat(a) : !cw(a) && Dt.test(o) && (a = $h(r, o)), this.setBaseTarget(r, Ge(a) ? a.get() : a)), Ge(a) ? a.get() : a;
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
      const d = du(this.props, o, (f = this.presenceContext) == null ? void 0 : f.custom);
      d && (a = d[r]);
    }
    if (o && a !== void 0)
      return a;
    const c = this.getBaseTargetFromProps(this.props, r);
    return c !== void 0 && !Ge(c) ? c : this.initialValues[r] !== void 0 && a === void 0 ? void 0 : this.baseTarget[r];
  }
  on(r, o) {
    return this.events[r] || (this.events[r] = new Jl()), this.events[r].add(o);
  }
  notify(r, ...o) {
    this.events[r] && this.events[r].notify(...o);
  }
  scheduleRenderMicrotask() {
    mu.render(this.render);
  }
}
class Xh extends mw {
  constructor() {
    super(...arguments), this.KeyframeResolver = U0;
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
function Zh({ top: n, left: r, right: o, bottom: a }) {
  return {
    x: { min: r, max: o },
    y: { min: n, max: a }
  };
}
function gw({ x: n, y: r }) {
  return { top: r.min, right: n.max, bottom: r.max, left: n.min };
}
function yw(n, r) {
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
function hl(n) {
  return n === void 0 || n === 1;
}
function Ul({ scale: n, scaleX: r, scaleY: o }) {
  return !hl(n) || !hl(r) || !hl(o);
}
function In(n) {
  return Ul(n) || qh(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY;
}
function qh(n) {
  return tp(n.x) || tp(n.y);
}
function tp(n) {
  return n && n !== "0%";
}
function ns(n, r, o) {
  const a = n - o, c = r * a;
  return o + c;
}
function np(n, r, o, a, c) {
  return c !== void 0 && (n = ns(n, c, a)), ns(n, o, a) + r;
}
function Wl(n, r = 0, o = 1, a, c) {
  n.min = np(n.min, r, o, a, c), n.max = np(n.max, r, o, a, c);
}
function Jh(n, { x: r, y: o }) {
  Wl(n.x, r.translate, r.scale, r.originPoint), Wl(n.y, o.translate, o.scale, o.originPoint);
}
const rp = 0.999999999999, ip = 1.0000000000001;
function vw(n, r, o, a = !1) {
  var h;
  const c = o.length;
  if (!c)
    return;
  r.x = r.y = 1;
  let f, d;
  for (let m = 0; m < c; m++) {
    f = o[m], d = f.projectionDelta;
    const { visualElement: g } = f.options;
    g && g.props.style && g.props.style.display === "contents" || (a && f.options.layoutScroll && f.scroll && f !== f.root && (Ot(n.x, -f.scroll.offset.x), Ot(n.y, -f.scroll.offset.y)), d && (r.x *= d.x.scale, r.y *= d.y.scale, Jh(n, d)), a && In(f.latestValues) && Ho(n, f.latestValues, (h = f.layout) == null ? void 0 : h.layoutBox));
  }
  r.x < ip && r.x > rp && (r.x = 1), r.y < ip && r.y > rp && (r.y = 1);
}
function Ot(n, r) {
  n.min += r, n.max += r;
}
function op(n, r, o, a, c = 0.5) {
  const f = xe(n.min, n.max, c);
  Wl(n, r, o, f, a);
}
function sp(n, r) {
  return typeof n == "string" ? parseFloat(n) / 100 * (r.max - r.min) : n;
}
function Ho(n, r, o) {
  const a = o ?? n;
  op(n.x, sp(r.x, a.x), r.scaleX, r.scale, r.originX), op(n.y, sp(r.y, a.y), r.scaleY, r.scale, r.originY);
}
function em(n, r) {
  return Zh(yw(n.getBoundingClientRect(), r));
}
function ww(n, r, o) {
  const a = em(n, o), { scroll: c } = r;
  return c && (Ot(a.x, c.offset.x), Ot(a.y, c.offset.y)), a;
}
const xw = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, kw = Sr.length;
function Sw(n, r, o) {
  let a = "", c = !0;
  for (let d = 0; d < kw; d++) {
    const h = Sr[d], m = n[h];
    if (m === void 0)
      continue;
    let g = !0;
    if (typeof m == "number")
      g = m === (h.startsWith("scale") ? 1 : 0);
    else {
      const y = parseFloat(m);
      g = h.startsWith("scale") ? y === 1 : y === 0;
    }
    if (!g || o) {
      const y = $l(m, Jo[h]);
      if (!g) {
        c = !1;
        const v = xw[h] || h;
        a += `${v}(${y}) `;
      }
      o && (r[h] = y);
    }
  }
  const f = n.pathRotation;
  return f && (c = !1, a += `rotate(${$l(f, Jo.pathRotation)}) `), a = a.trim(), o ? a = o(r, c ? "" : a) : c && (a = "none"), a;
}
function ku(n, r, o) {
  const { style: a, vars: c, transformOrigin: f } = n;
  let d = !1, h = !1;
  for (const m in r) {
    const g = r[m];
    if (_r.has(m)) {
      d = !0;
      continue;
    } else if (fh(m)) {
      c[m] = g;
      continue;
    } else {
      const y = $l(g, Jo[m]);
      m.startsWith("origin") ? (h = !0, f[m] = y) : a[m] = y;
    }
  }
  if (r.transform || (d || o ? a.transform = Sw(r, n.transform, o) : a.transform && (a.transform = "none")), h) {
    const { originX: m = "50%", originY: g = "50%", originZ: y = 0 } = f;
    a.transformOrigin = `${m} ${g} ${y}`;
  }
}
function tm(n, { style: r, vars: o }, a, c) {
  const f = n.style;
  let d;
  for (d in r)
    f[d] = r[d];
  c == null || c.applyProjectionStyles(f, a);
  for (d in o)
    f.setProperty(d, o[d]);
}
function ap(n, r) {
  return r.max === r.min ? 0 : n / (r.max - r.min) * 100;
}
const ci = {
  correct: (n, r) => {
    if (!r.target)
      return n;
    if (typeof n == "string")
      if (Q.test(n))
        n = parseFloat(n);
      else
        return n;
    const o = ap(n, r.target.x), a = ap(n, r.target.y);
    return `${o}% ${a}%`;
  }
}, _w = {
  correct: (n, { treeScale: r, projectionDelta: o }) => {
    const a = n, c = Dt.parse(n);
    if (c.length > 5)
      return a;
    const f = Dt.createTransformer(n), d = typeof c[0] != "number" ? 1 : 0, h = o.x.scale * r.x, m = o.y.scale * r.y;
    c[0 + d] /= h, c[1 + d] /= m;
    const g = xe(h, m, 0.5);
    return typeof c[2 + d] == "number" && (c[2 + d] /= g), typeof c[3 + d] == "number" && (c[3 + d] /= g), f(c);
  }
}, Hl = {
  borderRadius: {
    ...ci,
    applyTo: [...pu]
  },
  borderTopLeftRadius: ci,
  borderTopRightRadius: ci,
  borderBottomLeftRadius: ci,
  borderBottomRightRadius: ci,
  boxShadow: _w
};
function nm(n, { layout: r, layoutId: o }) {
  return _r.has(n) || n.startsWith("origin") || (r || o !== void 0) && (!!Hl[n] || n === "opacity");
}
function Su(n, r, o) {
  var d;
  const a = n.style, c = r == null ? void 0 : r.style, f = {};
  if (!a)
    return f;
  for (const h in a)
    (Ge(a[h]) || c && Ge(c[h]) || nm(h, n) || ((d = o == null ? void 0 : o.getValue(h)) == null ? void 0 : d.liveStyle) !== void 0) && (f[h] = a[h]);
  return f;
}
function bw(n) {
  return window.getComputedStyle(n);
}
class Tw extends Xh {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = tm;
  }
  mount(r) {
    xn(!!r.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(r);
  }
  readValueFromInstance(r, o) {
    var a;
    if (_r.has(o))
      return (a = this.projection) != null && a.isProjecting ? Rl(o) : Wv(r, o);
    {
      const c = bw(r), f = (fh(o) ? c.getPropertyValue(o) : c[o]) || 0;
      return typeof f == "string" ? f.trim() : f;
    }
  }
  measureInstanceViewportBox(r, { transformPagePoint: o }) {
    return em(r, o);
  }
  build(r, o, a) {
    ku(r, o, a.transformTemplate);
  }
  scrapeMotionValuesFromProps(r, o, a) {
    return Su(r, o, a);
  }
}
const Cw = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Pw = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Ew(n, r, o = 1, a = 0, c = !0) {
  n.pathLength = 1;
  const f = c ? Cw : Pw;
  n[f.offset] = `${-a}`, n[f.array] = `${r} ${o}`;
}
const Mw = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function rm(n, {
  attrX: r,
  attrY: o,
  attrScale: a,
  pathLength: c,
  pathSpacing: f = 1,
  pathOffset: d = 0,
  // This is object creation, which we try to avoid per-frame.
  ...h
}, m, g, y) {
  if (ku(n, h, g), m) {
    n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
    return;
  }
  n.attrs = n.style, n.style = {};
  const { attrs: v, style: x } = n;
  v.transform && (x.transform = v.transform, delete v.transform), (x.transform || v.transformOrigin) && (x.transformOrigin = v.transformOrigin ?? "50% 50%", delete v.transformOrigin), x.transform && (x.transformBox = (y == null ? void 0 : y.transformBox) ?? "fill-box", delete v.transformBox);
  for (const P of Mw)
    v[P] !== void 0 && (x[P] = v[P], delete v[P]);
  r !== void 0 && (v.x = r), o !== void 0 && (v.y = o), a !== void 0 && (v.scale = a), c !== void 0 && Ew(v, c, f, d, !1);
}
const im = /* @__PURE__ */ new Set([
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
]), om = (n) => typeof n == "string" && n.toLowerCase() === "svg";
function Aw(n, r, o, a) {
  tm(n, r, void 0, a);
  for (const c in r.attrs)
    n.setAttribute(im.has(c) ? c : fu(c), r.attrs[c]);
}
function sm(n, r, o) {
  const a = Su(n, r, o);
  for (const c in n)
    if (Ge(n[c]) || Ge(r[c])) {
      const f = Sr.indexOf(c) !== -1 ? "attr" + c.charAt(0).toUpperCase() + c.substring(1) : c;
      a[f] = n[c];
    }
  return a;
}
class Rw extends Xh {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Fe;
  }
  getBaseTargetFromProps(r, o) {
    return r[o];
  }
  readValueFromInstance(r, o) {
    if (_r.has(o)) {
      const a = Bh(o);
      return a && a.default || 0;
    }
    return o = im.has(o) ? o : fu(o), r.getAttribute(o);
  }
  scrapeMotionValuesFromProps(r, o, a) {
    return sm(r, o, a);
  }
  build(r, o, a) {
    rm(r, o, this.isSVGTag, a.transformTemplate, a.style);
  }
  renderInstance(r, o, a, c) {
    Aw(r, o, a, c);
  }
  mount(r) {
    this.isSVGTag = om(r.tagName), super.mount(r);
  }
}
const Dw = wu.length;
function am(n) {
  if (!n)
    return;
  if (!n.isControllingVariants) {
    const o = n.parent ? am(n.parent) || {} : {};
    return n.props.initial !== void 0 && (o.initial = n.props.initial), o;
  }
  const r = {};
  for (let o = 0; o < Dw; o++) {
    const a = wu[o], c = n.props[a];
    (vi(c) || c === !1) && (r[a] = c);
  }
  return r;
}
function lm(n, r) {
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
const Vw = [...vu].reverse(), Lw = vu.length;
function Nw(n) {
  return (r) => Promise.all(r.map(({ animation: o, options: a }) => D0(n, o, a)));
}
function jw(n) {
  let r = Nw(n), o = lp(), a = !0, c = !1;
  const f = (g) => (y, v) => {
    var P;
    const x = $n(n, v, g === "exit" ? (P = n.presenceContext) == null ? void 0 : P.custom : void 0);
    if (x) {
      const { transition: E, transitionEnd: R, ...A } = x;
      y = { ...y, ...A, ...R };
    }
    return y;
  };
  function d(g) {
    r = g(n);
  }
  function h(g) {
    const { props: y } = n, v = am(n.parent) || {}, x = [], P = /* @__PURE__ */ new Set();
    let E = {}, R = 1 / 0;
    for (let j = 0; j < Lw; j++) {
      const $ = Vw[j], O = o[$], U = y[$] !== void 0 ? y[$] : v[$], J = vi(U), se = $ === g ? O.isActive : null;
      se === !1 && (R = j);
      let ie = U === v[$] && U !== y[$] && J;
      if (ie && (a || c) && n.manuallyAnimateOnMount && (ie = !1), O.protectedKeys = { ...E }, // If it isn't active and hasn't *just* been set as inactive
      !O.isActive && se === null || // If we didn't and don't have any defined prop for this animation type
      !U && !O.prevProp || // Or if the prop doesn't define an animation
      ss(U) || typeof U == "boolean")
        continue;
      if ($ === "exit" && O.isActive && se !== !0) {
        O.prevResolvedValues && (E = {
          ...E,
          ...O.prevResolvedValues
        });
        continue;
      }
      const F = zw(O.prevProp, U);
      let ee = F || // If we're making this variant active, we want to always make it active
      $ === g && O.isActive && !ie && J || // If we removed a higher-priority variant (i is in reverse order)
      j > R && J, B = !1;
      const he = Array.isArray(U) ? U : [U];
      let ae = he.reduce(f($), {});
      se === !1 && (ae = {});
      const { prevResolvedValues: fe = {} } = O, oe = {
        ...fe,
        ...ae
      }, De = (z) => {
        ee = !0, P.has(z) && (B = !0, P.delete(z)), O.needsAnimating[z] = !0;
        const X = n.getValue(z);
        X && (X.liveStyle = !1);
      };
      for (const z in oe) {
        const X = ae[z], W = fe[z];
        if (E.hasOwnProperty(z))
          continue;
        let _ = !1;
        zl(X) && zl(W) ? _ = !lm(X, W) || F : _ = X !== W, _ ? X != null ? De(z) : P.add(z) : X !== void 0 && P.has(z) ? De(z) : O.protectedKeys[z] = !0;
      }
      O.prevProp = U, O.prevResolvedValues = ae, O.isActive && (E = { ...E, ...ae }), (a || c) && n.blockInitialAnimation && (ee = !1);
      const le = ie && F;
      ee && (!le || B) && x.push(...he.map((z) => {
        const X = { type: $ };
        if (typeof z == "string" && (a || c) && !le && n.manuallyAnimateOnMount && n.parent) {
          const { parent: W } = n, _ = $n(W, z);
          if (W.enteringChildren && _) {
            const { delayChildren: D } = _.transition || {};
            X.delay = Dh(W.enteringChildren, n, D);
          }
        }
        return {
          animation: z,
          options: X
        };
      }));
    }
    if (P.size) {
      const j = {};
      if (typeof y.initial != "boolean") {
        const $ = $n(n, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        $ && $.transition && (j.transition = $.transition);
      }
      P.forEach(($) => {
        const O = n.getBaseTarget($), U = n.getValue($);
        U && (U.liveStyle = !0), j[$] = O ?? null;
      }), x.push({ animation: j });
    }
    let A = !!x.length;
    return a && (y.initial === !1 || y.initial === y.animate) && !n.manuallyAnimateOnMount && (A = !1), a = !1, c = !1, A ? r(x) : Promise.resolve();
  }
  function m(g, y) {
    var x;
    if (o[g].isActive === y)
      return Promise.resolve();
    (x = n.variantChildren) == null || x.forEach((P) => {
      var E;
      return (E = P.animationState) == null ? void 0 : E.setActive(g, y);
    }), o[g].isActive = y;
    const v = h(g);
    for (const P in o)
      o[P].protectedKeys = {};
    return v;
  }
  return {
    animateChanges: h,
    setActive: m,
    setAnimateFunction: d,
    getState: () => o,
    reset: () => {
      o = lp(), c = !0;
    }
  };
}
function zw(n, r) {
  return typeof r == "string" ? r !== n : Array.isArray(r) ? !lm(r, n) : !1;
}
function zn(n = !1) {
  return {
    isActive: n,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function lp() {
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
function Kl(n, r) {
  n.min = r.min, n.max = r.max;
}
function At(n, r) {
  Kl(n.x, r.x), Kl(n.y, r.y);
}
function up(n, r) {
  n.translate = r.translate, n.scale = r.scale, n.originPoint = r.originPoint, n.origin = r.origin;
}
const um = 1e-4, Iw = 1 - um, Ow = 1 + um, cm = 0.01, Fw = 0 - cm, Bw = 0 + cm;
function tt(n) {
  return n.max - n.min;
}
function $w(n, r, o) {
  return Math.abs(n - r) <= o;
}
function cp(n, r, o, a = 0.5) {
  n.origin = a, n.originPoint = xe(r.min, r.max, n.origin), n.scale = tt(o) / tt(r), n.translate = xe(o.min, o.max, n.origin) - n.originPoint, (n.scale >= Iw && n.scale <= Ow || isNaN(n.scale)) && (n.scale = 1), (n.translate >= Fw && n.translate <= Bw || isNaN(n.translate)) && (n.translate = 0);
}
function hi(n, r, o, a) {
  cp(n.x, r.x, o.x, a ? a.originX : void 0), cp(n.y, r.y, o.y, a ? a.originY : void 0);
}
function dp(n, r, o, a = 0) {
  const c = a ? xe(o.min, o.max, a) : o.min;
  n.min = c + r.min, n.max = n.min + tt(r);
}
function Uw(n, r, o, a) {
  dp(n.x, r.x, o.x, a == null ? void 0 : a.x), dp(n.y, r.y, o.y, a == null ? void 0 : a.y);
}
function fp(n, r, o, a = 0) {
  const c = a ? xe(o.min, o.max, a) : o.min;
  n.min = r.min - c, n.max = n.min + tt(r);
}
function rs(n, r, o, a) {
  fp(n.x, r.x, o.x, a == null ? void 0 : a.x), fp(n.y, r.y, o.y, a == null ? void 0 : a.y);
}
function pp(n, r, o, a, c) {
  return n -= r, n = ns(n, 1 / o, a), c !== void 0 && (n = ns(n, 1 / c, a)), n;
}
function Ww(n, r = 0, o = 1, a = 0.5, c, f = n, d = n) {
  if (Ft.test(r) && (r = parseFloat(r), r = xe(d.min, d.max, r / 100) - d.min), typeof r != "number")
    return;
  let h = xe(f.min, f.max, a);
  n === f && (h -= r), n.min = pp(n.min, r, o, h, c), n.max = pp(n.max, r, o, h, c);
}
function hp(n, r, [o, a, c], f, d) {
  Ww(n, r[o], r[a], r[c], r.scale, f, d);
}
const Hw = ["x", "scaleX", "originX"], Kw = ["y", "scaleY", "originY"];
function mp(n, r, o, a) {
  hp(n.x, r, Hw, o ? o.x : void 0, a ? a.x : void 0), hp(n.y, r, Kw, o ? o.y : void 0, a ? a.y : void 0);
}
function gp(n) {
  return n.translate === 0 && n.scale === 1;
}
function dm(n) {
  return gp(n.x) && gp(n.y);
}
function yp(n, r) {
  return n.min === r.min && n.max === r.max;
}
function Gw(n, r) {
  return yp(n.x, r.x) && yp(n.y, r.y);
}
function vp(n, r) {
  return Math.round(n.min) === Math.round(r.min) && Math.round(n.max) === Math.round(r.max);
}
function fm(n, r) {
  return vp(n.x, r.x) && vp(n.y, r.y);
}
function wp(n) {
  return tt(n.x) / tt(n.y);
}
function xp(n, r) {
  return n.translate === r.translate && n.scale === r.scale && n.originPoint === r.originPoint;
}
function It(n) {
  return [n("x"), n("y")];
}
function Yw(n, r, o) {
  let a = "";
  const c = n.x.translate / r.x, f = n.y.translate / r.y, d = (o == null ? void 0 : o.z) || 0;
  if ((c || f || d) && (a = `translate3d(${c}px, ${f}px, ${d}px) `), (r.x !== 1 || r.y !== 1) && (a += `scale(${1 / r.x}, ${1 / r.y}) `), o) {
    const { transformPerspective: g, rotate: y, pathRotation: v, rotateX: x, rotateY: P, skewX: E, skewY: R } = o;
    g && (a = `perspective(${g}px) ${a}`), y && (a += `rotate(${y}deg) `), v && (a += `rotate(${v}deg) `), x && (a += `rotateX(${x}deg) `), P && (a += `rotateY(${P}deg) `), E && (a += `skewX(${E}deg) `), R && (a += `skewY(${R}deg) `);
  }
  const h = n.x.scale * r.x, m = n.y.scale * r.y;
  return (h !== 1 || m !== 1) && (a += `scale(${h}, ${m})`), a || "none";
}
const Qw = pu.length, kp = (n) => typeof n == "string" ? parseFloat(n) : n, Sp = (n) => typeof n == "number" || Q.test(n);
function Xw(n, r, o, a, c, f) {
  c ? (n.opacity = xe(0, o.opacity ?? 1, Zw(a)), n.opacityExit = xe(r.opacity ?? 1, 0, qw(a))) : f && (n.opacity = xe(r.opacity ?? 1, o.opacity ?? 1, a));
  for (let d = 0; d < Qw; d++) {
    const h = pu[d];
    let m = _p(r, h), g = _p(o, h);
    if (m === void 0 && g === void 0)
      continue;
    m || (m = 0), g || (g = 0), m === 0 || g === 0 || Sp(m) === Sp(g) ? (n[h] = Math.max(xe(kp(m), kp(g), a), 0), (Ft.test(g) || Ft.test(m)) && (n[h] += "%")) : n[h] = g;
  }
  (r.rotate || o.rotate) && (n.rotate = xe(r.rotate || 0, o.rotate || 0, a));
}
function _p(n, r) {
  return n[r] !== void 0 ? n[r] : n.borderRadius;
}
const Zw = /* @__PURE__ */ pm(0, 0.5, sh), qw = /* @__PURE__ */ pm(0.5, 0.95, St);
function pm(n, r, o) {
  return (a) => a < n ? 0 : a > r ? 1 : o(/* @__PURE__ */ gi(n, r, a));
}
function Jw(n, r, o) {
  const a = Ge(n) ? n : xr(n);
  return a.start(cu("", a, r, o)), a.animation;
}
function wi(n, r, o, a = { passive: !0 }) {
  return n.addEventListener(r, o, a), () => n.removeEventListener(r, o, a);
}
const ex = (n, r) => n.depth - r.depth;
class tx {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(r) {
    ql(this.children, r), this.isDirty = !0;
  }
  remove(r) {
    Yo(this.children, r), this.isDirty = !0;
  }
  forEach(r) {
    this.isDirty && this.children.sort(ex), this.isDirty = !1, this.children.forEach(r);
  }
}
function nx(n, r) {
  const o = et.now(), a = ({ timestamp: c }) => {
    const f = c - o;
    f >= r && (Sn(a), n(f - r));
  };
  return ke.setup(a, !0), () => Sn(a);
}
function Ko(n) {
  return Ge(n) ? n.get() : n;
}
class rx {
  constructor() {
    this.members = [];
  }
  add(r) {
    ql(this.members, r);
    for (let o = this.members.length - 1; o >= 0; o--) {
      const a = this.members[o];
      if (a === r || a === this.lead || a === this.prevLead)
        continue;
      const c = a.instance;
      (!c || c.isConnected === !1) && !a.snapshot && (Yo(this.members, a), a.unmount());
    }
    r.scheduleRender();
  }
  remove(r) {
    if (Yo(this.members, r), r === this.prevLead && (this.prevLead = void 0), r === this.lead) {
      const o = this.members[this.members.length - 1];
      o && this.promote(o);
    }
  }
  relegate(r) {
    var o;
    for (let a = this.members.indexOf(r) - 1; a >= 0; a--) {
      const c = this.members[a];
      if (c.isPresent !== !1 && ((o = c.instance) == null ? void 0 : o.isConnected) !== !1)
        return this.promote(c), !0;
    }
    return !1;
  }
  promote(r, o) {
    var c;
    const a = this.lead;
    if (r !== a && (this.prevLead = a, this.lead = r, r.show(), a)) {
      a.updateSnapshot(), r.scheduleRender();
      const { layoutDependency: f } = a.options, { layoutDependency: d } = r.options;
      (f === void 0 || f !== d) && (r.resumeFrom = a, o && (a.preserveOpacity = !0), a.snapshot && (r.snapshot = a.snapshot, r.snapshot.latestValues = a.animationValues || a.latestValues), (c = r.root) != null && c.isUpdating && (r.isLayoutDirty = !0)), r.options.crossfade === !1 && a.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((r) => {
      var o, a, c, f, d;
      (a = (o = r.options).onExitComplete) == null || a.call(o), (d = (c = r.resumingFrom) == null ? void 0 : (f = c.options).onExitComplete) == null || d.call(f);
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
const Go = {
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
}, ml = ["", "X", "Y", "Z"], ix = 1e3;
let ox = 0;
function gl(n, r, o, a) {
  const { latestValues: c } = r;
  c[n] && (o[n] = c[n], r.setStaticValue(n, 0), a && (a[n] = 0));
}
function hm(n) {
  if (n.hasCheckedOptimisedAppear = !0, n.root === n)
    return;
  const { visualElement: r } = n.options;
  if (!r)
    return;
  const o = zh(r);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: c, layoutId: f } = n.options;
    window.MotionCancelOptimisedAnimation(o, "transform", ke, !(c || f));
  }
  const { parent: a } = n;
  a && !a.hasCheckedOptimisedAppear && hm(a);
}
function mm({ attachResizeListener: n, defaultParent: r, measureScroll: o, checkIsScrollRoot: a, resetTransform: c }) {
  return class {
    constructor(d = {}, h = r == null ? void 0 : r()) {
      this.id = ox++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(lx), this.nodes.forEach(hx), this.nodes.forEach(mx), this.nodes.forEach(ux);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = d, this.root = h ? h.root || h : this, this.path = h ? [...h.path, h] : [], this.parent = h, this.depth = h ? h.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new tx());
    }
    addEventListener(d, h) {
      return this.eventHandlers.has(d) || this.eventHandlers.set(d, new Jl()), this.eventHandlers.get(d).add(h);
    }
    notifyListeners(d, ...h) {
      const m = this.eventHandlers.get(d);
      m && m.notify(...h);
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
      this.isSVG = yu(d) && !lw(d), this.instance = d;
      const { layoutId: h, layout: m, visualElement: g } = this.options;
      if (g && !g.current && g.mount(d), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || h) && (this.isLayoutDirty = !0), n) {
        let y, v = 0;
        const x = () => this.root.updateBlockedByResize = !1;
        ke.read(() => {
          v = window.innerWidth;
        }), n(d, () => {
          const P = window.innerWidth;
          P !== v && (v = P, this.root.updateBlockedByResize = !0, y && y(), y = nx(x, 250), Go.hasAnimatedSinceResize && (Go.hasAnimatedSinceResize = !1, this.nodes.forEach(Cp)));
        });
      }
      h && this.root.registerSharedNode(h, this), this.options.animate !== !1 && g && (h || m) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: v, hasRelativeLayoutChanged: x, layout: P }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const E = this.options.transition || g.getDefaultTransition() || xx, { onLayoutAnimationStart: R, onLayoutAnimationComplete: A } = g.getProps(), j = !this.targetLayout || !fm(this.targetLayout, P), $ = !v && x;
        if (this.options.layoutRoot || this.resumeFrom || $ || v && (j || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const O = {
            ...uu(E, "layout"),
            onPlay: R,
            onComplete: A
          };
          (g.shouldReduceMotion || this.options.layoutRoot) && (O.delay = 0, O.type = !1), this.startAnimation(O), this.setAnimationOrigin(y, $, O.path);
        } else
          v || Cp(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = P;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const d = this.getStack();
      d && d.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Sn(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(gx), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && hm(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const v = this.path[y];
        v.shouldResetTransform = !0, (typeof v.latestValues.x == "string" || typeof v.latestValues.y == "string") && (v.isLayoutDirty = !0), v.updateScroll("snapshot"), v.options.layoutRoot && v.willUpdate(!1);
      }
      const { layoutId: h, layout: m } = this.options;
      if (h === void 0 && !m)
        return;
      const g = this.getTransformTemplate();
      this.prevTransformTemplateValue = g ? g(this.latestValues, "") : void 0, this.updateSnapshot(), d && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const m = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(dx), this.nodes.forEach(bp);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Tp);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(fx), this.nodes.forEach(px), this.nodes.forEach(sx), this.nodes.forEach(ax)) : this.nodes.forEach(Tp), this.clearAllSnapshots();
      const h = et.now();
      Ke.delta = Bt(0, 1e3 / 60, h - Ke.timestamp), Ke.timestamp = h, Ke.isProcessing = !0, al.update.process(Ke), al.preRender.process(Ke), al.render.process(Ke), Ke.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, mu.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(cx), this.sharedNodes.forEach(yx);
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
      const { visualElement: h } = this.options;
      h && h.notify("LayoutMeasure", this.layout.layoutBox, d ? d.layoutBox : void 0);
    }
    updateScroll(d = "measure") {
      let h = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === d && (h = !1), h && this.instance) {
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
      if (!c)
        return;
      const d = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, h = this.projectionDelta && !dm(this.projectionDelta), m = this.getTransformTemplate(), g = m ? m(this.latestValues, "") : void 0, y = g !== this.prevTransformTemplateValue;
      d && this.instance && (h || In(this.latestValues) || y) && (c(this.instance, g), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(d = !0) {
      const h = this.measurePageBox();
      let m = this.removeElementScroll(h);
      return d && (m = this.removeTransform(m)), kx(m), {
        animationId: this.root.animationId,
        measuredBox: h,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var g;
      const { visualElement: d } = this.options;
      if (!d)
        return Fe();
      const h = d.measureViewportBox();
      if (!(((g = this.scroll) == null ? void 0 : g.wasRoot) || this.path.some(Sx))) {
        const { scroll: y } = this.root;
        y && (Ot(h.x, y.offset.x), Ot(h.y, y.offset.y));
      }
      return h;
    }
    removeElementScroll(d) {
      var m;
      const h = Fe();
      if (At(h, d), (m = this.scroll) != null && m.wasRoot)
        return h;
      for (let g = 0; g < this.path.length; g++) {
        const y = this.path[g], { scroll: v, options: x } = y;
        y !== this.root && v && x.layoutScroll && (v.wasRoot && At(h, d), Ot(h.x, v.offset.x), Ot(h.y, v.offset.y));
      }
      return h;
    }
    applyTransform(d, h = !1, m) {
      var y, v;
      const g = m || Fe();
      At(g, d);
      for (let x = 0; x < this.path.length; x++) {
        const P = this.path[x];
        !h && P.options.layoutScroll && P.scroll && P !== P.root && (Ot(g.x, -P.scroll.offset.x), Ot(g.y, -P.scroll.offset.y)), In(P.latestValues) && Ho(g, P.latestValues, (y = P.layout) == null ? void 0 : y.layoutBox);
      }
      return In(this.latestValues) && Ho(g, this.latestValues, (v = this.layout) == null ? void 0 : v.layoutBox), g;
    }
    removeTransform(d) {
      var m;
      const h = Fe();
      At(h, d);
      for (let g = 0; g < this.path.length; g++) {
        const y = this.path[g];
        if (!In(y.latestValues))
          continue;
        let v;
        y.instance && (Ul(y.latestValues) && y.updateSnapshot(), v = Fe(), At(v, y.measurePageBox())), mp(h, y.latestValues, (m = y.snapshot) == null ? void 0 : m.layoutBox, v);
      }
      return In(this.latestValues) && mp(h, this.latestValues), h;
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
      var P;
      const h = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = h.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== h;
      if (!(d || m && this.isSharedProjectionDirty || this.isProjectionDirty || (P = this.parent) != null && P.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: y, layoutId: v } = this.options;
      if (!this.layout || !(y || v))
        return;
      this.resolvedRelativeTargetAt = Ke.timestamp;
      const x = this.getClosestProjectingParent();
      x && this.linkedParentVersion !== x.layoutVersion && !x.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && x && x.layout ? this.createRelativeTarget(x, this.layout.layoutBox, x.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Fe(), this.targetWithTransforms = Fe()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Uw(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : At(this.target, this.layout.layoutBox), Jh(this.target, this.targetDelta)) : At(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && x && !!x.resumingFrom == !!this.resumingFrom && !x.options.layoutScroll && x.target && this.animationProgress !== 1 ? this.createRelativeTarget(x, this.target, x.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Ul(this.parent.latestValues) || qh(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(d, h, m) {
      this.relativeParent = d, this.linkedParentVersion = d.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Fe(), this.relativeTargetOrigin = Fe(), rs(this.relativeTargetOrigin, h, m, this.options.layoutAnchor || void 0), At(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var E;
      const d = this.getLead(), h = !!this.resumingFrom || this !== d;
      let m = !0;
      if ((this.isProjectionDirty || (E = this.parent) != null && E.isProjectionDirty) && (m = !1), h && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === Ke.timestamp && (m = !1), m)
        return;
      const { layout: g, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(g || y))
        return;
      At(this.layoutCorrected, this.layout.layoutBox);
      const v = this.treeScale.x, x = this.treeScale.y;
      vw(this.layoutCorrected, this.treeScale, this.path, h), d.layout && !d.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (d.target = d.layout.layoutBox, d.targetWithTransforms = Fe());
      const { target: P } = d;
      if (!P) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (up(this.prevProjectionDelta.x, this.projectionDelta.x), up(this.prevProjectionDelta.y, this.projectionDelta.y)), hi(this.projectionDelta, this.layoutCorrected, P, this.latestValues), (this.treeScale.x !== v || this.treeScale.y !== x || !xp(this.projectionDelta.x, this.prevProjectionDelta.x) || !xp(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", P));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(d = !0) {
      var h;
      if ((h = this.options.visualElement) == null || h.scheduleRender(), d) {
        const m = this.getStack();
        m && m.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = vr(), this.projectionDelta = vr(), this.projectionDeltaWithTransform = vr();
    }
    setAnimationOrigin(d, h = !1, m) {
      const g = this.snapshot, y = g ? g.latestValues : {}, v = { ...this.latestValues }, x = vr();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !h;
      const P = Fe(), E = g ? g.source : void 0, R = this.layout ? this.layout.source : void 0, A = E !== R, j = this.getStack(), $ = !j || j.members.length <= 1, O = !!(A && !$ && this.options.crossfade === !0 && !this.path.some(wx));
      this.animationProgress = 0;
      let U;
      const J = m == null ? void 0 : m.interpolateProjection(d);
      this.mixTargetDelta = (se) => {
        const ie = se / 1e3, F = J == null ? void 0 : J(ie);
        F ? (x.x.translate = F.x, x.x.scale = xe(d.x.scale, 1, ie), x.x.origin = d.x.origin, x.x.originPoint = d.x.originPoint, x.y.translate = F.y, x.y.scale = xe(d.y.scale, 1, ie), x.y.origin = d.y.origin, x.y.originPoint = d.y.originPoint) : (Pp(x.x, d.x, ie), Pp(x.y, d.y, ie)), this.setTargetDelta(x), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (rs(P, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), vx(this.relativeTarget, this.relativeTargetOrigin, P, ie), U && Gw(this.relativeTarget, U) && (this.isProjectionDirty = !1), U || (U = Fe()), At(U, this.relativeTarget)), A && (this.animationValues = v, Xw(v, y, this.latestValues, ie, O, $)), F && F.rotate !== void 0 && (this.animationValues || (this.animationValues = v), this.animationValues.pathRotation = F.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = ie;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(d) {
      var h, m, g;
      this.notifyListeners("animationStart"), (h = this.currentAnimation) == null || h.stop(), (g = (m = this.resumingFrom) == null ? void 0 : m.currentAnimation) == null || g.stop(), this.pendingAnimation && (Sn(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ke.update(() => {
        Go.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = xr(0)), this.motionValue.jump(0, !1), this.currentAnimation = Jw(this.motionValue, [0, 1e3], {
          ...d,
          velocity: 0,
          isSync: !0,
          onUpdate: (y) => {
            this.mixTargetDelta(y), d.onUpdate && d.onUpdate(y);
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ix), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const d = this.getLead();
      let { targetWithTransforms: h, target: m, layout: g, latestValues: y } = d;
      if (!(!h || !m || !g)) {
        if (this !== d && this.layout && g && gm(this.options.animationType, this.layout.layoutBox, g.layoutBox)) {
          m = this.target || Fe();
          const v = tt(this.layout.layoutBox.x);
          m.x.min = d.target.x.min, m.x.max = m.x.min + v;
          const x = tt(this.layout.layoutBox.y);
          m.y.min = d.target.y.min, m.y.max = m.y.min + x;
        }
        At(h, m), Ho(h, y), hi(this.projectionDeltaWithTransform, this.layoutCorrected, h, y);
      }
    }
    registerSharedNode(d, h) {
      this.sharedNodes.has(d) || this.sharedNodes.set(d, new rx()), this.sharedNodes.get(d).add(h);
      const g = h.options.initialPromotionConfig;
      h.promote({
        transition: g ? g.transition : void 0,
        preserveFollowOpacity: g && g.shouldPreserveFollowOpacity ? g.shouldPreserveFollowOpacity(h) : void 0
      });
    }
    isLead() {
      const d = this.getStack();
      return d ? d.lead === this : !0;
    }
    getLead() {
      var h;
      const { layoutId: d } = this.options;
      return d ? ((h = this.getStack()) == null ? void 0 : h.lead) || this : this;
    }
    getPrevLead() {
      var h;
      const { layoutId: d } = this.options;
      return d ? (h = this.getStack()) == null ? void 0 : h.prevLead : void 0;
    }
    getStack() {
      const { layoutId: d } = this.options;
      if (d)
        return this.root.sharedNodes.get(d);
    }
    promote({ needsReset: d, transition: h, preserveFollowOpacity: m } = {}) {
      const g = this.getStack();
      g && g.promote(this, m), d && (this.projectionDelta = void 0, this.needsReset = !0), h && this.setOptions({ transition: h });
    }
    relegate() {
      const d = this.getStack();
      return d ? d.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: d } = this.options;
      if (!d)
        return;
      let h = !1;
      const { latestValues: m } = d;
      if ((m.z || m.rotate || m.rotateX || m.rotateY || m.rotateZ || m.skewX || m.skewY) && (h = !0), !h)
        return;
      const g = {};
      m.z && gl("z", d, g, this.animationValues);
      for (let y = 0; y < ml.length; y++)
        gl(`rotate${ml[y]}`, d, g, this.animationValues), gl(`skew${ml[y]}`, d, g, this.animationValues);
      d.render();
      for (const y in g)
        d.setStaticValue(y, g[y]), this.animationValues && (this.animationValues[y] = g[y]);
      d.scheduleRender();
    }
    applyProjectionStyles(d, h) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        d.visibility = "hidden";
        return;
      }
      const m = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, d.visibility = "", d.opacity = "", d.pointerEvents = Ko(h == null ? void 0 : h.pointerEvents) || "", d.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const g = this.getLead();
      if (!this.projectionDelta || !this.layout || !g.target) {
        this.options.layoutId && (d.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, d.pointerEvents = Ko(h == null ? void 0 : h.pointerEvents) || ""), this.hasProjected && !In(this.latestValues) && (d.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      d.visibility = "";
      const y = g.animationValues || g.latestValues;
      this.applyTransformsToTarget();
      let v = Yw(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (v = m(y, v)), d.transform = v;
      const { x, y: P } = this.projectionDelta;
      d.transformOrigin = `${x.origin * 100}% ${P.origin * 100}% 0`, g.animationValues ? d.opacity = g === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : d.opacity = g === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const E in Hl) {
        if (y[E] === void 0)
          continue;
        const { correct: R, applyTo: A, isCSSVariable: j } = Hl[E], $ = v === "none" ? y[E] : R(y[E], g);
        if (A) {
          const O = A.length;
          for (let U = 0; U < O; U++)
            d[A[U]] = $;
        } else
          j ? this.options.visualElement.renderState.vars[E] = $ : d[E] = $;
      }
      this.options.layoutId && (d.pointerEvents = g === this ? Ko(h == null ? void 0 : h.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((d) => {
        var h;
        return (h = d.currentAnimation) == null ? void 0 : h.stop();
      }), this.root.nodes.forEach(bp), this.root.sharedNodes.clear();
    }
  };
}
function sx(n) {
  n.updateLayout();
}
function ax(n) {
  var o;
  const r = ((o = n.resumeFrom) == null ? void 0 : o.snapshot) || n.snapshot;
  if (n.isLead() && n.layout && r && n.hasListeners("didUpdate")) {
    const { layoutBox: a, measuredBox: c } = n.layout, { animationType: f } = n.options, d = r.source !== n.layout.source;
    if (f === "size")
      It((v) => {
        const x = d ? r.measuredBox[v] : r.layoutBox[v], P = tt(x);
        x.min = a[v].min, x.max = x.min + P;
      });
    else if (f === "x" || f === "y") {
      const v = f === "x" ? "y" : "x";
      Kl(d ? r.measuredBox[v] : r.layoutBox[v], a[v]);
    } else gm(f, r.layoutBox, a) && It((v) => {
      const x = d ? r.measuredBox[v] : r.layoutBox[v], P = tt(a[v]);
      x.max = x.min + P, n.relativeTarget && !n.currentAnimation && (n.isProjectionDirty = !0, n.relativeTarget[v].max = n.relativeTarget[v].min + P);
    });
    const h = vr();
    hi(h, a, r.layoutBox);
    const m = vr();
    d ? hi(m, n.applyTransform(c, !0), r.measuredBox) : hi(m, a, r.layoutBox);
    const g = !dm(h);
    let y = !1;
    if (!n.resumeFrom) {
      const v = n.getClosestProjectingParent();
      if (v && !v.resumeFrom) {
        const { snapshot: x, layout: P } = v;
        if (x && P) {
          const E = n.options.layoutAnchor || void 0, R = Fe();
          rs(R, r.layoutBox, x.layoutBox, E);
          const A = Fe();
          rs(A, a, P.layoutBox, E), fm(R, A) || (y = !0), v.options.layoutRoot && (n.relativeTarget = A, n.relativeTargetOrigin = R, n.relativeParent = v);
        }
      }
    }
    n.notifyListeners("didUpdate", {
      layout: a,
      snapshot: r,
      delta: m,
      layoutDelta: h,
      hasLayoutChanged: g,
      hasRelativeLayoutChanged: y
    });
  } else if (n.isLead()) {
    const { onExitComplete: a } = n.options;
    a && a();
  }
  n.options.transition = void 0;
}
function lx(n) {
  n.parent && (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty), n.isSharedProjectionDirty || (n.isSharedProjectionDirty = !!(n.isProjectionDirty || n.parent.isProjectionDirty || n.parent.isSharedProjectionDirty)), n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty));
}
function ux(n) {
  n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1;
}
function cx(n) {
  n.clearSnapshot();
}
function bp(n) {
  n.clearMeasurements();
}
function dx(n) {
  n.isLayoutDirty = !0, n.updateLayout();
}
function Tp(n) {
  n.isLayoutDirty = !1;
}
function fx(n) {
  n.isAnimationBlocked && n.layout && !n.isLayoutDirty && (n.snapshot = n.layout, n.isLayoutDirty = !0);
}
function px(n) {
  const { visualElement: r } = n.options;
  r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"), n.resetTransform();
}
function Cp(n) {
  n.finishAnimation(), n.targetDelta = n.relativeTarget = n.target = void 0, n.isProjectionDirty = !0;
}
function hx(n) {
  n.resolveTargetDelta();
}
function mx(n) {
  n.calcProjection();
}
function gx(n) {
  n.resetSkewAndRotation();
}
function yx(n) {
  n.removeLeadSnapshot();
}
function Pp(n, r, o) {
  n.translate = xe(r.translate, 0, o), n.scale = xe(r.scale, 1, o), n.origin = r.origin, n.originPoint = r.originPoint;
}
function Ep(n, r, o, a) {
  n.min = xe(r.min, o.min, a), n.max = xe(r.max, o.max, a);
}
function vx(n, r, o, a) {
  Ep(n.x, r.x, o.x, a), Ep(n.y, r.y, o.y, a);
}
function wx(n) {
  return n.animationValues && n.animationValues.opacityExit !== void 0;
}
const xx = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Mp = (n) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n), Ap = Mp("applewebkit/") && !Mp("chrome/") ? Math.round : St;
function Rp(n) {
  n.min = Ap(n.min), n.max = Ap(n.max);
}
function kx(n) {
  Rp(n.x), Rp(n.y);
}
function gm(n, r, o) {
  return n === "position" || n === "preserve-aspect" && !$w(wp(r), wp(o), 0.2);
}
function Sx(n) {
  var r;
  return n !== n.root && ((r = n.scroll) == null ? void 0 : r.wasRoot);
}
const _x = mm({
  attachResizeListener: (n, r) => wi(n, "resize", r),
  measureScroll: () => {
    var n, r;
    return {
      x: document.documentElement.scrollLeft || ((n = document.body) == null ? void 0 : n.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((r = document.body) == null ? void 0 : r.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), yl = {
  current: void 0
}, ym = mm({
  measureScroll: (n) => ({
    x: n.scrollLeft,
    y: n.scrollTop
  }),
  defaultParent: () => {
    if (!yl.current) {
      const n = new _x({});
      n.mount(window), n.setOptions({ layoutScroll: !0 }), yl.current = n;
    }
    return yl.current;
  },
  resetTransform: (n, r) => {
    n.style.transform = r !== void 0 ? r : "none";
  },
  checkIsScrollRoot: (n) => window.getComputedStyle(n).position === "fixed"
}), vm = G.createContext({
  transformPagePoint: (n) => n,
  isStatic: !1,
  reducedMotion: "never"
});
function bx(n = !0) {
  const r = G.useContext(Zl);
  if (r === null)
    return [!0, null];
  const { isPresent: o, onExitComplete: a, register: c } = r, f = G.useId();
  G.useEffect(() => {
    if (n)
      return c(f);
  }, [n]);
  const d = G.useCallback(() => n && a && a(f), [f, a, n]);
  return !o && a ? [!1, d] : [!0];
}
const wm = G.createContext({ strict: !1 }), Dp = {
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
let Vp = !1;
function Tx() {
  if (Vp)
    return;
  const n = {};
  for (const r in Dp)
    n[r] = {
      isEnabled: (o) => Dp[r].some((a) => !!o[a])
    };
  Qh(n), Vp = !0;
}
function xm() {
  return Tx(), hw();
}
function Cx(n) {
  const r = xm();
  for (const o in n)
    r[o] = {
      ...r[o],
      ...n[o]
    };
  Qh(r);
}
const Px = /* @__PURE__ */ new Set([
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
function is(n) {
  return n.startsWith("while") || n.startsWith("drag") && n !== "draggable" || n.startsWith("layout") || n.startsWith("onTap") || n.startsWith("onPan") || n.startsWith("onLayout") || Px.has(n);
}
let km = (n) => !is(n);
function Ex(n) {
  typeof n == "function" && (km = (r) => r.startsWith("on") ? !is(r) : n(r));
}
try {
  Ex(require("@emotion/is-prop-valid").default);
} catch {
}
function Mx(n, r, o) {
  const a = {};
  for (const c in n)
    c === "values" && typeof n.values == "object" || Ge(n[c]) || (km(c) || o === !0 && is(c) || !r && !is(c) || // If trying to use native HTML drag events, forward drag listeners
    n.draggable && c.startsWith("onDrag")) && (a[c] = n[c]);
  return a;
}
const ls = /* @__PURE__ */ G.createContext({});
function Ax(n, r) {
  if (as(n)) {
    const { initial: o, animate: a } = n;
    return {
      initial: o === !1 || vi(o) ? o : void 0,
      animate: vi(a) ? a : void 0
    };
  }
  return n.inherit !== !1 ? r : {};
}
function Rx(n) {
  const { initial: r, animate: o } = Ax(n, G.useContext(ls));
  return G.useMemo(() => ({ initial: r, animate: o }), [Lp(r), Lp(o)]);
}
function Lp(n) {
  return Array.isArray(n) ? n.join(" ") : n;
}
const _u = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Sm(n, r, o) {
  for (const a in r)
    !Ge(r[a]) && !nm(a, o) && (n[a] = r[a]);
}
function Dx({ transformTemplate: n }, r) {
  return G.useMemo(() => {
    const o = _u();
    return ku(o, r, n), Object.assign({}, o.vars, o.style);
  }, [r]);
}
function Vx(n, r) {
  const o = n.style || {}, a = {};
  return Sm(a, o, n), Object.assign(a, Dx(n, r)), a;
}
function Lx(n, r) {
  const o = {}, a = Vx(n, r);
  return n.drag && n.dragListener !== !1 && (o.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = n.drag === !0 ? "none" : `pan-${n.drag === "x" ? "y" : "x"}`), n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (o.tabIndex = 0), o.style = a, o;
}
const _m = () => ({
  ..._u(),
  attrs: {}
});
function Nx(n, r, o, a) {
  const c = G.useMemo(() => {
    const f = _m();
    return rm(f, r, om(a), n.transformTemplate, n.style), {
      ...f.attrs,
      style: { ...f.style }
    };
  }, [r]);
  if (n.style) {
    const f = {};
    Sm(f, n.style, n), c.style = { ...f, ...c.style };
  }
  return c;
}
const jx = [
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
function bu(n) {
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
      !!(jx.indexOf(n) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(n))
    )
  );
}
function zx(n, r, o, { latestValues: a }, c, f = !1, d) {
  const m = (d ?? bu(n) ? Nx : Lx)(r, a, c, n), g = Mx(r, typeof n == "string", f), y = n !== G.Fragment ? { ...g, ...m, ref: o } : {}, { children: v } = r, x = G.useMemo(() => Ge(v) ? v.get() : v, [v]);
  return G.createElement(n, {
    ...y,
    children: x
  });
}
function Ix({ scrapeMotionValuesFromProps: n, createRenderState: r }, o, a, c) {
  return {
    latestValues: Ox(o, a, c, n),
    renderState: r()
  };
}
function Ox(n, r, o, a) {
  const c = {}, f = a(n, {});
  for (const x in f)
    c[x] = Ko(f[x]);
  let { initial: d, animate: h } = n;
  const m = as(n), g = Gh(n);
  r && g && !m && n.inherit !== !1 && (d === void 0 && (d = r.initial), h === void 0 && (h = r.animate));
  let y = o ? o.initial === !1 : !1;
  y = y || d === !1;
  const v = y ? h : d;
  if (v && typeof v != "boolean" && !ss(v)) {
    const x = Array.isArray(v) ? v : [v];
    for (let P = 0; P < x.length; P++) {
      const E = du(n, x[P]);
      if (E) {
        const { transitionEnd: R, transition: A, ...j } = E;
        for (const $ in j) {
          let O = j[$];
          if (Array.isArray(O)) {
            const U = y ? O.length - 1 : 0;
            O = O[U];
          }
          O !== null && (c[$] = O);
        }
        for (const $ in R)
          c[$] = R[$];
      }
    }
  }
  return c;
}
const bm = (n) => (r, o) => {
  const a = G.useContext(ls), c = G.useContext(Zl), f = () => Ix(n, r, a, c);
  return o ? f() : Iy(f);
}, Fx = /* @__PURE__ */ bm({
  scrapeMotionValuesFromProps: Su,
  createRenderState: _u
}), Bx = /* @__PURE__ */ bm({
  scrapeMotionValuesFromProps: sm,
  createRenderState: _m
}), $x = Symbol.for("motionComponentSymbol");
function Ux(n, r, o) {
  const a = G.useRef(o);
  G.useInsertionEffect(() => {
    a.current = o;
  });
  const c = G.useRef(null);
  return G.useCallback((f) => {
    var h;
    f && ((h = n.onMount) == null || h.call(n, f)), r && (f ? r.mount(f) : r.unmount());
    const d = a.current;
    if (typeof d == "function")
      if (f) {
        const m = d(f);
        typeof m == "function" && (c.current = m);
      } else c.current ? (c.current(), c.current = null) : d(f);
    else d && (d.current = f);
  }, [r]);
}
const Tm = G.createContext({});
function mr(n) {
  return n && typeof n == "object" && Object.prototype.hasOwnProperty.call(n, "current");
}
function Wx(n, r, o, a, c, f) {
  var O, U;
  const { visualElement: d } = G.useContext(ls), h = G.useContext(wm), m = G.useContext(Zl), g = G.useContext(vm), y = g.reducedMotion, v = g.skipAnimations, x = G.useRef(null), P = G.useRef(!1);
  a = a || h.renderer, !x.current && a && (x.current = a(n, {
    visualState: r,
    parent: d,
    props: o,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: v,
    isSVG: f
  }), P.current && x.current && (x.current.manuallyAnimateOnMount = !0));
  const E = x.current, R = G.useContext(Tm);
  E && !E.projection && c && (E.type === "html" || E.type === "svg") && Hx(x.current, o, c, R);
  const A = G.useRef(!1);
  G.useInsertionEffect(() => {
    E && A.current && E.update(o, m);
  });
  const j = o[jh], $ = G.useRef(!!j && typeof window < "u" && !((O = window.MotionHandoffIsComplete) != null && O.call(window, j)) && ((U = window.MotionHasOptimisedAnimation) == null ? void 0 : U.call(window, j)));
  return Fy(() => {
    P.current = !0, E && (A.current = !0, window.MotionIsMounted = !0, E.updateFeatures(), E.scheduleRenderMicrotask(), $.current && E.animationState && E.animationState.animateChanges());
  }), G.useEffect(() => {
    E && (!$.current && E.animationState && E.animationState.animateChanges(), $.current && (queueMicrotask(() => {
      var J;
      (J = window.MotionHandoffMarkAsComplete) == null || J.call(window, j);
    }), $.current = !1), E.enteringChildren = void 0);
  }), E;
}
function Hx(n, r, o, a) {
  const { layoutId: c, layout: f, drag: d, dragConstraints: h, layoutScroll: m, layoutRoot: g, layoutAnchor: y, layoutCrossfade: v } = r;
  n.projection = new o(n.latestValues, r["data-framer-portal-id"] ? void 0 : Cm(n.parent)), n.projection.setOptions({
    layoutId: c,
    layout: f,
    alwaysMeasureLayout: !!d || h && mr(h),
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
    layoutRoot: g,
    layoutAnchor: y
  });
}
function Cm(n) {
  if (n)
    return n.options.allowProjection !== !1 ? n.projection : Cm(n.parent);
}
function vl(n, { forwardMotionProps: r = !1, type: o } = {}, a, c) {
  a && Cx(a);
  const f = o ? o === "svg" : bu(n), d = f ? Bx : Fx;
  function h(g, y) {
    let v;
    const x = {
      ...G.useContext(vm),
      ...g,
      layoutId: Kx(g)
    }, { isStatic: P } = x, E = Rx(g), R = d(g, P);
    if (!P && typeof window < "u") {
      Gx();
      const A = Yx(x);
      v = A.MeasureLayout, E.visualElement = Wx(n, R, x, c, A.ProjectionNode, f);
    }
    return M.jsxs(ls.Provider, { value: E, children: [v && E.visualElement ? M.jsx(v, { visualElement: E.visualElement, ...x }) : null, zx(n, g, Ux(R, E.visualElement, y), R, P, r, f)] });
  }
  h.displayName = `motion.${typeof n == "string" ? n : `create(${n.displayName ?? n.name ?? ""})`}`;
  const m = G.forwardRef(h);
  return m[$x] = n, m;
}
function Kx({ layoutId: n }) {
  const r = G.useContext(Yp).id;
  return r && n !== void 0 ? r + "-" + n : n;
}
function Gx(n, r) {
  G.useContext(wm).strict;
}
function Yx(n) {
  const r = xm(), { drag: o, layout: a } = r;
  if (!o && !a)
    return {};
  const c = { ...o, ...a };
  return {
    MeasureLayout: o != null && o.isEnabled(n) || a != null && a.isEnabled(n) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode
  };
}
function Qx(n, r) {
  if (typeof Proxy > "u")
    return vl;
  const o = /* @__PURE__ */ new Map(), a = (f, d) => vl(f, d, n, r), c = (f, d) => a(f, d);
  return new Proxy(c, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (f, d) => d === "create" ? a : (o.has(d) || o.set(d, vl(d, void 0, n, r)), o.get(d))
  });
}
const Xx = (n, r) => r.isSVG ?? bu(n) ? new Rw(r) : new Tw(r, {
  allowProjection: n !== G.Fragment
});
class Zx extends _n {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(r) {
    super(r), r.animationState || (r.animationState = jw(r));
  }
  updateAnimationControlsSubscription() {
    const { animate: r } = this.node.getProps();
    ss(r) && (this.unmountControls = r.subscribe(this.node));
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
let qx = 0;
class Jx extends _n {
  constructor() {
    super(...arguments), this.id = qx++, this.isExitComplete = !1;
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
        const { initial: d, custom: h } = this.node.getProps();
        if (typeof d == "string" || typeof d == "object" && d !== null && !Array.isArray(d)) {
          const m = $n(this.node, d, h);
          if (m) {
            const { transition: g, transitionEnd: y, ...v } = m;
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
    const c = this.node.animationState.setActive("exit", !r);
    o && !r && c.then(() => {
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
const e1 = {
  animation: {
    Feature: Zx
  },
  exit: {
    Feature: Jx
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
const t1 = (n) => (r) => gu(r) && n(r, bi(r));
function mi(n, r, o, a) {
  return wi(n, r, t1(o), a);
}
const Pm = ({ current: n }) => n ? n.ownerDocument.defaultView : null, Np = (n, r) => Math.abs(n - r);
function n1(n, r) {
  const o = Np(n.x, r.x), a = Np(n.y, r.y);
  return Math.sqrt(o ** 2 + a ** 2);
}
const jp = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Em {
  constructor(r, o, { transformPagePoint: a, contextWindow: c = window, dragSnapToOrigin: f = !1, distanceThreshold: d = 3, element: h } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (E) => {
      this.handleScroll(E.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Oo(this.lastRawMoveEventInfo, this.transformPagePoint));
      const E = wl(this.lastMoveEventInfo, this.history), R = this.startEvent !== null, A = n1(E.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!R && !A)
        return;
      const { point: j } = E, { timestamp: $ } = Ke;
      this.history.push({ ...j, timestamp: $ });
      const { onStart: O, onMove: U } = this.handlers;
      R || (O && O(this.lastMoveEvent, E), this.startEvent = this.lastMoveEvent), U && U(this.lastMoveEvent, E);
    }, this.handlePointerMove = (E, R) => {
      this.lastMoveEvent = E, this.lastRawMoveEventInfo = R, this.lastMoveEventInfo = Oo(R, this.transformPagePoint), ke.update(this.updatePoint, !0);
    }, this.handlePointerUp = (E, R) => {
      this.end();
      const { onEnd: A, onSessionEnd: j, resumeAnimation: $ } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && $ && $(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const O = wl(E.type === "pointercancel" ? this.lastMoveEventInfo : Oo(R, this.transformPagePoint), this.history);
      this.startEvent && A && A(E, O), j && j(E, O);
    }, !gu(r))
      return;
    this.dragSnapToOrigin = f, this.handlers = o, this.transformPagePoint = a, this.distanceThreshold = d, this.contextWindow = c || window;
    const m = bi(r), g = Oo(m, this.transformPagePoint), { point: y } = g, { timestamp: v } = Ke;
    this.history = [{ ...y, timestamp: v }];
    const { onSessionStart: x } = o;
    x && x(r, wl(g, this.history));
    const P = { passive: !0, capture: !0 };
    this.removeListeners = ki(mi(this.contextWindow, "pointermove", this.handlePointerMove, P), mi(this.contextWindow, "pointerup", this.handlePointerUp, P), mi(this.contextWindow, "pointercancel", this.handlePointerUp, P)), h && this.startScrollTracking(h);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(r) {
    let o = r.parentElement;
    for (; o; ) {
      const a = getComputedStyle(o);
      (jp.has(a.overflowX) || jp.has(a.overflowY)) && this.scrollPositions.set(o, {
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
    const a = r === window, c = a ? { x: window.scrollX, y: window.scrollY } : {
      x: r.scrollLeft,
      y: r.scrollTop
    }, f = { x: c.x - o.x, y: c.y - o.y };
    f.x === 0 && f.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += f.x, this.lastMoveEventInfo.point.y += f.y) : this.history.length > 0 && (this.history[0].x -= f.x, this.history[0].y -= f.y), this.scrollPositions.set(r, c), ke.update(this.updatePoint, !0));
  }
  updateHandlers(r) {
    this.handlers = r;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Sn(this.updatePoint);
  }
}
function Oo(n, r) {
  return r ? { point: r(n.point) } : n;
}
function zp(n, r) {
  return { x: n.x - r.x, y: n.y - r.y };
}
function wl({ point: n }, r) {
  return {
    point: n,
    delta: zp(n, Mm(r)),
    offset: zp(n, r1(r)),
    velocity: i1(r, 0.1)
  };
}
function r1(n) {
  return n[0];
}
function Mm(n) {
  return n[n.length - 1];
}
function i1(n, r) {
  if (n.length < 2)
    return { x: 0, y: 0 };
  let o = n.length - 1, a = null;
  const c = Mm(n);
  for (; o >= 0 && (a = n[o], !(c.timestamp - a.timestamp > /* @__PURE__ */ lt(r))); )
    o--;
  if (!a)
    return { x: 0, y: 0 };
  a === n[0] && n.length > 2 && c.timestamp - a.timestamp > /* @__PURE__ */ lt(r) * 2 && (a = n[1]);
  const f = /* @__PURE__ */ kt(c.timestamp - a.timestamp);
  if (f === 0)
    return { x: 0, y: 0 };
  const d = {
    x: (c.x - a.x) / f,
    y: (c.y - a.y) / f
  };
  return d.x === 1 / 0 && (d.x = 0), d.y === 1 / 0 && (d.y = 0), d;
}
function o1(n, { min: r, max: o }, a) {
  return r !== void 0 && n < r ? n = a ? xe(r, n, a.min) : Math.max(n, r) : o !== void 0 && n > o && (n = a ? xe(o, n, a.max) : Math.min(n, o)), n;
}
function Ip(n, r, o) {
  return {
    min: r !== void 0 ? n.min + r : void 0,
    max: o !== void 0 ? n.max + o - (n.max - n.min) : void 0
  };
}
function s1(n, { top: r, left: o, bottom: a, right: c }) {
  return {
    x: Ip(n.x, o, c),
    y: Ip(n.y, r, a)
  };
}
function Op(n, r) {
  let o = r.min - n.min, a = r.max - n.max;
  return r.max - r.min < n.max - n.min && ([o, a] = [a, o]), { min: o, max: a };
}
function a1(n, r) {
  return {
    x: Op(n.x, r.x),
    y: Op(n.y, r.y)
  };
}
function l1(n, r) {
  let o = 0.5;
  const a = tt(n), c = tt(r);
  return c > a ? o = /* @__PURE__ */ gi(r.min, r.max - a, n.min) : a > c && (o = /* @__PURE__ */ gi(n.min, n.max - c, r.min)), Bt(0, 1, o);
}
function u1(n, r) {
  const o = {};
  return r.min !== void 0 && (o.min = r.min - n.min), r.max !== void 0 && (o.max = r.max - n.min), o;
}
const Gl = 0.35;
function c1(n = Gl) {
  return n === !1 ? n = 0 : n === !0 && (n = Gl), {
    x: Fp(n, "left", "right"),
    y: Fp(n, "top", "bottom")
  };
}
function Fp(n, r, o) {
  return {
    min: Bp(n, r),
    max: Bp(n, o)
  };
}
function Bp(n, r) {
  return typeof n == "number" ? n : n[r] || 0;
}
const d1 = /* @__PURE__ */ new WeakMap();
class f1 {
  constructor(r) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Fe(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = r;
  }
  start(r, { snapToCursor: o = !1, distanceThreshold: a } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1)
      return;
    const f = (v) => {
      o && this.snapToCursor(bi(v).point), this.stopAnimation();
    }, d = (v, x) => {
      const { drag: P, dragPropagation: E, onDragStart: R } = this.getProps();
      if (P && !E && (this.openDragLock && this.openDragLock(), this.openDragLock = H0(P), !this.openDragLock))
        return;
      this.latestPointerEvent = v, this.latestPanInfo = x, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), It((j) => {
        let $ = this.getAxisMotionValue(j).get() || 0;
        if (Ft.test($)) {
          const { projection: O } = this.visualElement;
          if (O && O.layout) {
            const U = O.layout.layoutBox[j];
            U && ($ = tt(U) * (parseFloat($) / 100));
          }
        }
        this.originPoint[j] = $;
      }), R && ke.update(() => R(v, x), !1, !0), Il(this.visualElement, "transform");
      const { animationState: A } = this.visualElement;
      A && A.setActive("whileDrag", !0);
    }, h = (v, x) => {
      this.latestPointerEvent = v, this.latestPanInfo = x;
      const { dragPropagation: P, dragDirectionLock: E, onDirectionLock: R, onDrag: A } = this.getProps();
      if (!P && !this.openDragLock)
        return;
      const { offset: j } = x;
      if (E && this.currentDirection === null) {
        this.currentDirection = h1(j), this.currentDirection !== null && R && R(this.currentDirection);
        return;
      }
      this.updateAxis("x", x.point, j), this.updateAxis("y", x.point, j), this.visualElement.render(), A && ke.update(() => A(v, x), !1, !0);
    }, m = (v, x) => {
      this.latestPointerEvent = v, this.latestPanInfo = x, this.stop(v, x), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, g = () => {
      const { dragSnapToOrigin: v } = this.getProps();
      (v || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new Em(r, {
      onSessionStart: f,
      onStart: d,
      onMove: h,
      onSessionEnd: m,
      resumeAnimation: g
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: a,
      contextWindow: Pm(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(r, o) {
    const a = r || this.latestPointerEvent, c = o || this.latestPanInfo, f = this.isDragging;
    if (this.cancel(), !f || !c || !a)
      return;
    const { velocity: d } = c;
    this.startAnimation(d);
    const { onDragEnd: h } = this.getProps();
    h && ke.postRender(() => h(a, c));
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
    const { drag: c } = this.getProps();
    if (!a || !Fo(r, c, this.currentDirection))
      return;
    const f = this.getAxisMotionValue(r);
    let d = this.originPoint[r] + a[r];
    this.constraints && this.constraints[r] && (d = o1(d, this.constraints[r], this.elastic[r])), f.set(d);
  }
  resolveConstraints() {
    var f;
    const { dragConstraints: r, dragElastic: o } = this.getProps(), a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (f = this.visualElement.projection) == null ? void 0 : f.layout, c = this.constraints;
    r && mr(r) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : r && a ? this.constraints = s1(a.layoutBox, r) : this.constraints = !1, this.elastic = c1(o), c !== this.constraints && !mr(r) && a && this.constraints && !this.hasMutatedConstraints && It((d) => {
      this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = u1(a.layoutBox[d], this.constraints[d]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: r, onMeasureDragConstraints: o } = this.getProps();
    if (!r || !mr(r))
      return !1;
    const a = r.current;
    xn(a !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: c } = this.visualElement;
    if (!c || !c.layout)
      return !1;
    c.root && (c.root.scroll = void 0, c.root.updateScroll());
    const f = ww(a, c.root, this.visualElement.getTransformPagePoint());
    let d = a1(c.layout.layoutBox, f);
    if (o) {
      const h = o(gw(d));
      this.hasMutatedConstraints = !!h, h && (d = Zh(h));
    }
    return d;
  }
  startAnimation(r) {
    const { drag: o, dragMomentum: a, dragElastic: c, dragTransition: f, dragSnapToOrigin: d, onDragTransitionEnd: h } = this.getProps(), m = this.constraints || {}, g = It((y) => {
      if (!Fo(y, o, this.currentDirection))
        return;
      let v = m && m[y] || {};
      (d === !0 || d === y) && (v = { min: 0, max: 0 });
      const x = c ? 200 : 1e6, P = c ? 40 : 1e7, E = {
        type: "inertia",
        velocity: a ? r[y] : 0,
        bounceStiffness: x,
        bounceDamping: P,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...f,
        ...v
      };
      return this.startAxisValueAnimation(y, E);
    });
    return Promise.all(g).then(h);
  }
  startAxisValueAnimation(r, o) {
    const a = this.getAxisMotionValue(r);
    return Il(this.visualElement, r), a.start(cu(r, a, 0, o, this.visualElement, !1));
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
    const o = `_drag${r.toUpperCase()}`, c = this.visualElement.getProps()[o];
    return c || this.visualElement.getValue(r, this.visualElement.latestValues[r] ?? 0);
  }
  snapToCursor(r) {
    It((o) => {
      const { drag: a } = this.getProps();
      if (!Fo(o, a, this.currentDirection))
        return;
      const { projection: c } = this.visualElement, f = this.getAxisMotionValue(o);
      if (c && c.layout) {
        const { min: d, max: h } = c.layout.layoutBox[o], m = f.get() || 0;
        f.set(r[o] - xe(d, h, 0.5) + m);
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
    const c = { x: 0, y: 0 };
    It((d) => {
      const h = this.getAxisMotionValue(d);
      if (h && this.constraints !== !1) {
        const m = h.get();
        c[d] = l1({ min: m, max: m }, this.constraints[d]);
      }
    });
    const { transformTemplate: f } = this.visualElement.getProps();
    this.visualElement.current.style.transform = f ? f({}, "") : "none", a.root && a.root.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), It((d) => {
      if (!Fo(d, r, null))
        return;
      const h = this.getAxisMotionValue(d), { min: m, max: g } = this.constraints[d];
      h.set(xe(m, g, c[d]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    d1.set(this.visualElement, this);
    const r = this.visualElement.current, o = mi(r, "pointerdown", (g) => {
      const { drag: y, dragListener: v = !0 } = this.getProps(), x = g.target, P = x !== r && Z0(x);
      y && v && !P && this.start(g);
    });
    let a;
    const c = () => {
      const { dragConstraints: g } = this.getProps();
      mr(g) && g.current && (this.constraints = this.resolveRefConstraints(), a || (a = p1(r, g.current, () => this.scalePositionWithinConstraints())));
    }, { projection: f } = this.visualElement, d = f.addEventListener("measure", c);
    f && !f.layout && (f.root && f.root.updateScroll(), f.updateLayout()), ke.read(c);
    const h = wi(window, "resize", () => this.scalePositionWithinConstraints()), m = f.addEventListener("didUpdate", (({ delta: g, hasLayoutChanged: y }) => {
      this.isDragging && y && (It((v) => {
        const x = this.getAxisMotionValue(v);
        x && (this.originPoint[v] += g[v].translate, x.set(x.get() + g[v].translate));
      }), this.visualElement.render());
    }));
    return () => {
      h(), o(), d(), m && m(), a && a();
    };
  }
  getProps() {
    const r = this.visualElement.getProps(), { drag: o = !1, dragDirectionLock: a = !1, dragPropagation: c = !1, dragConstraints: f = !1, dragElastic: d = Gl, dragMomentum: h = !0 } = r;
    return {
      ...r,
      drag: o,
      dragDirectionLock: a,
      dragPropagation: c,
      dragConstraints: f,
      dragElastic: d,
      dragMomentum: h
    };
  }
}
function $p(n) {
  let r = !0;
  return () => {
    if (r) {
      r = !1;
      return;
    }
    n();
  };
}
function p1(n, r, o) {
  const a = Zf(n, $p(o)), c = Zf(r, $p(o));
  return () => {
    a(), c();
  };
}
function Fo(n, r, o) {
  return (r === !0 || r === n) && (o === null || o === n);
}
function h1(n, r = 10) {
  let o = null;
  return Math.abs(n.y) > r ? o = "y" : Math.abs(n.x) > r && (o = "x"), o;
}
class m1 extends _n {
  constructor(r) {
    super(r), this.removeGroupControls = St, this.removeListeners = St, this.controls = new f1(r);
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
const xl = (n) => (r, o) => {
  n && ke.update(() => n(r, o), !1, !0);
};
class g1 extends _n {
  constructor() {
    super(...arguments), this.removePointerDownListener = St;
  }
  onPointerDown(r) {
    this.session = new Em(r, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Pm(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: r, onPanStart: o, onPan: a, onPanEnd: c } = this.node.getProps();
    return {
      onSessionStart: xl(r),
      onStart: xl(o),
      onMove: xl(a),
      onEnd: (f, d) => {
        delete this.session, c && ke.postRender(() => c(f, d));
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
let kl = !1;
class y1 extends G.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: r, layoutGroup: o, switchLayoutGroup: a, layoutId: c } = this.props, { projection: f } = r;
    f && (o.group && o.group.add(f), a && a.register && c && a.register(f), kl && f.root.didUpdate(), f.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), f.setOptions({
      ...f.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Go.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(r) {
    const { layoutDependency: o, visualElement: a, drag: c, isPresent: f } = this.props, { projection: d } = a;
    return d && (d.isPresent = f, r.layoutDependency !== o && d.setOptions({
      ...d.options,
      layoutDependency: o
    }), kl = !0, c || r.layoutDependency !== o || o === void 0 || r.isPresent !== f ? d.willUpdate() : this.safeToRemove(), r.isPresent !== f && (f ? d.promote() : d.relegate() || ke.postRender(() => {
      const h = d.getStack();
      (!h || !h.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: r, layoutAnchor: o } = this.props, { projection: a } = r;
    a && (a.options.layoutAnchor = o, a.root.didUpdate(), mu.postRender(() => {
      !a.currentAnimation && a.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: r, layoutGroup: o, switchLayoutGroup: a } = this.props, { projection: c } = r;
    kl = !0, c && (c.scheduleCheckAfterUnmount(), o && o.group && o.group.remove(c), a && a.deregister && a.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: r } = this.props;
    r && r();
  }
  render() {
    return null;
  }
}
function Am(n) {
  const [r, o] = bx(), a = G.useContext(Yp);
  return M.jsx(y1, { ...n, layoutGroup: a, switchLayoutGroup: G.useContext(Tm), isPresent: r, safeToRemove: o });
}
const v1 = {
  pan: {
    Feature: g1
  },
  drag: {
    Feature: m1,
    ProjectionNode: ym,
    MeasureLayout: Am
  }
};
function Up(n, r, o) {
  const { props: a } = n;
  n.animationState && a.whileHover && n.animationState.setActive("whileHover", o === "Start");
  const c = "onHover" + o, f = a[c];
  f && ke.postRender(() => f(r, bi(r)));
}
class w1 extends _n {
  mount() {
    const { current: r } = this.node;
    r && (this.unmount = G0(r, (o, a) => (Up(this.node, a, "Start"), (c) => Up(this.node, c, "End"))));
  }
  unmount() {
  }
}
class x1 extends _n {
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
    this.unmount = ki(wi(this.node.current, "focus", () => this.onFocus()), wi(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Wp(n, r, o) {
  const { props: a } = n;
  if (n.current instanceof HTMLButtonElement && n.current.disabled)
    return;
  n.animationState && a.whileTap && n.animationState.setActive("whileTap", o === "Start");
  const c = "onTap" + (o === "End" ? "" : o), f = a[c];
  f && ke.postRender(() => f(r, bi(r)));
}
class k1 extends _n {
  mount() {
    const { current: r } = this.node;
    if (!r)
      return;
    const { globalTapTarget: o, propagate: a } = this.node.props;
    this.unmount = J0(r, (c, f) => (Wp(this.node, f, "Start"), (d, { success: h }) => Wp(this.node, d, h ? "End" : "Cancel")), {
      useGlobalTarget: o,
      stopPropagation: (a == null ? void 0 : a.tap) === !1
    });
  }
  unmount() {
  }
}
const Yl = /* @__PURE__ */ new WeakMap(), Sl = /* @__PURE__ */ new WeakMap(), S1 = (n) => {
  const r = Yl.get(n.target);
  r && r(n);
}, _1 = (n) => {
  n.forEach(S1);
};
function b1({ root: n, ...r }) {
  const o = n || document;
  Sl.has(o) || Sl.set(o, {});
  const a = Sl.get(o), c = JSON.stringify(r);
  return a[c] || (a[c] = new IntersectionObserver(_1, { root: n, ...r })), a[c];
}
function T1(n, r, o) {
  const a = b1(r);
  return Yl.set(n, o), a.observe(n), () => {
    Yl.delete(n), a.unobserve(n);
  };
}
const C1 = {
  some: 0,
  all: 1
};
class P1 extends _n {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var m;
    (m = this.stopObserver) == null || m.call(this);
    const { viewport: r = {} } = this.node.getProps(), { root: o, margin: a, amount: c = "some", once: f } = r, d = {
      root: o ? o.current : void 0,
      rootMargin: a,
      threshold: typeof c == "number" ? c : C1[c]
    }, h = (g) => {
      const { isIntersecting: y } = g;
      if (this.isInView === y || (this.isInView = y, f && !y && this.hasEnteredView))
        return;
      y && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", y);
      const { onViewportEnter: v, onViewportLeave: x } = this.node.getProps(), P = y ? v : x;
      P && P(g);
    };
    this.stopObserver = T1(this.node.current, d, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: r, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(E1(r, o)) && this.startObserver();
  }
  unmount() {
    var r;
    (r = this.stopObserver) == null || r.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function E1({ viewport: n = {} }, { viewport: r = {} } = {}) {
  return (o) => n[o] !== r[o];
}
const M1 = {
  inView: {
    Feature: P1
  },
  tap: {
    Feature: k1
  },
  focus: {
    Feature: x1
  },
  hover: {
    Feature: w1
  }
}, A1 = {
  layout: {
    ProjectionNode: ym,
    MeasureLayout: Am
  }
}, R1 = {
  ...e1,
  ...M1,
  ...v1,
  ...A1
}, ht = /* @__PURE__ */ Qx(R1, Xx);
function D1() {
  !xu.current && Yh();
  const [n] = G.useState(es.current);
  return n;
}
const V1 = {
  some: 0,
  all: 1
};
function L1(n, r, { root: o, margin: a, amount: c = "some" } = {}) {
  const f = hu(n), d = /* @__PURE__ */ new WeakMap(), h = (g) => {
    g.forEach((y) => {
      const v = d.get(y.target);
      if (y.isIntersecting !== !!v)
        if (y.isIntersecting) {
          const x = r(y.target, y);
          typeof x == "function" ? d.set(y.target, x) : m.unobserve(y.target);
        } else typeof v == "function" && (v(y), d.delete(y.target));
    });
  }, m = new IntersectionObserver(h, {
    root: o,
    rootMargin: a,
    threshold: typeof c == "number" ? c : V1[c]
  });
  return f.forEach((g) => m.observe(g)), () => m.disconnect();
}
function Hp(n, { root: r, margin: o, amount: a, once: c = !1, initial: f = !1 } = {}) {
  const [d, h] = G.useState(f);
  return G.useEffect(() => {
    if (!n.current || c && d)
      return;
    const m = () => (h(!0), c ? void 0 : () => h(!1)), g = {
      root: r && r.current || void 0,
      margin: o,
      amount: a
    };
    return L1(n.current, m, g);
  }, [r, n, o, c, a]), d;
}
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N1 = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Rm = (...n) => n.filter((r, o, a) => !!r && r.trim() !== "" && a.indexOf(r) === o).join(" ").trim();
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var j1 = {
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
const z1 = G.forwardRef(
  ({
    color: n = "currentColor",
    size: r = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: a,
    className: c = "",
    children: f,
    iconNode: d,
    ...h
  }, m) => G.createElement(
    "svg",
    {
      ref: m,
      ...j1,
      width: r,
      height: r,
      stroke: n,
      strokeWidth: a ? Number(o) * 24 / Number(r) : o,
      className: Rm("lucide", c),
      ...h
    },
    [
      ...d.map(([g, y]) => G.createElement(g, y)),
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
  const o = G.forwardRef(
    ({ className: a, ...c }, f) => G.createElement(z1, {
      ref: f,
      iconNode: r,
      className: Rm(`lucide-${N1(n)}`, a),
      ...c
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
const I1 = Un("Activity", [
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
const O1 = Un("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F1 = Un("Asterisk", [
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
const _l = Un("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B1 = Un("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $1 = Un("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U1 = Un("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]), W1 = [
  { key: "mon", day: "Monday" },
  { key: "tue", day: "Tuesday" },
  { key: "wed", day: "Wednesday" },
  { key: "thu", day: "Thursday" },
  { key: "fri", day: "Friday" },
  { key: "sat", day: "Saturday" },
  { key: "sun", day: "Sunday" }
];
function bl(n, r, o, a = !1) {
  const c = W1.map((d, h) => ({
    ...d,
    value: n[h],
    x: 12 + h * 116,
    y: 232 - (n[h] - r) / (o - r) * 208
  })), f = c.reduce((d, h, m) => {
    if (m === 0) return `M${h.x} ${h.y}`;
    const g = c[m - 1];
    if (a) return `${d} H${(g.x + h.x) / 2} V${h.y} H${h.x}`;
    const y = (g.x + h.x) / 2;
    return `${d} C${y} ${g.y} ${y} ${h.y} ${h.x} ${h.y}`;
  }, "");
  return {
    points: Object.fromEntries(c.map((d) => [d.key, d])),
    path: f
  };
}
const H1 = {
  pain: {
    name: "Pain & CRPS",
    title: "Pain level · 0–10",
    metric: "Pain level",
    description: "Illustrative daily pain entries on a scale from 0 to 10.",
    format: (n) => `${n}/10`,
    ...bl([3, 7, 4, 8, 5, 6, 4], 0, 10)
  },
  asthma: {
    name: "Asthma",
    title: "Peak flow · L/min",
    metric: "Peak flow",
    description: "Illustrative daily peak-flow entries in litres per minute. Chart range: 200 to 600 L/min.",
    format: (n) => `${n} L/min`,
    ...bl([360, 390, 350, 420, 400, 440, 410], 200, 600)
  },
  epilepsy: {
    name: "Epilepsy",
    title: "Seizure entries · per day",
    metric: "Seizures recorded",
    description: "Illustrative seizure counts for each day, shown as a step chart on a scale from 0 to 4.",
    format: (n) => `${n} ${n === 1 ? "seizure" : "seizures"}`,
    ...bl([0, 1, 0, 2, 1, 0, 1], 0, 4, !0)
  }
}, K1 = { pain: "asthma", asthma: "epilepsy", epilepsy: "pain" }, Ql = [0.42, 0, 0.58, 1], Kp = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 }
}, Xt = {
  hidden: { opacity: 0 },
  visible: (n) => ({
    opacity: 1,
    transition: { delay: Math.max(0, n), duration: n < 0 ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }
  })
}, G1 = {
  hidden: { opacity: 0 },
  visible: (n) => ({
    opacity: 1,
    transition: { delay: n ? 0 : 0.55, duration: n ? 0 : 0.95, ease: Ql }
  })
};
function Y1({ onPreview: n }) {
  const [r, o] = G.useState("pain"), [a, c] = G.useState(!0), [f, d] = G.useState(null), [h, m] = G.useState(null), g = G.useRef(null), y = Hp(g, { once: !0, amount: 0.4 }), v = Hp(g, { amount: 0.25 }), x = D1(), [P, E] = G.useState(() => !x), [R, A] = G.useState(!1), [j, $] = G.useState(!1), [O, U] = G.useState(() => document.visibilityState === "visible");
  G.useEffect(() => {
    const le = () => U(document.visibilityState === "visible");
    return document.addEventListener("visibilitychange", le), () => document.removeEventListener("visibilitychange", le);
  }, []), G.useEffect(() => {
    if (!P || !v || !O || R || j) return;
    const le = window.setTimeout(() => {
      d(null), m(null), o((be) => K1[be]);
    }, 7e3);
    return () => window.clearTimeout(le);
  }, [r, P, v, O, R, j]);
  function J(le) {
    d(null), m(null), o(le);
  }
  const se = y || x ? "visible" : "hidden", ie = {
    pathLength: { delay: x ? 0 : 0.08, duration: x ? 0 : 1.8, ease: Ql },
    opacity: { duration: x ? 0 : 0.42, ease: Ql }
  }, F = G.useId().replace(/:/g, ""), ee = H1[r], B = ee.points, he = ee.path, ae = f ?? h, fe = ae ? B[ae] : null, oe = fe ?? B.sat, De = `${oe.day} · ${ee.metric}: ${ee.format(oe.value)}`;
  return /* @__PURE__ */ M.jsxs(
    "article",
    {
      "aria-labelledby": `${F}-heading`,
      onPointerEnter: (le) => {
        le.pointerType !== "touch" && A(!0);
      },
      onPointerLeave: () => A(!1),
      onFocusCapture: () => $(!0),
      onBlurCapture: (le) => {
        le.currentTarget.contains(le.relatedTarget) || $(!1);
      },
      className: "relative isolate mb-ds-xl overflow-hidden rounded-xl border border-ring bg-secondary bg-[radial-gradient(ellipse_at_0%_0%,color-mix(in_srgb,var(--ring)_70%,transparent),transparent_60%),radial-gradient(ellipse_at_100%_100%,color-mix(in_srgb,var(--ring)_35%,transparent),transparent_55%)] text-secondary-foreground shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_calc(-1*var(--ds-space-sm))_color-mix(in_srgb,var(--secondary)_10%,transparent),0_var(--ds-space-lg)_var(--ds-space-2xl)_calc(-1*var(--ds-space-lg))_color-mix(in_srgb,var(--secondary)_18%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_12%,transparent)] lg:mb-ds-2xl",
      children: [
        /* @__PURE__ */ M.jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute left-ds-xl right-ds-xl top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" }),
        /* @__PURE__ */ M.jsxs("div", { className: "grid items-center gap-ds-lg p-ds-md sm:gap-ds-xl sm:p-ds-lg md:p-ds-xl md:max-lg:gap-ds-lg lg:grid-cols-[0.85fr_1.15fr] lg:gap-ds-2xl lg:p-ds-2xl", children: [
          /* @__PURE__ */ M.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ M.jsxs("p", { className: "type-caption mb-ds-md flex items-center gap-ds-sm text-secondary-foreground/70 sm:mb-ds-lg", children: [
              /* @__PURE__ */ M.jsx(I1, { "aria-hidden": "true", className: "size-4 shrink-0 text-primary" }),
              "CONDITION BY CONDITION. DAY BY DAY."
            ] }),
            /* @__PURE__ */ M.jsxs("h3", { id: `${F}-heading`, className: "type-heading max-w-lg text-secondary-foreground max-sm:text-[length:calc(var(--text-heading)*8/11)]", children: [
              "Track each condition ",
              /* @__PURE__ */ M.jsx("span", { className: "text-primary", children: "in detail." })
            ] }),
            /* @__PURE__ */ M.jsxs("div", { role: "group", "aria-label": "Choose a condition to explore", className: "mt-ds-lg grid w-full max-w-full grid-cols-3 gap-ds-xs rounded-lg border border-secondary-foreground/20 bg-secondary/50 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_4%,transparent),transparent)] p-ds-xs shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_50%,transparent),0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_6%,transparent)] sm:mt-ds-xl sm:inline-flex sm:w-auto sm:flex-wrap sm:rounded-full md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ M.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": r === "pain",
                  onClick: () => J("pain"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Pain & CRPS"
                }
              ),
              /* @__PURE__ */ M.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": r === "asthma",
                  onClick: () => J("asthma"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Asthma"
                }
              ),
              /* @__PURE__ */ M.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": r === "epilepsy",
                  onClick: () => J("epilepsy"),
                  className: "ds-button min-h-11 min-w-0 whitespace-normal border-transparent bg-transparent px-ds-sm py-ds-sm text-secondary-foreground/70 transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-out sm:whitespace-nowrap sm:px-ds-md hover:-translate-y-px hover:transform-none hover:border-secondary-foreground/25 hover:bg-secondary-foreground/10 hover:text-secondary-foreground hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_10%,transparent)] active:translate-y-0 active:scale-[0.98] active:bg-secondary-foreground/15 aria-pressed:border-primary/70 aria-pressed:bg-primary aria-pressed:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_24%,transparent),transparent_65%)] aria-pressed:text-primary-foreground aria-pressed:shadow-[0_var(--ds-space-xs)_var(--ds-space-sm)_color-mix(in_srgb,var(--secondary)_35%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] aria-pressed:hover:border-primary aria-pressed:hover:bg-primary aria-pressed:hover:text-primary-foreground aria-pressed:active:shadow-[inset_0_1px_var(--ds-space-xs)_color-mix(in_srgb,var(--secondary)_20%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none",
                  children: "Epilepsy"
                }
              )
            ] }),
            /* @__PURE__ */ M.jsxs("div", { className: "mt-ds-lg flex flex-col items-stretch gap-ds-sm sm:mt-ds-xl sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-md md:max-lg:mt-ds-lg", children: [
              /* @__PURE__ */ M.jsxs("button", { type: "button", onClick: n, className: "group/preview ds-button ds-button-primary min-h-11 w-full gap-ds-sm whitespace-normal border-primary bg-[linear-gradient(180deg,color-mix(in_srgb,var(--secondary-foreground)_30%,transparent),transparent_75%)] px-ds-md py-ds-md shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_65%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-lg)_color-mix(in_srgb,var(--primary)_16%,transparent)] transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out sm:w-auto sm:gap-ds-md sm:whitespace-nowrap sm:px-ds-lg hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_70%,transparent),0_var(--ds-space-xs)_var(--ds-space-md)_color-mix(in_srgb,var(--secondary)_30%,transparent),0_0_var(--ds-space-xl)_color-mix(in_srgb,var(--primary)_22%,transparent)] focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:transform-none motion-reduce:transition-none", children: [
                "Explore symptom tracking ",
                /* @__PURE__ */ M.jsxs("span", { "aria-hidden": "true", className: "relative flex size-4 shrink-0 items-center justify-center", children: [
                  /* @__PURE__ */ M.jsx("span", { className: "pointer-events-none absolute -inset-ds-sm rounded-full border border-primary-foreground/25 bg-primary-foreground/12 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_35%,transparent)] transition-colors duration-300 group-hover/preview:border-primary-foreground/40 group-hover/preview:bg-primary-foreground/20 group-focus-visible/preview:border-primary-foreground/40 group-focus-visible/preview:bg-primary-foreground/20 motion-reduce:transition-none" }),
                  /* @__PURE__ */ M.jsx(O1, { className: "relative size-4 transition-transform duration-300 ease-out group-hover/preview:-translate-y-px group-hover/preview:translate-x-px group-focus-visible/preview:-translate-y-px group-focus-visible/preview:translate-x-px motion-reduce:transform-none motion-reduce:translate-none motion-reduce:transition-none", strokeWidth: 2.25 })
                ] })
              ] }),
              /* @__PURE__ */ M.jsxs(
                "button",
                {
                  type: "button",
                  "aria-expanded": a,
                  "aria-controls": `${F}-included`,
                  onClick: () => c(!a),
                  className: "ds-button min-h-11 gap-ds-sm px-ds-sm text-secondary-foreground/75 hover:text-secondary-foreground focus-visible:outline-primary",
                  children: [
                    "What’s included",
                    /* @__PURE__ */ M.jsx(B1, { "aria-hidden": "true", "data-expanded": a, className: "size-4 transition-transform data-[expanded=true]:rotate-180 motion-reduce:transition-none" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ M.jsxs("figure", { ref: g, className: "relative min-w-0 rounded-lg border border-secondary-foreground/10 bg-secondary/35 p-ds-md md:p-ds-lg", children: [
            /* @__PURE__ */ M.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-ds-sm", children: [
              /* @__PURE__ */ M.jsxs("p", { className: "type-label flex items-center gap-ds-sm text-secondary-foreground", children: [
                /* @__PURE__ */ M.jsx("span", { "aria-hidden": "true", className: "size-2 rounded-full bg-primary" }),
                /* @__PURE__ */ M.jsx("span", { children: ee.title })
              ] }),
              /* @__PURE__ */ M.jsxs("div", { className: "flex items-center gap-ds-xs", children: [
                /* @__PURE__ */ M.jsx("span", { className: "type-caption rounded-full border border-secondary-foreground/15 px-ds-sm py-ds-xs text-secondary-foreground/65", children: "Example data" }),
                /* @__PURE__ */ M.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => E((le) => !le),
                    "aria-label": P ? "Pause automatic condition cycling" : "Start automatic condition cycling",
                    title: P ? "Pause cycling · pauses while exploring" : "Start cycling",
                    className: "ds-button min-h-11 min-w-11 border-transparent bg-transparent p-ds-sm text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-primary focus-visible:outline-primary",
                    children: P ? /* @__PURE__ */ M.jsx($1, { "aria-hidden": "true", className: "size-4" }) : /* @__PURE__ */ M.jsx(U1, { "aria-hidden": "true", className: "size-4" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ M.jsxs("div", { className: "relative mt-ds-md max-sm:pt-ds-md", children: [
              /* @__PURE__ */ M.jsxs("div", { className: "relative", onKeyDown: (le) => {
                le.key === "Escape" && (d(null), m(null));
              }, children: [
                /* @__PURE__ */ M.jsxs(ht.svg, { initial: x ? !1 : "hidden", animate: se, viewBox: "0 0 720 250", role: "img", "aria-labelledby": `${F}-chart-title ${F}-chart-desc`, className: "block h-auto w-full overflow-visible", children: [
                  /* @__PURE__ */ M.jsx("title", { id: `${F}-chart-title`, children: `${ee.name}: example entries from Monday to Sunday` }),
                  /* @__PURE__ */ M.jsx("desc", { id: `${F}-chart-desc`, children: `${ee.description} These are example data, not medical advice or predicted outcomes.` }),
                  /* @__PURE__ */ M.jsxs("defs", { children: [
                    /* @__PURE__ */ M.jsxs("linearGradient", { id: `${F}-area`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                      /* @__PURE__ */ M.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.18" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "65%", stopColor: "var(--primary)", stopOpacity: "0.05" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ M.jsxs("linearGradient", { id: `${F}-grid`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ M.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "12%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "88%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.09" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ M.jsxs("linearGradient", { id: `${F}-vertical-grid`, x1: "0", y1: "24", x2: "0", y2: "232", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ M.jsx("stop", { offset: "0%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "45%", stopColor: "var(--secondary-foreground)", stopOpacity: "0.04" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "100%", stopColor: "var(--secondary-foreground)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ M.jsxs("linearGradient", { id: `${F}-line`, x1: "12", y1: "0", x2: "708", y2: "0", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ M.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.65" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "48%", stopColor: "var(--primary)", stopOpacity: "0.9" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "84%", stopColor: "var(--primary)" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.85" })
                    ] }),
                    /* @__PURE__ */ M.jsxs("linearGradient", { id: `${F}-guide`, x1: "0", y1: oe.y, x2: "0", y2: "250", gradientUnits: "userSpaceOnUse", children: [
                      /* @__PURE__ */ M.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.45" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0.03" })
                    ] }),
                    /* @__PURE__ */ M.jsxs("radialGradient", { id: `${F}-point-halo`, children: [
                      /* @__PURE__ */ M.jsx("stop", { offset: "0%", stopColor: "var(--primary)", stopOpacity: "0.25" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "55%", stopColor: "var(--primary)", stopOpacity: "0.1" }),
                      /* @__PURE__ */ M.jsx("stop", { offset: "100%", stopColor: "var(--primary)", stopOpacity: "0" })
                    ] }),
                    /* @__PURE__ */ M.jsx("filter", { id: `${F}-line-glow`, x: "-10%", y: "-25%", width: "120%", height: "150%", colorInterpolationFilters: "sRGB", children: /* @__PURE__ */ M.jsx("feGaussianBlur", { stdDeviation: "3.5" }) })
                  ] }),
                  /* @__PURE__ */ M.jsx("g", { stroke: `url(#${F}-grid)`, strokeWidth: "1", fill: "none", children: /* @__PURE__ */ M.jsx("path", { d: "M12 48H708 M12 116H708 M12 184H708" }) }),
                  /* @__PURE__ */ M.jsx("path", { d: "M128 24V232 M244 24V232 M360 24V232 M476 24V232 M592 24V232", stroke: `url(#${F}-vertical-grid)`, strokeWidth: "1", fill: "none" }),
                  /* @__PURE__ */ M.jsx(ht.path, { variants: G1, custom: !!x, d: `${he} L708 232 L12 232Z`, fill: `url(#${F}-area)` }),
                  /* @__PURE__ */ M.jsx(ht.path, { variants: Xt, custom: x ? -1 : 1.4, d: `M${oe.x} ${oe.y}V250`, stroke: `url(#${F}-guide)`, strokeWidth: "1" }),
                  /* @__PURE__ */ M.jsx(ht.path, { variants: Kp, transition: ie, d: he, fill: "none", stroke: "var(--primary)", strokeOpacity: "0.28", strokeWidth: "7", strokeLinecap: "round", filter: `url(#${F}-line-glow)` }),
                  /* @__PURE__ */ M.jsx(ht.path, { variants: Kp, transition: ie, d: he, fill: "none", stroke: `url(#${F}-line)`, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }),
                  /* @__PURE__ */ M.jsxs("g", { fill: "var(--secondary)", stroke: "var(--primary)", strokeWidth: "2", strokeOpacity: "0.8", children: [
                    /* @__PURE__ */ M.jsx(ht.circle, { variants: Xt, custom: x ? -1 : 0.08, cx: "12", cy: B.mon.y, r: "4" }),
                    /* @__PURE__ */ M.jsx(ht.circle, { variants: Xt, custom: x ? -1 : 0.52, cx: "128", cy: B.tue.y, r: "4" }),
                    /* @__PURE__ */ M.jsx(ht.circle, { variants: Xt, custom: x ? -1 : 0.78, cx: "244", cy: B.wed.y, r: "4" }),
                    /* @__PURE__ */ M.jsx(ht.circle, { variants: Xt, custom: x ? -1 : 0.98, cx: "360", cy: B.thu.y, r: "4" }),
                    /* @__PURE__ */ M.jsx(ht.circle, { variants: Xt, custom: x ? -1 : 1.18, cx: "476", cy: B.fri.y, r: "4" }),
                    /* @__PURE__ */ M.jsx(ht.circle, { variants: Xt, custom: x ? -1 : 1.4, cx: "592", cy: B.sat.y, r: "4" }),
                    /* @__PURE__ */ M.jsx(ht.circle, { variants: Xt, custom: x ? -1 : 1.82, cx: "708", cy: B.sun.y, r: "4" })
                  ] }),
                  /* @__PURE__ */ M.jsxs(ht.g, { variants: Xt, custom: x ? -1 : 1.4, children: [
                    /* @__PURE__ */ M.jsx("circle", { cx: oe.x, cy: oe.y, r: "30", fill: `url(#${F}-point-halo)` }),
                    /* @__PURE__ */ M.jsx("circle", { cx: oe.x, cy: oe.y, r: "14", fill: "var(--primary)", fillOpacity: "0.05", stroke: "var(--primary)", strokeOpacity: "0.3", strokeWidth: "1" }),
                    /* @__PURE__ */ M.jsx("circle", { cx: oe.x, cy: oe.y, r: "7", fill: "var(--primary)", stroke: "var(--secondary)", strokeWidth: "3" }),
                    /* @__PURE__ */ M.jsx("circle", { cx: oe.x, cy: oe.y, r: "2", fill: "var(--secondary-foreground)", fillOpacity: "0.9" })
                  ] })
                ] }, r),
                /* @__PURE__ */ M.jsxs("div", { role: "group", "aria-label": `${ee.name}: explore example entries`, className: "pointer-events-none absolute inset-0", children: [
                  /* @__PURE__ */ M.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Monday, ${ee.metric}: ${ee.format(B.mon.value)}, example entry`,
                      "aria-describedby": ae === "mon" ? `${F}-point-tooltip` : void 0,
                      "data-active": ae === "mon",
                      onPointerEnter: () => d("mon"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("mon"),
                      onBlur: () => m(null),
                      onClick: () => m("mon"),
                      style: { left: `${B.mon.x / 720 * 100}%`, top: `${B.mon.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ M.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Tuesday, ${ee.metric}: ${ee.format(B.tue.value)}, example entry`,
                      "aria-describedby": ae === "tue" ? `${F}-point-tooltip` : void 0,
                      "data-active": ae === "tue",
                      onPointerEnter: () => d("tue"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("tue"),
                      onBlur: () => m(null),
                      onClick: () => m("tue"),
                      style: { left: `${B.tue.x / 720 * 100}%`, top: `${B.tue.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ M.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Wednesday, ${ee.metric}: ${ee.format(B.wed.value)}, example entry`,
                      "aria-describedby": ae === "wed" ? `${F}-point-tooltip` : void 0,
                      "data-active": ae === "wed",
                      onPointerEnter: () => d("wed"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("wed"),
                      onBlur: () => m(null),
                      onClick: () => m("wed"),
                      style: { left: `${B.wed.x / 720 * 100}%`, top: `${B.wed.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ M.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Thursday, ${ee.metric}: ${ee.format(B.thu.value)}, example entry`,
                      "aria-describedby": ae === "thu" ? `${F}-point-tooltip` : void 0,
                      "data-active": ae === "thu",
                      onPointerEnter: () => d("thu"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("thu"),
                      onBlur: () => m(null),
                      onClick: () => m("thu"),
                      style: { left: `${B.thu.x / 720 * 100}%`, top: `${B.thu.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ M.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Friday, ${ee.metric}: ${ee.format(B.fri.value)}, example entry`,
                      "aria-describedby": ae === "fri" ? `${F}-point-tooltip` : void 0,
                      "data-active": ae === "fri",
                      onPointerEnter: () => d("fri"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("fri"),
                      onBlur: () => m(null),
                      onClick: () => m("fri"),
                      style: { left: `${B.fri.x / 720 * 100}%`, top: `${B.fri.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ M.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Saturday, ${ee.metric}: ${ee.format(B.sat.value)}, example entry`,
                      "aria-describedby": ae === "sat" ? `${F}-point-tooltip` : void 0,
                      "data-active": ae === "sat",
                      onPointerEnter: () => d("sat"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("sat"),
                      onBlur: () => m(null),
                      onClick: () => m("sat"),
                      style: { left: `${B.sat.x / 720 * 100}%`, top: `${B.sat.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  ),
                  /* @__PURE__ */ M.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Sunday, ${ee.metric}: ${ee.format(B.sun.value)}, example entry`,
                      "aria-describedby": ae === "sun" ? `${F}-point-tooltip` : void 0,
                      "data-active": ae === "sun",
                      onPointerEnter: () => d("sun"),
                      onPointerLeave: () => d(null),
                      onFocus: () => m("sun"),
                      onBlur: () => m(null),
                      onClick: () => m("sun"),
                      style: { left: `${B.sun.x / 720 * 100}%`, top: `${B.sun.y / 250 * 100}%` },
                      className: "pointer-events-auto absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-transparent bg-transparent transition-[background-color,border-color] duration-150 data-[active=true]:border-primary/25 data-[active=true]:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    }
                  )
                ] }),
                /* @__PURE__ */ M.jsxs(
                  "div",
                  {
                    id: `${F}-point-tooltip`,
                    role: "tooltip",
                    "aria-hidden": !fe,
                    "data-open": !!fe,
                    style: { left: `clamp(var(--ds-space-3xl), ${((fe == null ? void 0 : fe.x) ?? 360) / 720 * 100}%, calc(100% - var(--ds-space-3xl)))`, top: `${((fe == null ? void 0 : fe.y) ?? 125) / 250 * 100}%` },
                    className: "pointer-events-none absolute z-10 -mt-ds-lg w-max -translate-x-1/2 -translate-y-full rounded-md border border-primary/25 bg-secondary px-ds-md py-ds-sm opacity-0 shadow-[0_var(--ds-space-sm)_var(--ds-space-lg)_color-mix(in_srgb,var(--secondary)_40%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--secondary-foreground)_8%,transparent)] transition-opacity duration-150 data-[open=true]:opacity-100 motion-reduce:transition-none",
                    children: [
                      /* @__PURE__ */ M.jsx("p", { className: "type-label text-primary", children: (fe == null ? void 0 : fe.day) ?? "Monday" }),
                      /* @__PURE__ */ M.jsx("p", { className: "type-caption text-secondary-foreground/70", children: fe ? `${ee.metric}: ${ee.format(fe.value)}` : "Example entry" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ M.jsxs("div", { "aria-hidden": "true", className: "flex justify-between px-ds-xs", children: [
                /* @__PURE__ */ M.jsx("span", { "data-active": oe.key === "mon", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Mon" }),
                /* @__PURE__ */ M.jsx("span", { "data-active": oe.key === "tue", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Tue" }),
                /* @__PURE__ */ M.jsx("span", { "data-active": oe.key === "wed", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Wed" }),
                /* @__PURE__ */ M.jsx("span", { "data-active": oe.key === "thu", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Thu" }),
                /* @__PURE__ */ M.jsx("span", { "data-active": oe.key === "fri", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Fri" }),
                /* @__PURE__ */ M.jsx("span", { "data-active": oe.key === "sat", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sat" }),
                /* @__PURE__ */ M.jsx("span", { "data-active": oe.key === "sun", className: "type-caption text-secondary-foreground/55 data-[active=true]:font-semibold data-[active=true]:text-primary", children: "Sun" })
              ] })
            ] }),
            /* @__PURE__ */ M.jsxs("figcaption", { className: "mt-ds-md flex flex-col justify-between gap-ds-sm border-t border-secondary-foreground/10 pt-ds-md sm:mt-ds-lg sm:flex-row sm:items-center sm:gap-ds-md", children: [
              /* @__PURE__ */ M.jsxs("div", { "aria-live": "polite", "aria-atomic": "true", children: [
                /* @__PURE__ */ M.jsx("p", { className: "type-label text-secondary-foreground", children: ee.name }),
                /* @__PURE__ */ M.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: De })
              ] }),
              /* @__PURE__ */ M.jsxs("p", { className: "type-caption flex shrink-0 items-center gap-ds-sm text-primary", children: [
                /* @__PURE__ */ M.jsx(F1, { "aria-hidden": "true", className: "size-5" }),
                "Every entry adds context"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ M.jsx("div", { id: `${F}-included`, hidden: !a, children: /* @__PURE__ */ M.jsxs("ul", { "aria-label": "Included symptom tracking", className: "grid gap-ds-md border-t border-secondary-foreground/15 bg-secondary/30 p-ds-md sm:p-ds-lg md:grid-cols-3 md:gap-ds-lg md:px-ds-xl md:py-ds-lg lg:px-ds-2xl", children: [
          /* @__PURE__ */ M.jsxs("li", { className: "flex items-start gap-ds-sm lg:gap-ds-md", children: [
            /* @__PURE__ */ M.jsx("span", { className: "flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ M.jsx(_l, { "aria-hidden": "true", className: "size-4" }) }),
            /* @__PURE__ */ M.jsxs("div", { children: [
              /* @__PURE__ */ M.jsx("h4", { className: "type-label text-secondary-foreground", children: "Pain & CRPS" }),
              /* @__PURE__ */ M.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "Severity, location and colour changes" })
            ] })
          ] }),
          /* @__PURE__ */ M.jsxs("li", { className: "flex items-start gap-ds-sm max-md:border-t max-md:border-secondary-foreground/10 max-md:pt-ds-md md:border-l md:border-secondary-foreground/15 md:pl-ds-md lg:gap-ds-md lg:pl-ds-lg", children: [
            /* @__PURE__ */ M.jsx("span", { className: "flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ M.jsx(_l, { "aria-hidden": "true", className: "size-4" }) }),
            /* @__PURE__ */ M.jsxs("div", { children: [
              /* @__PURE__ */ M.jsx("h4", { className: "type-label text-secondary-foreground", children: "Asthma" }),
              /* @__PURE__ */ M.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "Peak flow, inhaler use and triggers" })
            ] })
          ] }),
          /* @__PURE__ */ M.jsxs("li", { className: "flex items-start gap-ds-sm max-md:border-t max-md:border-secondary-foreground/10 max-md:pt-ds-md md:border-l md:border-secondary-foreground/15 md:pl-ds-md lg:gap-ds-md lg:pl-ds-lg", children: [
            /* @__PURE__ */ M.jsx("span", { className: "flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary", children: /* @__PURE__ */ M.jsx(_l, { "aria-hidden": "true", className: "size-4" }) }),
            /* @__PURE__ */ M.jsxs("div", { children: [
              /* @__PURE__ */ M.jsx("h4", { className: "type-label text-secondary-foreground", children: "Seizures" }),
              /* @__PURE__ */ M.jsx("p", { className: "type-caption mt-ds-xs text-secondary-foreground/65", children: "Type, duration and recovery" })
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
const Q1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-outline-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--spacing:.25rem;--container-lg:32rem;--font-weight-semibold:600;--radius-lg:1rem;--ease-in:cubic-bezier(.4, 0, 1, 1);--ease-out:cubic-bezier(0, 0, .2, 1);--ease-in-out:cubic-bezier(.4, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-body);--default-mono-font-family:var(--font-mono);--radius-button:9999px;--text-body:1.0625rem;--text-body--line-height:1.65;--text-body--letter-spacing:normal;--font-body:var(--ds-font-inter);--font-style-body:normal;--text-caption:.8125rem;--text-caption--line-height:1.5;--text-caption--letter-spacing:.01em;--font-caption:var(--ds-font-inter);--font-style-caption:normal;--text-display:5rem;--text-display--line-height:1.04;--text-display--letter-spacing:-.045em;--font-display:var(--ds-font-inter);--font-style-display:normal;--text-heading:2.75rem;--text-heading--line-height:1.12;--text-heading--letter-spacing:-.035em;--font-heading:var(--ds-font-inter);--font-style-heading:normal;--text-label:.875rem;--text-label--line-height:1.4;--text-label--letter-spacing:.01em;--font-label:var(--ds-font-inter);--font-style-label:normal;--font-weight-body:400;--font-weight-caption:400;--font-weight-display:900;--font-weight-heading:800;--font-weight-label:600}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}*{border-color:var(--border);outline-color:var(--ring)}@supports (color:color-mix(in lab,red,red)){*{outline-color:color-mix(in oklab,var(--ring) 50%,transparent)}}body{background-color:var(--background);color:var(--foreground);font-feature-settings:"rlig" 1,"calt" 1}}@layer components{.ds-button{box-sizing:border-box;justify-content:center;align-items:center;gap:var(--ds-space-xs);min-height:38px;padding:var(--ds-space-xs) var(--ds-space-md);border-radius:var(--radius-button,var(--radius-lg));box-shadow:var(--ds-button-shadow,none);color:var(--foreground);cursor:pointer;font-family:var(--font-label);font-size:var(--text-label);font-style:var(--font-style-label,normal);font-weight:var(--font-weight-label);line-height:var(--text-label--line-height);white-space:nowrap;background:0 0;border:1px solid #0000;transition:background-color .12s,border-color .12s,color .12s,box-shadow .12s,transform 80ms;display:inline-flex}.ds-button:hover{transform:translateY(-1px)}.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px}@supports (color:color-mix(in lab,red,red)){.ds-button:active,.ds-button[aria-pressed=true]{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentcolor 28%,transparent)}}.ds-button:active,.ds-button[aria-pressed=true]{transform:translateY(0)}.ds-button:focus-visible,.ds-tab:focus-visible,.ds-input:focus-visible,.ds-menu-item:focus-visible,.ds-radio input:focus-visible,.ds-listbox-option:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.ds-button:disabled,.ds-input:disabled,.ds-tab:disabled,.ds-listbox-option:disabled{cursor:not-allowed;opacity:.5}.ds-button-primary{background:var(--primary);color:var(--primary-foreground)}.ds-button-primary:hover{background:var(--primary)}@supports (color:color-mix(in lab,red,red)){.ds-button-primary:hover{background:color-mix(in srgb,var(--primary) 88%,var(--foreground))}}.ds-button-secondary{border-color:var(--ds-button-secondary-border,var(--border));border-width:var(--ds-button-secondary-border-width,1px);background:var(--ds-button-secondary-background,var(--secondary));color:var(--ds-button-secondary-foreground,var(--secondary-foreground))}.ds-button-secondary:hover{border-color:var(--ds-button-secondary-border,var(--border))}@supports (color:color-mix(in lab,red,red)){.ds-button-secondary:hover{border-color:color-mix(in srgb,var(--ds-button-secondary-border,var(--border)) 72%,var(--foreground))}}.ds-button-secondary:hover{background:var(--accent);color:var(--accent-foreground)}.type-body{font-family:var(--font-body);font-size:var(--text-body);line-height:var(--text-body--line-height);letter-spacing:var(--text-body--letter-spacing);font-style:var(--font-style-body);font-weight:var(--font-weight-body)}.type-caption{font-family:var(--font-caption);font-size:var(--text-caption);line-height:var(--text-caption--line-height);letter-spacing:var(--text-caption--letter-spacing);font-style:var(--font-style-caption);font-weight:var(--font-weight-caption)}.type-display{font-family:var(--font-display);font-size:var(--text-display);line-height:var(--text-display--line-height);letter-spacing:var(--text-display--letter-spacing);font-style:var(--font-style-display);font-weight:var(--font-weight-display)}.type-heading{font-family:var(--font-heading);font-size:var(--text-heading);line-height:var(--text-heading--line-height);letter-spacing:var(--text-heading--letter-spacing);font-style:var(--font-style-heading);font-weight:var(--font-weight-heading)}.type-label{font-family:var(--font-label);font-size:var(--text-label);line-height:var(--text-label--line-height);letter-spacing:var(--text-label--letter-spacing);font-style:var(--font-style-label);font-weight:var(--font-weight-label)}}@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.-inset-ds-sm{inset:calc(var(--ds-space-sm) * -1)}.inset-0{top:0;right:0;bottom:0;left:0}.top-0{top:0}.right-ds-xl{right:var(--ds-space-xl)}.left-ds-xl{left:var(--ds-space-xl)}.isolate{isolation:isolate}.z-10{z-index:10}.mx-auto{margin-inline:auto}.-mt-ds-lg{margin-top:calc(var(--ds-space-lg) * -1)}.mt-ds-lg{margin-top:var(--ds-space-lg)}.mt-ds-md{margin-top:var(--ds-space-md)}.mt-ds-xs{margin-top:var(--ds-space-xs)}.mb-ds-md{margin-bottom:var(--ds-space-md)}.mb-ds-xl{margin-bottom:var(--ds-space-xl)}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.table{display:table}.size-2{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-11{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.h-auto{height:auto}.h-px{height:1px}.min-h-11{min-height:calc(var(--spacing) * 11)}.min-h-screen{min-height:100vh}.w-full{width:100%}.w-max{width:max-content}.max-w-\\[1680px\\]{max-width:1680px}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg)}.min-w-0{min-width:0}.min-w-11{min-width:calc(var(--spacing) * 11)}.shrink-0{flex-shrink:0}.-translate-x-1{--tw-translate-x:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-crosshair{cursor:crosshair}.resize{resize:both}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-ds-lg{gap:var(--ds-space-lg)}.gap-ds-md{gap:var(--ds-space-md)}.gap-ds-sm{gap:var(--ds-space-sm)}.gap-ds-xs{gap:var(--ds-space-xs)}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:1rem}.rounded-md{border-radius:.625rem}.rounded-xl{border-radius:1.75rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-primary{border-color:var(--primary)}.border-primary-foreground,.border-primary-foreground\\/25{border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-primary-foreground\\/25{border-color:color-mix(in oklab,var(--primary-foreground) 25%,transparent)}}.border-primary\\/25{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.border-primary\\/25{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.border-ring{border-color:var(--ring)}.border-secondary-foreground,.border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.border-secondary-foreground\\/20{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.border-secondary-foreground\\/20{border-color:color-mix(in oklab,var(--secondary-foreground) 20%,transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-primary{background-color:var(--primary)}.bg-primary-foreground,.bg-primary-foreground\\/12{background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){.bg-primary-foreground\\/12{background-color:color-mix(in oklab,var(--primary-foreground) 12%,transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.bg-primary\\/10{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.bg-secondary,.bg-secondary\\/30{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/30{background-color:color-mix(in oklab,var(--secondary) 30%,transparent)}}.bg-secondary\\/35{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/35{background-color:color-mix(in oklab,var(--secondary) 35%,transparent)}}.bg-secondary\\/50{background-color:var(--secondary)}@supports (color:color-mix(in lab,red,red)){.bg-secondary\\/50{background-color:color-mix(in oklab,var(--secondary) 50%,transparent)}}.bg-transparent{background-color:#0000}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_4\\%\\,transparent\\)\\,transparent\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 4%,transparent),transparent)}}.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 75%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_30\\%\\,transparent\\)\\,transparent_75\\%\\)\\]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 30%,transparent),transparent 75%)}}.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,var(--ring),transparent 60%),radial-gradient(ellipse at 100% 100%,var(--ring),transparent 55%)}@supports (color:color-mix(in lab,red,red)){.bg-\\[radial-gradient\\(ellipse_at_0\\%_0\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_70\\%\\,transparent\\)\\,transparent_60\\%\\)\\,radial-gradient\\(ellipse_at_100\\%_100\\%\\,color-mix\\(in_srgb\\,var\\(--ring\\)_35\\%\\,transparent\\)\\,transparent_55\\%\\)\\]{background-image:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--ring) 70%,transparent),transparent 60%),radial-gradient(ellipse at 100% 100%,color-mix(in srgb,var(--ring) 35%,transparent),transparent 55%)}}.from-transparent{--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-primary{--tw-gradient-via:var(--primary);--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-primary\\/50{--tw-gradient-via:var(--primary)}@supports (color:color-mix(in lab,red,red)){.via-primary\\/50{--tw-gradient-via:color-mix(in oklab, var(--primary) 50%, transparent)}}.via-primary\\/50{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.p-ds-md{padding:var(--ds-space-md)}.p-ds-sm{padding:var(--ds-space-sm)}.p-ds-xs{padding:var(--ds-space-xs)}.px-ds-md{padding-inline:var(--ds-space-md)}.px-ds-sm{padding-inline:var(--ds-space-sm)}.px-ds-xs{padding-inline:var(--ds-space-xs)}.py-ds-md{padding-block:var(--ds-space-md)}.py-ds-sm{padding-block:var(--ds-space-sm)}.py-ds-xl{padding-block:var(--ds-space-xl)}.py-ds-xs{padding-block:var(--ds-space-xs)}.pt-ds-md{padding-top:var(--ds-space-md)}.font-body{font-family:var(--ds-font-inter)}.whitespace-normal{white-space:normal}.text-foreground{color:var(--foreground)}.text-muted-foreground{color:var(--muted-foreground)}.text-primary{color:var(--primary)}.text-secondary-foreground,.text-secondary-foreground\\/55{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/55{color:color-mix(in oklab,var(--secondary-foreground) 55%,transparent)}}.text-secondary-foreground\\/65{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/65{color:color-mix(in oklab,var(--secondary-foreground) 65%,transparent)}}.text-secondary-foreground\\/70{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/70{color:color-mix(in oklab,var(--secondary-foreground) 70%,transparent)}}.text-secondary-foreground\\/75{color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.text-secondary-foreground\\/75{color:color-mix(in oklab,var(--secondary-foreground) 75%,transparent)}}.lowercase{text-transform:lowercase}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,var(--secondary)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) calc(-1 * var(--ds-space-sm)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 10%,transparent)), 0 var(--ds-space-lg) var(--ds-space-2xl) calc(-1 * var(--ds-space-lg)) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 18%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 12%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_calc\\(-1\\*var\\(--ds-space-sm\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_10\\%\\,transparent\\)\\,0_var\\(--ds-space-lg\\)_var\\(--ds-space-2xl\\)_calc\\(-1\\*var\\(--ds-space-lg\\)\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_18\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_12\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{--tw-shadow:0 var(--ds-space-sm) var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 40%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 8%,transparent))}}.shadow-\\[0_var\\(--ds-space-sm\\)_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_40\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_8\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 35%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_35\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 65%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-lg) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 16%,transparent))}}.shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_65\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-lg\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_16\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary)), 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 50%,transparent)), 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 6%,transparent))}}.shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_50\\%\\,transparent\\)\\,0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_6\\%\\,transparent\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow{--tw-drop-shadow-size:drop-shadow(0 1px 2px var(--tw-drop-shadow-color,#0000001a)) drop-shadow(0 1px 1px var(--tw-drop-shadow-color,#0000000f));--tw-drop-shadow:drop-shadow(0 1px 2px #0000001a) drop-shadow(0 1px 1px #0000000f);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\,transform\\]{transition-property:background-color,border-color,box-shadow,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,color\\,box-shadow\\,transform\\,translate\\,scale\\]{transition-property:background-color,border-color,color,box-shadow,transform,translate,scale;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\]{transition-property:background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-in{--tw-ease:var(--ease-in);transition-timing-function:var(--ease-in)}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}@media(hover:hover){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):hover .group-hover\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:translate-x-px){--tw-translate-x:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:-translate-y-px){--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:border-primary-foreground\\/40){border-color:color-mix(in oklab,var(--primary-foreground) 40%,transparent)}}:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:var(--primary-foreground)}@supports (color:color-mix(in lab,red,red)){:is(:where(.group\\/preview):focus-visible .group-focus-visible\\/preview\\:bg-primary-foreground\\/20){background-color:color-mix(in oklab,var(--primary-foreground) 20%,transparent)}}@media(hover:hover){.hover\\:-translate-y-px:hover{--tw-translate-y:-1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:transform-none:hover{transform:none}.hover\\:border-secondary-foreground\\/25:hover{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-secondary-foreground\\/25:hover{border-color:color-mix(in oklab,var(--secondary-foreground) 25%,transparent)}}.hover\\:bg-secondary-foreground\\/10:hover{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-secondary-foreground\\/10:hover{background-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.hover\\:text-primary:hover{color:var(--primary)}.hover\\:text-secondary-foreground:hover{color:var(--secondary-foreground)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 10%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_10\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,var(--secondary)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,var(--primary))}@supports (color:color-mix(in lab,red,red)){.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 70%,transparent)), 0 var(--ds-space-xs) var(--ds-space-md) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 30%,transparent)), 0 0 var(--ds-space-xl) var(--tw-shadow-color,color-mix(in srgb,var(--primary) 22%,transparent))}}.hover\\:shadow-\\[inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_70\\%\\,transparent\\)\\,0_var\\(--ds-space-xs\\)_var\\(--ds-space-md\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_30\\%\\,transparent\\)\\,0_0_var\\(--ds-space-xl\\)_color-mix\\(in_srgb\\,var\\(--primary\\)_22\\%\\,transparent\\)\\]:hover{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-4:focus-visible{outline-offset:4px}.focus-visible\\:outline-primary:focus-visible{outline-color:var(--primary)}.active\\:translate-y-0:active{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:bg-secondary-foreground\\/15:active{background-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.active\\:bg-secondary-foreground\\/15:active{background-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:border-primary\\/70[aria-pressed=true]{border-color:color-mix(in oklab,var(--primary) 70%,transparent)}}.aria-pressed\\:bg-primary[aria-pressed=true]{background-color:var(--primary)}.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,var(--secondary-foreground),transparent 65%)}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:bg-\\[linear-gradient\\(180deg\\,color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_24\\%\\,transparent\\)\\,transparent_65\\%\\)\\][aria-pressed=true]{background-image:linear-gradient(180deg,color-mix(in srgb,var(--secondary-foreground) 24%,transparent),transparent 65%)}}.aria-pressed\\:text-primary-foreground[aria-pressed=true]{color:var(--primary-foreground)}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,var(--secondary)), inset 0 1px 0 var(--tw-shadow-color,var(--secondary-foreground))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{--tw-shadow:0 var(--ds-space-xs) var(--ds-space-sm) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 35%,transparent)), inset 0 1px 0 var(--tw-shadow-color,color-mix(in srgb,var(--secondary-foreground) 45%,transparent))}}.aria-pressed\\:shadow-\\[0_var\\(--ds-space-xs\\)_var\\(--ds-space-sm\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_35\\%\\,transparent\\)\\,inset_0_1px_0_color-mix\\(in_srgb\\,var\\(--secondary-foreground\\)_45\\%\\,transparent\\)\\][aria-pressed=true]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}@media(hover:hover){.aria-pressed\\:hover\\:border-primary[aria-pressed=true]:hover{border-color:var(--primary)}.aria-pressed\\:hover\\:bg-primary[aria-pressed=true]:hover{background-color:var(--primary)}.aria-pressed\\:hover\\:text-primary-foreground[aria-pressed=true]:hover{color:var(--primary-foreground)}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,var(--secondary))}@supports (color:color-mix(in lab,red,red)){.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{--tw-shadow:inset 0 1px var(--ds-space-xs) var(--tw-shadow-color,color-mix(in srgb,var(--secondary) 20%,transparent))}}.aria-pressed\\:active\\:shadow-\\[inset_0_1px_var\\(--ds-space-xs\\)_color-mix\\(in_srgb\\,var\\(--secondary\\)_20\\%\\,transparent\\)\\][aria-pressed=true]:active{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:border-primary\\/25[data-active=true]{border-color:color-mix(in oklab,var(--primary) 25%,transparent)}}.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:var(--primary)}@supports (color:color-mix(in lab,red,red)){.data-\\[active\\=true\\]\\:bg-primary\\/10[data-active=true]{background-color:color-mix(in oklab,var(--primary) 10%,transparent)}}.data-\\[active\\=true\\]\\:font-semibold[data-active=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[active\\=true\\]\\:text-primary[data-active=true]{color:var(--primary)}.data-\\[expanded\\=true\\]\\:rotate-180[data-expanded=true]{rotate:180deg}.data-\\[open\\=true\\]\\:opacity-100[data-open=true]{opacity:1}@media(prefers-reduced-motion:reduce){.motion-reduce\\:translate-none{translate:none}.motion-reduce\\:scale-none{scale:none}.motion-reduce\\:transform-none{transform:none}.motion-reduce\\:transition-none{transition-property:none}}@media not all and (min-width:48rem){.max-md\\:border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.max-md\\:border-secondary-foreground\\/10{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.max-md\\:border-secondary-foreground\\/10{border-color:color-mix(in oklab,var(--secondary-foreground) 10%,transparent)}}.max-md\\:pt-ds-md{padding-top:var(--ds-space-md)}}@media not all and (min-width:40rem){.max-sm\\:pt-ds-md{padding-top:var(--ds-space-md)}.max-sm\\:text-\\[length\\:calc\\(var\\(--text-heading\\)\\*8\\/11\\)\\]{font-size:calc(var(--text-heading) * 8 / 11)}}@media(min-width:40rem){.sm\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.sm\\:mt-ds-xl{margin-top:var(--ds-space-xl)}.sm\\:mb-ds-lg{margin-bottom:var(--ds-space-lg)}.sm\\:inline-flex{display:inline-flex}.sm\\:w-auto{width:auto}.sm\\:flex-row{flex-direction:row}.sm\\:flex-wrap{flex-wrap:wrap}.sm\\:items-center{align-items:center}.sm\\:gap-ds-md{gap:var(--ds-space-md)}.sm\\:gap-ds-xl{gap:var(--ds-space-xl)}.sm\\:rounded-full{border-radius:9999px}.sm\\:p-ds-lg{padding:var(--ds-space-lg)}.sm\\:px-ds-lg{padding-inline:var(--ds-space-lg)}.sm\\:px-ds-md{padding-inline:var(--ds-space-md)}.sm\\:whitespace-nowrap{white-space:nowrap}}@media(min-width:48rem){.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:gap-ds-lg{gap:var(--ds-space-lg)}.md\\:border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.md\\:border-secondary-foreground\\/15{border-color:var(--secondary-foreground)}@supports (color:color-mix(in lab,red,red)){.md\\:border-secondary-foreground\\/15{border-color:color-mix(in oklab,var(--secondary-foreground) 15%,transparent)}}.md\\:p-ds-lg{padding:var(--ds-space-lg)}.md\\:p-ds-xl{padding:var(--ds-space-xl)}.md\\:px-ds-xl{padding-inline:var(--ds-space-xl)}.md\\:py-ds-lg{padding-block:var(--ds-space-lg)}.md\\:pl-ds-md{padding-left:var(--ds-space-md)}@media not all and (min-width:64rem){.md\\:max-lg\\:mt-ds-lg{margin-top:var(--ds-space-lg)}.md\\:max-lg\\:gap-ds-lg{gap:var(--ds-space-lg)}}}@media(min-width:64rem){.lg\\:mb-ds-2xl{margin-bottom:var(--ds-space-2xl)}.lg\\:grid-cols-\\[0\\.85fr_1\\.15fr\\]{grid-template-columns:.85fr 1.15fr}.lg\\:gap-ds-2xl{gap:var(--ds-space-2xl)}.lg\\:gap-ds-md{gap:var(--ds-space-md)}.lg\\:p-ds-2xl{padding:var(--ds-space-2xl)}.lg\\:px-ds-2xl{padding-inline:var(--ds-space-2xl)}.lg\\:pl-ds-lg{padding-left:var(--ds-space-lg)}}}:root,:host{--background:#f1f6ee;--foreground:#102e26;--card:#fff;--card-foreground:#102e26;--popover:#fff;--popover-foreground:#102e26;--primary:#defb98;--primary-foreground:#0c2824;--secondary:#0c2824;--secondary-foreground:#fff;--muted:#e2e9e1;--muted-foreground:#486157;--accent:#e7f4fb;--accent-foreground:#163f56;--destructive:#ad392b;--destructive-foreground:#fff;--border:#e2e9e1;--input:#7c8f84;--ring:#235744;--success:#24633d;--success-foreground:#fff;--warning:#fff3d6;--warning-foreground:#51390d;--radius:1rem;--ds-space-2xl:4rem;--ds-space-3xl:6rem;--ds-space-lg:1.5rem;--ds-space-md:1rem;--ds-space-sm:.5rem;--ds-space-xl:2.5rem;--ds-space-xs:.25rem;--ds-button-shadow:none;--ds-button-secondary-background:transparent;--ds-button-secondary-foreground:var(--foreground);--ds-button-secondary-border:var(--foreground);--ds-button-secondary-border-width:1px;--ds-menu-shadow:0 1px 2px var(--foreground)}@supports (color:color-mix(in lab,red,red)){:root,:host{--ds-menu-shadow:0 1px 2px color-mix(in srgb, var(--foreground) 12%, transparent)}}:root,:host{--ds-font-inter:"Inter", sans-serif}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}@keyframes fade-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:0 0}to{background-position:-200% 0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}', X1 = location.pathname.startsWith("/wellnest-website/") ? "/wellnest-website" : "";
function Dm() {
  const n = document.querySelector("#homebeta #hb-features .hb-card-mint");
  if (!n || document.getElementById("wn-condition-card")) return;
  const r = document.createElement("div");
  r.id = "wn-condition-card", r.style.gridColumn = "1 / -1", r.style.minWidth = "0", n.before(r), n.style.display = "none", n.setAttribute("data-wn-replaced", "1");
  const o = r.attachShadow({ mode: "open" }), a = document.createElement("style");
  a.textContent = Q1 + `
.wn-cc-root{color:var(--foreground);font-family:var(--font-body);-webkit-font-smoothing:antialiased;}`;
  const c = document.createElement("div");
  c.className = "wn-cc-root", o.append(a, c), zy.createRoot(c).render(
    /* @__PURE__ */ M.jsx(Y1, { onPreview: () => {
      location.href = X1 + "/chronic-pain-diary";
    } })
  );
}
new MutationObserver(Dm).observe(document.documentElement, { childList: !0, subtree: !0 });
Dm();
